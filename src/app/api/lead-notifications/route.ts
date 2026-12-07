import { getPayload } from 'payload'
import config from '@payload-config'
import { hasJobsToken } from '@/lib/cms/scheduling'
import { isAdmin } from '@/access'
import { dispatchLeadNotifications } from '@/lib/email/leads'
export async function POST(request: Request) {
  const payload = await getPayload({ config })
  if (!hasJobsToken({ headers: request.headers })) {
    const { user } = await payload.auth({ headers: request.headers })
    if (!isAdmin(user))
      return Response.json({ error: 'Forbidden' }, { status: 403 })
  }
  return Response.json(await dispatchLeadNotifications(payload))
}
