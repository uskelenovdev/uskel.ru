import 'server-only'
import config from '@payload-config'
import { getPayload, type Where, type TypedUser } from 'payload'
import { unstable_cache } from 'next/cache'
import { contentCollections, type Locale } from './types'
import { CONTENT_TAG } from '../../hooks/content'

export async function loadDocument(
  path: string,
  locale: Locale,
  user?: TypedUser | null,
) {
  const payload = await getPayload({ config })
  for (const collection of contentCollections) {
    const where: Where = { url: { equals: path } }
    const result = await payload.find({
      collection,
      locale,
      fallbackLocale: false,
      where,
      user,
      overrideAccess: false,
      draft: Boolean(user),
      depth: 0,
      limit: 1,
    })
    const doc = result.docs[0]
    if (doc?.title) return { collection, doc }
  }
  return null
}
export const getPublicDocument = unstable_cache(
  (path: string, locale: Locale) => loadDocument(path, locale),
  ['cms-document'],
  { revalidate: 3600, tags: [CONTENT_TAG] },
)
export const getSettings = unstable_cache(
  async (locale: Locale) => {
    const payload = await getPayload({ config })
    return payload.findGlobal({
      slug: 'site-settings',
      locale,
      fallbackLocale: false,
      depth: 0,
      overrideAccess: false,
    })
  },
  ['site-settings'],
  { revalidate: 3600, tags: [CONTENT_TAG] },
)

export const getRedirect = unstable_cache(
  async (path: string) => {
    const payload = await getPayload({ config })
    const visited = new Set<string>()
    let target = path
    for (let hop = 0; hop < 20; hop++) {
      if (visited.has(target)) return null
      visited.add(target)
      const result = await payload.find({
        collection: 'redirects',
        where: { from: { equals: target } },
        limit: 1,
        overrideAccess: false,
      })
      if (!result.docs[0]) {
        const page = target.match(
          /^(\/cases\/(?:category\/)?[^/]+)(\/page\/[1-9]\d*)$/,
        )
        if (page) {
          const archive = await payload.find({
            collection: 'redirects',
            where: { from: { equals: page[1] } },
            limit: 1,
            overrideAccess: false,
          })
          if (archive.docs[0]) {
            target = archive.docs[0].to + page[2]
            continue
          }
        }
        return target === path ? null : target
      }
      target = result.docs[0].to
    }
    return null
  },
  ['cms-redirect'],
  { revalidate: 3600, tags: [CONTENT_TAG] },
)
