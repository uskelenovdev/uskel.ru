import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { getInventory } from '@/lib/seo/inventory'
import { parsePagePath } from '@/lib/seo/urls'
const font = readFile(join(process.cwd(), 'public/fonts/Manrope-Bold.ttf'))
export async function GET(request: Request) {
  const search = new URL(request.url).searchParams
  const locale = search.get('locale') === 'en' ? 'en' : 'ru'
  const parsed = parsePagePath(search.get('path') || '/')
  const entry = (await getInventory(locale)).entries.find(
    (e) => e.path === parsed.base,
  )
  if (
    !entry ||
    !parsed.valid ||
    parsed.page > Math.max(1, Math.ceil((entry.count || 1) / 9))
  )
    return new Response('Not found', { status: 404 })
  const title =
    (entry.seo?.title || entry.title) +
    (parsed.page > 1 ? ` — ${parsed.page}` : '')
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: 64,
          color: '#f7f5f2',
          background: '#121212',
          fontFamily: 'Manrope',
        }}
      >
        <div style={{ display: 'flex', fontSize: 38, color: '#ff6b35' }}>
          USKEL.
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 80 ? 48 : 64,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          {title.slice(0, 220)}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 24,
            color: '#bbb',
          }}
        >
          <span>uskel.ru</span>
          <span>
            {locale === 'ru'
              ? 'Разработка и маркетинг'
              : 'Development & marketing'}
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Manrope', data: await font, style: 'normal', weight: 700 },
      ],
      headers: {
        'Cache-Control': 'no-cache, must-revalidate',
        'X-Robots-Tag': 'noindex',
      },
    },
  )
}
