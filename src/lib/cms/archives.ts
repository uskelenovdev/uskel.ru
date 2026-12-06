import 'server-only'
import config from '@payload-config'
import { getPayload, type CollectionSlug, type Where } from 'payload'
import { unstable_cache } from 'next/cache'
import { CONTENT_TAG } from '@/hooks/content'
import { getSettings } from './queries'
import { relationID, type Locale } from './types'
export type ArchiveSearch = {
  q?: string
  page?: string
  category?: string
  direction?: string
}
export const getArchive = unstable_cache(
  async (path: string, locale: Locale, search: ArchiveSearch = {}) => {
    const payload = await getPayload({ config })
    const parts = path.split('/').filter(Boolean)
    const section = parts[0] as 'services' | 'cases' | 'blog'
    if (!['services', 'cases', 'blog'].includes(section)) return null
    const settings = await getSettings(locale)
    const configured = settings.sections?.[section]
    let collection: 'services' | 'cases' | 'posts' | 'authors' | 'tags' =
      section === 'blog' ? 'posts' : section
    let heading =
      configured?.heading ||
      {
        ru: { services: 'Услуги', cases: 'Наши работы', blog: 'Блог' },
        en: { services: 'Services', cases: 'Our work', blog: 'Blog' },
      }[locale][section]
    let description = configured?.description || ''
    const and: Where[] = [{ title: { exists: true } }]
    let activeType: number | undefined
    let activeCategory: string | undefined
    let bio: string | null | undefined
    const tax = async (slug: CollectionSlug, value: string, extra?: Where) => {
      const result = await payload.find({
        collection: slug,
        where: {
          and: [{ slug: { equals: value } }, ...(extra ? [extra] : [])],
        },
        locale,
        fallbackLocale: false,
        overrideAccess: false,
        depth: 0,
        limit: 1,
      })
      const doc = result.docs[0]
      return doc && 'title' in doc && doc.title ? doc : null
    }
    if (section === 'services') {
      if (parts.length > 2) return null
      const slug = parts[1] || search.direction
      if (slug) {
        const direction = await tax('service-directions', slug)
        if (!direction) return null
        and.push({ direction: { equals: direction.id } })
        heading = direction.title as string
        description =
          ('description' in direction ? direction.description : '') || ''
        activeCategory = slug
      }
    } else if (section === 'cases') {
      if (parts.length > 1 && (parts.length !== 3 || parts[1] !== 'category'))
        return null
      const slug = parts[2] || search.category
      if (slug) {
        const category = await tax('case-categories', slug)
        if (!category) return null
        and.push({ category: { equals: category.id } })
        heading = category.title as string
        description =
          ('description' in category ? category.description : '') || ''
        activeCategory = slug
      }
    } else if (parts[1] === 'authors' || parts[1] === 'tags') {
      const kind = parts[1]
      if (parts.length > 3) return null
      if (parts[2]) {
        const profile = await tax(kind, parts[2])
        if (!profile) return null
        and.push({ [kind]: { contains: profile.id } })
        heading = profile.title as string
        description =
          ('description' in profile ? profile.description : '') || ''
        bio = 'bio' in profile ? profile.bio : undefined
      } else {
        collection = kind
        heading =
          kind === 'authors'
            ? settings.sections?.blog?.authorsHeading ||
              (locale === 'ru' ? 'Авторы' : 'Authors')
            : settings.sections?.blog?.tagsHeading ||
              (locale === 'ru' ? 'Теги' : 'Tags')
      }
    } else if (parts[1]) {
      if (parts.length > 3) return null
      const type = await tax('content-types', parts[1])
      if (!type || !('categoryMode' in type)) return null
      activeType = type.id
      heading = type.title
      description = ('description' in type ? type.description : '') || ''
      and.push({ contentType: { equals: type.id } })
      if (parts[2]) {
        if (type.categoryMode !== 'required') return null
        const category = await tax('blog-categories', parts[2], {
          contentType: { equals: type.id },
        })
        if (!category) return null
        and.push({ category: { equals: category.id } })
        heading = category.title as string
        description =
          ('description' in category ? category.description : '') || ''
        activeCategory = parts[2]
      }
    }
    const q = (search.q || '').trim().slice(0, 120)
    if (q)
      and.push({
        or: [
          { title: { contains: q } },
          ...(['posts', 'services', 'cases'].includes(collection)
            ? [{ excerpt: { contains: q } }]
            : []),
        ],
      })
    const page = /^\d+$/.test(search.page || '')
      ? Math.max(1, Math.min(10000, Number(search.page)))
      : 1
    const result = await payload.find({
      collection,
      where: and.length ? { and } : undefined,
      locale,
      fallbackLocale: false,
      overrideAccess: false,
      depth: 0,
      page,
      limit: 9,
      sort: collection === 'posts' ? '-publishedAt' : 'title',
    })
    if (page > 1 && page > result.totalPages) return null
    const typeDocs =
      section === 'blog'
        ? (
            await payload.find({
              collection: 'content-types',
              locale,
              fallbackLocale: false,
              overrideAccess: false,
              depth: 0,
              limit: 100,
              sort: 'title',
            })
          ).docs.filter((x) => x.title)
        : []
    const categoryCollection =
      section === 'services'
        ? 'service-directions'
        : section === 'cases'
          ? 'case-categories'
          : 'blog-categories'
    const categoryDocs =
      section !== 'blog' || activeType
        ? (
            await payload.find({
              collection: categoryCollection,
              where: activeType
                ? { contentType: { equals: activeType } }
                : undefined,
              locale,
              fallbackLocale: false,
              overrideAccess: false,
              depth: 0,
              limit: 100,
              sort: 'title',
            })
          ).docs.filter((x) => x.title)
        : []
    return {
      section,
      collection,
      heading,
      description,
      bio,
      docs: result.docs.filter((x) => x.title),
      totalDocs: result.totalDocs,
      page: result.page || 1,
      totalPages: result.totalPages,
      q,
      activeCategory,
      activeType,
      typeDocs,
      categoryDocs,
      activeTypeSlug: typeDocs.find((x) => relationID(x) === activeType)?.slug,
    }
  },
  ['public-archive'],
  { revalidate: 3600, tags: [CONTENT_TAG] },
)
