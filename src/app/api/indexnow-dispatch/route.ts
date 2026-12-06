import { getPayload } from 'payload'
import config from '@payload-config'
import { hasJobsToken } from '@/lib/cms/scheduling'
import { isAdmin } from '@/access'
import { canIndexSite } from '@/lib/seo/urls'

// Repair an outbox event persisted before a queueing failure or process restart.
// This does not bypass the retry limit for a task that has already failed.
export async function POST(request: Request) {
  const payload = await getPayload({ config })
  if (!hasJobsToken({ headers: request.headers })) {
    const { user } = await payload.auth({ headers: request.headers })
    if (!isAdmin(user))
      return Response.json({ error: 'Forbidden' }, { status: 403 })
  }
  if (!canIndexSite() || process.env.INDEXNOW_ENABLED !== 'true')
    return Response.json({ queued: 0 })
  let queued = 0
  let page = 1
  let more = true
  while (more && queued < 20) {
    const pending = await payload.find({
      collection: 'indexnow-events',
      where: { status: { equals: 'pending' } },
      limit: 50,
      page,
      sort: 'createdAt',
      depth: 0,
    })
    for (const event of pending.docs) {
      if (queued >= 20) break
      const jobs = await payload.find({
        collection: 'payload-jobs',
        where: {
          and: [
            { taskSlug: { equals: 'indexNow' } },
            { 'input.eventID': { equals: event.id } },
          ],
        },
        limit: 1,
        depth: 0,
      })
      if (jobs.totalDocs) continue
      await payload.jobs.queue({
        task: 'indexNow',
        input: { eventID: event.id },
        waitUntil: new Date(Date.now() + 5000),
      })
      queued++
    }
    more = pending.hasNextPage
    page++
  }
  return Response.json({ queued })
}
