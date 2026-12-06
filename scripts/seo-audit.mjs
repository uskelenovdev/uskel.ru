import { writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
const base = new URL(process.env.SEO_AUDIT_URL || 'http://localhost:3000')
const expectedOrigin = process.env.SEO_CANONICAL_ORIGIN || base.origin
const limit = Number(process.env.SEO_AUDIT_LIMIT || 250)
const report = {
  checkedAt: new Date().toISOString(),
  origin: base.origin,
  pages: [],
  errors: [],
  warnings: [],
}
const queue = [
  '/',
  '/services/',
  '/cases/',
  '/blog/',
  '/blog/authors/',
  '/blog/tags/',
  '/en/',
]
const seen = new Set()
const titles = new Map()
while (queue.length && seen.size < limit) {
  const path = queue.shift()
  if (seen.has(path)) continue
  seen.add(path)
  try {
    const started = performance.now()
    let response = await fetch(new URL(path, base), {
      redirect: 'manual',
      signal: AbortSignal.timeout(20000),
    })
    const initialStatus = response.status
    if ([301, 302, 307, 308].includes(initialStatus)) {
      const to = new URL(response.headers.get('location'), base)
      if (to.origin !== base.origin) {
        report.errors.push(`${path}: unexpected external redirect`)
        continue
      }
      if (initialStatus !== 301)
        report.warnings.push(
          `${path}: redirect ${initialStatus}, expected 301 for public normalization`,
        )
      response = await fetch(to, { signal: AbortSignal.timeout(20000) })
    }
    if (response.status !== 200) {
      report.errors.push(`${path}: HTTP ${response.status}`)
      continue
    }
    if (!response.headers.get('content-type')?.includes('text/html')) continue
    const html = await response.text()
    const meta = Object.fromEntries(
      [...html.matchAll(/<meta\s+([^>]+)>/g)].map((m) => {
        const a = Object.fromEntries(
          [...m[1].matchAll(/([\w:-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]]),
        )
        return [a.name || a.property, a.content]
      }),
    )
    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]
    const canonical = html.match(
      /<link[^>]*rel="canonical"[^>]*href="([^"]+)"/,
    )?.[1]
    const h1 = [...html.matchAll(/<h1(?:\s[^>]*)?>/g)].length
    if (!title) report.errors.push(`${path}: missing title`)
    if (!meta.description) report.warnings.push(`${path}: missing description`)
    if (h1 !== 1) report.warnings.push(`${path}: ${h1} h1 elements`)
    if (!canonical) report.errors.push(`${path}: missing canonical`)
    else if (
      new URL(canonical).origin !== expectedOrigin ||
      new URL(canonical).search
    )
      report.errors.push(`${path}: unexpected canonical ${canonical}`)
    if (!meta['og:image']) report.errors.push(`${path}: missing OG image`)
    if (!html.includes('application/ld+json'))
      report.warnings.push(`${path}: missing JSON-LD`)
    if (title && titles.has(title) && titles.get(title) !== canonical)
      report.warnings.push(`${path}: duplicate title with ${titles.get(title)}`)
    if (title) titles.set(title, canonical)
    if (
      process.env.SEO_AUDIT_EXPECT_INDEXABLE === '1' &&
      path === '/' &&
      meta.robots?.includes('noindex')
    )
      report.errors.push('Production home is noindex')
    const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((x) =>
      x[1].replace(/&amp;/g, '&'),
    )
    for (const href of links) {
      try {
        const u = new URL(href, base)
        if (
          u.origin !== base.origin ||
          u.search ||
          /\.[a-z0-9]+$/i.test(u.pathname) ||
          /^\/(api|admin|_next)(\/|$)/.test(u.pathname)
        )
          continue
        queue.push(u.pathname)
      } catch {}
    }
    report.pages.push({
      path,
      initialStatus,
      status: response.status,
      title,
      canonical,
      robots: meta.robots,
      milliseconds: Math.round(performance.now() - started),
      links: links.length,
    })
  } catch (error) {
    report.errors.push(`${path}: ${error.message}`)
  }
}
for (const path of [
  '/robots.txt',
  '/sitemap.xml',
  '/feeds/ru.xml',
  '/feeds/en.xml',
]) {
  try {
    const r = await fetch(new URL(path, base), {
      signal: AbortSignal.timeout(10000),
    })
    if (r.status !== 200) report.errors.push(`${path}: HTTP ${r.status}`)
  } catch (e) {
    report.errors.push(`${path}: ${e.message}`)
  }
}
// Compare reachable URLs with published, indexing-ready CMS documents.
// This also catches orphan pages that a link-only crawl cannot discover.
for (const locale of ['ru', 'en'])
  for (const collection of ['pages', 'services', 'cases', 'posts']) {
    let page = 1
    let more = true
    while (more) {
      const query = new URLSearchParams({
        locale,
        'fallback-locale': 'none',
        limit: '100',
        page: String(page),
        'where[seo.indexReady][equals]': 'true',
      })
      const response = await fetch(
        new URL(`/api/${collection}?${query}`, base),
        { signal: AbortSignal.timeout(10000) },
      )
      if (!response.ok) {
        report.warnings.push(
          `CMS manifest ${locale}/${collection}: HTTP ${response.status}`,
        )
        break
      }
      const result = await response.json()
      for (const doc of result.docs || []) {
        if (!doc.url || !doc.title || doc.seo?.noIndex) continue
        const path =
          (locale === 'en'
            ? '/en' + (doc.url === '/' ? '' : doc.url)
            : doc.url
          ).replace(/\/$/, '') + '/'
        if (!seen.has(path) && !(path === '/' && seen.has('/')))
          report.warnings.push(
            `${path}: indexing-ready document has no discovered internal path (crawl limit ${limit})`,
          )
      }
      more = Boolean(result.hasNextPage) && page < 100
      page++
    }
  }
const out = process.env.SEO_AUDIT_REPORT || 'reports/seo-report.json'
await mkdir(dirname(out), { recursive: true })
await writeFile(out, JSON.stringify(report, null, 2))
console.log(
  `SEO audit: ${report.pages.length} pages, ${report.errors.length} errors, ${report.warnings.length} warnings. Report: ${out}`,
)
for (const error of report.errors) console.error(error)
process.exitCode = report.errors.length ? 1 : 0
