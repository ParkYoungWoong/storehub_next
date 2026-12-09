import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SESSION } from '@/lib/auth'

// 로그인한 사용자가 접근하면 안 되는 경로
const guestOnlyRoutes = ['/signin', '/signup']

export default function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION)
  const { pathname, search } = request.nextUrl
  const isGuestOnly = guestOnlyRoutes.some(route => pathname.startsWith(route))

  // 운영 콘솔이라 로그인과 회원가입을 뺀 모든 경로에 인증이 필요합니다.
  // 세션이 없으면, 로그인 페이지로 이동!
  if (!hasSession && !isGuestOnly) {
    const url = new URL('/signin', request.url)
    url.searchParams.set('redirectTo', pathname + search) // 로그인 후 돌아올 경로
    return NextResponse.redirect(url)
  }

  // 이미 로그인했는데 로그인 페이지로 접근하면, 메인 페이지로 이동!
  if (hasSession && isGuestOnly) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|icon.svg).*)']
}
