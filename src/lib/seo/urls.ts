import type { Locale } from '../cms/types'

export const SITE_ORIGIN = new URL(
  process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
).origin
export const canIndexSite = () =>
  process.env.SITE_INDEXING === 'true' &&
  process.env.DEPLOYMENT_ENV === 'production' &&
  SITE_ORIGIN === 'https://uskel.ru'
export const cleanPath = (path: string) =>
  '/' + path.split('?')[0].split('#')[0].split('/').filter(Boolean).join('/')
export const publicPath = (path: string, locale: Locale = 'ru') => {
  const base = cleanPath(path)
  const localized = locale === 'en' ? '/en' + (base === '/' ? '' : base) : base
  return localized === '/' ? '/' : localized + '/'
}
export const absoluteURL = (path: string, locale: Locale = 'ru') =>
  new URL(publicPath(path, locale), SITE_ORIGIN).href
export const paginatedPath = (path: string, page: number) =>
  page > 1 ? `${cleanPath(path)}/page/${page}` : cleanPath(path)
export function parsePagePath(path: string) {
  const base = cleanPath(path)
  const match = base.match(/^(.*)\/page\/([^/]+)$/)
  if (!match) return { base, page: 1, valid: !base.endsWith('/page') }
  const valid = /^[1-9]\d*$/.test(match[2]) && Number(match[2]) <= 10000
  return { base: match[1] || '/', page: valid ? Number(match[2]) : 1, valid }
}
export const xmlEscape = (value: unknown) =>
  String(value ?? '').replace(
    /[<>&"']/g,
    (c) =>
      ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&apos;',
      })[c]!,
  )
export const jsonLD = (value: unknown) =>
  JSON.stringify(value).replace(/</g, '\\u003c')
