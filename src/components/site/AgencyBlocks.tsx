import Image from 'next/image'
import config from '@payload-config'
import { getPayload, type TypedUser } from 'payload'
import type { Page, Case } from '@/payload-types'
import { FileView } from '../cms/Blocks'
import {
  relationID,
  localizedPath,
  localizedHref,
  type Locale,
} from '@/lib/cms/types'
import { CaseGrid } from './CaseGrid'
import { ContactForm } from './ContactForm'
type Block = NonNullable<Page['layout']>[number]
type AgencyBlock = Extract<
  Block,
  {
    blockType:
      | 'agencyHero'
      | 'agencyIntro'
      | 'serviceCatalog'
      | 'caseShowcase'
      | 'benefits'
      | 'contactPanel'
  }
>
const href = localizedHref
export function Highlight({
  text,
  phrase,
}: {
  text: string
  phrase?: string | null
}) {
  const start = phrase ? text.indexOf(phrase) : -1
  return start < 0 || !phrase ? (
    <>{text}</>
  ) : (
    <>
      {text.slice(0, start)}
      <strong>{phrase}</strong>
      {text.slice(start + phrase.length)}
    </>
  )
}
export function ProjectCard({
  project,
  locale,
  featured = false,
}: {
  project: Case
  locale: Locale
  featured?: boolean
}) {
  return (
    <article className={`project-card ${featured ? 'featured' : ''}`}>
      <a href={localizedPath(project.url || `/cases/${project.slug}`, locale)}>
        <div className="project-caption">
          <span>
            <Image
              unoptimized
              src={
                featured
                  ? '/design/case-arrow.svg'
                  : '/design/case-arrow-small.svg'
              }
              alt=""
              width={18}
              height={18}
            />
            {project.title}
          </span>
          <time>{project.year}</time>
        </div>
        <div className="project-image">
          {project.cover && <FileView file={project.cover} locale={locale} />}
        </div>
      </a>
    </article>
  )
}
export async function AgencyBlocks({
  block,
  locale,
  user,
  mainHeading,
}: {
  block: AgencyBlock
  locale: Locale
  user?: TypedUser | null
  mainHeading?: boolean
}) {
  const payload = await getPayload({ config })
  switch (block.blockType) {
    case 'agencyHero': {
      const Heading = mainHeading ? 'h1' : 'h2'
      return (
        <section className="agency-hero" data-fluid-strength="1">
          <Heading className="hero-wordmark">
            {block.lines.map((line, i) => (
              <span className="hero-line" key={i}>
                <em>{line.accent}</em>
                {line.text}{' '}
              </span>
            ))}
          </Heading>
          <div className="hero-description">
            <h2>{block.title}</h2>
            <p>{block.description}</p>
            <a className="button" href={href(block.link.href, locale)}>
              {block.link.label}
            </a>
          </div>
        </section>
      )
    }
    case 'agencyIntro':
      return (
        <section className="agency-intro" data-fluid-strength="0.13">
          <p className="intro-eyebrow">{block.eyebrow}</p>
          <h2 className="display-heading split-heading">
            {block.heading.split('\n').map((line, i) => (
              <span key={i}>{line} </span>
            ))}
          </h2>
          <div className="intro-grid">
            {block.items?.map((item, i) => (
              <article key={i}>
                {item.image ? (
                  <FileView file={item.image} locale={locale} />
                ) : (
                  item.icon && (
                    <div className="feature-icon">
                      <Image
                        unoptimized
                        src={`/design/${item.icon}.svg`}
                        alt=""
                        width={59}
                        height={59}
                      />
                    </div>
                  )
                )}
                <p>
                  <Highlight text={item.text} phrase={item.highlight} />
                </p>
              </article>
            ))}
          </div>
        </section>
      )
    case 'serviceCatalog': {
      const services = await Promise.all(
        (block.items || []).map(async (item) => {
          const id = relationID(item)
          if (!id) return null
          const result = await payload.find({
            collection: 'services',
            where: { id: { equals: id } },
            locale,
            fallbackLocale: false,
            overrideAccess: false,
            user,
            draft: Boolean(user),
            depth: 0,
            limit: 1,
          })
          return result.docs[0]
        }),
      )
      return (
        <section
          className="service-catalog light-panel"
          data-fluid-strength="0.2"
        >
          <div className="catalog-heading">
            <picture>
              <source
                media="(max-width: 600px)"
                srcSet="/design/services-mark-mobile.svg"
              />
              <Image
                unoptimized
                src="/design/services-mark.svg"
                alt=""
                width={116}
                height={116}
              />
            </picture>
            <h2 className="display-heading split-heading">
              {block.heading.split('\n').map((line, i) => (
                <span key={i}>{line} </span>
              ))}
            </h2>
          </div>
          <div className="services-grid">
            {services
              .filter((item) => item?.title)
              .map(
                (service, i) =>
                  service && (
                    <article key={service.id}>
                      <span className="item-number">
                        ({String(i + 1).padStart(2, '0')})
                      </span>
                      <div>
                        <h3>
                          <a href={localizedPath(service.url || '/', locale)}>
                            {service.title}
                          </a>
                        </h3>
                        <span className="service-divider">
                          <picture>
                            <source
                              media="(max-width:700px)"
                              srcSet="/design/divider-mobile.svg"
                            />
                            <Image
                              unoptimized
                              src="/design/divider.svg"
                              width={440}
                              height={1}
                              alt=""
                            />
                          </picture>
                        </span>
                        <p>{service.excerpt}</p>
                      </div>
                    </article>
                  ),
              )}
          </div>
          <a className="text-link" href={href(block.link.href, locale)}>
            {block.link.label} ↗
          </a>
        </section>
      )
    }
    case 'caseShowcase': {
      const projects = await Promise.all(
        (block.items || []).map(async (item) => {
          const id = relationID(item)
          if (!id) return null
          const result = await payload.find({
            collection: 'cases',
            where: { id: { equals: id } },
            locale,
            fallbackLocale: false,
            overrideAccess: false,
            user,
            draft: Boolean(user),
            depth: 0,
            limit: 1,
          })
          return result.docs[0]
        }),
      )
      return (
        <section className="case-showcase" data-fluid-strength="0.2">
          <div className="showcase-heading">
            <div>
              <p>{block.introTitle}</p>
              <p>{block.description}</p>
            </div>
            <h2 className="display-heading split-heading">
              {block.heading.split('\n').map((line, i) => (
                <span key={i}>{line} </span>
              ))}
            </h2>
          </div>
          <CaseGrid
            cards={projects
              .filter((item) => item?.title)
              .map(
                (item, i) =>
                  item && (
                    <ProjectCard
                      project={item}
                      locale={locale}
                      featured={i === 0}
                      key={item.id}
                    />
                  ),
              )}
            moreLabel={block.moreLabel}
          />
          <div className="catalog-actions">
            <a
              className="button button-secondary"
              href={href(block.link.href, locale)}
            >
              {block.link.label}
            </a>
          </div>
        </section>
      )
    }
    case 'benefits':
      return (
        <section className="agency-benefits" data-fluid-strength="1">
          <h2 className="display-heading">{block.heading}</h2>
          <p>{block.description}</p>
          <div className="benefit-tags">
            {block.items?.map((item, i) => (
              <span key={i}>{item.text}</span>
            ))}
          </div>
        </section>
      )
    case 'contactPanel':
      return (
        <section
          className="contact-panel light-panel"
          data-fluid-strength="0.65"
          id="contact"
        >
          <picture className="contact-mark">
            <source
              media="(max-width:600px)"
              srcSet="/design/contact-mark-mobile.svg"
            />
            <Image
              unoptimized
              src="/design/contact-mark.svg"
              alt=""
              width={321.327}
              height={321.328}
            />
          </picture>
          <h2>{block.heading}</h2>
          <p>{block.description}</p>
          <ContactForm
            labels={{ ...block, privacyLink: href(block.privacyLink, locale) }}
            locale={locale}
          />
        </section>
      )
  }
}
