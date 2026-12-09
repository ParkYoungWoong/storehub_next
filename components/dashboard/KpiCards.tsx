import { getSummary } from '@/lib/stores'
import { formatEok } from '@/lib/format'
import Logo from '@/components/ui/Logo'

function KpiCard({
  label,
  value,
  code,
  hero = false,
  index = 0
}: {
  label: string
  value: string
  code: string
  hero?: boolean
  index?: number
}) {
  return (
    <div
      className={`ui-card ui-lift ui-rise relative overflow-hidden p-5 ${
        hero ? 'brand-gradient border-transparent text-white' : ''
      }`}
      style={{ animationDelay: `${index * 70}ms` }}>
      <div className="flex items-center justify-between">
        <p
          className={`text-sm font-medium ${hero ? 'text-white/85' : 'text-muted'}`}>
          {label}
        </p>
        <span
          className={`ui-eyebrow text-[10px] ${hero ? 'text-white/70' : 'text-brand'}`}>
          {code}
        </span>
      </div>
      <p
        className={`font-display mt-3 text-3xl font-extrabold tracking-tight tabular-nums ${
          hero ? 'text-white' : 'text-ink'
        }`}>
        {value}
      </p>
      {hero && (
        <Logo className="pointer-events-none absolute -right-4 -bottom-5 size-24 text-white opacity-20" />
      )}
    </div>
  )
}

// 데이터를 직접 가져오는 비동기 서버 컴포넌트.
// 페이지에서 <Suspense> 로 감싸면, 준비되는 대로 따로 출력됩니다.
export default async function KpiCards() {
  const summary = await getSummary()
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <KpiCard
        label="전체 매장"
        value={`${summary.totalStores}곳`}
        code="All"
        index={0}
      />
      <KpiCard
        label="운영중"
        value={`${summary.activeStores}곳`}
        code="Live"
        index={1}
      />
      <KpiCard
        label="연 매출 합계"
        value={formatEok(summary.totalSales)}
        code="Gross"
        hero
        index={2}
      />
      <KpiCard
        label="매장 평균"
        value={formatEok(summary.avgSales)}
        code="Avg"
        index={3}
      />
    </div>
  )
}

// KPI 카드가 준비되기 전에 같은 크기로 자리를 잡아 둡니다.
export function KpiCardsFallback() {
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
