'use server'
import { updateTag } from 'next/cache'
import { requireSession } from '@/lib/auth'
import { STORES_TAG } from '@/lib/stores'

// 매장의 운영 상태를 바꿉니다.
export async function changeStoreStatus(formData: FormData) {
  // 서버 액션은 누구나 호출할 수 있는 엔드포인트이므로, 여기서도 인증을 확인합니다.
  await requireSession()

  const storeId = String(formData.get('storeId'))
  const status = formData.get('status')
  if (status !== '운영중' && status !== '휴점') {
    throw new Error('잘못된 운영 상태입니다.')
  }

  const res = await fetch(
    `${process.env.API_BASE_URL}/stores/${encodeURIComponent(storeId)}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    }
  )
  if (!res.ok) throw new Error('매장의 운영 상태를 바꾸지 못했습니다.')

  // 매장 데이터로 만든 캐시(목록, 상세, 대시보드 집계)를 만료하고,
  // 지금 보고 있는 화면을 최신 데이터로 다시 그려서 응답합니다.
  updateTag(STORES_TAG)
}
