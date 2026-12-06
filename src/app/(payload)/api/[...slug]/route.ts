import config from '@payload-config'
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from '@payloadcms/next/routes'

// Payload 3.94 leaves an omitted REST locale null when localization.fallback=false.
// Normalize it before Payload parses the request so writes always have a locale.
const withLocale = (handler: ReturnType<typeof REST_GET>): ReturnType<typeof REST_GET> => (request, args) => {
  const url = new URL(request.url)
  const locale = url.searchParams.get('locale')
  if (locale && !['ru', 'en', 'all', '*'].includes(locale)) return Promise.resolve(Response.json({ error: 'Неизвестный язык.' }, { status: 400 }))
  if (!locale) url.searchParams.set('locale', 'ru')
  return handler(new Request(url, request), args)
}
export const GET = withLocale(REST_GET(config))
export const POST = withLocale(REST_POST(config))
export const DELETE = withLocale(REST_DELETE(config))
export const PATCH = withLocale(REST_PATCH(config))
export const PUT = withLocale(REST_PUT(config))
export const OPTIONS = withLocale(REST_OPTIONS(config))
