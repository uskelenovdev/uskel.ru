import type { Metadata } from 'next'
import config from '@payload-config'
import { getPayload } from 'payload'
import { relationID, type Locale } from '../cms/types'
import { getInventory } from './inventory'
import {
  absoluteURL,
  canIndexSite,
  cleanPath,
  paginatedPath,
  SITE_ORIGIN,
} from './urls'
import { ready, type Entry } from './content'

export interface Crumb {
  title: string
  path: string
}
export async function breadcrumbs(
  path: string,
  locale: Locale,
  title: string,
): Promise<Crumb[]> {
  const { entries, rows } = await getInventory(locale)
  const clean = cleanPath(path)
  const result: Crumb[] = [
    { title: locale === 'ru' ? 'Главная' : 'Home', path: '/' },
  ]
  const parts = clean.split('/').filter(Boolean)
  for (let i = 1; i < parts.length; i++) {
    const parent = '/' + parts.slice(0, i).join('/')
    const entry = entries.find((e) => e.path === parent)
    if (entry) result.push({ title: entry.title, path: parent })
  }
  const current = entries.find((e) => e.path === clean)
  const kind = clean.startsWith('/cases')
    ? 'case-categories'
    : clean.startsWith('/services')
      ? 'service-directions'
      : undefined
  const related =
    kind === 'case-categories'
      ? current?.doc?.category
      : kind === 'service-directions'
        ? current?.doc?.direction
        : undefined
  let parent =
    relationID(related) ||
    (current?.kind === 'archive' && kind
      ? relationID(current.doc?.parent)
      : undefined)
  const ancestors: Crumb[] = []
  const visited = new Set<number>()
  while (kind && parent && !visited.has(parent)) {
    visited.add(parent)
    const node = rows[kind]?.find((d) => d.id === parent)
    if (!node) break
    const ancestorPath =
      kind === 'case-categories'
        ? `/cases/category/${node.slug}`
        : `/services/${node.slug}`
    if (!result.some((c) => c.path === ancestorPath))
      ancestors.unshift({ title: node.title, path: ancestorPath })
    parent = relationID(node.parent)
  }
  if (ancestors.length) result.splice(2, 0, ...ancestors)
  if (clean !== '/') result.push({ title, path: clean })
  return result
}
export async function mediaURL(value: unknown, locale: Locale) {
  if (!value) return undefined
  const payload = await getPayload({ config })
  const file =
    typeof value === 'number'
      ? await payload.findByID({
          collection: 'media',
          id: value,
          locale,
          overrideAccess: false,
        })
      : (value as { url?: string; mimeType?: string })
  if (!file?.url || !/^image\//.test(file.mimeType || '')) return undefined
  return new URL(file.url, SITE_ORIGIN).href
}
export async function pageMetadata(
  entry: Entry,
  page = 1,
  filtered = false,
  preview = false,
): Promise<Metadata> {
  const other: Locale = entry.locale === 'ru' ? 'en' : 'ru'
  const otherInventory = await getInventory(other)
  const translation = otherInventory.entries.find(
    (e) => e.path === entry.path && ready(e),
  )
  const path = paginatedPath(entry.path, page)
  const canonical = absoluteURL(path, entry.locale)
  const suffix =
    page > 1 ? ` — ${entry.locale === 'ru' ? 'Страница' : 'Page'} ${page}` : ''
  const title = (entry.seo?.title || entry.title) + suffix
  const description = entry.seo?.description || entry.description
  const image =
    (await mediaURL(entry.seo?.image, entry.locale)) ||
    new URL(
      `/og?locale=${entry.locale}&path=${encodeURIComponent(path)}&v=${encodeURIComponent(entry.modified || '1')}`,
      SITE_ORIGIN,
    ).href
  const index = canIndexSite() && ready(entry) && !filtered && !preview
  const article = entry.kind === 'posts'
  return {
    title: { absolute: `${title} — USKEL` },
    description,
    robots: {
      index,
      follow: !preview,
      ...(index ? { 'max-image-preview': 'large' as const } : {}),
    },
    alternates: {
      canonical,
      languages:
        ready(entry) && !filtered && !preview
          ? {
              [entry.locale]: canonical,
              ...(translation &&
              page <= Math.max(1, Math.ceil((translation.count || 1) / 9))
                ? { [other]: absoluteURL(path, other) }
                : {}),
            }
          : undefined,
      types: entry.path.startsWith('/blog')
        ? {
            'application/rss+xml': new URL(
              `/feeds/${entry.locale}.xml`,
              SITE_ORIGIN,
            ).href,
          }
        : undefined,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'USKEL',
      locale: entry.locale === 'ru' ? 'ru_RU' : 'en_US',
      type: article ? 'article' : 'website',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      ...(article
        ? {
            publishedTime: entry.doc?.publishedAt || undefined,
            modifiedTime: entry.modified,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
