import 'server-only'
import { unstable_cache } from 'next/cache'
import { getPayload, type CollectionSlug } from 'payload'
import config from '@payload-config'
import { CONTENT_TAG } from '@/hooks/content'
import { getSettings } from '../cms/queries'
import { contentCollections, relationID, type Locale } from '../cms/types'
import { cleanPath } from './urls'
import { editorialText, type Entry, type SEODocument } from './content'

export const getInventory = unstable_cache(
  async (locale: Locale) => {
    const payload = await getPayload({ config })
    const collections: CollectionSlug[] = [
      ...contentCollections,
      'service-directions',
      'case-categories',
      'content-types',
      'blog-categories',
      'authors',
      'tags',
      'shared-sections',
    ]
    const rows = new Map<string, SEODocument[]>()
    await Promise.all(
      collections.map(async (collection) => {
        const docs: SEODocument[] = []
        let page = 1
        let more = true
        while (more) {
          const result = await payload.find({
            collection,
            locale,
            fallbackLocale: false,
            overrideAccess: false,
            draft: false,
            depth: 0,
            page,
            limit: 200,
          })
          const publicDocs = result.docs.map((doc) => {
            const copy = { ...doc } as unknown as SEODocument
            if (
              contentCollections.includes(
                collection as (typeof contentCollections)[number],
              )
            ) {
              if (!copy.excerpt)
                copy.excerpt = editorialText(copy.layout)
                  .replace(/\s+/g, ' ')
                  .slice(0, 180)
              delete copy.layout
            }
            return copy
          })
          docs.push(...publicDocs)
          more = result.hasNextPage
          page++
        }
        rows.set(
          collection,
          docs.filter((d) => d.title),
        )
      }),
    )
    const settings = await getSettings(locale)
    const entries = new Map<string, Entry>()
    const shared = new Map(
      (rows.get('shared-sections') || []).map((d) => [d.id, d]),
    )
    const modified = (docs: SEODocument[]) => {
      const dates = docs
        .flatMap((d) => [d.updatedAt, d.publishedAt])
        .filter((d): d is string => Boolean(d))
        .sort()
      return dates.at(-1)
    }
    for (const kind of contentCollections)
      for (const doc of rows.get(kind) || []) {
        if (!doc.url) continue
        const references = (doc.layout || []).flatMap((b) => {
          const block = b as { blockType?: string; section?: unknown }
          const linked =
            block.blockType === 'shared'
              ? shared.get(relationID(block.section) || 0)
              : undefined
          return linked ? [linked] : []
        })
        entries.set(cleanPath(doc.url), {
          path: cleanPath(doc.url),
          title: doc.title,
          description: doc.excerpt || '',
          locale,
          kind,
          seo: doc.seo,
          doc,
          modified: modified([doc, ...references]),
        })
      }
    const defaults =
      locale === 'ru'
        ? {
            services: 'Услуги',
            cases: 'Кейсы',
            blog: 'Блог',
            authors: 'Авторы',
            tags: 'Теги',
          }
        : {
            services: 'Services',
            cases: 'Cases',
            blog: 'Blog',
            authors: 'Authors',
            tags: 'Tags',
          }
    const add = (
      path: string,
      kind: string,
      docs: SEODocument[],
      doc?: SEODocument,
      title?: string,
    ) => {
      const section =
        kind === 'services' ? 'services' : kind === 'cases' ? 'cases' : 'blog'
      const cfg = settings.sections?.[section]
      entries.set(path, {
        path,
        kind: 'archive',
        locale,
        title: title || doc?.title || cfg?.heading || defaults[section],
        description:
          doc?.description ||
          doc?.bio ||
          cfg?.description ||
          (docs.length
            ? `${title || doc?.title || cfg?.heading || defaults[section]}: ${docs
                .slice(0, 3)
                .map((d) => d.title)
                .join(', ')}`.slice(0, 180)
            : locale === 'ru'
              ? 'Материалы раздела скоро появятся.'
              : 'Content is coming soon.'),
        seo: doc?.seo || cfg?.seo,
        doc,
        count: docs.length,
        modified: modified(doc ? [doc, ...docs] : docs),
      })
    }
    const services = rows.get('services') || []
    const cases = rows.get('cases') || []
    const posts = rows.get('posts') || []
    add('/services', 'services', services)
    add('/cases', 'cases', cases)
    add('/blog', 'blog', posts)
    for (const d of rows.get('service-directions') || [])
      add(
        `/services/${d.slug}`,
        'services',
        services.filter((x) => relationID(x.direction) === d.id),
        d,
      )
    for (const d of rows.get('case-categories') || [])
      add(
        `/cases/category/${d.slug}`,
        'cases',
        cases.filter((x) => relationID(x.category) === d.id),
        d,
      )
    for (const d of rows.get('content-types') || [])
      add(
        `/blog/${d.slug}`,
        'blog',
        posts.filter((x) => relationID(x.contentType) === d.id),
        d,
      )
    for (const d of rows.get('blog-categories') || []) {
      const type = rows
        .get('content-types')
        ?.find((x) => x.id === relationID(d.contentType))
      if (type?.categoryMode === 'required')
        add(
          `/blog/${type.slug}/${d.slug}`,
          'blog',
          posts.filter((x) => relationID(x.category) === d.id),
          d,
        )
    }
    for (const kind of ['authors', 'tags'] as const) {
      const docs = rows.get(kind) || []
      add(`/blog/${kind}`, 'blog', docs, undefined, defaults[kind])
      for (const d of docs)
        add(
          `/blog/${kind}/${d.slug}`,
          'blog',
          posts.filter((x) => x[kind]?.some((v) => relationID(v) === d.id)),
          d,
        )
    }
    return {
      entries: [...entries.values()],
      rows: Object.fromEntries(rows),
      settings,
      shared: [...shared.entries()],
    }
  },
  ['seo-inventory-v1'],
  { revalidate: 3600, tags: [CONTENT_TAG] },
)
