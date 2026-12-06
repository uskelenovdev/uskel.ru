import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { connection } from 'next/server'
import { cache } from 'react'
import { routing } from '@/i18n/routing'
import { ContentPage, getRouteContent } from '@/components/cms/ContentPage'
import { getArchive, type ArchiveSearch } from '@/lib/cms/archives'
import { ArchivePage } from '@/components/site/ArchivePage'
import { getInventory } from '@/lib/seo/inventory'
import { pageMetadata } from '@/lib/seo/page'
import { parsePagePath } from '@/lib/seo/urls'
import type { Locale } from '@/lib/cms/types'
import type { SEODocument } from '@/lib/seo/content'

type Props = {
  params: Promise<{ locale: string; segments: string[] }>
  searchParams: Promise<ArchiveSearch>
}
const resolve = cache(
  async (path: string, locale: Locale, searchJSON: string) => {
    const parsed = parsePagePath(path)
    if (!parsed.valid) notFound()
    const search = JSON.parse(searchJSON) as ArchiveSearch
    const { result, user } = await getRouteContent(path, locale)
    const inventory = await getInventory(locale)
    if (result) {
      const entry = inventory.entries.find((e) => e.path === path) || {
        path,
        title: result.doc.title,
        description: result.doc.excerpt || '',
        locale,
        kind: result.collection,
      }
      return {
        result,
        user,
        entry: {
          ...entry,
          doc: result.doc as unknown as SEODocument,
          seo: result.doc.seo,
        },
        parsed,
        archive: null,
      }
    }
    const archive = await getArchive(parsed.base, locale, {
      ...search,
      page: String(parsed.page),
    })
    const entry = inventory.entries.find((e) => e.path === parsed.base)
    if (!archive || !entry) notFound()
    return { result: null, user: null, entry, parsed, archive }
  },
)
async function requestData({ params, searchParams }: Props) {
  await connection()
  const { locale, segments } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const raw = await searchParams
  if (Object.values(raw).some((value) => Array.isArray(value))) notFound()
  const search: ArchiveSearch = Object.fromEntries(
    Object.entries(raw).filter(
      ([key, value]) =>
        ['q', 'page', 'category', 'direction'].includes(key) &&
        typeof value === 'string',
    ),
  )
  if (search.page && !/^[1-9]\d*$/.test(search.page)) notFound()
  const filtered = Boolean(
    search.q?.trim() || search.category || search.direction || search.page,
  )
  const path = '/' + segments.join('/')
  return {
    data: await resolve(path, locale, JSON.stringify(search)),
    locale,
    filtered,
    path,
  }
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { data, filtered } = await requestData(props)
  return pageMetadata(
    data.entry,
    data.parsed.page,
    filtered,
    Boolean(data.user),
  )
}
export default async function CMSPage(props: Props) {
  const { data, locale } = await requestData(props)
  if (data.result)
    return <ContentPage result={data.result} locale={locale} user={data.user} />
  return (
    <ArchivePage
      model={data.archive!}
      locale={locale}
      path={data.parsed.base}
    />
  )
}
