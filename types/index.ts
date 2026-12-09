// 매장 도메인 공유 타입

export interface MonthlySale {
  month: string // 'YYYY-MM'
  amount: number // 매출 (단위: 만원)
}

export type StoreStatus = '운영중' | '휴점'

export interface Store {
  id: string // json-server 는 id 를 문자열로 다룹니다.
  name: string
  region: string // 시/도
  address: string
  lat: number
  lng: number
  manager: string
  phone: string
  status: StoreStatus
  openedAt: string // 'YYYY-MM-DD'
  monthlySales: MonthlySale[]
  totalSales: number // 12개월 매출 합계
}

// 대시보드 집계: 매장 목록으로 서버에서 계산합니다. (lib/stores.ts)
export interface Summary {
  totalStores: number
  activeStores: number
  totalSales: number
  avgSales: number
}
export interface RegionSales {
  region: string
  total: number
}
export interface PieDatum {
  name: string
  value: number
}
export interface LinePoint {
  label: string // 'YYYY-MM'
  value: number
}
