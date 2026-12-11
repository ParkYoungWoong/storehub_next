import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Store } from '@/types'
import db from '@/db.json'

// 배포용 모의 API. Vercel 에서는 json-server 를 실행할 수 없어서, 배포한 사이트만 이 API 를 호출합니다.
// 로컬에서는 json-server 를 사용하며, 어느 쪽을 호출할지는 환경변수 API_BASE_URL 로 정합니다.
// 예: /api/mock/stores, /api/mock/stores/1

// 변경한 내용은 메모리에만 있으므로, 서버가 다시 시작되면 db.json 의 내용으로 돌아갑니다.
const stores = db.stores as Store[]

type Context = RouteContext<'/api/mock/stores/[[...storeId]]'>

async function findStore(context: Context) {
  const { storeId } = await context.params
  return stores.find(store => store.id === storeId?.[0])
}

const notFound = () => NextResponse.json({}, { status: 404 })

export async function GET(request: NextRequest, context: Context) {
  const { storeId } = await context.params
  if (!storeId) return NextResponse.json(stores)

  const store = await findStore(context)
  return store ? NextResponse.json(store) : notFound()
}

// 운영 상태만 바꿀 수 있습니다.
export async function PATCH(request: NextRequest, context: Context) {
  const store = await findStore(context)
  if (!store) return notFound()

  const { status } = await request.json()
  if (status !== '운영중' && status !== '휴점') {
    return NextResponse.json(
      { message: '잘못된 운영 상태입니다.' },
      { status: 400 }
    )
  }

  store.status = status
  return NextResponse.json(store)
}
