import type { Locale } from '../cms/types'

export interface SEOFields {
  title?: string | null
  description?: string | null
  image?: unknown
  noIndex?: boolean | null
  indexReady?: boolean | null
}
export interface SEODocument {
  id: number
  title: string
  slug: string
  url?: string | null
  excerpt?: string | null
  description?: string | null
  bio?: string | null
  seo?: SEOFields
  cover?: unknown
  photo?: unknown
  updatedAt?: string
  publishedAt?: string | null
  enabledLocales?: string[]
  layout?: unknown[] | null
  direction?: unknown
  category?: unknown
  contentType?: unknown
  authors?: unknown[] | null
  tags?: unknown[] | null
  schemaType?: string | null
  categoryMode?: string
  parent?: unknown
  freshFeed?: boolean | null
  video?: {
    name?: string | null
    description?: string | null
    thumbnail?: unknown
    file?: unknown
    uploadedAt?: string | null
  }
}
export interface Entry {
  path: string
  title: string
  description: string
  locale: Locale
  kind: string
  seo?: SEOFields
  doc?: SEODocument
  count?: number
  modified?: string
}
export function richText(value: unknown): string {
  if (!value || typeof value !== 'object') return ''
  const node = value as { text?: unknown; children?: unknown[]; root?: unknown }
  if (typeof node.text === 'string') return node.text
  return (
    node.root
      ? richText(node.root)
      : (node.children || []).map(richText).join(' ')
  )
    .replace(/\s+/g, ' ')
    .trim()
}
export function editorialText(
  blocks: unknown[] | null | undefined,
  shared: Map<number, SEODocument> = new Map(),
  visited = new Set<number>(),
): string {
  return (blocks || [])
    .map((value) => {
      const b = value as Record<string, unknown>
      if (b.blockType === 'shared') {
        const id =
          typeof b.section === 'number'
            ? b.section
            : Number((b.section as { id?: number })?.id)
        if (visited.has(id)) return ''
        visited.add(id)
        return editorialText(shared.get(id)?.layout, shared, visited)
      }
      if (b.blockType === 'text')
        return [b.heading, richText(b.body)].filter(Boolean).join(' ')
      if (b.blockType === 'agencyHero')
        return String(b.description || b.title || '')
      if (['agencyIntro', 'benefits'].includes(String(b.blockType)))
        return [
          b.heading,
          b.description,
          ...(
            (b.items || []) as { title?: string; description?: string }[]
          ).flatMap((x) => [x.title, x.description]),
        ]
          .filter(Boolean)
          .join(' ')
      if (b.blockType === 'hero')
        return [b.heading, b.description].filter(Boolean).join(' ')
      if (b.blockType === 'features')
        return [
          b.heading,
          ...(
            (b.items || []) as { title?: string; description?: string }[]
          ).flatMap((x) => [x.title, x.description]),
        ]
          .filter(Boolean)
          .join(' ')
      return ''
    })
    .filter(Boolean)
    .join('\n\n')
}
export const ready = (entry: Entry) =>
  Boolean(
    entry.seo?.indexReady &&
      !entry.seo?.noIndex &&
      (entry.count === undefined || entry.count > 0),
  )
