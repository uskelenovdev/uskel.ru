import { draftMode } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const origin = new URL(request.url).origin
  if (request.headers.get('origin') && request.headers.get('origin') !== origin) return new Response('Forbidden', { status: 403 })
  const data = await request.formData()
  const path = data.get('path')
  const safePath = typeof path === 'string' && /^\/(?!\/)/.test(path) && !path.includes('\\') ? path : '/'
  ;(await draftMode()).disable()
  return NextResponse.redirect(new URL(safePath, request.url), { status: 303 })
}
