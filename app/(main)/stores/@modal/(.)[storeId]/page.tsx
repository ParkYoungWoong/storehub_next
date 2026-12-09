import { notFound } from 'next/navigation'
import { requireSession } from '@/lib/auth'
import { getStore } from '@/lib/stores'
import Modal from '@/components/ui/Modal'
import StatusBadge from '@/components/ui/StatusBadge'
import StoreInfo from '@/components/stores/StoreInfo'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart'

// 목록에서 매장을 누르면 /stores/[storeId] 로 이동하는 대신, 이 페이지를 목록 위에 모달로 출력합니다. (경로 가로채기)
// 주소를 직접 입력하거나 새로고침하면 가로채지 않고, 원래의 상세 페이지를 출력합니다.
export default async function StoreModalPage({
  params
}: {
  params: Promise<{ storeId: string }>
}) {
  await requireSession()
  const { storeId } = await params
  const store = await getStore(storeId)
  if (!store) notFound()

  const monthly = store.monthlySales.map(m => ({
    label: m.month,
    value: m.amount
  }))

  return (
    <Modal>
      <div className="space-y-5">
        <header>
          <h2 className="font-display text-ink flex flex-wrap items-center gap-3 text-xl font-extrabold tracking-tight">
            {store.name}
            <StatusBadge status={store.status} />
          </h2>
          <p className="text-muted mt-1 text-sm">
            {store.region} / {store.address}
          </p>
        </header>

        <StoreInfo store={store} />

        <MonthlyLineChart
          data={monthly}
          color="#1565f5"
          unit="manwon"
        />

        {/* <Link> 로 이동하면 다시 가로채므로, 전체 페이지는 <a> 로 엽니다. */}
        <a
          href={`/stores/${store.id}`}
          className="ui-btn ui-btn-primary w-full py-2.5 text-sm">
          상세 페이지로 이동
        </a>
      </div>
    </Modal>
  )
}
