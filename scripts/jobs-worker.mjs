import { createHash } from 'node:crypto'
import { setTimeout } from 'node:timers/promises'

if (!process.env.PAYLOAD_SECRET) throw new Error('PAYLOAD_SECRET is required')
const token = createHash('sha256')
  .update(`uskel-jobs:${process.env.PAYLOAD_SECRET}`)
  .digest('hex')
const baseURL =
  process.env.JOBS_SERVER_URL ||
  process.env.NEXT_PUBLIC_SERVER_URL ||
  'http://localhost:3000'
let stopping = false
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => {
    stopping = true
  })
console.log('Scheduled publication worker started; polling every 15 seconds.')
do {
  try {
    const dispatch = await fetch(new URL('/api/indexnow-dispatch', baseURL), {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(15000),
    })
    if (!dispatch.ok)
      console.error(
        `IndexNow outbox dispatcher returned HTTP ${dispatch.status}`,
      )
    const mail = await fetch(new URL('/api/lead-notifications', baseURL), {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(15000),
    })
    if (!mail.ok)
      console.error(`Lead email dispatcher returned HTTP ${mail.status}`)
    const response = await fetch(
      new URL('/api/payload-jobs/run?limit=20', baseURL),
      {
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(15000),
      },
    )
    if (!response.ok)
      console.error(`Job runner returned HTTP ${response.status}`)
  } catch {
    console.error('Job runner unavailable; retrying on the next tick.')
  }
  if (stopping || process.argv.includes('--once')) break
  await setTimeout(15000)
} while (!stopping)
