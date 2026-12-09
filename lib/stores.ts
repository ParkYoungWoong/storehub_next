import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import type { Store } from '@/types'

// 캐시 함수 안에서는 쿠키 같은 요청 시점의 값을 읽을 수 없습니다.
// 그래서 인증은 페이지에서 확인하고(requireSession), 여기에는 식별자만 인수로 전달합니다.

// 매장 데이터를 바꾸면 이 태그로 캐시를 만료합니다. (serverActions/stores.ts)
export const STORES_TAG = 'stores'

const BASE_URL = process.env.API_BASE_URL

// 전체 매장
export async function getStores(): Promise<Store[]> {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const res = await fetch(`${BASE_URL}/stores`)
  if (!res.ok) throw new Error('매장 목록을 가져오지 못했습니다.')
  return res.json()
}

// 매장 하나. 없는 매장이면 null을 반환합니다.
export async function getStore(storeId: string): Promise<Store | null> {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const res = await fetch(`${BASE_URL}/stores/${storeId}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error('매장 정보를 가져오지 못했습니다.')
  return res.json()
}

// 대시보드의 금액은 모두 억원 단위입니다. (매장 데이터의 매출은 만원 단위)

// 대시보드: 요약 숫자
export async function getSummary() {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const totalSales = stores.reduce((acc, s) => acc + s.totalSales, 0)
  return {
    totalStores: stores.length,
    activeStores: stores.filter(s => s.status === '운영중').length,
    totalSales: Math.round(totalSales / 10000),
    avgSales: Math.round(totalSales / stores.length / 1000) / 10 // 소수 첫째 자리까지
  }
}

// 대시보드: 지역별 매출 (매출이 큰 순서)
export async function getRegionSales() {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const map = new Map<string, number>()
  for (const s of stores) {
    map.set(s.region, (map.get(s.region) || 0) + s.totalSales)
  }
  return [...map.entries()]
    .map(([region, total]) => ({ region, total: Math.round(total / 10000) }))
    .sort((a, b) => b.total - a.total)
}

// 대시보드: 월별 전체 매출
export async function getMonthlySales() {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const map = new Map<string, number>()
  for (const s of stores) {
    for (const m of s.monthlySales) {
      map.set(m.month, (map.get(m.month) || 0) + m.amount)
    }
  }
  return [...map.entries()]
    .map(([month, amount]) => ({ month, amount: Math.round(amount / 10000) }))
    .sort((a, b) => a.month.localeCompare(b.month))
}
