import { StructuredData } from '../seo/StructuredData'
import { breadcrumbs } from '@/lib/seo/page'
import { paginatedPath } from '@/lib/seo/urls'
import { getArchive } from '@/lib/cms/archives'
import { localizedPath, type Locale } from '@/lib/cms/types'
import { SiteFrame } from './SiteFrame'
import { FileView } from '../cms/Blocks'
type Archive = NonNullable<Awaited<ReturnType<typeof getArchive>>>
export async function ArchivePage({
  model,
  locale,
  path,
}: {
  model: Archive
  locale: Locale
  path: string
}) {
  const ru = locale === 'ru'
  const root = model.section === 'blog' ? '/blog' : `/${model.section}`
  const pageHref = (page: number) => {
    const query = new URLSearchParams()
    if (model.q) query.set('q', model.q)
    if (model.activeCategory && path === root && model.section !== 'blog')
      query.set(
        model.section === 'services' ? 'direction' : 'category',
        model.activeCategory,
      )

    return (
      localizedPath(paginatedPath(path, page), locale) +
      (query.size ? `?${query}` : '')
    )
  }
  const categoryHref = (slug: string) =>
    model.section === 'services'
      ? `/services/${slug}`
      : model.section === 'cases'
        ? `/cases/${slug}`
        : `/blog/${model.activeTypeSlug}/${slug}`
  const other = locale === 'ru' ? 'en' : 'ru'
  return (
    <SiteFrame
      locale={locale}
      section={model.section}
      breadcrumbs={await breadcrumbs(
        paginatedPath(path, model.page),
        locale,
        model.page > 1
          ? `${model.heading} — ${ru ? 'Страница' : 'Page'} ${model.page}`
          : model.heading,
      )}
      translation={
        path === root || ['/blog/authors', '/blog/tags'].includes(path)
          ? localizedPath(path, other)
          : undefined
      }
    >
      <StructuredData path={paginatedPath(path, model.page)} locale={locale} />
      <div className="archive-heading">
        <a className="eyebrow" href={localizedPath('/', locale)}>
          USK DEV. / {ru ? 'Разделы' : 'Explore'}
        </a>
        <h1>{model.heading}</h1>
        {model.description && (
          <p className="description">{model.description}</p>
        )}
        {model.bio && <p className="profile-bio">{model.bio}</p>}
      </div>
      <section className="archive-layout" aria-label={model.heading}>
        <nav
          className="archive-filters"
          aria-label={ru ? 'Типы материалов' : 'Content types'}
        >
          <a
            className="filter-link"
            href={localizedPath(root, locale)}
            aria-current={path === root ? 'page' : undefined}
          >
            {ru ? 'Все' : 'All'}
          </a>
          {model.typeDocs.map((type) => (
            <a
              className="filter-link"
              key={type.id}
              aria-current={model.activeType === type.id ? 'page' : undefined}
              href={localizedPath(`/blog/${type.slug}`, locale)}
            >
              {type.title}
            </a>
          ))}
          {model.section === 'blog' && (
            <>
              <a
                className="filter-link"
                href={localizedPath('/blog/authors', locale)}
              >
                {ru ? 'Авторы' : 'Authors'}
              </a>
              <a
                className="filter-link"
                href={localizedPath('/blog/tags', locale)}
              >
                {ru ? 'Теги' : 'Tags'}
              </a>
            </>
          )}
        </nav>
        {model.categoryDocs.length > 0 && (
          <nav
            className="archive-filters"
            aria-label={ru ? 'Категории' : 'Categories'}
          >
            {model.categoryDocs.map((category) => (
              <a
                className="filter-link"
                key={category.id}
                aria-current={
                  category.slug === model.activeCategory ? 'page' : undefined
                }
                href={localizedPath(categoryHref(category.slug), locale)}
              >
                {category.title}
              </a>
            ))}
          </nav>
        )}
        <form
          className="search-form"
          action={localizedPath(path, locale)}
          method="get"
        >
          <input
            type="search"
            name="q"
            defaultValue={model.q}
            maxLength={120}
            aria-label={ru ? 'Поиск по разделу' : 'Search this section'}
            placeholder={ru ? 'Что вы ищете?' : 'What are you looking for?'}
          />
          {model.activeCategory && path === root && (
            <input
              type="hidden"
              name={model.section === 'services' ? 'direction' : 'category'}
              value={model.activeCategory}
            />
          )}
          <button type="submit" className="button">
            {ru ? 'Найти' : 'Search'}
          </button>
          {model.q && (
            <a className="text-link" href={localizedPath(path, locale)}>
              {ru ? 'Сбросить' : 'Clear'}
            </a>
          )}
        </form>
        {model.docs.length ? (
          <div className="archive-grid">
            {model.docs.map((doc) => {
              const url =
                'url' in doc ? doc.url : `/blog/${model.collection}/${doc.slug}`
              return (
                <article className="archive-card" key={doc.id}>
                  {'cover' in doc && doc.cover && (
                    <a href={localizedPath(url || '/', locale)}>
                      <FileView file={doc.cover} locale={locale} />
                    </a>
                  )}
                  {'photo' in doc && doc.photo && (
                    <FileView file={doc.photo} locale={locale} />
                  )}
                  <div className="archive-meta">
                    {'publishedAt' in doc && doc.publishedAt && (
                      <time dateTime={doc.publishedAt}>
                        {new Intl.DateTimeFormat(locale, {
                          dateStyle: 'medium',
                          timeZone: 'Europe/Moscow',
                        }).format(new Date(doc.publishedAt))}
                      </time>
                    )}
                    {'year' in doc && doc.year && <span>{doc.year}</span>}
                  </div>
                  <h2>
                    <a href={localizedPath(url || '/', locale)}>
                      {doc.title} ↗
                    </a>
                  </h2>
                  {'excerpt' in doc && doc.excerpt && <p>{doc.excerpt}</p>}
                  {'bio' in doc && doc.bio && <p>{doc.bio}</p>}
                </article>
              )
            })}
          </div>
        ) : (
          <p className="empty-list" role="status">
            {model.q
              ? ru
                ? 'По вашему запросу ничего не найдено. Попробуйте другую формулировку.'
                : 'No results. Try a different search.'
              : ru
                ? 'Материалы в этом разделе скоро появятся.'
                : 'Content is coming soon.'}
          </p>
        )}
        {model.totalPages > 1 && (
          <nav
            className="pagination"
            aria-label={ru ? 'Страницы списка' : 'Pagination'}
          >
            {Array.from(
              { length: Math.min(model.totalPages, 7) },
              (_, i) =>
                Math.min(
                  Math.max(1, model.page - 3),
                  Math.max(1, model.totalPages - 6),
                ) + i,
            ).map((page) => (
              <a
                key={page}
                href={pageHref(page)}
                aria-current={page === model.page ? 'page' : undefined}
              >
                {page}
              </a>
            ))}
          </nav>
        )}
      </section>
    </SiteFrame>
  )
}
