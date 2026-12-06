export const dynamic = 'force-dynamic'
import { sitemapIndex } from '@/lib/seo/sitemaps'
import { xmlResponse } from '@/lib/seo/feeds'
export async function GET() {
  return xmlResponse(await sitemapIndex())
}
