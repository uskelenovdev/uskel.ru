import { json } from './common.mjs'
const base = process.env.VERIFY_BASE_URL
if (!base) throw new Error('VERIFY_BASE_URL is required')
const checks = []
for (const [route, expected] of [
  ['/api/health', 200],
  ['/', 200],
  ['/admin', 200],
  ['/robots.txt', 200],
  ['/sitemap.xml', 200],
  ['/feeds/ru.xml', 200],
  ['/api/users', 403],
  ['/api/globals/mail-settings', 403],
]) {
  const response = await fetch(new URL(route, base), {
    signal: AbortSignal.timeout(15000),
  })
  const text = await response.text()
  if (response.status !== expected)
    throw new Error(`Readiness ${route}: HTTP ${response.status}`)
  if (route === '/robots.txt') {
    const closed =
      process.env.DEPLOYMENT_ENV !== 'production' ||
      process.env.SITE_INDEXING !== 'true'
    if (closed !== /Disallow:\s*\/\s*(?:\n|$)/.test(text))
      throw new Error('Unexpected robots indexing policy')
  }
  checks.push({ route, status: response.status })
}
const report = { checkedAt: new Date().toISOString(), base, checks }
if (process.env.VERIFY_REPORT) await json(process.env.VERIFY_REPORT, report)
console.log(
  'PASS read-only release readiness, protected APIs and indexing policy',
)
