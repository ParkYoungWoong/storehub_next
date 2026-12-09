import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'

// 보호 영역 레이아웃: 사이드바 + 헤더 + 본문
// 레이아웃에서는 인증을 검사하지 않습니다. 검사는 각 페이지의 requireSession 이 맡습니다.
export default function MainLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="bg-canvas flex h-full">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="brand-ribbon shrink-0" />
        <Header />
        <main className="relative flex-1 overflow-auto p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
