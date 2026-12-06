import { videoMetadata } from './video'
import { getInventory } from './inventory'
import { ready } from './content'
import {
  absoluteURL,
  canIndexSite,
  paginatedPath,
  xmlEscape as x,
} from './urls'
import { mediaURL } from './page'
import { sitemapURL } from './feeds'
export const sitemapGroups = [
  'ru-pages',
  'ru-services',
  'ru-cases',
  'ru-blog',
  'en-pages',
  'en-services',
  'en-cases',
  'en-blog',
]
export async function sitemapIndex() {
  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${canIndexSite() ? sitemapGroups.map((g) => `<sitemap><loc>${x(sitemapURL(g))}</loc></sitemap>`).join('') : ''}</sitemapindex>`
}
export async function sitemapPart(group: string) {
  const [language, kind] = group.split('-')
  const locale = language === 'en' ? 'en' : 'ru'
  if (!canIndexSite())
    return '<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>'
  const inv = await getInventory(locale)
  const entries = inv.entries.filter(
    (e) =>
      ready(e) &&
      (kind === 'pages'
        ? !/^\/(blog|services|cases)(\/|$)/.test(e.path)
        : e.path.startsWith('/' + kind)),
  )
  const nodes = await Promise.all(
    entries.map(async (e) => {
      const pages =
        e.count === undefined ? 1 : Math.max(1, Math.ceil(e.count / 9))
      const image = await mediaURL(e.doc?.cover || e.doc?.photo, locale)
      const video = e.doc ? await videoMetadata(e.doc, locale) : null
      const videoXML = video
        ? `<video:video><video:thumbnail_loc>${x(video.thumbnailUrl)}</video:thumbnail_loc><video:title>${x(video.name)}</video:title><video:description>${x(video.description)}</video:description><video:content_loc>${x(video.contentUrl)}</video:content_loc><video:publication_date>${x(video.uploadDate)}</video:publication_date></video:video>`
        : ''
      return Array.from(
        { length: pages },
        (_, i) =>
          `<url><loc>${x(absoluteURL(paginatedPath(e.path, i + 1), locale))}</loc>${e.modified ? `<lastmod>${x(e.modified)}</lastmod>` : ''}${image ? `<image:image><image:loc>${x(image)}</image:loc></image:image>` : ''}${videoXML}</url>`,
      ).join('')
    }),
  )
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${nodes.join('')}</urlset>`
}
