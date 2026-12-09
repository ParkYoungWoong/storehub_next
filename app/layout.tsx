import type { Metadata, Viewport } from 'next'
import { QueryProvider } from '@/providers/query'
import { hanken } from '@/styles/fonts'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './globals.css'

export const metadata: Metadata = {
  title: {
    template: '%s | StoreHub', // 하위 경로의 제목 뒤에 사이트 이름을 붙입니다.
    default: 'StoreHub - 매장 운영 콘솔'
  },
  description: '전국 매장의 위치, 매출, 운영 현황을 확인하는 운영 콘솔'
}

export const viewport: Viewport = {
  themeColor: '#4f46e5'
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="ko"
      className={`${hanken.variable} h-full`}>
      <body className="h-full">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}
