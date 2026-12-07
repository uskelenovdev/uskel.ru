import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { setTimeout } from 'node:timers/promises'

const baseURL = process.env.SMOKE_BASE_URL || 'http://localhost:3000'
const request = (path, options) => fetch(new URL(path, baseURL), options)
const assets = new Set()

if (process.env.SMOKE_WAIT_FOR_SERVER === '1') {
  let ready = false
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      ready = (await request('/api/health')).ok
    } catch {
      /* Server is starting. */
    }
    if (ready) break
    await setTimeout(1000)
  }
  assert.ok(ready, 'server must become ready within 30 seconds')
}

for (const [path, lang, expected] of [
  ['/', 'ru', 'Помогаем достигать бизнес-целей'],
  ['/en', 'en', 'Helping you reach your business goals'],
]) {
  const response = await request(path, { headers: { 'Accept-Language': 'en' } })
  assert.equal(response.status, 200, path)
  const html = await response.text()
  assert.ok(html.includes(`<html lang="${lang}"`), `${path}: language`)
  assert.ok(
    html.includes(`<h1>${expected}</h1>`) ||
      (html.includes('hero-wordmark') && /<h1[^>]*>[\s\S]+?<\/h1>/.test(html)),
    `${path}: server-rendered heading`,
  )
  assert.ok(html.includes('noindex'), `${path}: demo must not be indexed`)
  for (const match of html.matchAll(
    /(?:src|href)="([^\"]+\.(?:css|js)(?:\?[^\"]*)?)"/g,
  )) {
    if (match[1].startsWith('/_next/static/')) assets.add(match[1])
  }
  console.log(`PASS ${path}: server HTML, locale and noindex`)
}

assert.ok(assets.size > 0, 'page includes application assets')
await Promise.all(
  [...assets].map(async (url) => {
    const response = await request(url)
    assert.equal(response.status, 200, `static asset ${url}`)
    assert.ok(
      (await response.arrayBuffer()).byteLength > 0,
      `nonempty asset ${url}`,
    )
  }),
)
console.log(`PASS ${assets.size} CSS/JS assets`)

const alias = await request('/ru', { redirect: 'manual' })
assert.ok(
  [301, 302, 307, 308].includes(alias.status),
  '/ru redirects to canonical Russian path',
)
assert.equal(new URL(alias.headers.get('location'), baseURL).pathname, '/')
console.log('PASS /ru canonical redirect')

const health = await request('/api/health')
assert.equal(health.status, 200, 'database readiness')
assert.deepEqual(await health.json(), { status: 'ok' })
assert.equal(health.headers.get('cache-control'), 'no-store')
console.log('PASS database connection')

const users = await request('/api/users')
assert.ok(
  [401, 403].includes(users.status),
  'anonymous users must not list accounts',
)
const settings = await request('/api/globals/site-settings')
assert.equal(settings.status, 200, 'public settings API')
const forbiddenWrite = await request('/api/globals/site-settings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ siteName: 'Unauthorized' }),
})
assert.ok(
  [401, 403].includes(forbiddenWrite.status),
  'anonymous settings update is forbidden',
)
console.log('PASS API read/write access controls')

const admin = await request('/admin')
assert.equal(
  admin.status,
  200,
  'admin renders or redirects to first-user/login screen',
)
assert.ok(
  !new URL(admin.url).pathname.startsWith('/en'),
  'admin must not be localized by public proxy',
)
console.log('PASS Payload admin route')

// Only enable against a disposable database (CI or an isolated local test DB).
if (process.env.SMOKE_ADMIN_BOOTSTRAP === '1') {
  const init = await request('/api/users/init')
  assert.equal(
    (await init.json()).initialized,
    false,
    'bootstrap test requires an empty user collection',
  )
  const email = `smoke-${randomBytes(8).toString('hex')}@example.invalid`
  const password = randomBytes(32).toString('hex')
  const json = (body) => ({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const register = await request(
    '/api/users/first-register',
    json({ email, password, name: 'CI administrator' }),
  )
  assert.equal(register.status, 200, 'first admin registration')
  const login = await request('/api/users/login', json({ email, password }))
  assert.equal(login.status, 200, 'admin login')
  const { token, user } = await login.json()
  assert.ok(token, 'login returns a session token')
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `JWT ${token}`,
  }
  const authenticatedUsers = await request('/api/users', { headers })
  assert.equal(authenticatedUsers.status, 200, 'authenticated account access')
  for (const [locale, description] of [
    ['ru', 'Тестовое описание'],
    ['en', 'Test description'],
  ]) {
    const saved = await request(`/api/globals/site-settings?locale=${locale}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ siteName: 'USKEL', description }),
    })
    assert.equal(saved.status, 200, `save ${locale} settings`)
  }
  for (const [locale, expected] of [
    ['ru', 'Тестовое описание'],
    ['en', 'Test description'],
  ]) {
    const response = await request(
      `/api/globals/site-settings?locale=${locale}&fallback-locale=none`,
    )
    assert.equal(
      (await response.json()).description,
      expected,
      `persisted ${locale} content stays separate`,
    )
  }
  const duplicate = await request(
    '/api/users/first-register',
    json({ email, password }),
  )
  assert.ok(
    [400, 401, 403].includes(duplicate.status),
    'first-register cannot be used after initialization',
  )
  console.log(
    'PASS first-admin setup, login, authorized updates and independent ru/en content',
  )
  if (process.env.SMOKE_CMS === '1') {
    if (process.env.SMOKE_AUTH_FILE) {
      const { writeFile } = await import('node:fs/promises')
      await writeFile(
        process.env.SMOKE_AUTH_FILE,
        JSON.stringify({ token, user }),
        { mode: 0o600 },
      )
    }
    const { runCMSChecks } = await import('./test-cms.mjs')
    await runCMSChecks({ request, headers, token, user })
    if (process.env.SMOKE_STAGE4 === '1') {
      const { runStage4Checks } = await import('./test-stage4.mjs')
      await runStage4Checks({ request, headers })
    }
    if (process.env.SMOKE_DESIGN === '1') {
      const { spawn } = await import('node:child_process')
      // Keep Node's event loop alive so expired HTTP keep-alive sockets are retired
      // while the seed process is running (it can take several seconds on CI).
      const seeded = spawn(
        process.execPath,
        ['node_modules/payload/bin.js', 'run', 'scripts/seed-design.ts'],
        { stdio: 'inherit', env: { ...process.env, NODE_ENV: 'production' } },
      )
      const code = await new Promise((resolve, reject) => {
        seeded.once('error', reject)
        seeded.once('exit', resolve)
      })
      assert.equal(code, 0, 'design demo seed')
      if (process.env.SMOKE_STAGE4 === '1') {
        const { runStage4SeedChecks } = await import('./test-stage4.mjs')
        await runStage4SeedChecks({ request, headers })
      }
      const { runDesignChecks } = await import('./test-design.mjs')
      await runDesignChecks({ request, headers })
      const { runSEOChecks } = await import('./test-seo.mjs')
      await runSEOChecks({ request, headers })
    }
  }
}
