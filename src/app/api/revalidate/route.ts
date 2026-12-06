import { hasJobsToken } from '@/lib/cms/scheduling'
import { invalidateContent } from '@/hooks/content'

export async function POST(request: Request) {
  if (!hasJobsToken(request))
    return Response.json({ error: 'Forbidden' }, { status: 403 })
  invalidateContent()
  return Response.json({ revalidated: true })
}
