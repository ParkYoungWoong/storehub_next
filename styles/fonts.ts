import { Hanken_Grotesk } from 'next/font/google'

// 라틴 문자와 숫자에 쓰는 표시용 폰트. 빌드할 때 내려받아 자체 호스팅합니다.
export const hanken = Hanken_Grotesk({
  subsets: ['latin'], // 사용할 폰트 집합
  weight: ['400', '500', '600', '700', '800'], // 사용할 폰트 두께
  display: 'swap', // 폰트 다운로드 전까지 기본 폰트 표시
  variable: '--font-hanken' // 사용할 CSS 변수 이름
})
