import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireSession } from '@/lib/auth'
import { getStore } from '@/lib/stores'
import { changeStoreStatus } from '@/serverActions/stores'
import Panel from '@/components/ui/Panel'
import StatusBadge from '@/components/ui/StatusBadge'
import SubmitButton from '@/components/ui/SubmitButton'
import StoreInfo from '@/components/stores/StoreInfo'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart'

// 매장 이름을 페이지 제목으로 사용합니다.
// getStore 는 캐시 함수라서, 아래 페이지 컴포넌트와 같은 요청을 중복해서 보내지 않습니다.
export async function generateMetadata({
  params
}: PageProps<'/stores/[storeId]'>): Promise<Metadata> {
  await requireSession()
  const { storeId } = await params
  const store = await getStore(storeId)
  return { title: store ? store.name : '매장을 찾을 수 없습니다' }
}

export default async function StoreDetailPage({
  params
}: PageProps<'/stores/[storeId]'>) {
  await requireSession()

  const { storeId } = await params // 동적 세그먼트
  const store = await getStore(storeId)
  if (!store) notFound()

  return (
    <div className="space-y-6">
      <header className="border-line flex flex-wrap items-end justify-between gap-4 border-b pb-5">
        <div>
          <Link
            href="/stores"
            className="ui-eyebrow text-muted hover:text-brand text-xs transition-colors">
            &larr; Directory
          </Link>
          <h1 className="font-display text-ink mt-2 flex flex-wrap items-center gap-3 text-2xl font-extrabold tracking-tight">
            {store.name}
            <StatusBadge status={store.status} />
          </h1>
          <p className="text-muted mt-1 text-sm">{store.address}</p>
        </div>
        <form action={changeStoreStatus}>
          <input
            type="hidden"
            name="storeId"
            value={store.id}
          />
          <input
            type="hidden"
            name="status"
            value={store.status === '운영중' ? '휴점' : '운영중'}
          />
          <SubmitButton
            pendingText="변경 중..."
            className="ui-btn-ghost px-4 py-2 text-sm">
            {store.status === '운영중' ? '휴점으로 전환' : '운영 재개'}
          </SubmitButton>
        </form>
      </header>

      <Panel title="기본 정보">
        <StoreInfo store={store} />
      </Panel>

      <Panel title="월별 매출 (만원)">
        <MonthlyLineChart data={store.monthlySales} />
      </Panel>
    </div>
  )
}
