import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSession } from '@/lib/auth'
import { getStores } from '@/lib/stores'

// 매장 목록 API. 화면이 아니라 JSON 이 필요한 곳(다른 서비스, 스크립트 등)에서 사용합니다.
// 예: /api/stores, /api/stores?region=서울
export async function GET(request: NextRequest) {
  // Proxy 의 matcher 가 /api 를 제외하므로, 라우트 핸들러에서 직접 인증을 확인합니다.
  const session = await getSession()
  if (!session) {
    return NextResponse.json(
      { message: '로그인이 필요합니다.' },
      { status: 401 }
    )
  }

  const region = request.nextUrl.searchParams.get('region') // 쿼리스트링
  const stores = await getStores()
  return NextResponse.json(
    region ? stores.filter(store => store.region === region) : stores
  )
}
