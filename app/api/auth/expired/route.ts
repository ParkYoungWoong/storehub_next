import { redirect } from 'next/navigation'
import { clearSessionToken } from '@/lib/auth'

// 무효한 세션 쿠키를 지우고 로그인 페이지로 보냅니다.
// 쿠키가 남아 있으면 Proxy가 로그인 페이지 접근을 막기 때문에, 먼저 지워야 합니다.
export async function GET() {
  await clearSessionToken()
  redirect('/signin')
}
