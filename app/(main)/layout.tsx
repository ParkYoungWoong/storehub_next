import { Suspense } from 'react'
import { getSession } from '@/lib/auth'
import { signOut } from '@/serverActions/auth'
import Logo from '@/components/ui/Logo'
import SidebarNav from '@/components/SidebarNav'

// 세션(쿠키)을 읽는 부분은 요청마다 달라지므로, <Suspense> 안쪽에서 따로 출력합니다.
async function CurrentUser() {
  const session = await getSession()
  if (!session) return null

  return (
    <div className="text-right leading-tight">
      <p className="text-ink text-sm font-semibold">{session.user.name}</p>
      <p className="text-muted text-[11px]">{session.user.email}</p>
    </div>
  )
}

// 로그인한 뒤에 보는 화면들의 공통 레이아웃
export default function MainLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="bg-canvas flex h-full">
      <aside className="border-line bg-surface flex w-64 flex-col border-r">
        <div className="flex h-[68px] items-center gap-3 px-5">
          <Logo className="text-brand size-8 shrink-0" />
          <div className="leading-none">
            <p className="font-display text-ink text-base font-extrabold tracking-tight">
              StoreHub
            </p>
            <p className="text-muted mt-1 text-[11px] font-medium">운영 콘솔</p>
          </div>
        </div>
        <div className="bg-line mx-5 h-px" />
        {/* usePathname 은 /stores/[storeId] 처럼 미리 알 수 없는 경로에서는 요청이 와야 값을 알 수 있습니다. */}
        <Suspense>
          <SidebarNav />
        </Suspense>
        <div className="mt-auto p-4">
          <div className="border-line bg-canvas rounded-xl border px-4 py-3">
            <p className="text-muted text-[11px] leading-relaxed">
              <span className="text-ink font-semibold">StoreHub</span> 매장 운영
              대시보드
              <br />
              학습용 예제 프로젝트
            </p>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="brand-ribbon shrink-0" />
        <header className="border-line bg-surface flex h-16 items-center justify-between border-b px-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="bg-green absolute inline-flex size-full animate-ping rounded-full opacity-60" />
              <span className="bg-green relative inline-flex size-2 rounded-full" />
            </span>
            <span className="ui-eyebrow text-muted text-xs">
              Store Operations
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Suspense>
              <CurrentUser />
            </Suspense>
            <form action={signOut}>
              <button
                type="submit"
                className="ui-btn ui-btn-ghost px-4 py-2 text-sm">
                로그아웃
              </button>
            </form>
          </div>
        </header>
        <main className="relative flex-1 overflow-auto p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
