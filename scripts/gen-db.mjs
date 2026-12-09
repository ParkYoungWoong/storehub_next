// db.json 생성기 (json-server 용 가짜 데이터)
// 실행: npm run gen:db  -> db.json 갱신
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

// 지역 메타: 전화 지역번호
const areaCode = {
  서울: '02',
  부산: '051',
  인천: '032',
  경기: '031',
  대구: '053',
  대전: '042',
  광주: '062',
  울산: '052',
  강원: '033',
  제주: '064',
  세종: '044',
  충북: '043',
  충남: '041',
  전북: '063',
  전남: '061',
  경북: '054',
  경남: '055'
}

const managers = [
  '김본사',
  '이지점',
  '박매니저',
  '최운영',
  '정관리',
  '한매장',
  '오영업',
  '서총괄',
  '윤점장',
  '장책임',
  '임수석',
  '강주임',
  '조선임',
  '신부장',
  '권차장',
  '황과장'
]

// 매장 시드: [매장명, 지역, 주소, 위도, 경도]
// 1~41번은 처음 만든 매장이고, 42번부터는 시군구 경계(통계청 2018) 안쪽의 좌표로 만든 가짜 매장입니다.
const seeds = JSON.parse(
  readFileSync(join(__dirname, 'store-seeds.json'), 'utf-8')
)

// 결정적 의사난수 (LCG) - 재생성해도 같은 데이터
function makeRng(seed) {
  let s = (seed * 2654435761) >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 0xffffffff
  }
}

// 최근 12개월 (2025-07 ~ 2026-06)
function recentMonths() {
  const months = []
  let year = 2025
  let month = 7
  for (let i = 0; i < 12; i++) {
    months.push(`${year}-${String(month).padStart(2, '0')}`)
    month += 1
    if (month > 12) {
      month = 1
      year += 1
    }
  }
  return months
}

const months = recentMonths()

const stores = seeds.map(([name, region, address, lat, lng], i) => {
  const id = i + 1
  const rng = makeRng(id)
  const base = 2200 + Math.floor(rng() * 4000) // 매장별 기본 월매출 규모(만원)
  const status = id % 17 === 0 ? '휴점' : '운영중'
  const monthlySales = months.map((month, m) => {
    const seasonal = 1 + 0.15 * Math.sin((m / 12) * Math.PI * 2)
    const noise = 0.85 + rng() * 0.3
    const factor = status === '휴점' && m >= 10 ? 0.2 : 1 // 최근 휴점은 매출 급감
    const amount = Math.round((base * seasonal * noise * factor) / 10) * 10
    return { month, amount }
  })
  const totalSales = monthlySales.reduce((acc, s) => acc + s.amount, 0)
  const openedYear = 2018 + (id % 6)
  const openedMonth = String(((id * 7) % 12) + 1).padStart(2, '0')
  return {
    id: String(id), // json-server 는 id 를 문자열로 다룹니다.
    name,
    region,
    address,
    lat,
    lng,
    manager: managers[i % managers.length],
    phone: `${areaCode[region]}-${300 + (id % 600)}-${String(1000 + ((id * 37) % 9000)).padStart(4, '0')}`,
    status,
    openedAt: `${openedYear}-${openedMonth}-01`,
    monthlySales,
    totalSales
  }
})

// 대시보드 집계는 db.json 에 넣지 않고, Next.js 서버가 매장 목록으로 계산합니다. (lib/stores.ts)
const db = { stores }
writeFileSync(
  join(__dirname, '..', 'db.json'),
  JSON.stringify(db, null, 2) + '\n',
  'utf-8'
)
console.log(
  `db.json 생성 완료: ${stores.length}개 매장(각 ${months.length}개월)`
)
