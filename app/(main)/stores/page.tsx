import type { Metadata } from 'next'
import Link from 'next/link'
import Form from 'next/form'
import { requireSession } from '@/lib/auth'
import { getStores } from '@/lib/stores'
import PageHeader from '@/components/ui/PageHeader'
import StatusBadge from '@/components/ui/StatusBadge'

export const metadata: Metadata = {
  title: '매장 목록'
}

const PAGE_SIZE = 20 // 한 페이지에 보여 줄 매장 수

export default async function StoresPage({
  searchParams
}: PageProps<'/stores'>) {
  await requireSession()

  // 주소의 쿼리스트링에서 검색어(q)와 페이지 번호(page)를 읽습니다. 예: /stores?q=부산&page=2
  const { q, page } = await searchParams
  const query = typeof q === 'string' ? q : ''

  // 검색과 페이지 나누기를 서버에서 끝내고, 한 페이지의 매장만 화면에 보냅니다.
  const stores = await getStores()
  const filtered = query
    ? stores.filter(
        store => store.name.includes(query) || store.address.includes(query)
      )
    : stores
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(Math.max(Number(page) || 1, 1), totalPages) // 잘못된 번호는 1 이나 마지막 페이지로
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  // 현재 페이지 주변의 번호를 최대 10개까지 보여 줍니다.
  const start = Math.max(1, Math.min(current - 4, totalPages - 9))
  const numbers = Array.from(
    { length: Math.min(10, totalPages) },
    (_, i) => start + i
  )

  // 검색어는 그대로 두고 페이지 번호만 바꾼 주소
  function pageHref(n: number) {
    return query
      ? `/stores?q=${encodeURIComponent(query)}&page=${n}`
      : `/stores?page=${n}`
  }

  const pageLink =
    'font-display rounded-lg px-3 py-1.5 text-sm tabular-nums transition-colors'

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Directory"
        title="매장 목록"
        description={`${filtered.length.toLocaleString()}개 매장 / 매장 이름을 누르면 상세 정보가 열립니다`}
      />

      {/* 제출하면 입력값이 쿼리스트링이 되어 /stores?q=입력값 으로 이동합니다. */}
      <Form
        action="/stores"
        className="flex w-96 max-w-full gap-2">
        <input
          key={query}
          name="q"
          defaultValue={query}
          placeholder="매장명 또는 주소"
          className="ui-input flex-1 px-3 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="ui-btn ui-btn-primary px-4 py-2.5 text-sm">
          검색
        </button>
      </Form>

      <div className="ui-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead className="border-line bg-canvas border-b">
            <tr>
              {['매장명', '지역', '매니저', '상태', '연 매출'].map(label => (
                <th
                  key={label}
                  className="text-muted px-4 py-3 text-left text-xs font-semibold whitespace-nowrap">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-line divide-y">
            {rows.map(store => (
              <tr
                key={store.id}
                className="hover:bg-brand/[0.035] transition-colors">
                <td className="px-4 py-3">
                  <Link
                    href={`/stores/${store.id}`}
                    className="text-ink hover:text-brand font-semibold">
                    {store.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-[#3f444b]">{store.region}</td>
                <td className="px-4 py-3 text-[#3f444b]">{store.manager}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={store.status} />
                </td>
                <td className="font-display px-4 py-3 text-[#3f444b] tabular-nums">
                  {store.totalSales.toLocaleString()}만원
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-muted px-4 py-12 text-center">
                  검색 결과가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <nav className="text-muted flex items-center justify-between text-sm">
        <span className="font-display tabular-nums">
          {current} / {totalPages} 페이지
        </span>
        <div className="flex items-center gap-1">
          {current > 1 && (
            <Link
              href={pageHref(current - 1)}
              className={`${pageLink} hover:text-ink`}>
              이전
            </Link>
          )}
          {numbers.map(n =>
            n === current ? (
              <strong
                key={n}
                className={`${pageLink} bg-brand text-white`}>
                {n}
              </strong>
            ) : (
              <Link
                key={n}
                href={pageHref(n)}
                className={`${pageLink} hover:text-ink hover:bg-black/[0.04]`}>
                {n}
              </Link>
            )
          )}
          {current < totalPages && (
            <Link
              href={pageHref(current + 1)}
              className={`${pageLink} hover:text-ink`}>
              다음
            </Link>
          )}
        </div>
      </nav>
    </div>
  )
}
