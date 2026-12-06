import { getLocale } from 'next-intl/server'
import { SiteFrame } from '@/components/site/SiteFrame'
import { localizedPath } from '@/lib/cms/types'
export default async function NotFound() {
  const locale = (await getLocale()) === 'en' ? 'en' : 'ru'
  return (
    <SiteFrame
      locale={locale}
      breadcrumbs={[
        { title: locale === 'ru' ? 'Главная' : 'Home', path: '/' },
        {
          title: locale === 'ru' ? 'Страница не найдена' : 'Page not found',
          path: '/404',
        },
      ]}
    >
      <section className="error-page">
        <p className="eyebrow">404</p>
        <h1>{locale === 'ru' ? 'Страница не найдена' : 'Page not found'}</h1>
        <p className="description">
          {locale === 'ru'
            ? 'Возможно, адрес изменился или материал ещё не опубликован.'
            : 'The address may have changed, or this content is not published yet.'}
        </p>
        <a className="button" href={localizedPath('/', locale)}>
          {locale === 'ru' ? 'На главную' : 'Back home'}
        </a>
      </section>
    </SiteFrame>
  )
}
