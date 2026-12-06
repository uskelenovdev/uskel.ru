import config from '@payload-config'
import { getPayload, type TypedUser } from 'payload'
import { draftMode, headers } from 'next/headers'
import { getSettings, getPublicDocument, loadDocument } from '../../lib/cms/queries'
import { relationID, safeHref, localizedPath, type Locale, type ContentCollection } from '../../lib/cms/types'
import type { Header, Footer } from '../../payload-types'
import { Blocks, FileView } from './Blocks'

export async function getRouteContent(path: string, locale: Locale) {
  const draft = await draftMode()
  if (draft.isEnabled) {
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers: await headers() })
    if (user) return { result: await loadDocument(path, locale, user), user }
  }
  return { result: await getPublicDocument(path, locale), user: null }
}

export async function ContentPage({ result, locale, user }: {
  result: NonNullable<Awaited<ReturnType<typeof loadDocument>>>; locale: Locale; user?: TypedUser | null
}) {
  const { doc, collection } = result
  const payload = await getPayload({ config })
  const settings = await getSettings(locale)
  const sectionName: Record<ContentCollection, 'pages' | 'services' | 'cases' | 'blog'> = { pages: 'pages', services: 'services', cases: 'cases', posts: 'blog' }
  const section = settings.sections?.[sectionName[collection]]
  const headerID = relationID(doc.header) ?? relationID(section?.header) ?? relationID(settings.defaultHeader)
  const footerID = relationID(doc.footer) ?? relationID(section?.footer) ?? relationID(settings.defaultFooter)
  const header: Header | null = headerID ? await payload.findByID({ collection: 'headers', id: headerID, locale, fallbackLocale: false, overrideAccess: false }) : null
  const footer: Footer | null = footerID ? await payload.findByID({ collection: 'footers', id: footerID, locale, fallbackLocale: false, overrideAccess: false }) : null
  const otherLocale = locale === 'ru' ? 'en' : 'ru'
  const translation = doc.enabledLocales?.includes(otherLocale) ? await getPublicDocument(doc.url || '/', otherLocale) : null
  return <div className="site-shell cms-page">
    {user && <aside className="preview-banner">{locale === 'ru' ? 'Предпросмотр черновика' : 'Draft preview'}<form method="post" action="/api/preview/exit"><input type="hidden" name="path" value={localizedPath(doc.url || '/', locale)} /><button type="submit">{locale === 'ru' ? 'Выйти' : 'Exit preview'}</button></form></aside>}
    <header className={`site-header chrome-${header?.variant || 'default'}`} data-header={headerID}>
      <a className="wordmark" href={localizedPath('/', locale)}>{header?.logo ? <span className="cms-logo"><FileView file={header.logo} locale={locale} /></span> : header?.brand || settings.siteName}</a>
      {header?.description && <p>{header.description}</p>}
      <nav aria-label={locale === 'ru' ? 'Меню' : 'Navigation'}>{header?.links?.map((link, i) => <a href={safeHref(link.href)} key={i}>{link.label}</a>)}</nav>
      {header?.button?.label && header.button.href && <a href={safeHref(header.button.href)}>{header.button.label}</a>}
      {translation && <a hrefLang={otherLocale} href={localizedPath(doc.url || '/', otherLocale)}>{otherLocale.toUpperCase()}</a>}
    </header>
    <main><h1>{doc.title}</h1>{doc.excerpt && <p className="description">{doc.excerpt}</p>}<Blocks blocks={doc.layout} locale={locale} user={user} /></main>
    <footer className={`site-footer chrome-${footer?.variant || 'default'}`} data-footer={footerID}>
      <div><strong>{footer?.brand || settings.siteName}</strong>{footer?.description && <p>{footer.description}</p>}{footer?.copyright && <p>{footer.copyright}</p>}</div>
      <nav aria-label={locale === 'ru' ? 'Ссылки подвала' : 'Footer links'}>{footer?.links?.map((link, i) => <a href={safeHref(link.href)} key={i}>{link.label}</a>)}</nav>
      {footer?.logo && <span className="cms-logo"><FileView file={footer.logo} locale={locale} /></span>}
      {footer?.button?.label && footer.button.href && <a href={safeHref(footer.button.href)}>{footer.button.label}</a>}
      <div>{settings.phone && <a href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}>{settings.phone}</a>}{settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}</div>
    </footer>
  </div>
}
