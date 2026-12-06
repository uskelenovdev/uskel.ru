import config from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import { NextResponse } from 'next/server'
import { contentCollections, localizedPath, type ContentCollection } from '@/lib/cms/types'

export async function GET(request: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })
  if (!user) return Response.json({ error: 'Требуется вход в админку.' }, { status: 401 })
  const params = new URL(request.url).searchParams
  const collection = params.get('collection') as ContentCollection
  const id = Number(params.get('id'))
  const locale = params.get('locale') === 'en' ? 'en' : 'ru'
  if (!contentCollections.includes(collection) || !id) return Response.json({ error: 'Некорректная страница.' }, { status: 400 })
  const doc = await payload.findByID({ collection, id, locale, fallbackLocale: false, user, overrideAccess: false, draft: true, depth: 0 })
  if (!doc.url) return Response.json({ error: 'Заполните адрес страницы перед предпросмотром.' }, { status: 400 })
  const draft = await draftMode()
  draft.enable()
  return NextResponse.redirect(new URL(localizedPath(doc.url, locale), request.url))
}
