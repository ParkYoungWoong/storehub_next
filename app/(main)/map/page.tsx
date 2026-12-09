import type { Metadata } from 'next'
import { requireSession } from '@/lib/auth'
import PageHeader from '@/components/ui/PageHeader'
import StoreMap from '@/components/maps/StoreMap'

export const metadata: Metadata = {
  title: '매장 지도'
}

export default async function MapPage() {
  await requireSession()

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Field map"
        title="매장 지도"
        description="지도를 움직이면 보이는 영역의 매장만 가져옵니다 / 마커를 누르면 상세로 이동합니다"
      />
      <StoreMap />
    </div>
  )
}
