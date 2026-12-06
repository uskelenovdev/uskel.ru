import { sitemapPart, sitemapGroups } from '@/lib/seo/sitemaps'
import { xmlResponse } from '@/lib/seo/feeds'
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params
  const group = file.replace(/\.xml$/, '')
  if (!file.endsWith('.xml') || !sitemapGroups.includes(group))
    return new Response('Not found', { status: 404 })
  return xmlResponse(await sitemapPart(group))
}
