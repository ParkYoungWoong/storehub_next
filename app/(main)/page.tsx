import { Suspense } from 'react'
import type { Metadata } from 'next'
import { requireSession } from '@/lib/auth'
import { getRegionSales, getRegionShare, getMonthlySales } from '@/lib/stores'
import PageHeader from '@/components/ui/PageHeader'
import Panel from '@/components/ui/Panel'
import Loader from '@/components/ui/Loader'
import KpiCards, { KpiCardsFallback } from '@/components/dashboard/KpiCards'
import RegionBarChart from '@/components/charts/RegionBarChart'
import RegionPieChart from '@/components/charts/RegionPieChart'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart'

export const metadata: Metadata = {
  title: '대시보드'
}

// 차트마다 데이터를 따로 가져오는 비동기 서버 컴포넌트.
// 차트(Recharts)는 클라이언트 컴포넌트이고, 서버에서 가져온 데이터를 Props 로 받습니다.
async function RegionSales() {
  const data = await getRegionSales()
  return <RegionBarChart data={data} />
}

async function RegionShare() {
  const data = await getRegionShare()
  return <RegionPieChart data={data} />
}

async function MonthlySales() {
  const data = await getMonthlySales()
  return (
    <MonthlyLineChart
      data={data}
      unit="eok"
    />
  )
}

function ChartFallback() {
  return (
    <div className="flex h-[300px] items-center justify-center">
      <Loader />
    </div>
  )
}

export default async function DashboardPage() {
  await requireSession()

  // 각 영역은 준비되는 대로 따로 출력됩니다. (스트리밍)
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="대시보드"
        description="전국 매장 운영 현황을 한눈에 확인하세요."
      />

      <Suspense fallback={<KpiCardsFallback />}>
        <KpiCards />
      </Suspense>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="지역별 매출">
          <Suspense fallback={<ChartFallback />}>
            <RegionSales />
          </Suspense>
        </Panel>
        <Panel title="지역별 매출 비중">
          <Suspense fallback={<ChartFallback />}>
            <RegionShare />
          </Suspense>
        </Panel>
        <Panel
          title="월별 전체 매출 추이"
          className="lg:col-span-2">
          <Suspense fallback={<ChartFallback />}>
            <MonthlySales />
          </Suspense>
        </Panel>
      </div>
    </div>
  )
}
