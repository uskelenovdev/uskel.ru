import config from '@payload-config'
import { getPayload, type TypedUser } from 'payload'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Page, Media } from '../../payload-types'
import {
  relationID,
  safeHref,
  localizedPath,
  type Locale,
} from '../../lib/cms/types'
import { AgencyBlocks } from '../site/AgencyBlocks'

type LayoutBlock = NonNullable<Page['layout']>[number]

export async function FileView({
  file,
  caption,
  locale,
  priority = false,
}: {
  file: number | Media
  caption?: string | null
  locale: Locale
  priority?: boolean
}) {
  const payload = await getPayload({ config })
  const media =
    typeof file === 'number'
      ? await payload.findByID({
          collection: 'media',
          id: file,
          locale,
          fallbackLocale: false,
          overrideAccess: false,
        })
      : file
  if (!media.url) return null
  // Only serve file URLs produced by the configured upload adapter.
  if (!media.url.startsWith('/') && !/^https?:\/\//.test(media.url)) return null
  return (
    <figure>
      {media.mimeType?.startsWith('video/') ? (
        <video src={media.url} controls preload="metadata" />
      ) : media.mimeType?.startsWith('image/') ? (
        // CMS uploads already have intrinsic dimensions. S3 resizing strategy follows in deployment.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={media.url}
          alt={media.alt || ''}
          width={media.width || undefined}
          height={media.height || undefined}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
        />
      ) : (
        <a href={media.url}>{caption || media.filename}</a>
      )}
      {(caption || media.caption) && (
        <figcaption>{caption || media.caption}</figcaption>
      )}
    </figure>
  )
}

export async function Blocks({
  blocks,
  locale,
  user,
  home = false,
}: {
  blocks?: LayoutBlock[] | null
  locale: Locale
  user?: TypedUser | null
  home?: boolean
}) {
  const payload = await getPayload({ config })
  return (
    <>
      {await Promise.all(
        (blocks || []).map(async (block, index) => {
          const key = block.id || String(index)
          switch (block.blockType) {
            case 'agencyHero':
            case 'agencyIntro':
            case 'serviceCatalog':
            case 'caseShowcase':
            case 'benefits':
            case 'contactPanel':
              return (
                <AgencyBlocks
                  block={block}
                  locale={locale}
                  user={user}
                  mainHeading={
                    home &&
                    index ===
                      blocks?.findIndex(
                        (item) => item.blockType === 'agencyHero',
                      )
                  }
                  key={key}
                />
              )
            case 'hero':
              return (
                <section className="cms-section cms-hero" key={key}>
                  {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
                  <h2>{block.heading}</h2>
                  <p>{block.description}</p>
                  {block.image && (
                    <FileView file={block.image} locale={locale} />
                  )}
                  <div className="cms-links">
                    {block.links?.map((link, i) => (
                      <a key={i} href={safeHref(link.href)}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                </section>
              )
            case 'text':
              return (
                <section className="cms-section" key={key}>
                  {block.heading && <h2>{block.heading}</h2>}
                  <RichText data={block.body} />
                </section>
              )
            case 'media':
              return (
                <section className="cms-section" key={key}>
                  <FileView
                    file={block.file}
                    caption={block.caption}
                    locale={locale}
                  />
                </section>
              )
            case 'gallery':
              return (
                <section className="cms-section" key={key}>
                  {block.heading && <h2>{block.heading}</h2>}
                  <div className="cms-grid">
                    {block.images?.map((file, i) => (
                      <FileView file={file} locale={locale} key={i} />
                    ))}
                  </div>
                </section>
              )
            case 'features':
              return (
                <section className="cms-section" key={key}>
                  {block.heading && <h2>{block.heading}</h2>}
                  <div className="cms-grid">
                    {block.items?.map((item, i) => (
                      <article key={i}>
                        {item.icon && (
                          <FileView file={item.icon} locale={locale} />
                        )}
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </article>
                    ))}
                  </div>
                </section>
              )
            case 'cta':
              return (
                <section className="cms-section cms-cta" key={key}>
                  <h2>{block.heading}</h2>
                  <p>{block.description}</p>
                  <div className="cms-links">
                    {block.links?.map((link, i) => (
                      <a key={i} href={safeHref(link.href)}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                </section>
              )
            case 'services':
            case 'cases': {
              const cards = await Promise.all(
                (block.items || []).map(async (item) => {
                  const id = relationID(item)
                  if (!id) return null
                  const found = await payload.find({
                    collection: block.blockType,
                    where: { id: { equals: id } },
                    user,
                    draft: Boolean(user),
                    overrideAccess: false,
                    locale,
                    fallbackLocale: false,
                    limit: 1,
                    depth: 0,
                  })
                  return found.docs[0]
                }),
              )
              return (
                <section className="cms-section" key={key}>
                  {block.heading && <h2>{block.heading}</h2>}
                  <div className="cms-grid">
                    {cards.map((card) =>
                      card?.url && card.title ? (
                        <article key={card.id}>
                          <a href={localizedPath(card.url, locale)}>
                            <h3>{card.title}</h3>
                          </a>
                          <p>{card.excerpt}</p>
                        </article>
                      ) : null,
                    )}
                  </div>
                </section>
              )
            }
            case 'shared': {
              const id = relationID(block.section)
              if (!id) return null
              const result = await payload.find({
                collection: 'shared-sections',
                where: { id: { equals: id } },
                user,
                draft: Boolean(user),
                overrideAccess: false,
                locale,
                fallbackLocale: false,
                depth: 0,
                limit: 1,
              })
              const section = result.docs[0]
              // Shared sections cannot contain another shared reference, avoiding cycles.
              return section ? (
                <div data-shared-section={section.id} key={key}>
                  <Blocks blocks={section.layout} locale={locale} user={user} />
                </div>
              ) : null
            }
          }
        }),
      )}
    </>
  )
}
