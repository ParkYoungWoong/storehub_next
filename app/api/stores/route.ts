import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSession } from '@/lib/auth'
import { getStores } from '@/lib/stores'

// 매장 목록 API. 지도(components/maps/StoreMap.tsx)가 브라우저에서 호출합니다.
// 예: /api/stores, /api/stores?region=서울, /api/stores?bbox=126.9,37.5,127.1,37.6
export async function GET(request: NextRequest) {
  // Proxy 의 matcher 가 /api 를 제외하므로, 라우트 핸들러에서 직접 인증을 확인합니다.
  const session = await getSession()
  if (!session) {
    return NextResponse.json(
      { message: '로그인이 필요합니다.' },
      { status: 401 }
    )
  }

  const searchParams = request.nextUrl.searchParams // 쿼리스트링
  const region = searchParams.get('region')
  const bbox = searchParams.get('bbox') // 지도에 보이는 영역 '서,남,동,북'

  let stores = await getStores()
  if (region) {
    stores = stores.filter(store => store.region === region)
  }
  if (bbox) {
    const [west, south, east, north] = bbox.split(',').map(Number)
    stores = stores.filter(
      store =>
        store.lng >= west &&
        store.lng <= east &&
        store.lat >= south &&
        store.lat <= north
    )
  }

  return NextResponse.json(stores)
}
