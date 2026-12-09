import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSession } from '@/lib/auth'
import { getStore } from '@/lib/stores'

// 매장 상세 API
// 예: /api/stores/1
export async function GET(
  request: NextRequest,
  context: RouteContext<'/api/stores/[storeId]'>
) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json(
      { message: '로그인이 필요합니다.' },
      { status: 401 }
    )
  }

  const { storeId } = await context.params // 동적 경로
  const store = await getStore(storeId)

  if (!store) {
    return NextResponse.json(
      { message: '존재하지 않는 매장입니다.' },
      { status: 404 }
    )
  }

  return NextResponse.json(store)
}
