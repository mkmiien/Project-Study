import { i18nRouter } from 'next-i18n-router'
import type { NextRequest } from 'next/server'
import { i18n } from './i18n/i18n-config'

export function middleware(request: NextRequest) {
  return i18nRouter(request, i18n)
}

export const config = {
  matcher: '/((?!api|static|_next/image|favicon.ico|.*\\..*|_next).*)',
}
