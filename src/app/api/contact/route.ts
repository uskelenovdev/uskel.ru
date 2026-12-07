import config from '@payload-config'
import { getPayload } from 'payload'
const attempts = new Map<string, { count: number; until: number }>()
export async function POST(request: Request) {
  const url = new URL(request.url)
  const origin = request.headers.get('origin')
  const allowed = new URL(process.env.NEXT_PUBLIC_SERVER_URL || url.origin)
    .origin
  if (origin && origin !== url.origin && origin !== allowed)
    return Response.json({ error: 'Forbidden' }, { status: 403 })
  if (Number(request.headers.get('content-length') || 0) > 20000)
    return Response.json({ error: 'Too large' }, { status: 413 })
  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > 20000) throw Error()
    body = JSON.parse(raw)
    if (!body || Array.isArray(body) || typeof body !== 'object') throw Error()
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }
  const str = (name: string, max: number) =>
    typeof body[name] === 'string'
      ? (body[name] as string).trim().slice(0, max)
      : ''
  if (str('website', 100)) return Response.json({ ok: true })
  const name = str('name', 120),
    phone = str('phone', 24),
    message = str('message', 4000),
    submissionID = str('submissionID', 40)
  if (
    name.length < 2 ||
    !/^\+?[\d ()-]{8,24}$/.test(phone) ||
    phone.replace(/\D/g, '').length < 8 ||
    body.consent !== 'yes' ||
    !/^[-a-f\d]{36}$/i.test(submissionID)
  )
    return Response.json({ error: 'Invalid fields' }, { status: 400 })
  const payload = await getPayload({ config })
  const existing = await payload.find({
    collection: 'leads',
    where: { submissionID: { equals: submissionID } },
    limit: 1,
    depth: 0,
  })
  if (existing.totalDocs) return Response.json({ ok: true, saved: true })
  const key =
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'local'
  const now = Date.now()
  const previous = attempts.get(key)
  const current =
    previous && previous.until > now
      ? previous
      : { count: 0, until: now + 60000 }
  if (current.count >= 5)
    return Response.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': '60' } },
    )
  if (attempts.size >= 1000 && !attempts.has(key)) {
    const oldest = attempts.keys().next().value
    if (oldest) attempts.delete(oldest)
  }
  current.count++
  attempts.set(key, current)
  if (attempts.size > 1000)
    for (const [ip, value] of attempts)
      if (value.until < now) attempts.delete(ip)
  const utm =
    body.utm && typeof body.utm === 'object'
      ? (body.utm as Record<string, unknown>)
      : {}
  try {
    await payload.create({
      collection: 'leads',
      data: {
        name,
        phone,
        message,
        submissionID,
        source: str('source', 500),
        landingPage: str('landingPage', 500),
        referrer: str('referrer', 500),
        consentAt: new Date().toISOString(),
        notification: { status: 'pending', requestedAt: new Date().toISOString() },
        utm: Object.fromEntries(
          ['source', 'medium', 'campaign', 'term', 'content'].map((key) => [
            key,
            typeof utm[key] === 'string'
              ? (utm[key] as string).slice(0, 200)
              : '',
          ]),
        ),
        status: 'new',
      },
    })
  } catch (error) {
    const duplicate = await payload.find({
      collection: 'leads',
      where: { submissionID: { equals: submissionID } },
      limit: 1,
      depth: 0,
    })
    if (!duplicate.totalDocs) {
      payload.logger.error({ err: error }, 'Contact could not be saved')
      return Response.json({ error: 'Unable to save' }, { status: 500 })
    }
  }
  return Response.json({ ok: true, saved: true }, { status: 201 })
}
