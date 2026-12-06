import { queueRelatedIndexNow } from '../lib/seo/indexnow'
import {
  APIError,
  type CollectionBeforeChangeHook,
  type CollectionAfterChangeHook,
  type CollectionBeforeDeleteHook,
  type CollectionSlug,
  type PayloadRequest,
} from 'payload'
import { relationID } from '../lib/cms/types'
import { invalidateContent } from './content'

export const validateParent: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  req,
  collection,
}) => {
  let id = relationID(data.parent)
  const visited = new Set<number>(originalDoc?.id ? [originalDoc.id] : [])
  while (id) {
    if (visited.has(id))
      throw new APIError(
        'Родительские категории не могут образовывать цикл.',
        400,
      )
    visited.add(id)
    const parent = await req.payload.findByID({
      collection: collection.slug,
      id,
      req,
      depth: 0,
    })
    id = relationID('parent' in parent ? parent.parent : undefined)
  }
  return data
}

export const refreshRelatedURLs: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  collection,
  req,
}) => {
  invalidateContent()
  await queueRelatedIndexNow(req, doc.updatedAt || new Date().toISOString())
  if (
    !previousDoc?.id ||
    (doc.slug === previousDoc.slug &&
      doc.categoryMode === previousDoc.categoryMode)
  )
    return doc
  const sources: Record<string, { collection: CollectionSlug; field: string }> =
    {
      'content-types': { collection: 'posts', field: 'contentType' },
      'blog-categories': { collection: 'posts', field: 'category' },
      'service-directions': { collection: 'services', field: 'direction' },
      'case-categories': { collection: 'cases', field: 'category' },
    }
  if (collection.slug === 'case-categories' && doc.slug !== previousDoc.slug) {
    await saveCaseArchiveRedirect(
      req,
      `/cases/${previousDoc.slug}`,
      `/cases/${doc.slug}`,
    )
    await saveCaseArchiveRedirect(
      req,
      `/cases/category/${previousDoc.slug}`,
      `/cases/${doc.slug}`,
    )
  }
  const source = sources[collection.slug]
  if (source) {
    const related = await req.payload.find({
      collection: source.collection,
      where: { [source.field]: { equals: doc.id } },
      pagination: false,
      draft: false,
      req,
      depth: 0,
    })
    for (const item of related.docs) {
      // Payload updates start from the latest version. Do not silently publish pending edits.
      const latest = await req.payload.findByID({
        collection: source.collection,
        id: item.id,
        draft: true,
        depth: 0,
        req,
      })
      if (
        '_status' in latest &&
        latest._status === 'draft' &&
        '_status' in item &&
        item._status === 'published'
      )
        throw new APIError(
          'У связанной записи есть неопубликованные правки. Сначала опубликуйте или отмените их, затем измените slug справочника.',
          400,
        )
      await req.payload.update({
        collection: source.collection,
        id: item.id,
        data: { slug: 'slug' in item ? item.slug : undefined },
        req,
      })
    }
  }
  return doc
}

export const preventReferencedDeletion: CollectionBeforeDeleteHook = async ({
  id,
  req,
  collection,
}) => {
  const references: Record<string, Array<[CollectionSlug, string]>> = {
    'service-directions': [
      ['service-directions', 'parent'],
      ['services', 'direction'],
    ],
    'case-categories': [
      ['case-categories', 'parent'],
      ['cases', 'category'],
    ],
    'content-types': [
      ['blog-categories', 'contentType'],
      ['posts', 'contentType'],
    ],
    'blog-categories': [['posts', 'category']],
    tags: [['posts', 'tags']],
  }
  for (const [source, field] of references[collection.slug] || []) {
    const found = await req.payload.find({
      collection: source,
      where: { [field]: { equals: id } },
      draft: true,
      limit: 1,
      req,
      depth: 0,
    })
    if (found.totalDocs)
      throw new APIError(
        'Сначала удалите или перенесите связанные записи.',
        400,
      )
  }
  invalidateContent()
}

// Archive paths must not shadow historical case URLs or editorial redirects.
export const validateCaseCategoryPath: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  req,
}) => {
  const slug = data.slug ?? originalDoc?.slug
  if (!slug || slug === originalDoc?.slug) return data
  const path = `/cases/${slug}`
  const [cases, redirects] = await Promise.all([
    req.payload.find({
      collection: 'cases',
      where: { url: { equals: path } },
      draft: true,
      limit: 1,
      depth: 0,
      req,
    }),
    req.payload.find({
      collection: 'redirects',
      where: { from: { equals: path } },
      limit: 1,
      depth: 0,
      req,
    }),
  ])
  if (cases.totalDocs || redirects.totalDocs)
    throw new APIError(
      'Адрес категории занят старым URL кейса или перенаправлением. Выберите другой slug.',
      400,
    )
  return data
}
async function saveCaseArchiveRedirect(
  req: PayloadRequest,
  from: string,
  to: string,
) {
  const found = await req.payload.find({
    collection: 'redirects',
    where: { from: { equals: from } },
    limit: 1,
    req,
  })
  if (found.docs[0])
    await req.payload.update({
      collection: 'redirects',
      id: found.docs[0].id,
      data: { to },
      req,
    })
  else
    await req.payload.create({
      collection: 'redirects',
      data: { from, to },
      req,
    })
}
