import { queueRelatedIndexNow } from '../lib/seo/indexnow'
import { revalidateTag } from 'next/cache'
import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionBeforeValidateHook,
  type GlobalAfterChangeHook,
} from 'payload'
import { relationID, type ContentCollection } from '../lib/cms/types'

export const CONTENT_TAG = 'cms-content'
export function invalidateContent() {
  try {
    revalidateTag(CONTENT_TAG, { expire: 0 })
  } catch (error) {
    // CLI migrations and seeds have no Next.js request store.
    if (
      !(error instanceof Error) ||
      !/static generation store|work store|request store/i.test(error.message)
    )
      throw error
  }
}
export const invalidateCollection: CollectionAfterChangeHook = async ({
  doc,
  req,
}) => {
  invalidateContent()
  if (doc._status !== 'draft')
    await queueRelatedIndexNow(req, doc.updatedAt || new Date().toISOString())
  return doc
}
export const invalidateGlobal: GlobalAfterChangeHook = async ({ doc, req }) => {
  invalidateContent()
  await queueRelatedIndexNow(req, doc.updatedAt || new Date().toISOString())
  return doc
}

export const buildContentURL =
  (collection: ContentCollection): CollectionBeforeValidateHook =>
  async ({ data, originalDoc, req }) => {
    if (!data) return data
    const merged = { ...originalDoc, ...data }
    if (!merged.slug) return data
    let url = `/${merged.slug}`
    const publishing = merged._status === 'published'
    if (collection === 'pages')
      url = merged.slug === 'home' ? '/' : `/${merged.slug}`
    if (collection === 'cases') {
      const id = relationID(merged.category)
      if (id) {
        const category = await req.payload.findByID({
          collection: 'case-categories',
          id,
          req,
          depth: 0,
        })
        url = `/cases/${category.slug}/${merged.slug}`
        const redirect = await req.payload.find({
          collection: 'redirects',
          where: { from: { equals: url } },
          limit: 1,
          depth: 0,
          req,
        })
        if (redirect.totalDocs)
          throw new APIError(
            'Адрес кейса занят историческим перенаправлением. Выберите другой slug.',
            400,
          )
      } else {
        if (publishing) throw new APIError('Выберите категорию кейса.', 400)
        data.url = null
        return data
      }
    }
    if (collection === 'services') {
      const id = relationID(merged.direction)
      if (id) {
        const direction = await req.payload.findByID({
          collection: 'service-directions',
          id,
          req,
          depth: 0,
        })
        url = `/services/${direction.slug}/${merged.slug}`
      } else if (publishing)
        throw new APIError('Выберите направление услуги.', 400)
    }
    if (collection === 'posts') {
      const typeID = relationID(merged.contentType)
      if (!typeID) {
        if (publishing) throw new APIError('Выберите тип контента.', 400)
        return data
      }
      const type = await req.payload.findByID({
        collection: 'content-types',
        id: typeID,
        req,
        depth: 0,
      })
      url = `/blog/${type.slug}/${merged.slug}`
      const categoryID = relationID(merged.category)
      if (type.categoryMode === 'required') {
        if (!categoryID) {
          if (publishing)
            throw new APIError(
              'Для этого типа контента категория обязательна.',
              400,
            )
          return data
        }
        const category = await req.payload.findByID({
          collection: 'blog-categories',
          id: categoryID,
          req,
          depth: 0,
        })
        if (relationID(category.contentType) !== typeID)
          throw new APIError(
            'Категория должна относиться к выбранному типу контента.',
            400,
          )
        url = `/blog/${type.slug}/${category.slug}/${merged.slug}`
      } else if (categoryID)
        throw new APIError(
          'У выбранного типа контента категории не используются.',
          400,
        )
    }
    data.url = url
    if (publishing && !merged.publishedAt)
      data.publishedAt = new Date().toISOString()
    return data
  }

export const maintainRedirects: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
  collection,
}) => {
  if (
    doc.url &&
    previousDoc?.url &&
    previousDoc.url !== doc.url &&
    previousDoc._status === 'published' &&
    doc._status === 'published'
  ) {
    const existing = await req.payload.find({
      collection: 'redirects',
      where: { from: { equals: previousDoc.url } },
      limit: 1,
      req,
    })
    if (existing.docs[0])
      await req.payload.update({
        collection: 'redirects',
        id: existing.docs[0].id,
        data: { to: doc.url },
        req,
      })
    else
      await req.payload.create({
        collection: 'redirects',
        data: { from: previousDoc.url, to: doc.url },
        req,
      })
  }
  // Collection-wide tag also includes all reverse references and archive lists.
  if (collection.slug) invalidateContent()
  return doc
}
