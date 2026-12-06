import { getPayload } from 'payload'
import config from '@payload-config'
import { relationID, type Locale } from '../cms/types'
import type { SEODocument } from './content'
import { mediaURL } from './page'
import { SITE_ORIGIN } from './urls'
export async function videoMetadata(doc: SEODocument, locale: Locale) {
  const video = doc.video
  if (
    !video?.name ||
    !video.description ||
    !video.uploadedAt ||
    !video.thumbnail ||
    !video.file
  )
    return null
  const payload = await getPayload({ config })
  const id = relationID(video.file)
  if (!id) return null
  const [thumbnail, file] = await Promise.all([
    mediaURL(video.thumbnail, locale),
    payload.findByID({ collection: 'media', id, overrideAccess: false }),
  ])
  if (!thumbnail || !file.url || !file.mimeType?.startsWith('video/'))
    return null
  return {
    name: video.name,
    description: video.description,
    uploadDate: video.uploadedAt,
    thumbnailUrl: thumbnail,
    contentUrl: new URL(file.url, SITE_ORIGIN).href,
  }
}
