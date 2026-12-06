import { getPayload } from 'payload'
import config from '@payload-config'
import { getInventory } from './inventory'
import { editorialText, ready } from './content'
import { absoluteURL, canIndexSite, SITE_ORIGIN, xmlEscape as x } from './urls'
import type { Locale } from '../cms/types'
export async function feedXML(locale: Locale, fresh = false) {
  const inv = await getInventory(locale)
  const now = Date.now()
  const entries = inv.entries
    .filter(
      (e) =>
        e.kind === 'posts' &&
        e.doc?.publishedAt &&
        Date.parse(e.doc.publishedAt) <= now &&
        ready(e) &&
        (!fresh ||
          (e.doc.freshFeed &&
            Date.parse(e.doc.publishedAt) >= now - 8 * 86400000)),
    )
    .sort(
      (a, b) =>
        Date.parse(b.doc!.publishedAt!) - Date.parse(a.doc!.publishedAt!),
    )
    .slice(0, 200)
  const payload = await getPayload({ config })
  const published = entries.length
    ? await payload.find({
        collection: 'posts',
        where: { id: { in: entries.map((e) => e.doc!.id) } },
        locale,
        fallbackLocale: false,
        overrideAccess: false,
        draft: false,
        pagination: false,
        depth: 0,
      })
    : null
  const documents = new Map((published?.docs || []).map((d) => [d.id, d]))
  let items = ''
  for (const entry of entries) {
    const current = documents.get(entry.doc!.id)
    if (!current) continue
    const text = editorialText(current.layout, new Map(inv.shared))
    if (
      fresh &&
      (!text.trim() ||
        entry.title.length > 200 ||
        absoluteURL(entry.path, locale).length > 243)
    )
      continue
    const item = `<item><title>${x(entry.title)}</title><link>${x(absoluteURL(entry.path, locale))}</link><guid isPermaLink="true">${x(absoluteURL(entry.path, locale))}</guid><pubDate>${new Date(entry.doc!.publishedAt!).toUTCString()}</pubDate><description>${x(entry.description)}</description>${fresh ? `<yandex:full-text>${x(text)}</yandex:full-text>` : `<content:encoded>${x(text)}</content:encoded>`}</item>`
    if (Buffer.byteLength(items + item, 'utf8') > 9_500_000) break
    items += item
  }
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:yandex="http://news.yandex.ru" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>${x(inv.settings.siteName)} — ${locale === 'ru' ? 'Блог' : 'Blog'}</title><link>${x(absoluteURL('/blog', locale))}</link><description>${x(inv.settings.description || inv.settings.siteName)}</description><language>${locale}</language>${items}</channel></rss>`
}
export const xmlResponse = (
  body: string,
  type = 'application/xml; charset=utf-8',
) =>
  new Response(body, {
    headers: {
      'Content-Type': type,
      'Cache-Control': 'no-cache, must-revalidate',
      'X-Robots-Tag': canIndexSite() ? 'noindex' : 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
    },
  })
export const sitemapURL = (part: string) =>
  new URL(`/sitemaps/${part}.xml`, SITE_ORIGIN).href
