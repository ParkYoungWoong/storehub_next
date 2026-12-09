import Logo from '@/components/ui/Logo'

interface AuthCardProps {
  title: string
  description: string
  children: React.ReactNode
}

// 로그인과 회원가입이 함께 쓰는 카드 모양
export default function AuthCard({
  title,
  description,
  children
}: AuthCardProps) {
  return (
    <div className="relative flex min-h-full items-center justify-center overflow-hidden p-4">
      {/* 브랜드 분위기: 우상단 그래디언트 워시 */}
      <div className="brand-gradient pointer-events-none absolute -top-32 -right-32 size-96 rounded-full opacity-10 blur-3xl" />
      <div className="bg-blue pointer-events-none absolute -bottom-40 -left-24 size-80 rounded-full opacity-[0.06] blur-3xl" />

      <div className="ui-card ui-rise relative w-full max-w-sm overflow-hidden">
        <div className="brand-gradient px-8 py-7 text-white">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-white/95">
              <Logo className="text-brand size-7" />
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight">
              StoreHub
            </span>
          </div>
          <p className="mt-3 text-sm font-medium text-white/90">
            전국 매장 운영 대시보드
          </p>
        </div>

        <div className="space-y-5 p-8">
          <div>
            <p className="text-ink text-base font-bold">{title}</p>
            <p className="text-muted mt-0.5 text-sm">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
