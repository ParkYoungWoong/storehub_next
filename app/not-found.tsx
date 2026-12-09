import Link from 'next/link'
import Logo from '@/components/ui/Logo'

export default function NotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 p-4 text-center">
      <Logo className="text-brand size-12" />
      <p className="brand-gradient-text font-display text-7xl font-extrabold tracking-tight">
        404
      </p>
      <p className="text-muted text-sm">페이지를 찾을 수 없습니다.</p>
      <Link
        href="/"
        className="ui-btn ui-btn-primary px-5 py-2.5 text-sm">
        대시보드로 돌아가기
      </Link>
    </div>
  )
}
