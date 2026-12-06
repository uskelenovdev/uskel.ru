import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
export async function runDesignChecks({ request, headers }) {
  const paths = [
    '/',
    '/en',
    '/services',
    '/services/marketing',
    '/services/marketing/yandex-direct',
    '/cases',
    '/cases/websites',
    '/cases/websites/showcase-1',
    '/blog',
    '/blog/articles',
    '/blog/articles/marketing',
    '/blog/articles/marketing/editorial-demo-1',
    '/blog/news',
    '/blog/news/editorial-demo-4',
    '/blog/authors',
    '/blog/authors/usk-editorial',
    '/blog/tags',
    '/blog/tags/digital',
    '/privacy',
  ]
  const assets = new Set()
  for (const path of [
    ...paths,
    ...paths.filter((x) => x !== '/' && x !== '/en').map((x) => `/en${x}`),
  ]) {
    const r = await request(path)
    assert.equal(r.status, 200, path)
    const html = await r.text()
    assert.ok(html.includes('<h1'), `${path}: server HTML heading`)
    assert.ok(
      html.includes('site-header') && html.includes('site-footer'),
      `${path}: shared chrome`,
    )
    assert.ok(html.includes('noindex'), `${path}: demo must remain noindex`)
    if (path === '/') {
      assert.ok(
        html.includes('Unique') &&
          html.includes('agency-intro') &&
          html.includes('service-catalog') &&
          html.includes('case-showcase') &&
          html.includes('contact-form'),
        'CMS-driven home sections',
      )
      assert.ok(
        !html.includes('figma.com/api/mcp/asset'),
        'no temporary asset URLs',
      )
      for (const match of html.matchAll(/src="(\/design\/[^\"]+)"/g))
        assets.add(match[1])
    }
    if (path === '/en')
      assert.ok(
        html.includes('full-service digital marketing agency') &&
          !html.includes('Предлагаем уникальные'),
        'English content stays independent',
      )
  }
  for (const asset of [...assets, '/fonts/Manrope-Variable.ttf']) {
    const r = await request(asset)
    assert.equal(r.status, 200, asset)
    assert.ok((await r.arrayBuffer()).byteLength > 0, asset)
  }
  console.log(
    'PASS home, services, directions, cases, blog types/categories, authors/tags and individual pages in ru/en; local design assets',
  )
  const first = await (await request('/blog')).text(),
    second = await (await request('/blog?page=2')).text()
  assert.notEqual(first, second, 'pagination changes records')
  const empty = await (await request('/blog?q=no-such-post-00000000000')).text()
  assert.ok(empty.includes('ничего не найдено'))
  for (const path of [
    '/blog?page=9999',
    '/blog/no-such-type',
    '/blog/articles/no-such-category',
    '/cases/showcase-missing',
    '/missing-page',
  ])
    assert.equal((await request(path)).status, 404, path)
  const article = await (
    await request('/blog/articles/marketing/editorial-demo-1')
  ).text()
  assert.ok(
    article.includes('/blog/authors/usk-editorial') &&
      article.includes('/blog/tags/digital'),
    'article links to author/tag pages',
  )
  assert.equal(
    (await request('/api/revalidate', { method: 'POST' })).status,
    403,
  )
  console.log(
    'PASS pagination, search, empty lists, 404 pages, author/tag links and protected cache invalidation',
  )
  const body = {
    name: 'CI design form test',
    phone: '+7 (000) 000-00-00',
    message: 'Disposable form test',
    source: '/services',
    submissionID: randomUUID(),
    consent: 'yes',
    utm: { source: 'ci-test' },
  }
  const send = (data, extra = {}) =>
    request('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...extra },
      body: JSON.stringify(data),
    })
  assert.equal((await send({ ...body, phone: 'bad' })).status, 400)
  assert.equal((await send({ ...body, consent: '' })).status, 400)
  assert.equal(
    (await send(body, { Origin: 'https://unrelated.example' })).status,
    403,
  )
  const honeypot = await send({ ...body, website: 'spam' })
  assert.equal(honeypot.status, 200)
  assert.notEqual(
    (await honeypot.json()).saved,
    true,
    'honeypot cannot trigger saved-lead goal',
  )
  const accepted = await send(body)
  assert.equal(accepted.status, 201)
  assert.equal(
    (await accepted.json()).saved,
    true,
    'goal requires confirmed persistence',
  )
  assert.equal((await send(body)).status, 200, 'retry is idempotent')
  assert.equal((await request('/api/leads')).status, 403)
  const saved = await (
    await request(
      `/api/leads?where[submissionID][equals]=${body.submissionID}`,
      { headers },
    )
  ).json()
  assert.equal(saved.totalDocs, 1)
  assert.equal(saved.docs[0].utm.source, 'ci-test')
  assert.equal(saved.docs[0].source, '/services')
  console.log(
    'PASS form validation, origin protection, honeypot, persistent lead, advertising source and duplicate suppression',
  )
}
