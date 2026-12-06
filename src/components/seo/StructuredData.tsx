import { videoMetadata } from '@/lib/seo/video'
import { getInventory } from '@/lib/seo/inventory'
import { getPublicDocument } from '@/lib/cms/queries'
import { editorialText, type SEODocument } from '@/lib/seo/content'
import { absoluteURL, jsonLD, SITE_ORIGIN, parsePagePath } from '@/lib/seo/urls'
import { mediaURL } from '@/lib/seo/page'
import { relationID, type Locale } from '@/lib/cms/types'
export async function StructuredData({
  path,
  locale,
  preview = false,
}: {
  path: string
  locale: Locale
  preview?: boolean
}) {
  if (preview) return null
  const inv = await getInventory(locale)
  const entry = inv.entries.find((e) => e.path === parsePagePath(path).base)
  if (!entry) return null
  const orgID = SITE_ORIGIN + '/#organization'
  const org = inv.settings.organization
  const logo = await mediaURL(org?.logo, locale)
  const organization = {
    '@type': 'Organization',
    '@id': orgID,
    name: org?.name || inv.settings.siteName,
    url: SITE_ORIGIN,
    ...(logo ? { logo: { '@type': 'ImageObject', url: logo } } : {}),
    ...(org?.address ? { address: org.address } : {}),
  }
  const url = absoluteURL(path, locale)
  const graph: unknown[] = [
    organization,
    {
      '@type': 'WebSite',
      '@id': SITE_ORIGIN + '/#website',
      name: inv.settings.siteName,
      url: SITE_ORIGIN,
      inLanguage: locale,
      publisher: { '@id': orgID },
    },
  ]
  const doc =
    entry.kind === 'archive'
      ? entry.doc
      : ((await getPublicDocument(entry.path, locale))?.doc as
          | SEODocument
          | undefined)
  const image = await mediaURL(doc?.cover || doc?.photo, locale)
  const common = {
    '@id': url + '#page',
    url,
    name: entry.title,
    description: entry.description,
    inLanguage: locale,
    isPartOf: { '@id': SITE_ORIGIN + '/#website' },
  }
  if (entry.kind === 'posts' && doc) {
    const type = inv.rows['content-types']?.find(
      (d) => d.id === relationID(doc.contentType),
    )
    const authors = (doc.authors || []).flatMap((a) => {
      const author = inv.rows.authors?.find((d) => d.id === relationID(a))
      return author
        ? [
            {
              '@type': 'Person',
              name: author.title,
              url: absoluteURL(`/blog/authors/${author.slug}`, locale),
            },
          ]
        : []
    })
    graph.push({
      ...common,
      '@type': 'WebPage',
      mainEntity: { '@id': url + '#article' },
    })
    graph.push({
      ...common,
      '@type': ['Article', 'NewsArticle', 'BlogPosting'].includes(
        type?.schemaType || '',
      )
        ? type!.schemaType
        : 'BlogPosting',
      '@id': url + '#article',
      headline: doc.title,
      text: editorialText(doc.layout, new Map(inv.shared)),
      articleBody: editorialText(doc.layout, new Map(inv.shared)),
      datePublished: doc.publishedAt,
      dateModified: entry.modified,
      mainEntityOfPage: { '@id': url + '#page' },
      publisher: { '@id': orgID },
      ...(image ? { image: [image] } : {}),
      ...(authors.length ? { author: authors } : {}),
    })
    const video = await videoMetadata(doc, locale)
    if (video) graph.push({ '@type': 'VideoObject', ...video })
  } else if (entry.kind === 'services')
    graph.push({
      '@id': url + '#service',
      url,
      name: entry.title,
      description: entry.description,
      '@type': 'Service',
      provider: { '@id': orgID },
    })
  else if (path.startsWith('/blog/authors/') && doc)
    graph.push({
      '@id': url + '#person',
      url,
      description: entry.description,
      '@type': 'Person',
      name: doc.title,
      ...(image ? { image } : {}),
    })
  else
    graph.push({
      ...common,
      '@type': entry.kind === 'archive' ? 'CollectionPage' : 'WebPage',
    })
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLD({ '@context': 'https://schema.org', '@graph': graph }),
      }}
    />
  )
}
