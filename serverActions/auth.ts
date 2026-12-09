'use server'
import { redirect } from 'next/navigation'
import {
  readRefreshToken,
  setSessionToken,
  clearSessionToken
} from '@/lib/auth'

const BASE_URL = 'https://api.heropy.dev/v1'
const headers = {
  'Content-Type': 'application/json',
  apikey: process.env.AUTH_API_KEY!
}

// 외부 주소로 이동하지 않도록 내부 경로인지 확인합니다!
function toSafePath(value: FormDataEntryValue | null) {
  const path = String(value || '')
  return path.startsWith('/') && !path.startsWith('//') ? path : '/'
}

// 실패한 응답에서 화면에 보여 줄 에러 코드를 고릅니다.
async function toErrorCode(res: Response) {
  const { message = '' }: { message?: string } = await res
    .json()
    .catch(() => ({}))
  if (message.includes('API Key')) return 'apikey'
  if (message.includes('이미 가입')) return 'exists'
  return 'invalid'
}

export async function signIn(formData: FormData) {
  const safe = toSafePath(formData.get('redirectTo'))

  const res = await fetch(`${BASE_URL}/auth/signin`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      email: formData.get('email'),
      password: formData.get('password')
    })
  })

  const refreshToken = res.ok ? readRefreshToken(res) : null
  if (!refreshToken) {
    const error = await toErrorCode(res)
    redirect(`/signin?error=${error}&redirectTo=${encodeURIComponent(safe)}`)
  }

  await setSessionToken(refreshToken)
  redirect(safe)
}

export async function signUp(formData: FormData) {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password')
    })
  })

  // 회원가입에 성공하면 응답에 리프레시 토큰이 함께 오므로, 바로 로그인 상태가 됩니다.
  const refreshToken = res.ok ? readRefreshToken(res) : null
  if (!refreshToken) {
    const error = await toErrorCode(res)
    redirect(`/signup?error=${error}`)
  }

  await setSessionToken(refreshToken)
  redirect('/')
}

export async function signOut() {
  await clearSessionToken()
  redirect('/signin')
}
