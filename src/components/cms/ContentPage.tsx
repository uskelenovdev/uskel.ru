import { breadcrumbs } from '@/lib/seo/page'
import { StructuredData } from '../seo/StructuredData'
import config from '@payload-config'
import { getPayload, type TypedUser } from 'payload'
import { draftMode, headers } from 'next/headers'
import { getPublicDocument, loadDocument } from '../../lib/cms/queries'
import {
  relationID,
  localizedPath,
  type Locale,
  type ContentCollection,
} from '../../lib/cms/types'
import { Blocks, FileView } from './Blocks'
import { SiteFrame } from '../site/SiteFrame'
export async function getRouteContent(path: string, locale: Locale) {
  const draft = await draftMode()
  if (draft.isEnabled) {
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers: await headers() })
    if (user) return { result: await loadDocument(path, locale, user), user }
  }
  return { result: await getPublicDocument(path, locale), user: null }
}
export async function ContentPage({
  result,
  locale,
  user,
}: {
  result: NonNullable<Awaited<ReturnType<typeof loadDocument>>>
  locale: Locale
  user?: TypedUser | null
}) {
  const { doc, collection } = result
  const sectionName: Record<
    ContentCollection,
    'pages' | 'services' | 'cases' | 'blog'
  > = { pages: 'pages', services: 'services', cases: 'cases', posts: 'blog' }
  const otherLocale = locale === 'ru' ? 'en' : 'ru'
  const translation = doc.enabledLocales?.includes(otherLocale)
    ? await getPublicDocument(doc.url || '/', otherLocale)
    : null
  const home = doc.url === '/'
  const payload = await getPayload({ config })
  const authorIDs =
    'authors' in doc
      ? (doc.authors || [])
          .map(relationID)
          .filter((id): id is number => Boolean(id))
      : []
  const tagIDs =
    'tags' in doc
      ? (doc.tags || [])
          .map(relationID)
          .filter((id): id is number => Boolean(id))
      : []
  const [authors, tags] = await Promise.all([
    authorIDs.length
      ? payload.find({
          collection: 'authors',
          where: { id: { in: authorIDs } },
          locale,
          fallbackLocale: false,
          overrideAccess: false,
          depth: 0,
          limit: 100,
        })
      : null,
    tagIDs.length
      ? payload.find({
          collection: 'tags',
          where: { id: { in: tagIDs } },
          locale,
          fallbackLocale: false,
          overrideAccess: false,
          depth: 0,
          limit: 100,
        })
      : null,
  ])
  return (
    <SiteFrame
      locale={locale}
      section={sectionName[collection]}
      header={doc.header}
      footer={doc.footer}
      home={home}
      breadcrumbs={
        !home ? await breadcrumbs(doc.url || '/', locale, doc.title) : undefined
      }
      translation={
        translation ? localizedPath(doc.url || '/', otherLocale) : undefined
      }
    >
      <StructuredData
        path={doc.url || '/'}
        locale={locale}
        preview={Boolean(user)}
      />
      <article id={collection === 'posts' ? 'article' : undefined}>
        {user && (
          <aside className="preview-banner">
            {locale === 'ru' ? 'Предпросмотр черновика' : 'Draft preview'}
            <form method="post" action="/api/preview/exit">
              <input
                type="hidden"
                name="path"
                value={localizedPath(doc.url || '/', locale)}
              />
              <button type="submit">
                {locale === 'ru' ? 'Выйти' : 'Exit preview'}
              </button>
            </form>
          </aside>
        )}
        {(!home ||
          !doc.layout?.some((block) => block.blockType === 'agencyHero')) && (
          <div className="page-heading">
            <a
              className="eyebrow"
              href={localizedPath(
                collection === 'posts'
                  ? '/blog'
                  : collection === 'pages'
                    ? '/'
                    : `/${collection}`,
                locale,
              )}
            >
              ← {locale === 'ru' ? 'Назад к разделу' : 'Back to section'}
            </a>
            <h1>{doc.title}</h1>
            {doc.excerpt && <p className="description">{doc.excerpt}</p>}
            {collection === 'posts' && doc.publishedAt && (
              <time dateTime={doc.publishedAt}>
                {new Intl.DateTimeFormat(locale, {
                  dateStyle: 'long',
                  timeZone: 'Europe/Moscow',
                }).format(new Date(doc.publishedAt))}
              </time>
            )}
            {doc.cover && (
              <FileView file={doc.cover} locale={locale} priority />
            )}
          </div>
        )}
        {authors?.docs.length || tags?.docs.length ? (
          <nav
            className="taxonomy-links"
            aria-label={locale === 'ru' ? 'Авторы и теги' : 'Authors and tags'}
          >
            {authors?.docs
              .filter((author) => author.title)
              .map((author) => (
                <a
                  className="filter-link"
                  href={localizedPath(`/blog/authors/${author.slug}`, locale)}
                  key={`author-${author.id}`}
                >
                  {author.title}
                </a>
              ))}
            {tags?.docs
              .filter((tag) => tag.title)
              .map((tag) => (
                <a
                  className="filter-link"
                  href={localizedPath(`/blog/tags/${tag.slug}`, locale)}
                  key={`tag-${tag.id}`}
                >
                  #{tag.title}
                </a>
              ))}
          </nav>
        ) : null}
        <Blocks blocks={doc.layout} locale={locale} user={user} home={home} />
      </article>
    </SiteFrame>
  )
}
