import type { Metadata } from 'next'
import Link from 'next/link'
import { signIn } from '@/serverActions/auth'
import AuthCard from '@/components/AuthCard'
import SubmitButton from '@/components/ui/SubmitButton'

export const metadata: Metadata = {
  title: '로그인'
}

const errorMessages: Record<string, string> = {
  invalid: '이메일 또는 비밀번호를 확인해주세요.',
  apikey:
    'API Key가 없거나 만료되었습니다. .env 파일의 AUTH_API_KEY를 확인해주세요.'
}

// 훅을 사용하지 않으므로 서버 컴포넌트로 두고, 양식은 서버 액션에 바로 연결합니다.
export default async function SignInPage({
  searchParams
}: PageProps<'/signin'>) {
  // Proxy 가 넘겨준 redirectTo(원래 가려던 경로)와 서버 액션이 넘겨준 error 코드
  const { redirectTo, error } = await searchParams
  const message = errorMessages[String(error)]

  return (
    <AuthCard
      title="운영 콘솔 로그인"
      description="가입한 계정으로 접속하세요.">
      <form
        action={signIn}
        className="space-y-5">
        <input
          type="hidden"
          name="redirectTo"
          value={String(redirectTo || '/')}
        />

        <label className="block space-y-1.5">
          <span className="text-muted text-xs font-semibold">이메일</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="ui-input w-full px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-muted text-xs font-semibold">비밀번호</span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="ui-input w-full px-3.5 py-2.5 text-sm"
          />
        </label>

        {message && (
          <p className="bg-brand/8 text-brand rounded-lg px-3 py-2 text-sm font-medium">
            {message}
          </p>
        )}

        <SubmitButton
          pendingText="로그인 중..."
          className="ui-btn-primary w-full py-2.5 text-sm">
          로그인
        </SubmitButton>
      </form>

      <p className="text-muted text-center text-xs">
        계정이 없다면{' '}
        <Link
          href="/signup"
          className="text-brand font-semibold">
          회원가입
        </Link>
      </p>
    </AuthCard>
  )
}
