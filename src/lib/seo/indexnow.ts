import { createHash } from 'node:crypto'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  TaskConfig,
} from 'payload'
import { absoluteURL, canIndexSite, SITE_ORIGIN } from './urls'
const enabled = () =>
  canIndexSite() &&
  process.env.INDEXNOW_ENABLED === 'true' &&
  /^[a-zA-Z0-9-]{8,128}$/.test(process.env.INDEXNOW_KEY || '')
// Queue persistence is independent of the content transaction. A notification failure
// must not roll back a publication; the worker checks public URLs after commit.
export const queueIndexNow: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
  collection,
}) => {
  if (
    !enabled() ||
    (doc._status === 'draft' && String(req.query?.draft) === 'true')
  )
    return doc
  const relevant = [
    'title',
    'excerpt',
    'layout',
    'url',
    'enabledLocales',
    'seo',
    'cover',
    'publishedAt',
    '_status',
    'authors',
    'tags',
    'direction',
    'category',
    'contentType',
    'video',
  ]
  const snapshot = (value: Record<string, unknown>) =>
    JSON.stringify(Object.fromEntries(relevant.map((k) => [k, value?.[k]])))
  if (previousDoc && snapshot(doc) === snapshot(previousDoc)) return doc
  const candidates = [previousDoc, doc].filter(
    (d) =>
      d?.url &&
      d._status === 'published' &&
      d.seo?.indexReady &&
      !d.seo?.noIndex,
  )
  for (const candidate of candidates)
    for (const locale of candidate.enabledLocales || ['ru']) {
      if (locale !== 'ru' && locale !== 'en') continue
      const url = absoluteURL(candidate.url, locale)
      const fingerprint = createHash('sha256')
        .update(
          `${collection.slug}:${doc.id}:${url}:${doc.updatedAt}:${snapshot(doc)}`,
        )
        .digest('hex')
      try {
        const existing = await req.payload.find({
          collection: 'indexnow-events',
          where: { fingerprint: { equals: fingerprint } },
          limit: 1,
          depth: 0,
          overrideAccess: true,
        })
        if (existing.totalDocs) continue
        const event = await req.payload.create({
          collection: 'indexnow-events',
          data: { fingerprint, url, status: 'pending' },
          overrideAccess: true,
        })
        await req.payload.jobs.queue({
          task: 'indexNow',
          input: { eventID: event.id },
          waitUntil: new Date(Date.now() + 5000),
        })
      } catch (error) {
        req.payload.logger.error({
          msg: 'IndexNow queue failed; publication is preserved',
          error,
        })
      }
    }
  return doc
}
export const deleteIndexNow: CollectionAfterDeleteHook = async (args) => {
  await queueIndexNow({
    ...args,
    previousDoc: args.doc,
    doc: {
      ...args.doc,
      _status: 'deleted',
      updatedAt: new Date().toISOString(),
    },
    operation: 'update',
    data: {},
  })
  return args.doc
}
export const indexNowTask: TaskConfig<{
  input: { eventID: number }
  output: Record<string, never>
}> = {
  slug: 'indexNow',
  label: 'Уведомить IndexNow',
  retries: 5,
  inputSchema: [{ name: 'eventID', type: 'number', required: true }],
  concurrency: ({ input }) => `indexnow:${input.eventID}`,
  handler: async ({ input, req }) => {
    const event = await req.payload.findByID({
      collection: 'indexnow-events',
      id: input.eventID,
      req,
    })
    if (event.status === 'sent' || event.status === 'skipped')
      return { output: {} }
    if (!enabled() || new URL(event.url).origin !== SITE_ORIGIN) {
      await req.payload.update({
        collection: 'indexnow-events',
        id: event.id,
        data: { status: 'skipped' },
        req,
      })
      return { output: {} }
    }
    try {
      // Reject transient, private or not-yet-committed documents before notification.
      const page = await fetch(event.url, {
        redirect: 'manual',
        signal: AbortSignal.timeout(10000),
        cache: 'no-store',
      })
      if (page.status >= 500 || page.status === 429)
        throw new Error(`Public page HTTP ${page.status}`)
      if (page.status === 200) {
        const html = await page.text()
        if (
          /<meta[^>]+(?:name="robots"[^>]+content="[^"]*noindex|content="[^"]*noindex[^>]+name="robots")/i.test(
            html,
          ) ||
          page.headers.get('x-robots-tag')?.includes('noindex')
        ) {
          await req.payload.update({
            collection: 'indexnow-events',
            id: event.id,
            data: { status: 'skipped' },
            req,
          })
          return { output: {} }
        }
      } else if (![301, 308, 404, 410].includes(page.status))
        throw new Error(`Unexpected public page HTTP ${page.status}`)
      const response = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          host: 'uskel.ru',
          key: process.env.INDEXNOW_KEY,
          keyLocation: `${SITE_ORIGIN}/api/indexnow-key`,
          urlList: [event.url],
        }),
        signal: AbortSignal.timeout(10000),
      })
      if (![200, 202].includes(response.status))
        throw new Error(`IndexNow HTTP ${response.status}`)
      await req.payload.update({
        collection: 'indexnow-events',
        id: event.id,
        data: { status: 'sent', httpStatus: response.status, lastError: null },
        req,
      })
    } catch (error) {
      await req.payload.update({
        collection: 'indexnow-events',
        id: event.id,
        data: {
          lastError:
            error instanceof Error ? error.message : 'Notification failed',
        },
      })
      throw error
    }
    return { output: {} }
  },
}

// Changes to shared blocks, taxonomy and site chrome can alter public pages too.
export async function queueRelatedIndexNow(
  req: Parameters<CollectionAfterChangeHook>[0]['req'],
  revision: string,
) {
  if (!enabled()) return
  try {
    for (const collection of ['pages', 'services', 'cases', 'posts'] as const) {
      const result = await req.payload.find({
        collection,
        where: {
          and: [
            { _status: { equals: 'published' } },
            { 'seo.indexReady': { equals: true } },
          ],
        },
        draft: false,
        pagination: false,
        depth: 0,
        overrideAccess: true,
      })
      for (const doc of result.docs)
        await queueIndexNow({
          collection: req.payload.collections[collection].config,
          context: req.context,
          data: {},
          doc: { ...doc, updatedAt: revision },
          previousDoc: null,
          operation: 'update',
          req,
        })
    }
  } catch (error) {
    req.payload.logger.error({
      msg: 'IndexNow related-page scan failed; content change is preserved',
      error,
    })
  }
}
