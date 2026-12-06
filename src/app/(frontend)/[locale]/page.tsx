import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { getInventory } from '@/lib/seo/inventory'
import { pageMetadata } from '@/lib/seo/page'
import { routing } from '@/i18n/routing'
import { ContentPage, getRouteContent } from '@/components/cms/ContentPage'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: 'Home' })
  const { result } = await getRouteContent('/', locale)
  if (result) {
    const entry = (await getInventory(locale)).entries.find(
      (e) => e.path === '/',
    )
    if (entry)
      return pageMetadata(
        { ...entry, seo: result.doc.seo },
        1,
        false,
        Boolean((await getRouteContent('/', locale)).user),
      )
  }
  return { title: t('title'), description: t('description') }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'Home' })

  const { result, user } = await getRouteContent('/', locale)
  if (result) return <ContentPage result={result} locale={locale} user={user} />

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="USKEL">
          USK<span>EL.</span>
        </Link>
        <nav className="language-switch" aria-label={t('languages')}>
          <Link
            href="/"
            locale="ru"
            hrefLang="ru"
            aria-current={locale === 'ru' ? 'page' : undefined}
          >
            RU
          </Link>
          <Link
            href="/"
            locale="en"
            hrefLang="en"
            aria-current={locale === 'en' ? 'page' : undefined}
          >
            EN
          </Link>
        </nav>
      </header>
      <main className="hero">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h1>{t('title')}</h1>
        <p className="description">{t('description')}</p>
        <p className="notice">
          <span aria-hidden="true" />
          {t('notice')}
        </p>
      </main>
      <footer className="site-footer">
        <span>uskel.ru</span>
        <span>{t('footer')}</span>
      </footer>
    </div>
  )
}
