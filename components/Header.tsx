import { Suspense } from 'react'
import { getSession } from '@/lib/auth'
import { signOut } from '@/serverActions/auth'

// 세션(쿠키)을 읽는 부분은 요청마다 달라지므로, <Suspense> 안쪽에서 따로 출력합니다.
// 여기서는 화면 표시용으로만 읽고, 접근 차단은 Proxy 와 각 페이지의 requireSession 이 맡습니다.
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

export default function Header() {
  return (
    <header className="border-line bg-surface flex h-16 items-center justify-between border-b px-6">
      <div className="flex items-center gap-2.5">
        <span className="relative flex size-2">
          <span className="bg-green absolute inline-flex size-full animate-ping rounded-full opacity-60" />
          <span className="bg-green relative inline-flex size-2 rounded-full" />
        </span>
        <span className="ui-eyebrow text-muted text-xs">Store Operations</span>
      </div>
      <div className="flex items-center gap-4">
        <Suspense fallback={null}>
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
  )
}
