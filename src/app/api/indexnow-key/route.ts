import { canIndexSite } from '@/lib/seo/urls'
export function GET() {
  const key = process.env.INDEXNOW_KEY || ''
  if (
    !canIndexSite() ||
    process.env.INDEXNOW_ENABLED !== 'true' ||
    !/^[a-zA-Z0-9-]{8,128}$/.test(key)
  )
    return new Response('Not found', { status: 404 })
  return new Response(key, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
