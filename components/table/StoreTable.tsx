'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
  type SortingState
} from '@tanstack/react-table'
import type { Store } from '@/types'
import { formatEok } from '@/lib/format'
import StatusBadge from '@/components/ui/StatusBadge'

const columnHelper = createColumnHelper<Store>()

const columns = [
  columnHelper.accessor('name', { header: '매장명' }),
  columnHelper.accessor('region', { header: '지역' }),
  columnHelper.accessor('manager', { header: '매니저' }),
  columnHelper.accessor('status', {
    header: '상태',
    cell: info => <StatusBadge status={info.getValue()} />
  }),
  columnHelper.accessor('totalSales', {
    header: '연 매출',
    cell: info => (
      <span className="font-display text-ink font-semibold tabular-nums">
        {formatEok(info.getValue())}
      </span>
    )
  })
]

interface StoreTableProps {
  data: Store[]
  initialQuery: string // 페이지(서버)가 URL 의 ?q= 에서 읽어 전달한 검색어
}

export default function StoreTable({ data, initialQuery }: StoreTableProps) {
  const router = useRouter()
  const [query, setQuery] = useState(initialQuery)
  const [sorting, setSorting] = useState<SortingState>([])

  // 동작에는 문제가 없지만 React Compiler에서는 TanStack Table이 반환하는 함수를 메모이제이션 할 수 없어서, 린트 규칙을 비활성화!
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter: query },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } }
  })

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value
    setQuery(value)
    table.setPageIndex(0) // 검색 시 첫 페이지로

    // 검색어를 URL 쿼리스트링(?q=)에 반영 -> 새로고침/공유에도 유지
    // 이미 받은 목록을 브라우저에서 걸러내므로, 서버에 다시 요청하지 않고 주소만 바꿉니다.
    const params = new URLSearchParams(window.location.search)
    if (value) params.set('q', value)
    else params.delete('q')
    const search = params.toString()
    window.history.replaceState(
      null,
      '',
      search ? `?${search}` : window.location.pathname
    )
  }

  const { pageIndex, pageSize } = table.getState().pagination
  const filteredCount = table.getFilteredRowModel().rows.length

  return (
    <div className="space-y-4">
      <div className="relative w-80 max-w-full">
        <svg
          className="text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round">
          <circle
            cx="11"
            cy="11"
            r="7"
          />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          value={query}
          onChange={handleChange}
          placeholder="매장명 / 지역 / 매니저 검색"
          className="ui-input w-full py-2.5 pr-3 pl-9 text-sm"
        />
      </div>

      <div className="ui-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead className="border-line bg-canvas border-b">
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map(header => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="text-muted hover:text-ink cursor-pointer px-4 py-3 text-left text-xs font-semibold whitespace-nowrap transition-colors select-none">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    <span className="text-brand">
                      {{ asc: ' \u2191', desc: ' \u2193' }[
                        header.column.getIsSorted() as string
                      ] || ''}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-line divide-y">
            {table.getRowModel().rows.map(row => (
              <tr
                key={row.id}
                onClick={() => router.push(`/stores/${row.original.id}`)}
                className="hover:bg-brand/[0.035] cursor-pointer transition-colors">
                {row.getVisibleCells().map(cell => (
                  <td
                    key={cell.id}
                    className="px-4 py-3 text-[#3f444b]">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-muted px-4 py-12 text-center">
                  검색 결과가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="text-muted flex items-center justify-between text-sm">
        <span className="font-display tabular-nums">
          {filteredCount === 0
            ? '0 / 0'
            : `${pageIndex * pageSize + 1}-${Math.min(
                (pageIndex + 1) * pageSize,
                filteredCount
              )} / ${filteredCount}`}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="ui-btn ui-btn-ghost px-3 py-1.5 text-sm">
            이전
          </button>
          <span className="font-display text-ink px-1 text-sm font-semibold tabular-nums">
            {pageIndex + 1} / {table.getPageCount()}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="ui-btn ui-btn-ghost px-3 py-1.5 text-sm">
            다음
          </button>
        </div>
      </div>
    </div>
  )
}
