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
    (await (await request('/feeds/ru.xml')).text()).includes('ready-' + id),
    'public blog RSS is independent of search indexing flags',
  )
  await request(`/api/posts/${post.id}`, { method: 'DELETE', headers })
  await request(`/api/content-types/${type.id}`, { method: 'DELETE', headers })
  const categoryResponse = await request(
    '/api/case-categories',
    json({
      title: 'Проверенная категория ' + id,
      slug: 'verified-cases-' + id,
      seo: { indexReady: true },
    }),
  )
  assert.equal(categoryResponse.status, 201)
  const category = (await categoryResponse.json()).doc
  const caseResponse = await request(
    '/api/cases',
    json({
      title: 'Проверенный кейс ' + id,
      slug: 'verified-project-' + id,
      category: category.id,
      enabledLocales: ['ru', 'en'],
      seo: { indexReady: true },
      _status: 'published',
    }),
  )
  assert.equal(caseResponse.status, 201)
  const project = (await caseResponse.json()).doc
  assert.equal(project.url, `/cases/${category.slug}/${project.slug}`)
  for (const [collection, doc, title] of [
    ['case-categories', category, 'Verified category'],
    ['cases', project, 'Verified project'],
  ]) {
    assert.equal(
      (
        await request(`/api/${collection}/${doc.id}?locale=en`, {
          ...json({
            title,
            ...(collection === 'cases' ? { _status: 'published' } : {}),
          }),
          method: 'PATCH',
        })
      ).status,
      200,
    )
  }
  for (const prefix of ['', '/en']) {
    const html = await (await request(prefix + project.url + '/')).text()
    assert.ok(
      html.includes(
        `rel="canonical" href="https://uskel.ru${prefix}${project.url}/"`,
      ),
    )
    assert.ok(
      html.includes(`https://uskel.ru/en${project.url}/`),
      'translated case hreflang',
    )
    assert.ok(
      html.includes(`${prefix}/cases/${category.slug}/`),
      'category breadcrumb',
    )
    const sitemap = await (
      await request(`/sitemaps/${prefix ? 'en' : 'ru'}-cases.xml`)
    ).text()
    assert.ok(sitemap.includes(`https://uskel.ru${prefix}${project.url}/`))
    assert.ok(
      sitemap.includes(`https://uskel.ru${prefix}/cases/${category.slug}/`),
    )
    assert.ok(!sitemap.includes('/cases/category/'))
    assert.ok(
      !sitemap.includes(
        `<loc>https://uskel.ru${prefix}/cases/${project.slug}/</loc>`,
      ),
    )
  }
  await request(`/api/cases/${project.id}`, { method: 'DELETE', headers })
  await request(`/api/case-categories/${category.id}`, {
    method: 'DELETE',
    headers,
  })
  console.log(
    'PASS production case category/detail canonical, RU/EN hreflang, breadcrumbs and sitemap; obsolete URL forms excluded',
  )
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
