import { createHash, timingSafeEqual } from 'node:crypto'
import { APIError, type Endpoint, type PayloadRequest, type Where } from 'payload'

export const jobsToken = () => createHash('sha256').update(`uskel-jobs:${process.env.PAYLOAD_SECRET}`).digest('hex')
export const hasJobsToken = (req: Pick<PayloadRequest, 'headers'>) => {
  const supplied = req.headers.get('authorization')?.replace(/^Bearer /, '') || ''
  const expected = jobsToken()
  const buffer = Buffer.from(supplied)
  return buffer.length === Buffer.byteLength(expected) && timingSafeEqual(buffer, Buffer.from(expected))
}
const scheduledForPost = (id: string): Where => ({ and: [
  { taskSlug: { equals: 'schedulePublish' } }, { 'input.doc.relationTo': { equals: 'posts' } },
  { or: [{ 'input.doc.value': { equals: id } }, { 'input.doc.value': { equals: Number(id) } }] },
  { completedAt: { exists: false } }, { processing: { equals: false } },
] })

export const scheduleEndpoints: Endpoint[] = [{
  path: '/:id/schedule', method: 'post', handler: async (req) => {
    if (!req.user) throw new APIError('Требуется авторизация.', 401)
    const id = String(req.routeParams?.id || '')
    await req.payload.findByID({ collection: 'posts', id: Number(id), req, overrideAccess: false, draft: true })
    const body = req.data ?? await req.json?.() ?? {}
    const date = new Date(body.publishAt)
    if (!Number.isFinite(date.getTime()) || date.getTime() <= Date.now()) throw new APIError('Выберите дату в будущем.', 400)
    const locale = body.locale === 'en' ? 'en' : 'ru'
    await req.payload.jobs.cancel({ where: scheduledForPost(id), req, overrideAccess: false })
    const job = await req.payload.jobs.queue({
      task: 'schedulePublish', waitUntil: date, req, overrideAccess: false,
      // Native scheduled-publish UI queries the JSON document ID as a string,
      // even though generated relationship types describe the numeric DB ID.
      input: { type: 'publish', locale, doc: { relationTo: 'posts', value: id as unknown as number }, user: { relationTo: 'users', value: req.user.id } },
    })
    return Response.json({ id: job.id, publishAt: date.toISOString(), locale })
  },
}, {
  path: '/:id/schedule', method: 'delete', handler: async (req) => {
    if (!req.user) throw new APIError('Требуется авторизация.', 401)
    const id = String(req.routeParams?.id || '')
    await req.payload.findByID({ collection: 'posts', id: Number(id), req, overrideAccess: false })
    await req.payload.jobs.cancel({ where: scheduledForPost(id), req, overrideAccess: false })
    return Response.json({ cancelled: true })
  },
}]
