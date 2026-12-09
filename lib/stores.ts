import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import type { Store, Summary, RegionSales, PieDatum, LinePoint } from '@/types'

// 캐시 함수 안에서는 쿠키 같은 요청 시점의 값을 읽을 수 없습니다.
// 그래서 인증은 페이지에서 확인하고(requireSession), 여기에는 식별자만 인수로 전달합니다.

// 매장 데이터를 바꾸면 이 태그로 캐시를 만료합니다. (serverActions/stores.ts)
export const STORES_TAG = 'stores'

const BASE_URL = process.env.API_BASE_URL

// 전체 매장 (목록, 지도, 대시보드 집계가 함께 사용)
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

// 대시보드: KPI 요약
export async function getSummary(): Promise<Summary> {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const totalSales = stores.reduce((acc, s) => acc + s.totalSales, 0)
  return {
    totalStores: stores.length,
    activeStores: stores.filter(s => s.status === '운영중').length,
    totalSales,
    avgSales: Math.round(totalSales / stores.length)
  }
}

// 대시보드: 지역별 매출 (매출이 큰 순서)
export async function getRegionSales(): Promise<RegionSales[]> {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const map = new Map<string, number>()
  for (const s of stores) {
    map.set(s.region, (map.get(s.region) || 0) + s.totalSales)
  }
  return [...map.entries()]
    .map(([region, total]) => ({ region, total }))
    .sort((a, b) => b.total - a.total)
}

// 대시보드: 지역별 매출 비중 (상위 6개 지역 + 나머지는 '기타')
export async function getRegionShare(): Promise<PieDatum[]> {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const regionSales = await getRegionSales()
  const top = regionSales
    .slice(0, 6)
    .map(r => ({ name: r.region, value: r.total }))
  const rest = regionSales.slice(6).reduce((acc, r) => acc + r.total, 0)
  return rest > 0 ? [...top, { name: '기타', value: rest }] : top
}

// 대시보드: 월별 전체 매출 추이
export async function getMonthlySales(): Promise<LinePoint[]> {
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
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => a.label.localeCompare(b.label))
}
