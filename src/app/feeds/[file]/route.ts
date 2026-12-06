import { feedXML, xmlResponse } from '@/lib/seo/feeds'
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params
  if (!['ru.xml', 'en.xml', 'yandex-fresh.xml'].includes(file))
    return new Response('Not found', { status: 404 })
  return xmlResponse(
    await feedXML(file === 'en.xml' ? 'en' : 'ru', file === 'yandex-fresh.xml'),
    'application/rss+xml; charset=utf-8',
  )
}
