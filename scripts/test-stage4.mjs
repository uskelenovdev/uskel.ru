import assert from 'node:assert/strict'
import net from 'node:net'
import { randomUUID, createHash } from 'node:crypto'

export async function runStage4Checks({ request, headers }) {
  const messages = []
  let reject = true
  const sink = net.createServer((socket) => {
    socket.setEncoding('utf8')
    socket.write('220 local SMTP test\r\n')
    let buffer = '',
      data = false,
      message = ''
    socket.on('data', (chunk) => {
      buffer += chunk
      while (buffer.includes('\n')) {
        const at = buffer.indexOf('\n')
        const line = buffer.slice(0, at).replace(/\r$/, '')
        buffer = buffer.slice(at + 1)
        if (data) {
          if (line === '.') {
            data = false
            if (reject) socket.write('451 Temporary test failure\r\n')
            else {
              messages.push(message)
              socket.write('250 Message accepted\r\n')
            }
            message = ''
          } else message += line + '\r\n'
        } else if (/^EHLO|^HELO/i.test(line)) socket.write('250 localhost\r\n')
        else if (/^DATA/i.test(line)) {
          data = true
          socket.write('354 End with dot\r\n')
        } else if (/^QUIT/i.test(line)) socket.end('221 Bye\r\n')
        else socket.write('250 OK\r\n')
      }
    })
  })
  await new Promise((resolve) =>
    sink.listen(Number(process.env.SMTP_PORT || 2526), '127.0.0.1', resolve),
  )
  const json = (body) => ({
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })
  const token = createHash('sha256')
    .update(`uskel-jobs:${process.env.PAYLOAD_SECRET}`)
    .digest('hex')
  const jobsHeaders = { Authorization: `Bearer ${token}` }
  try {
    assert.equal(
      (await request('/api/globals/mail-settings')).status,
      403,
      'mail settings are private',
    )
    assert.equal(
      (await request('/api/lead-notifications', { method: 'POST' })).status,
      403,
    )
    assert.equal(
      (
        await request(
          '/api/globals/mail-settings',
          json({
            fromAddress: 'sender@example.invalid',
            fromName: 'USKEL test',
            toAddress: 'receiver@example.invalid',
          }),
        )
      ).status,
      200,
    )
    const submissionID = randomUUID()
    const body = {
      name: 'SMTP test',
      phone: '+79990000001',
      message: 'Test < & >',
      consent: 'yes',
      submissionID,
      source: '/contacts/',
      landingPage: '/services/',
      referrer: 'https://example.invalid/',
      utm: { source: 'stage4', campaign: 'test' },
    }
    assert.equal((await request('/api/contact', json(body))).status, 201)
    assert.equal(
      (await request('/api/contact', json(body))).status,
      200,
      'duplicate submission is idempotent',
    )
    const find = async () =>
      (
        await (
          await request(
            `/api/leads?where[submissionID][equals]=${submissionID}`,
            { headers },
          )
        ).json()
      ).docs
    let docs = await find()
    assert.equal(docs.length, 1)
    const id = docs[0].id
    assert.equal(docs[0].utm.source, 'stage4')
    assert.equal(docs[0].landingPage, '/services/')
    assert.ok(docs[0].consentAt)
    assert.equal(
      (
        await request('/api/lead-notifications', {
          method: 'POST',
          headers: jobsHeaders,
        })
      ).status,
      200,
    )
    await request('/api/payload-jobs/run?limit=20', { headers: jobsHeaders })
    docs = await find()
    assert.equal(
      docs[0].notification.status,
      'error',
      'SMTP failure is visible',
    )
    assert.equal(messages.length, 0)
    assert.equal(docs[0].name, 'SMTP test', 'SMTP failure preserves lead')
    reject = false
    assert.equal(
      (
        await request(`/api/leads/${id}/retry-email`, {
          method: 'POST',
          headers,
        })
      ).status,
      200,
    )
    await request('/api/lead-notifications', {
      method: 'POST',
      headers: jobsHeaders,
    })
    await request('/api/payload-jobs/run?limit=20', { headers: jobsHeaders })
    for (let tick = 0; tick < 5; tick++) {
      docs = await find()
      if (docs[0].notification.status === 'sent') break
      await request('/api/payload-jobs/run?limit=20', { headers: jobsHeaders })
    }
    docs = await find()
    assert.equal(docs[0].notification.status, 'sent')
    assert.ok(docs[0].notification.sentAt)
    assert.equal(messages.length, 1)
    assert.match(messages[0], /From: USKEL test <sender@example.invalid>/)
    assert.match(messages[0], /To: receiver@example.invalid/)
    await request('/api/lead-notifications', {
      method: 'POST',
      headers: jobsHeaders,
    })
    await request('/api/payload-jobs/run?limit=20', { headers: jobsHeaders })
    assert.equal(
      messages.length,
      1,
      'successful notification is not sent again',
    )
    await request(`/api/leads/${id}`, { method: 'DELETE', headers })
    console.log(
      'PASS stage4: SMTP failure preserves lead, admin addresses, private settings, retry and deduplication, attribution and consent',
    )
  } finally {
    await new Promise((resolve) => sink.close(resolve))
  }
}

export async function runStage4SeedChecks({ request, headers }) {
  const { spawn } = await import('node:child_process')
  const run = () =>
    new Promise((resolve, reject) => {
      const child = spawn(
        process.execPath,
        ['node_modules/payload/bin.js', 'run', 'scripts/seed-stage4.ts'],
        { stdio: 'inherit', env: { ...process.env, NODE_ENV: 'production' } },
      )
      child.on('error', reject)
      child.on('exit', (code) =>
        code === 0 ? resolve() : reject(new Error('Stage 4 seed failed')),
      )
    })
  const snapshot = async () => {
    const result = {}
    for (const collection of ['pages', 'services', 'cases', 'posts', 'media']) {
      const r = await request(`/api/${collection}?limit=200&depth=0`, {
        headers,
      })
      const data = await r.json()
      result[collection] = data.docs
        .map((d) => [d.id, d.updatedAt])
        .sort((a, b) => a[0] - b[0])
    }
    result.settings = (
      await (await request('/api/globals/site-settings', { headers })).json()
    ).updatedAt
    return result
  }
  await run()
  const first = await snapshot()
  await run()
  assert.deepEqual(
    await snapshot(),
    first,
    'repeat seeding preserves content and timestamps',
  )
  for (const path of ['/about/', '/contacts/', '/en/about/', '/en/contacts/']) {
    const r = await request(path)
    assert.equal(r.status, 200, path)
    const html = await r.text()
    assert.ok(html.includes('breadcrumb'))
    assert.ok(
      !html.includes('— USKEL — USKEL'),
      'brand suffix appears only once',
    )
    assert.ok(html.includes('noindex'))
    if (path.includes('contacts')) assert.ok(html.includes('contact-form'))
  }
  const cases = await (
    await request('/api/cases?where[slug][equals]=showcase-1&depth=1', {
      headers,
    })
  ).json()
  const doc = cases.docs[0]
  assert.ok(doc.cover?.url)
  assert.ok(doc.seo.title)
  assert.ok(doc.seo.description)
  assert.ok(doc.seo.image)
  const image = await request(new URL(doc.cover.url).pathname)
  assert.equal(image.status, 200)
  console.log(
    'PASS stage4: repeat-safe demo enrichment, RU/EN informational pages, editable covers and SEO',
  )
}
