import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
export async function runProductionSEOChecks({ request, headers }) {
  const id = randomBytes(5).toString('hex')
  const json = (body) => ({
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })
  const typeR = await request(
    '/api/content-types',
    json({
      title: 'Production SEO verification',
      slug: 'production-' + id,
      categoryMode: 'none',
      schemaType: 'Article',
    }),
  )
  assert.equal(typeR.status, 201)
  const type = (await typeR.json()).doc
  const created = await request(
    '/api/posts?locale=ru',
    json({
      title: 'Проверка индексации ' + id,
      excerpt: 'Описание проверочного материала',
      slug: 'ready-' + id,
      contentType: type.id,
      enabledLocales: ['ru', 'en'],
      seo: { indexReady: true },
      _status: 'published',
    }),
  )
  assert.equal(created.status, 201)
  const post = (await created.json()).doc
  assert.equal(
    (
      await request(`/api/posts/${post.id}?locale=en`, {
        ...json({
          title: 'Indexing verification ' + id,
          excerpt: 'English description',
          _status: 'published',
        }),
        method: 'PATCH',
      })
    ).status,
    200,
  )
  const url = `/blog/${type.slug}/${post.slug}/`
  const ru = await (await request(url)).text()
  const en = await (await request('/en' + url)).text()
  assert.match(ru, /<meta name="robots" content="index, follow/)
  assert.match(ru, new RegExp(`rel="canonical" href="https://uskel.ru${url}"`))
  assert.ok(
    ru.includes(`hrefLang="en" href="https://uskel.ru/en${url}"`) ||
      ru.includes(`hreflang="en" href="https://uskel.ru/en${url}"`),
    'ready translation hreflang',
  )
  assert.ok(!en.includes('Проверка индексации'))
  assert.ok(
    (await (await request('/sitemaps/ru-blog.xml')).text()).includes(
      'ready-' + id,
    ),
  )
  assert.ok(
    (await (await request('/sitemaps/en-blog.xml')).text()).includes(
      'ready-' + id,
    ),
  )
  assert.ok(
    (await (await request('/sitemap.xml')).text()).includes('<sitemap>'),
  )
  assert.ok(
    (await (await request('/robots.txt')).text()).includes(
      'Sitemap: https://uskel.ru/sitemap.xml',
    ),
  )
  assert.ok(
    (await (await request(url + '?utm_source=check&ref=x')).text()).includes(
      `rel="canonical" href="https://uskel.ru${url}"`,
    ),
  )
  await request(`/api/posts/${post.id}`, {
    ...json({ seo: { indexReady: true, noIndex: true } }),
    method: 'PATCH',
  })
  const privateHTML = await (await request(url)).text()
  assert.match(privateHTML, /<meta name="robots" content="noindex/)
  assert.ok(
    !(await (await request('/sitemaps/ru-blog.xml')).text()).includes(
      'ready-' + id,
    ),
  )
  assert.ok(
    !(await (await request('/feeds/ru.xml')).text()).includes('ready-' + id),
  )
  await request(`/api/posts/${post.id}`, { method: 'DELETE', headers })
  await request(`/api/content-types/${type.id}`, { method: 'DELETE', headers })
  console.log(
    'PASS production SEO: ready RU/EN index/follow, own canonical/hreflang, sitemap inclusion, tracking canonical and noIndex exclusion; local test host only',
  )
}

if (
  process.argv[1] &&
  import.meta.url ===
    (await import('node:url')).pathToFileURL(process.argv[1]).href
) {
  const { readFile } = await import('node:fs/promises')
  const authFile = process.env.SEO_AUTH_FILE
  if (!authFile)
    throw new Error(
      'SEO_AUTH_FILE must point to a disposable test admin session',
    )
  const { token } = JSON.parse(await readFile(authFile, 'utf8'))
  const base = process.env.SMOKE_BASE_URL || 'http://localhost:3000'
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      if ((await fetch(new URL('/api/health', base))).ok) break
    } catch {}
    if (attempt === 29) throw Error('Test server did not start')
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  await runProductionSEOChecks({
    request: (path, options) => fetch(new URL(path, base), options),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `JWT ${token}`,
    },
  })
}
