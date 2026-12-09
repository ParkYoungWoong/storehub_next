import type { Store } from '@/types'
import { formatEok } from '@/lib/format'

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted text-xs font-medium">{label}</dt>
      <dd className="text-ink mt-1 text-sm font-semibold">{value}</dd>
    </div>
  )
}

// 매장 기본 정보. 상세 페이지와 모달이 함께 사용합니다.
export default function StoreInfo({ store }: { store: Store }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
      <Info
        label="매니저"
        value={store.manager}
      />
      <Info
        label="연락처"
        value={store.phone}
      />
      <Info
        label="개점일"
        value={store.openedAt}
      />
      <Info
        label="연 매출"
        value={formatEok(store.totalSales)}
      />
    </dl>
  )
}
