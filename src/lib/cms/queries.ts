import 'server-only'
import config from '@payload-config'
import { getPayload, type Where, type TypedUser } from 'payload'
import { unstable_cache } from 'next/cache'
import { contentCollections, type Locale } from './types'
import { CONTENT_TAG } from '../../hooks/content'

export async function loadDocument(path: string, locale: Locale, user?: TypedUser | null) {
  const payload = await getPayload({ config })
  for (const collection of contentCollections) {
    const where: Where = { url: { equals: path } }
    const result = await payload.find({ collection, locale, fallbackLocale: false, where, user, overrideAccess: false, draft: Boolean(user), depth: 0, limit: 1 })
    const doc = result.docs[0]
    if (doc?.title) return { collection, doc }
  }
  return null
}
export const getPublicDocument = unstable_cache((path: string, locale: Locale) => loadDocument(path, locale), ['cms-document'], { revalidate: 3600, tags: [CONTENT_TAG] })
export const getSettings = unstable_cache(async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site-settings', locale, fallbackLocale: false, depth: 0, overrideAccess: false })
}, ['site-settings'], { revalidate: 3600, tags: [CONTENT_TAG] })

export const getRedirect = unstable_cache(async (path: string) => {
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'redirects', where: { from: { equals: path } }, limit: 1, overrideAccess: false })
  return result.docs[0]?.to || null
}, ['cms-redirect'], { revalidate: 3600, tags: [CONTENT_TAG] })
