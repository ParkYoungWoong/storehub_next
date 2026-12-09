'use client'
import dynamic from 'next/dynamic'
import Loader from '@/components/ui/Loader'

// Leaflet 은 가져오는 순간 window 를 읽기 때문에, 서버에서는 렌더링할 수 없습니다.
// 'use client' 만으로는 부족합니다. 클라이언트 컴포넌트도 서버에서 한 번 렌더링하기 때문입니다.
// next/dynamic 의 ssr: false 로 브라우저에서만 불러오며, 이 옵션은 클라이언트 컴포넌트 안에서만 쓸 수 있습니다.

function MapLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Loader />
    </div>
  )
}

// 전국 매장 지도 (다중 마커)
export const StoreMap = dynamic(() => import('./StoreMap'), {
  ssr: false,
  loading: MapLoading
})

// 매장 상세 지도 (단일 마커)
export const SingleMarkerMap = dynamic(() => import('./SingleMarkerMap'), {
  ssr: false,
  loading: MapLoading
})
