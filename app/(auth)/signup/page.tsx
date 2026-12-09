import type { Metadata } from 'next'
import Link from 'next/link'
import { signUp } from '@/serverActions/auth'
import AuthCard from '@/components/AuthCard'
import SubmitButton from '@/components/ui/SubmitButton'

export const metadata: Metadata = {
  title: '회원가입'
}

const errorMessages: Record<string, string> = {
  invalid: '입력한 내용을 확인해주세요.',
  exists: '이미 가입된 이메일입니다.',
  apikey:
    'API Key가 없거나 만료되었습니다. .env 파일의 AUTH_API_KEY를 확인해주세요.'
}

export default async function SignUpPage({
  searchParams
}: PageProps<'/signup'>) {
  const { error } = await searchParams
  const message = errorMessages[String(error)]

  return (
    <AuthCard
      title="운영 콘솔 회원가입"
      description="계정은 API Key마다 따로 관리됩니다.">
      <form
        action={signUp}
        className="space-y-5">
        <label className="block space-y-1.5">
          <span className="text-muted text-xs font-semibold">이름</span>
          <input
            name="name"
            required
            minLength={2}
            maxLength={12}
            placeholder="2~12자"
            autoComplete="name"
            className="ui-input w-full px-3.5 py-2.5 text-sm"
          />
        </label>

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
            minLength={8}
            maxLength={20}
            placeholder="8~20자"
            autoComplete="new-password"
            className="ui-input w-full px-3.5 py-2.5 text-sm"
          />
        </label>

        {message && (
          <p className="bg-brand/8 text-brand rounded-lg px-3 py-2 text-sm font-medium">
            {message}
          </p>
        )}

        <SubmitButton
          pendingText="가입 중..."
          className="ui-btn-primary w-full py-2.5 text-sm">
          회원가입
        </SubmitButton>
      </form>

      <p className="text-muted text-center text-xs">
        이미 계정이 있다면{' '}
        <Link
          href="/signin"
          className="text-brand font-semibold">
          로그인
        </Link>
      </p>
    </AuthCard>
  )
}
