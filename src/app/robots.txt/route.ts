export const dynamic = 'force-dynamic'
import { canIndexSite, SITE_ORIGIN } from '@/lib/seo/urls'
export function GET() {
  return new Response(
    canIndexSite()
      ? `User-agent: *\nDisallow: /admin\nDisallow: /api/\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`
      : 'User-agent: *\nDisallow: /\n',
    {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'X-Robots-Tag': 'noindex',
      },
    },
  )
}
