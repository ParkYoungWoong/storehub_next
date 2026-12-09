'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import type { Store } from '@/types'

// Leaflet 은 불러오는 순간 브라우저의 window 를 읽기 때문에, 서버에서는 실행할 수 없습니다.
// ssr: false 로 브라우저에서만 불러오는데, 이 옵션은 클라이언트 컴포넌트에서만 쓸 수 있어서 파일을 나눴습니다.
const LeafletMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => <p>지도를 불러오는 중...</p>
})

export default function StoreMap() {
  const [bbox, setBbox] = useState('') // 지도에 보이는 영역 '서,남,동,북'

  // 보이는 영역이 바뀔 때마다 그 영역의 매장만 API로 가져옵니다.
  // 가져온 결과는 영역마다 캐시에 남아서, 똑같은 영역으로 돌아오면 요청 없이 바로 출력합니다.
  const { data: stores = [], isFetching } = useQuery({
    queryKey: ['stores', bbox],
    queryFn: async (): Promise<Store[]> => {
      const res = await fetch(`/api/stores?bbox=${bbox}`)
      if (!res.ok) throw new Error('매장을 가져오지 못했습니다.')
      return res.json()
    },
    enabled: bbox !== '', // 지도가 영역을 알려 주기 전에는 요청하지 않습니다.
    placeholderData: keepPreviousData // 새 영역을 가져오는 동안 이전 마커를 그대로 둡니다.
  })

  return (
    <div className="ui-card overflow-hidden p-0">
      <p className="text-muted border-line border-b px-4 py-2.5 text-sm">
        {isFetching
          ? '매장을 가져오는 중...'
          : `보이는 매장 ${stores.length}곳`}
      </p>
      <LeafletMap
        stores={stores}
        onMove={setBbox}
      />
    </div>
  )
}
