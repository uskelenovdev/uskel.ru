import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'
import { getRedirect } from './lib/cms/queries'
import { cleanPath, publicPath, canIndexSite } from './lib/seo/urls'
const intl = createMiddleware(routing)
export default async function proxy(request: NextRequest) {
  const url = new URL(request.url)
  const original = url.pathname
  const english = /^\/en(?:\/|$)/.test(original)
  const locale = english ? 'en' : 'ru'
  let path = cleanPath(original.replace(/^\/(en|ru)(?=\/|$)/, ''))
  const target = await getRedirect(path)
  if (target) path = cleanPath(target)
  const page = url.searchParams.get('page')
  if (page && /^[1-9]\d*$/.test(page) && Number(page) <= 10000) {
    path = path.replace(/\/page\/\d+$/, '')
    if (Number(page) > 1) path += `/page/${Number(page)}`
    url.searchParams.delete('page')
  }
  path = path.replace(/\/page\/1$/, '') || '/'
  url.pathname = publicPath(path, locale)
  if (
    process.env.DEPLOYMENT_ENV === 'production' &&
    ['uskel.ru', 'www.uskel.ru'].includes(url.hostname)
  ) {
    url.protocol = 'https:'
    url.hostname = 'uskel.ru'
    url.port = ''
  }
  if (
    url.pathname !== original ||
    url.search !== request.nextUrl.search ||
    url.origin !== request.nextUrl.origin
  )
    return NextResponse.redirect(url.href, 301)
  const response = intl(request)
  if (!canIndexSite()) response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  // Proxy never derives public canonical URLs from an arbitrary Host header.
  response.headers.set('X-Content-Type-Options', 'nosniff')
  return response
}
export const config = {
  matcher: ['/((?!api(?:/|$)|admin(?:/|$)|_next|_vercel|og(?:/|$)|.*\\..*).*)'],
}
