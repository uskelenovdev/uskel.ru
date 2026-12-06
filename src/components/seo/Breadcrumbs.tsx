import { publicPath, jsonLD, absoluteURL } from '@/lib/seo/urls'
import type { Locale } from '@/lib/cms/types'
import type { Crumb } from '@/lib/seo/page'
export function Breadcrumbs({
  items,
  locale,
}: {
  items: Crumb[]
  locale: Locale
}) {
  if (items.length < 2) return null
  return (
    <>
      <nav
        className="breadcrumbs"
        aria-label={locale === 'ru' ? 'Хлебные крошки' : 'Breadcrumbs'}
      >
        <ol>
          {items.map((item, i) => (
            <li key={item.path}>
              {i > 0 && <span aria-hidden="true">›</span>}
              {i === items.length - 1 ? (
                <span aria-current="page">{item.title}</span>
              ) : (
                <a href={publicPath(item.path, locale)}>{item.title}</a>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLD({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: items.map((item, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: item.title,
              item: absoluteURL(item.path, locale),
            })),
          }),
        }}
      />
    </>
  )
}
