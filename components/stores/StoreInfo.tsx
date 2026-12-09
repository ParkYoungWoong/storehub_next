import type { Store } from '@/types'

// 매장 기본 정보. 상세 페이지와 모달이 함께 사용합니다.
export default function StoreInfo({ store }: { store: Store }) {
  const items = [
    { label: '매니저', value: store.manager },
    { label: '연락처', value: store.phone },
    { label: '개점일', value: store.openedAt },
    { label: '연 매출', value: `${store.totalSales.toLocaleString()}만원` }
  ]

  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
      {items.map(item => (
        <div key={item.label}>
          <dt className="text-muted text-xs font-medium">{item.label}</dt>
          <dd className="text-ink mt-1 text-sm font-semibold">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
