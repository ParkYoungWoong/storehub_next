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
import { compactWon, formatEok, formatManwon } from '@/lib/format'
import type { LinePoint } from '@/types'

interface Props {
  data: LinePoint[]
  color?: string
  unit?: 'eok' | 'manwon'
}

// 서버 컴포넌트는 함수를 Props로 넘길 수 없어서, 표시 단위만 문자열로 받습니다.
const formatters = {
  eok: formatEok,
  manwon: formatManwon
}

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

// 월별 추이 라인 차트 (대시보드 전체 추이 / 매장 상세 양쪽에서 재사용)
// color 미지정 시 브랜드 그래디언트 스트로크 사용
export default function MonthlyLineChart({
  data,
  color,
  unit = 'manwon'
}: Props) {
  const stroke = color || 'url(#brandLine)'
  const dotColor = color || '#4f46e5'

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
          dataKey="label"
          tick={axisTick}
          axisLine={{ stroke: '#e7e9ee' }}
          tickLine={false}
          tickFormatter={label => label.slice(2)}
        />
        <YAxis
          width={44}
          tick={axisTick}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => compactWon(Number(v))}
        />
        <Tooltip
          formatter={value => formatters[unit](Number(value))}
          contentStyle={tooltipStyle}
          labelStyle={{ color: '#17181a', fontWeight: 700, marginBottom: 2 }}
          itemStyle={{ color: '#3f444b' }}
          cursor={{ stroke: '#d8dce3', strokeWidth: 1 }}
        />
        <Line
          type="monotone"
          dataKey="value"
          name="매출"
          stroke={stroke}
          strokeWidth={3}
          dot={{ r: 3, fill: dotColor, strokeWidth: 0 }}
          activeDot={{ r: 6, fill: '#fff', stroke: dotColor, strokeWidth: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
