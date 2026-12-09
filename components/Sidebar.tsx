import { Suspense } from 'react'
import Logo from '@/components/ui/Logo'
import SidebarNav, { NavLinks } from '@/components/SidebarNav'

export default function Sidebar() {
  return (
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

      {/* usePathname 은 /stores/[storeId] 처럼 미리 알 수 없는 경로에서는 요청 전에 값을 알 수 없습니다.
          그동안에는 활성화 표시가 없는 메뉴를 먼저 출력합니다. */}
      <Suspense fallback={<NavLinks />}>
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
  )
}
