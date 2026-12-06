export type ContentCollection = 'pages' | 'services' | 'cases' | 'posts'
export const contentCollections: ContentCollection[] = [
  'pages',
  'services',
  'cases',
  'posts',
]
export type Locale = 'ru' | 'en'
export function relationID(value: unknown): number | undefined {
  if (typeof value === 'number') return value
  if (typeof value === 'object' && value !== null && 'id' in value)
    return Number(value.id) || undefined
  return undefined
}
export function localizedPath(path: string, locale: string) {
  const match = path.match(/^([^?#]*)(.*)$/)!
  const clean = '/' + match[1].split('/').filter(Boolean).join('/')
  const localized = locale === 'en' ? `/en${clean === '/' ? '' : clean}` : clean
  return (localized === '/' ? '/' : localized + '/') + match[2]
}
export function safeHref(value: unknown): string {
  if (typeof value !== 'string') return '#'
  if (/^\/(?!\/)/.test(value) && !value.includes('\\')) return value
  if (/^(https?:\/\/|mailto:|tel:)/i.test(value)) return value
  return '#'
}

export function localizedHref(value: unknown, locale: Locale): string {
  const href = safeHref(value)
  const alreadyEnglish = /^\/en(?:\/|#|\?|$)/.test(href)
  return href.startsWith('/') && !alreadyEnglish
    ? localizedPath(href, locale)
    : href
}
