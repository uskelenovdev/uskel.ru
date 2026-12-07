import path from 'node:path'
import {
  readdir,
  readFile,
  open,
  unlink,
  mkdir,
  rename,
  access,
} from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import {
  connect,
  run,
  root,
  dbIdentity,
  hash,
  fileHash,
  json,
  readJSON,
  quiescent,
} from './common.mjs'
import { backup } from './backup.mjs'
export async function migrationFiles() {
  const directory = path.join(root, 'src/migrations'),
    result = {}
  for (const name of (await readdir(directory))
    .filter((n) => /^\d+_.*\.ts$/.test(n))
    .sort())
    result[name.slice(0, -3)] = await fileHash(path.join(directory, name))
  const index = await readFile(path.join(directory, 'index.ts'), 'utf8')
  const listed = [...index.matchAll(/name: ['"]([^'"]+)['"]/g)]
    .map((m) => m[1])
    .sort()
  if (JSON.stringify(listed) !== JSON.stringify(Object.keys(result).sort()))
    throw new Error('Migration index and files differ')
  return result
}
export async function ledger(client) {
  const table = await client.query(
    "SELECT to_regclass('public.payload_migrations') AS name",
  )
  if (!table.rows[0].name) {
    const tables = await client.query(
      "SELECT count(*)::int AS n FROM pg_tables WHERE schemaname='public'",
    )
    if (tables.rows[0].n)
      throw new Error(
        'Existing schema has no migration ledger; never replay initial migrations',
      )
    return []
  }
  const rows = (
    await client.query('SELECT name,batch FROM payload_migrations ORDER BY id')
  ).rows
  if (rows.some((r) => r.batch === -1))
    throw new Error(
      'Schema-push database: server migrations are forbidden; use a separate migration-managed database',
    )
  return rows.map((r) => r.name)
}
export async function migrationStatus(client, stateFile) {
  const available = await migrationFiles(),
    applied = await ledger(client)
  if (new Set(applied).size !== applied.length)
    throw new Error('Duplicate migration ledger entries')
  if (
    JSON.stringify(applied) !==
    JSON.stringify(Object.keys(available).slice(0, applied.length))
  )
    throw new Error('Migration ledger is not a prefix of this release')
  if (applied.some((name) => !available[name]))
    throw new Error(
      'Database contains migrations absent in this release; code rollback needs compatibility review',
    )
  let baseline
  try {
    baseline = await readJSON(stateFile)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  if (baseline) {
    if (baseline.identity !== dbIdentity())
      throw new Error('Release state belongs to another database')
    for (const [name, sha] of Object.entries(baseline.migrations))
      if (available[name] !== sha || !applied.includes(name))
        throw new Error('Previously applied migration changed or disappeared')
  }
  return {
    available,
    applied,
    pending: Object.keys(available).filter((name) => !applied.includes(name)),
    baseline,
  }
}
function environment() {
  const env = process.env.DEPLOYMENT_ENV
  if (!['dev', 'production', 'test'].includes(env))
    throw new Error('Release tools require DEPLOYMENT_ENV=dev|production|test')
  const state = process.env.RELEASE_STATE_DIR,
    media = process.env.MEDIA_DIR
  for (const [label, value] of [
    ['RELEASE_STATE_DIR', state],
    ['MEDIA_DIR', media],
  ])
    if (
      !value ||
      !path.isAbsolute(value) ||
      path.resolve(value) === root ||
      path.resolve(value).startsWith(root + path.sep)
    )
      throw new Error(
        `${label} must be an absolute persistent directory outside the checkout`,
      )
  if (
    env === 'test' &&
    !/^uskel_restore_(source|target)_[a-z0-9_]+$/.test(
      new URL(process.env.DATABASE_URI).pathname.slice(1),
    )
  )
    throw new Error(
      'Test releases require a disposable uskel_restore_source_* or uskel_restore_target_* database',
    )
  if (env !== 'test') {
    const u = new URL(process.env.DATABASE_URI),
      suffix = env === 'production' ? 'prod' : 'dev'
    if (
      decodeURIComponent(u.pathname.slice(1)) !== `uskel_${suffix}` ||
      decodeURIComponent(u.username) !== `uskel_${suffix}`
    )
      throw new Error(
        'Use separate uskel_dev/uskel_prod databases and database users',
      )
    const expected =
      env === 'production' ? 'https://uskel.ru' : 'https://dev.uskel.ru'
    if (process.env.NEXT_PUBLIC_SERVER_URL !== expected)
      throw new Error('Release URL does not match environment')
    if (!process.env.PAYLOAD_SECRET || process.env.PAYLOAD_SECRET.length < 32)
      throw new Error('An environment-specific PAYLOAD_SECRET is required')
  }
  return { state, media }
}
export async function release(
  command,
  {
    migrate = () =>
      run(process.execPath, ['node_modules/payload/bin.js', 'migrate'], {
        env: { ...process.env, NODE_ENV: 'production' },
      }),
    build = () =>
      run(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
        env: { ...process.env, NODE_ENV: 'production' },
      }),
  } = {},
) {
  const { state } = environment()
  await mkdir(state, { recursive: true, mode: 0o700 })
  const client = await connect(),
    lockFile = path.join(state, 'release.lock')
  let lock,
    attempt,
    phase = 'preflight'
  try {
    const locked = await client.query(
      'SELECT pg_try_advisory_lock(873421,hashtext(current_database())) AS ok',
    )
    if (!locked.rows[0].ok)
      throw new Error('Another release holds the database lock')
    lock = await open(lockFile, 'wx', 0o600)
    await lock.writeFile(
      JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }),
    )
    const stateFile = path.join(state, 'migrations.json'),
      before = await migrationStatus(client, stateFile)
    if (command === 'status')
      return {
        applied: before.applied,
        pending: before.pending,
        managed: Boolean(before.baseline),
      }
    if (command !== 'prepare')
      throw new Error(
        'Use status or prepare; automatic rollback/reset is not supported',
      )
    await quiescent(client)
    if (
      before.applied.length &&
      !before.baseline &&
      !process.argv.includes('--adopt-ledger')
    )
      throw new Error(
        'First adoption of an existing migration ledger requires explicit --adopt-ledger after review',
      )
    const sha = execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: root,
      encoding: 'utf8',
    }).trim()
    if (
      execFileSync('git', ['status', '--porcelain'], {
        cwd: root,
        encoding: 'utf8',
      }).trim()
    )
      throw new Error('Prepare requires a clean committed checkout')
    attempt = { commit: sha, startedAt: new Date().toISOString() }
    await json(path.join(state, 'attempt.json'), {
      ...attempt,
      state: 'preparing',
    })
    await unlink(path.join(state, 'prepared.json')).catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
    const directory = path.join(
      state,
      'backups',
      new Date().toISOString().replaceAll(':', '-') + '-' + sha.slice(0, 12),
    )
    await mkdir(path.dirname(directory), { recursive: true, mode: 0o700 })
    // Parent holds the DB lock. Backup uses another client, so explicitly allow
    // only this parent session while checking the maintenance window.
    const ownPID = (await client.query('SELECT pg_backend_pid() AS pid'))
      .rows[0].pid
    phase = 'backup'
    const bundle = await backup(directory, { allowedPID: ownPID })
    phase = 'migration'
    try {
      if (before.pending.length) await migrate()
    } finally {
      const completed = await ledger(client)
      await json(stateFile + '.tmp', {
        identity: dbIdentity(),
        migrations: Object.fromEntries(
          completed.map((name) => [name, before.available[name]]),
        ),
      })
      await rename(stateFile + '.tmp', stateFile)
    }
    const after = await migrationStatus(client, stateFile)
    if (after.pending.length)
      throw new Error('Migration command did not apply all pending migrations')
    phase = 'build'
    await build()
    await access(path.join(root, '.next/standalone/server.js'))
    const receipt = {
      version: 1,
      state: 'prepared-not-published',
      commit: sha,
      preparedAt: new Date().toISOString(),
      databaseIdentity: dbIdentity(),
      before: before.applied,
      after: after.applied,
      backup: directory,
      backupSHA256: hash(JSON.stringify(bundle)),
      buildID: (
        await readFile(path.join(root, '.next/BUILD_ID'), 'utf8')
      ).trim(),
    }
    await json(path.join(state, 'prepared.json'), receipt)
    await json(path.join(state, 'attempt.json'), {
      ...attempt,
      state: 'prepared',
    })
    return receipt
  } catch (error) {
    if (attempt)
      await json(path.join(state, 'attempt.json'), {
        ...attempt,
        state: 'failed',
        phase,
      })
    throw error
  } finally {
    if (lock) {
      await lock.close()
      await unlink(lockFile)
    }
    await client.end()
  }
}
if (process.argv[1] === import.meta.filename)
  console.log(await release(process.argv[2] || 'status'))
