import { hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { ContentPage, getRouteContent } from '@/components/cms/ContentPage'
import { getRedirect } from '@/lib/cms/queries'
import { localizedPath } from '@/lib/cms/types'

type Props = { params: Promise<{ locale: string; segments: string[] }> }
export const revalidate = 3600
// Content is generated on demand; building the project does not enumerate every post.
export function generateStaticParams() { return [] }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, segments } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const { result } = await getRouteContent(`/${segments.join('/')}`, locale)
  if (!result) return { title: '404' }
  return { title: result.doc.seo?.title || result.doc.title, description: result.doc.seo?.description || result.doc.excerpt }
}

export default async function CMSPage({ params }: Props) {
  const { locale, segments } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const path = `/${segments.join('/')}`
  const { result, user } = await getRouteContent(path, locale)
  if (result) return <ContentPage result={result} locale={locale} user={user} />
  const redirect = await getRedirect(path)
  if (redirect) permanentRedirect(localizedPath(redirect, locale))
  notFound()
}
