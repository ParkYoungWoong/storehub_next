import type { Metadata } from 'next'
import { requireSession } from '@/lib/auth'
import { getStores } from '@/lib/stores'
import PageHeader from '@/components/ui/PageHeader'
import { StoreMap } from '@/components/maps'

export const metadata: Metadata = {
  title: '매장 지도'
}

export default async function MapPage() {
  await requireSession()
  const stores = await getStores()

  return (
    <div className="flex h-full flex-col space-y-5">
      <PageHeader
        eyebrow="Field map"
        title="매장 지도"
        description={`전국 ${stores.length}개 매장 / 마커를 클릭하면 상세로 이동합니다`}
      />
      <div className="ui-card flex-1 overflow-hidden p-0">
        <StoreMap stores={stores} />
      </div>
    </div>
  )
}
