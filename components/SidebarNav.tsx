'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import NavIcon, { type IconName } from '@/components/ui/NavIcon'

const navItems: {
  href: string
  label: string
  code: string
  icon: IconName
}[] = [
  { href: '/', label: '대시보드', code: 'Overview', icon: 'grid' },
  { href: '/stores', label: '매장 목록', code: 'Directory', icon: 'list' },
  { href: '/map', label: '매장 지도', code: 'Field map', icon: 'pin' }
]

export default function SidebarNav() {
  const pathname = usePathname()

  // '/' 는 정확히 일치할 때만, 나머지는 하위 경로(/stores/1)까지 활성화합니다.
  function isActive(href: string) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href)
  }

  return (
    <nav className="flex flex-col gap-1 p-3">
      {navItems.map(item => (
        <Link
          key={item.href}
          href={item.href}
          className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
            isActive(item.href)
              ? 'bg-brand/8 text-brand'
              : 'text-muted hover:text-ink hover:bg-black/[0.04]'
          }`}>
          <NavIcon name={item.icon} />
          <span className="flex-1 text-sm font-semibold">{item.label}</span>
          <span className="font-display text-[10px] tracking-wide text-current/55">
            {item.code}
          </span>
        </Link>
      ))}
    </nav>
  )
}
