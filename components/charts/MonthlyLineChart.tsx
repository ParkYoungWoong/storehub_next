'use client'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import type { MonthlySale } from '@/types'

const axisTick = {
  style: { fontFamily: 'var(--font-display)' },
  fontSize: 12,
  fill: '#6b7280'
}
const tooltipStyle = {
  border: '1px solid #e7e9ee',
  borderRadius: 12,
  background: '#fff',
  boxShadow: '0 10px 28px rgba(16,24,40,0.12)',
  fontSize: 12,
  padding: '8px 12px'
}

// 대시보드(전체 매출)와 매장 상세(매장 하나의 매출)에서 함께 사용합니다.
// 차트를 그리는 코드는 Recharts 사용법이라 설명하지 않고 붙여 넣습니다.
export default function MonthlyLineChart({ data }: { data: MonthlySale[] }) {
  return (
    <ResponsiveContainer
      width="100%"
      height={300}>
      <LineChart
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
        <defs>
          <linearGradient
            id="brandLine"
            x1="0"
            y1="0"
            x2="1"
            y2="0">
            <stop
              offset="0%"
              stopColor="#4f46e5"
            />
            <stop
              offset="100%"
              stopColor="#7c6cf6"
            />
          </linearGradient>
        </defs>
        <CartesianGrid
          stroke="#eef1f5"
          vertical={false}
        />
        <XAxis
          dataKey="month"
          tick={axisTick}
          axisLine={{ stroke: '#e7e9ee' }}
          tickLine={false}
          tickFormatter={month => month.slice(2)}
        />
        <YAxis
          width={52}
          tick={axisTick}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => Number(v).toLocaleString()}
        />
        <Tooltip
          formatter={value => Number(value).toLocaleString()}
          contentStyle={tooltipStyle}
          labelStyle={{ color: '#17181a', fontWeight: 700, marginBottom: 2 }}
          itemStyle={{ color: '#3f444b' }}
          cursor={{ stroke: '#d8dce3', strokeWidth: 1 }}
        />
        <Line
          type="monotone"
          dataKey="amount"
          name="매출"
          stroke="url(#brandLine)"
          strokeWidth={3}
          dot={{ r: 3, fill: '#4f46e5', strokeWidth: 0 }}
          activeDot={{ r: 6, fill: '#fff', stroke: '#4f46e5', strokeWidth: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
