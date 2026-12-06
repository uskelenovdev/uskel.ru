import assert from 'node:assert/strict'
import {
  cleanPath,
  publicPath,
  parsePagePath,
  paginatedPath,
  jsonLD,
  xmlEscape,
  canIndexSite,
} from '../src/lib/seo/urls.ts'
import { editorialText, ready } from '../src/lib/seo/content.ts'
assert.equal(cleanPath('/blog/?utm_source=x'), '/blog')
assert.equal(publicPath('/blog/', 'en'), '/en/blog/')
assert.equal(publicPath('/', 'en'), '/en/')
assert.equal(paginatedPath('/blog/', 2), '/blog/page/2')
assert.deepEqual(parsePagePath('/blog/page/2/'), {
  base: '/blog',
  page: 2,
  valid: true,
})
for (const path of [
  '/blog/page/0',
  '/blog/page/-1',
  '/blog/page/02',
  '/blog/page/infinity',
  '/blog/page/10001',
  '/blog/page',
])
  assert.equal(parsePagePath(path).valid, false, path)
assert.ok(
  !jsonLD({ title: '</script><script>alert(1)</script>' }).includes('<'),
)
assert.equal(JSON.parse(jsonLD({ title: '<>&' })).title, '<>&')
assert.equal(xmlEscape('<&"'), '&lt;&amp;&quot;')
const entry = {
  path: '/test',
  title: 'Test',
  description: '',
  locale: 'ru',
  kind: 'pages',
  seo: { indexReady: true },
}
assert.equal(ready(entry), true)
assert.equal(ready({ ...entry, count: 0 }), false)
assert.equal(
  ready({ ...entry, seo: { indexReady: true, noIndex: true } }),
  false,
)
assert.equal(
  editorialText([
    {
      blockType: 'text',
      heading: 'Heading',
      body: { root: { children: [{ children: [{ text: 'Real <body>' }] }] } },
    },
    { blockType: 'cta', heading: 'Ad to exclude' },
  ]),
  'Heading Real <body>',
)
assert.equal(
  canIndexSite(),
  process.env.DEPLOYMENT_ENV === 'production' &&
    process.env.SITE_INDEXING === 'true' &&
    process.env.NEXT_PUBLIC_SERVER_URL === 'https://uskel.ru',
)
console.log(
  'PASS SEO URL normalization, invalid pagination, safe JSON-LD/XML, index readiness and editorial text',
)
