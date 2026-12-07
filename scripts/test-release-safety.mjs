import assert from 'node:assert/strict'
import path from 'node:path'
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { randomBytes } from 'node:crypto'
import { connect, run, digest, files } from './ops/common.mjs'
import { backup, restore, verifyBundle } from './ops/backup.mjs'
import { release, migrationStatus } from './ops/release.mjs'

const admin = await connect(),
  sourceName = 'uskel_restore_source_' + randomBytes(5).toString('hex'),
  targetName = sourceName.replace('source', 'target')
const temp = await mkdtemp(path.join(tmpdir(), 'uskel-release-'))
const uri = new URL(process.env.DATABASE_URI)
uri.pathname = '/' + sourceName
const targetURI = new URL(uri)
targetURI.pathname = '/' + targetName
const originalEnv = { ...process.env }
try {
  await admin.query(`CREATE DATABASE "${sourceName}"`)
  await admin.query(`CREATE DATABASE "${targetName}"`)
  Object.assign(process.env, {
    DATABASE_URI: uri.href,
    DEPLOYMENT_ENV: 'test',
    NEXT_PUBLIC_SERVER_URL: 'http://localhost:3999',
    SITE_INDEXING: 'false',
    INDEXNOW_ENABLED: 'false',
    MAIL_ENABLED: 'false',
    MEDIA_DIR: path.join(temp, 'source-uploads'),
    RELEASE_STATE_DIR: path.join(temp, 'state'),
    OPS_WRITES_PAUSED: 'yes',
    NODE_ENV: 'production',
  })
  await mkdir(process.env.MEDIA_DIR)
  await run(process.execPath, [
    'node_modules/payload/bin.js',
    'run',
    'scripts/test-release-fixture.ts',
  ])
  await run(process.execPath, [
    'node_modules/payload/bin.js',
    'run',
    'scripts/seed-cms.ts',
  ])
  await run(process.execPath, [
    'node_modules/payload/bin.js',
    'run',
    'scripts/seed-design.ts',
  ])
  const source = await connect()
  let baseline
  try {
    baseline = await digest(source)
    assert.equal(
      (await migrationStatus(source, path.join(temp, 'missing.json'))).pending
        .length,
      1,
    )
    const bundle = path.join(temp, 'initial-backup')
    // Any other DB client causes a fail-closed backup preflight.
    await assert.rejects(backup(bundle), /other clients/)
  } finally {
    await source.end()
  }
  const bundle = path.join(temp, 'initial-backup')
  await backup(bundle)
  await verifyBundle(bundle)
  await assert.rejects(
    restore(bundle, originalEnv.DATABASE_URI, path.join(temp, 'wrong')),
    /disposable/,
  )
  const restoredMedia = path.join(temp, 'restored-uploads')
  const result = await restore(bundle, targetURI.href, restoredMedia)
  assert.ok(result.verified)
  await assert.rejects(
    restore(bundle, targetURI.href, path.join(temp, 'again')),
    /empty/,
  )
  const target = await connect(targetURI.href)
  try {
    assert.deepEqual(await digest(target), baseline)
  } finally {
    await target.end()
  }
  const uploadFiles = await files(restoredMedia)
  assert.ok(uploadFiles.length > 0)
  // Corrupted uploads must be rejected before attempting another restore.
  await writeFile(path.join(bundle, 'uploads', uploadFiles[0].path), 'broken')
  await assert.rejects(verifyBundle(bundle), /checksum/)
  console.log(
    'PASS verified database/upload restore, checksums, empty-target and active-client guards',
  )

  // A new release migrates the restored legacy clone, never the source/current site.
  Object.assign(process.env, {
    DATABASE_URI: targetURI.href,
    MEDIA_DIR: restoredMedia,
    RELEASE_STATE_DIR: path.join(temp, 'target-state'),
  })
  process.argv.push('--adopt-ledger')
  const before = await connect()
  let protectedRows
  try {
    protectedRows = await digest(before)
    const pending = await migrationStatus(
      before,
      path.join(temp, 'no-state.json'),
    )
    assert.equal(pending.pending.length, 1)
  } finally {
    await before.end()
  }
  let buildAfterFailure = false
  await assert.rejects(
    release('prepare', {
      migrate: async () => {
        throw new Error('test migration failure')
      },
      build: async () => {
        buildAfterFailure = true
      },
    }),
    /migration failure/,
  )
  assert.equal(buildAfterFailure, false)
  const prepared = await release('prepare', { build: async () => {} })
  assert.equal(prepared.after.length, prepared.before.length + 1)
  const after = await connect()
  let firstState
  try {
    firstState = await digest(after)
    for (const [table, value] of Object.entries(protectedRows.tables)) {
      if (['leads', 'payload_migrations'].includes(table)) continue
      assert.deepEqual(
        firstState.tables[table],
        value,
        table + ' preserved during migration',
      )
    }
    const lead = await after.query(
      'SELECT name,phone,message,source,submission_i_d FROM leads',
    )
    assert.equal(lead.rows[0].name, 'Заявка до обновления')
    assert.equal(
      lead.rows[0].submission_i_d,
      '00000000-0000-4000-8000-000000000041',
    )
    assert.equal(
      (
        await after.query(
          'SELECT count(*)::int AS n FROM payload_jobs WHERE completed_at IS NULL',
        )
      ).rows[0].n,
      1,
    )
    await after.query(
      'SELECT pg_advisory_lock(873421,hashtext(current_database()))',
    )
    await assert.rejects(release('status'), /database lock/)
  } finally {
    await after.end()
  }
  let called = false
  await release('prepare', {
    migrate: async () => {
      called = true
    },
    build: async () => {},
  })
  assert.equal(called, false, 'no migrations means no schema update')
  const unchanged = await connect()
  try {
    assert.deepEqual(await digest(unchanged), firstState)
  } finally {
    await unchanged.end()
  }
  // Failed build never produces a new prepared receipt, and does not restore old data.
  const receiptPath = path.join(process.env.RELEASE_STATE_DIR, 'prepared.json'),
    previousReceipt = await readFile(receiptPath, 'utf8')
  assert.ok(previousReceipt)
  await assert.rejects(
    release('prepare', {
      build: async () => {
        throw new Error('test build failure')
      },
    }),
    /build failure/,
  )
  await assert.rejects(readFile(receiptPath, 'utf8'), /ENOENT/)
  assert.equal(
    JSON.parse(
      await readFile(
        path.join(process.env.RELEASE_STATE_DIR, 'attempt.json'),
        'utf8',
      ),
    ).state,
    'failed',
  )
  console.log(
    'PASS migration on a restored content copy; users, translations, versions, media, lead and schedule preserved; no-op redeploy, locks, failure stops release',
  )
} finally {
  // Both names are random, created above and explicitly disposable.
  await admin.query(`DROP DATABASE IF EXISTS "${targetName}" WITH (FORCE)`)
  await admin.query(`DROP DATABASE IF EXISTS "${sourceName}" WITH (FORCE)`)
  await admin.end()
  await rm(temp, { recursive: true, force: true })
  for (const key of Object.keys(process.env))
    if (!(key in originalEnv)) delete process.env[key]
  Object.assign(process.env, originalEnv)
}
