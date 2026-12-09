import { Suspense } from 'react'
import type { Metadata } from 'next'
import { requireSession } from '@/lib/auth'
import { getSummary, getRegionSales, getMonthlySales } from '@/lib/stores'
import PageHeader from '@/components/ui/PageHeader'
import Panel from '@/components/ui/Panel'
import Loader from '@/components/ui/Loader'
import Logo from '@/components/ui/Logo'
import RegionBarChart from '@/components/charts/RegionBarChart'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart'

export const metadata: Metadata = {
  title: '대시보드'
}

// 영역마다 데이터를 따로 가져오는 비동기 서버 컴포넌트
async function Summary() {
  const summary = await getSummary()
  const cards = [
    {
      label: '전체 매장',
      code: 'All',
      value: `${summary.totalStores.toLocaleString()}곳`
    },
    {
      label: '운영중',
      code: 'Live',
      value: `${summary.activeStores.toLocaleString()}곳`
    },
    {
      label: '연 매출 합계',
      code: 'Gross',
      value: `${summary.totalSales.toLocaleString()}억원`
    },
    { label: '매장 평균', code: 'Avg', value: `${summary.avgSales}억원` }
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card, index) => {
        const hero = index === 2 // 연 매출 합계만 강조
        return (
          <div
            key={card.label}
            className={`ui-card ui-lift ui-rise relative overflow-hidden p-5 ${
              hero ? 'brand-gradient border-transparent text-white' : ''
            }`}
            style={{ animationDelay: `${index * 70}ms` }}>
            <div className="flex items-center justify-between">
              <p
                className={`text-sm font-medium ${hero ? 'text-white/85' : 'text-muted'}`}>
                {card.label}
              </p>
              <span
                className={`ui-eyebrow text-[10px] ${hero ? 'text-white/70' : 'text-brand'}`}>
                {card.code}
              </span>
            </div>
            <p
              className={`font-display mt-3 text-3xl font-extrabold tracking-tight tabular-nums ${
                hero ? 'text-white' : 'text-ink'
              }`}>
              {card.value}
            </p>
            {hero && (
              <Logo className="pointer-events-none absolute -right-4 -bottom-5 size-24 text-white opacity-20" />
            )}
          </div>
        )
      })}
    </div>
  )
}

async function RegionSales() {
  const data = await getRegionSales()
  return <RegionBarChart data={data} />
}

async function MonthlySales() {
  const data = await getMonthlySales()
  return <MonthlyLineChart data={data} />
}

function SummaryFallback() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {[0, 1, 2, 3].map(i => (
        <div
          key={i}
          className="ui-card h-[106px] animate-pulse"
        />
      ))}
    </div>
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

      <Suspense fallback={<SummaryFallback />}>
        <Summary />
      </Suspense>

      <Panel title="지역별 매출 (억원)">
        <Suspense fallback={<ChartFallback />}>
          <RegionSales />
        </Suspense>
      </Panel>

      <Panel title="월별 전체 매출 (억원)">
        <Suspense fallback={<ChartFallback />}>
          <MonthlySales />
        </Suspense>
      </Panel>
    </div>
  )
}
