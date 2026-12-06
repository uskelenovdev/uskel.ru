import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { connection } from 'next/server'
import { routing } from '@/i18n/routing'
import { ContentPage, getRouteContent } from '@/components/cms/ContentPage'
import { getRedirect } from '@/lib/cms/queries'
import { localizedPath } from '@/lib/cms/types'
import { getArchive, type ArchiveSearch } from '@/lib/cms/archives'
import { ArchivePage } from '@/components/site/ArchivePage'

type Props = {
  params: Promise<{ locale: string; segments: string[] }>
  searchParams: Promise<ArchiveSearch>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection()
  const { locale, segments } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const { result } = await getRouteContent(`/${segments.join('/')}`, locale)
  if (!result) {
    const archive = await getArchive(`/${segments.join('/')}`, locale)
    return {
      title: archive?.heading || '404',
      description: archive?.description,
    }
  }
  return {
    title: result.doc.seo?.title || result.doc.title,
    description: result.doc.seo?.description || result.doc.excerpt,
  }
}

export default async function CMSPage({ params, searchParams }: Props) {
  // Filters, authenticated preview and localized error boundaries require a request.
  // Public CMS queries retain their tagged ISR data cache.
  await connection()
  const { locale, segments } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const path = `/${segments.join('/')}`
  const { result, user } = await getRouteContent(path, locale)
  if (result) return <ContentPage result={result} locale={locale} user={user} />
  const search = await searchParams
  const archive = await getArchive(path, locale, {
    q: typeof search.q === 'string' ? search.q : undefined,
    page: typeof search.page === 'string' ? search.page : undefined,
    category: typeof search.category === 'string' ? search.category : undefined,
    direction:
      typeof search.direction === 'string' ? search.direction : undefined,
  })
  if (archive)
    return <ArchivePage model={archive} locale={locale} path={path} />
  const redirect = await getRedirect(path)
  if (redirect) permanentRedirect(localizedPath(redirect, locale))
  notFound()
}
