import { Metrika } from '@/components/seo/Metrika'
import { canIndexSite } from '@/lib/seo/urls'
import { Suspense } from 'react'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import type { ReactNode } from 'react'
import { routing } from '@/i18n/routing'
import './styles.css'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  ),
  title: { default: 'USKEL', template: '%s — USKEL' },
  // Foundation/demo content must not get indexed before the production launch.
  robots: { index: false, follow: canIndexSite() },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function FrontendLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const messages = await getMessages({ locale })
  const preview = (await draftMode()).isEnabled
  const metrika = ['https://uskel.ru', 'https://dev.uskel.ru'].includes(
    process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, '') || '',
  )
  return (
    <html lang={locale}>
      <body>
        <Suspense fallback={null}>
          <Metrika disabled={preview} />
        </Suspense>
        {metrika && !preview && (
          <noscript>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://mc.yandex.ru/watch/114905541"
                style={{ position: 'absolute', left: -9999 }}
                alt=""
              />
            </div>
          </noscript>
        )}
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
          timeZone="Europe/Moscow"
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
