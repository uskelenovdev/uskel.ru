import assert from 'node:assert/strict'
process.env.NEXT_PUBLIC_SERVER_URL = 'https://uskel.ru'
process.env.DEPLOYMENT_ENV = 'production'
process.env.SITE_INDEXING = 'true'
process.env.INDEXNOW_ENABLED = 'true'
process.env.INDEXNOW_KEY = 'independent-public-verification-test-key'
const { indexNowTask, queueIndexNow } = await import('../src/lib/seo/indexnow')
const handler = indexNowTask.handler
if (typeof handler !== 'function')
  throw new Error('Expected in-process handler')
let event: {
  id: number
  url: string
  status: string
  lastError?: string | null
} = { id: 1, url: 'https://uskel.ru/blog/news/test/', status: 'pending' }
const requests: string[] = []
let state = 'published'
const savedFetch = globalThis.fetch
// Every request is intercepted. This test never submits a URL to a search engine.
globalThis.fetch = async (input, options) => {
  const url = String(input)
  requests.push(url)
  if (url.startsWith('https://uskel.ru/'))
    return new Response(
      state === 'private'
        ? '<meta name="robots" content="noindex">'
        : '<h1>Published</h1>',
      {
        status: state === 'removed' ? 404 : state === 'unavailable' ? 503 : 200,
      },
    )
  assert.equal(url, 'https://api.indexnow.org/indexnow')
  const body = JSON.parse(String(options?.body))
  assert.deepEqual(body.urlList, [event.url])
  assert.equal(body.host, 'uskel.ru')
  assert.equal(body.keyLocation, 'https://uskel.ru/api/indexnow-key')
  return new Response('', { status: 202 })
}
const req = {
  payload: {
    findByID: async () => event,
    update: async ({ data }: { data: Partial<typeof event> }) =>
      Object.assign(event, data),
  },
}
const args = { input: { eventID: 1 }, req } as unknown as Parameters<
  typeof handler
>[0]
try {
  await handler(args)
  assert.equal(event.status, 'sent')
  assert.equal(requests.length, 2)
  await handler(args)
  assert.equal(requests.length, 2, 'already sent event is idempotent')
  event = { ...event, status: 'pending' }
  state = 'private'
  requests.length = 0
  await handler(args)
  assert.equal(event.status, 'skipped')
  assert.equal(requests.length, 1, 'noindex document never notified')
  event = { ...event, status: 'pending' }
  state = 'removed'
  requests.length = 0
  await handler(args)
  assert.equal(event.status, 'sent')
  assert.equal(requests.length, 2, 'deletion is notified')
  event = { ...event, status: 'pending' }
  state = 'unavailable'
  requests.length = 0
  await assert.rejects(async () => handler(args))
  assert.equal(event.status, 'pending')
  assert.equal(
    requests.length,
    1,
    'server errors are retried without notification',
  )
  event = {
    ...event,
    status: 'pending',
    url: 'https://dev.uskel.ru/blog/test/',
  }
  requests.length = 0
  await handler(args)
  assert.equal(event.status, 'skipped')
  assert.equal(requests.length, 0, 'dev is never notified')
} finally {
  globalThis.fetch = savedFetch
}
let queued = 0
let created = 0
let fail = false
const document = {
  id: 2,
  url: '/blog/news/test',
  title: 'Published',
  _status: 'published',
  updatedAt: '2026-12-06T12:00:00Z',
  enabledLocales: ['ru'],
  seo: { indexReady: true },
}
const hookArgs = {
  doc: document,
  previousDoc: null,
  collection: { slug: 'posts' },
  context: {},
  operation: 'update',
  data: {},
  req: {
    query: {},
    payload: {
      find: async () => ({ totalDocs: 0 }),
      create: async () => {
        if (fail) throw Error('Queue unavailable')
        created++
        return { id: 1 }
      },
      jobs: {
        queue: async () => {
          queued++
        },
      },
      logger: { error: () => {} },
    },
  },
} as unknown as Parameters<typeof queueIndexNow>[0]
assert.equal(await queueIndexNow(hookArgs), document)
assert.equal(queued, 1)
assert.equal(created, 1)
await queueIndexNow({ ...hookArgs, previousDoc: document })
assert.equal(queued, 1, 'unchanged publication not requeued')
await queueIndexNow({
  ...hookArgs,
  doc: { ...document, _status: 'draft' },
  req: { ...hookArgs.req, query: { draft: 'true' } },
})
assert.equal(queued, 1, 'draft is not notified')
fail = true
assert.equal(
  await queueIndexNow(hookArgs),
  document,
  'notification queue failure preserves publication',
)
console.log(
  'PASS IndexNow: production gating, deferred queue, public/noindex/delete checks, idempotency, retryable failures and publication preservation; zero external requests',
)
