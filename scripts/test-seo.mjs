import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { setTimeout } from 'node:timers/promises'
export async function runSEOChecks({ request, headers }) {
  for (const [path, target] of [
    ['/blog', '/blog/'],
    ['/en/blog', '/en/blog/'],
    ['/blog/?page=2&utm_source=test', '/blog/page/2/?utm_source=test'],
    ['/blog/page/1/', '/blog/'],
  ]) {
    const r = await request(path, { redirect: 'manual' })
    assert.equal(r.status, 301, path)
    assert.equal(
      new URL(r.headers.get('location'), 'http://test').pathname +
        new URL(r.headers.get('location'), 'http://test').search,
      target,
    )
  }
  for (const path of [
    '/blog/page/0/',
    '/blog/page/02/',
    '/blog/?q=a&q=b',
    '/blog/?page=wrong',
    '/blog/page/9999/',
    '/seo-does-not-exist/',
    '/en/seo-does-not-exist/',
  ])
    assert.equal((await request(path)).status, 404, path)
  assert.equal(
    (await request('/api/indexnow-dispatch', { method: 'POST' })).status,
    403,
  )
  const html = await (await request('/blog/?utm_source=test')).text()
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1]
  assert.ok(canonical.endsWith('/blog/'))
  assert.ok(!canonical.includes('utm'))
  assert.match(html, /application\/ld\+json/)
  assert.match(html, /Хлебные крошки/)
  assert.ok(
    !(await (await request('/')).text()).includes(
      'aria-label="Хлебные крошки"',
    ),
  )
  const og = await request('/og?locale=ru&path=%2Fblog')
  assert.equal(og.status, 200)
  assert.match(og.headers.get('content-type'), /image\/png/)
  assert.ok((await og.arrayBuffer()).byteLength > 1000)
  assert.match(await (await request('/robots.txt')).text(), /Disallow: \/\s/)
  assert.ok(
    !(await (await request('/sitemap.xml')).text()).includes('<sitemap>'),
    'demo sitemap must be empty',
  )
  const json = (body) => ({
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })
  const suffix = randomBytes(5).toString('hex')
  const typeR = await request(
    '/api/content-types',
    json({
      title: 'SEO verification',
      slug: 'seo-' + suffix,
      categoryMode: 'none',
      schemaType: 'NewsArticle',
    }),
  )
  assert.equal(typeR.status, 201)
  const type = (await typeR.json()).doc
  const text =
    'Проверочный редакционный материал: & < > " \' о технической работе сайта. '.repeat(20)
  const content = {
    title: 'Публикация SEO ' + suffix,
    slug: 'seo-' + suffix,
    contentType: type.id,
    enabledLocales: ['ru'],
    seo: { indexReady: false, noIndex: true },
    freshFeed: false,
    layout: [
      {
        blockType: 'text',
        heading: 'Материал',
        body: {
          root: {
            type: 'root',
            format: '',
            indent: 0,
            version: 1,
            direction: 'ltr',
            children: [
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,
                direction: 'ltr',
                textFormat: 0,
                textStyle: '',
                children: [
                  {
                    type: 'text',
                    text,
                    format: 0,
                    detail: 0,
                    mode: 'normal',
                    style: '',
                    version: 1,
                  },
                ],
              },
            ],
          },
        },
      },
    ],
  }
  // Prime the feed cache before publishing, then prove a published mutation invalidates it.
  await request('/feeds/ru.xml')
  const created = await request(
    '/api/posts?draft=true',
    json({ ...content, _status: 'draft' }),
  )
  assert.equal(created.status, 201)
  const post = (await created.json()).doc
  assert.ok(
    !(await (await request('/feeds/ru.xml')).text()).includes(suffix),
    'draft absent from feed',
  )
  const publish = await request(`/api/posts/${post.id}`, {
    ...json({ _status: 'published' }),
    method: 'PATCH',
  })
  assert.equal(publish.status, 200)
  assert.ok(
    (await (await request('/feeds/ru.xml')).text()).includes(suffix),
    'manual publication updates cached feed without SEO readiness or fresh export flags',
  )
  const ordinaryFeed = await (await request('/feeds/ru.xml')).text()
  assert.ok(
    ordinaryFeed.includes('&amp; &lt; &gt; &quot; &apos;'),
    'RSS escapes all five XML characters',
  )
  assert.ok(
    !(await (await request('/feeds/yandex-fresh.xml')).text()).includes(suffix),
  )
  assert.equal(
    (await request(`/api/posts/${post.id}`, {
      ...json({ seo: { indexReady: true, noIndex: false }, freshFeed: true }),
      method: 'PATCH',
    })).status,
    200,
  )
  assert.ok(
    (await (await request('/feeds/yandex-fresh.xml')).text()).includes(
      'yandex:full-text',
    ),
    'fresh feed has full text',
  )
  const page = await (await request(`/blog/${type.slug}/${post.slug}/`)).text()
  assert.match(page, /NewsArticle/)
  assert.match(page, /id="article"/)
  const heading = 'Обновлено ' + suffix
  assert.equal(
    (
      await request(`/api/posts/${post.id}`, {
        ...json({ title: heading }),
        method: 'PATCH',
      })
    ).status,
    200,
  )
  assert.ok(
    (await (await request('/feeds/ru.xml')).text()).includes(heading),
    'published edits update RSS',
  )
  // A new draft must leave the public article and its feed unchanged.
  assert.equal(
    (
      await request(`/api/posts/${post.id}?draft=true`, {
        ...json({ title: 'Hidden draft ' + suffix, _status: 'draft' }),
        method: 'PATCH',
      })
    ).status,
    200,
  )
  assert.ok(
    !(await (await request('/feeds/ru.xml')).text()).includes('Hidden draft'),
    'draft edit not exported',
  )
  assert.equal(
    (
      await request(`/api/posts/${post.id}`, {
        ...json({ _status: 'draft' }),
        method: 'PATCH',
      })
    ).status,
    200,
  )
  assert.ok(
    !(await (await request('/feeds/ru.xml')).text()).includes(suffix),
    'unpublication removes feed entry',
  )
  assert.equal(
    (
      await request(`/api/posts/${post.id}`, {
        ...json({ _status: 'published', title: heading }),
        method: 'PATCH',
      })
    ).status,
    200,
  )
  assert.ok(
    (await (await request('/feeds/ru.xml')).text()).includes(heading),
    'republishing restores RSS',
  )
  assert.equal(
    (await request(`/api/posts/${post.id}`, { method: 'DELETE', headers }))
      .status,
    200,
  )
  assert.ok(
    !(await (await request('/feeds/ru.xml')).text()).includes(suffix),
    'deletion removes feed entry',
  )
  const second = await request(
    '/api/posts?draft=true',
    json({
      ...content,
      slug: 'scheduled-' + suffix,
      title: 'Scheduled ' + suffix,
      _status: 'draft',
    }),
  )
  assert.equal(second.status, 201)
  const scheduled = (await second.json()).doc
  const schedule = await request(
    `/api/posts/${scheduled.id}/schedule`,
    json({ publishAt: new Date(Date.now() + 1500).toISOString() }),
  )
  assert.equal(schedule.status, 200, 'schedule publication')
  await request('/feeds/ru.xml')
  assert.ok(
    !(await (await request('/feeds/ru.xml')).text()).includes(
      'Scheduled ' + suffix,
    ),
  )
  await setTimeout(2200)
  const { createHash } = await import('node:crypto')
  const token = createHash('sha256')
    .update(`uskel-jobs:${process.env.PAYLOAD_SECRET}`)
    .digest('hex')
  const jobs = await request('/api/payload-jobs/run?limit=20', {
    headers: { Authorization: `Bearer ${token}` },
  })
  assert.equal(jobs.status, 200)
  assert.ok(
    (await (await request('/feeds/ru.xml')).text()).includes(
      'Scheduled ' + suffix,
    ),
    'scheduled publication updates RSS',
  )
  await request(`/api/posts/${scheduled.id}`, { method: 'DELETE', headers })
  await request(`/api/content-types/${type.id}`, { method: 'DELETE', headers })
  console.log(
    'PASS SEO: canonical/301, pagination/404, breadcrumbs/JSON-LD, PNG, protected sitemap, RSS draft/manual/update/delete/scheduled publication',
  )
}
