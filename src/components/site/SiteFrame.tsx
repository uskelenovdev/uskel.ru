import { Attribution } from './Attribution'
import { Breadcrumbs } from '../seo/Breadcrumbs'
import type { Crumb } from '@/lib/seo/page'
import type { ReactNode } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getSettings } from '@/lib/cms/queries'
import {
  relationID,
  safeHref,
  localizedPath,
  localizedHref,
  type Locale,
} from '@/lib/cms/types'
import { FileView } from '../cms/Blocks'
import { SiteHeader } from './SiteHeader'
import { FluidBackground } from './FluidBackground'
import Image from 'next/image'
export const siteHref = localizedHref
export async function SiteFrame({
  children,
  locale,
  section = 'pages',
  header,
  footer,
  translation,
  home = false,
  breadcrumbs,
}: {
  children: ReactNode
  locale: Locale
  section?: 'pages' | 'services' | 'cases' | 'blog'
  header?: unknown
  footer?: unknown
  translation?: string
  home?: boolean
  breadcrumbs?: Crumb[]
}) {
  const payload = await getPayload({ config })
  const settings = await getSettings(locale)
  const sectionSettings = settings.sections?.[section]
  const headerID =
    relationID(header) ??
    relationID(sectionSettings?.header) ??
    relationID(settings.defaultHeader)
  const footerID =
    relationID(footer) ??
    relationID(sectionSettings?.footer) ??
    relationID(settings.defaultFooter)
  const [head, foot] = await Promise.all([
    headerID
      ? payload.findByID({
          collection: 'headers',
          id: headerID,
          locale,
          fallbackLocale: false,
          overrideAccess: false,
        })
      : null,
    footerID
      ? payload.findByID({
          collection: 'footers',
          id: footerID,
          locale,
          fallbackLocale: false,
          overrideAccess: false,
        })
      : null,
  ])
  return (
    <>
      <FluidBackground locale={locale} subtle={!home} />
      <div className={`site-shell ${home ? 'home-page' : 'inner-page'}`}>
        <a className="skip-link" href="#main-content">
          {locale === 'ru' ? 'К содержимому' : 'Skip to content'}
        </a>
        <Attribution />
        <SiteHeader
          locale={locale}
          variant={head?.variant || 'default'}
          headerID={headerID}
          translation={translation}
          brand={
            <a className="wordmark" href={localizedPath('/', locale)}>
              {head?.logo ? (
                <span className="cms-logo">
                  <FileView file={head.logo} locale={locale} />
                </span>
              ) : (
                head?.brand || settings.siteName
              )}
            </a>
          }
          links={(head?.links || []).map((link) => ({
            label: link.label,
            href: siteHref(link.href, locale),
          }))}
          button={
            head?.button?.label && head.button.href
              ? {
                  label: head.button.label,
                  href: siteHref(head.button.href, locale),
                }
              : null
          }
        />
        <main id="main-content">
          {!home && breadcrumbs && (
            <Breadcrumbs items={breadcrumbs} locale={locale} />
          )}
          {children}
        </main>
        <footer
          className={`site-footer chrome-${foot?.variant || 'default'}`}
          data-footer={footerID}
        >
          <div className="footer-contact">
            <a className="wordmark" href={localizedPath('/', locale)}>
              {foot?.logo ? (
                <span className="cms-logo">
                  <FileView file={foot.logo} locale={locale} />
                </span>
              ) : (
                foot?.brand || settings.siteName
              )}
            </a>
            <div>
              {settings.phone && (
                <a
                  className="footer-phone"
                  href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}
                >
                  {settings.phone}
                </a>
              )}
              {foot?.description && <p>{foot.description}</p>}
              {foot?.button?.label && foot.button.href && (
                <a className="button" href={siteHref(foot.button.href, locale)}>
                  {foot.button.label}
                </a>
              )}
            </div>
            <div className="footer-channels">
              {settings.telegram && (
                <a
                  className="telegram-link"
                  href={safeHref(settings.telegram)}
                  aria-label="Telegram"
                >
                  <Image
                    unoptimized
                    src="/design/telegram.svg"
                    alt=""
                    width={29.607}
                    height={25.1211}
                  />
                </a>
              )}
              {settings.email && (
                <a className="footer-email" href={`mailto:${settings.email}`}>
                  {settings.email}
                </a>
              )}
            </div>
          </div>
          <div className="footer-bottom">
            <p>{foot?.copyright}</p>
            <nav
              aria-label={locale === 'ru' ? 'Ссылки подвала' : 'Footer links'}
            >
              {foot?.links?.map((link, i) => (
                <a href={siteHref(link.href, locale)} key={i}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </>
  )
}
