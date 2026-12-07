import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { readdir, lstat, readFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Client } from 'pg'
export const root = path.resolve(import.meta.dirname, '../..')
export const hash = (value) => createHash('sha256').update(value).digest('hex')
export const dbIdentity = (uri = process.env.DATABASE_URI) => {
  const u = new URL(uri)
  return hash(`${u.hostname}:${u.port || 5432}/${u.pathname}/${u.username}`)
}
export async function connect(uri = process.env.DATABASE_URI) {
  const client = new Client({
    connectionString: uri,
    application_name: 'uskel-ops',
  })
  await client.connect()
  return client
}
export async function run(command, args, options = {}) {
  await new Promise((resolve, reject) => {
    const { inputStream, ...spawnOptions } = options
    const child = spawn(command, args, {
      cwd: root,
      stdio: 'inherit',
      ...spawnOptions,
    })
    if (inputStream) {
      inputStream.once('error', reject)
      child.stdin.on('error', () => {})
      inputStream.pipe(child.stdin)
    }
    child.once('error', () =>
      reject(new Error(`Unable to start ${path.basename(command)}`)),
    )
    child.once('exit', (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`${path.basename(command)} exited with ${code}`)),
    )
  })
}
export async function pgTool(tool, args, uri, options = {}) {
  const u = new URL(uri)
  const env = {
    ...process.env,
    PGDATABASE: decodeURIComponent(u.pathname.slice(1)),
    PGUSER: decodeURIComponent(u.username),
    PGPASSWORD: decodeURIComponent(u.password),
    PGHOST: u.hostname,
    PGPORT: u.port || '5432',
    PGSSLMODE:
      u.searchParams.get('sslmode') || process.env.PGSSLMODE || 'prefer',
  }
  if (process.env.PG_DOCKER_CONTAINER) {
    // Explicit local/container mode: tools connect to the DB in that container.
    await run(
      'docker',
      [
        'exec',
        '-i',
        ...['PGDATABASE', 'PGUSER', 'PGPASSWORD', 'PGHOST', 'PGPORT'].flatMap(
          (key) => ['-e', key],
        ),
        process.env.PG_DOCKER_CONTAINER,
        tool,
        ...args,
      ],
      {
        ...options,
        env: {
          ...env,
          PGHOST: '127.0.0.1',
          PGPORT: process.env.PG_DOCKER_PORT || '5432',
        },
      },
    )
  } else await run(tool, args, { ...options, env })
}
export async function fileHash(file) {
  const h = createHash('sha256')
  for await (const part of createReadStream(file)) h.update(part)
  return h.digest('hex')
}
export async function files(directory, prefix = '') {
  const entries = []
  for (const name of (await readdir(path.join(directory, prefix))).sort()) {
    const relative = path.join(prefix, name),
      full = path.join(directory, relative),
      stat = await lstat(full)
    if (stat.isSymbolicLink())
      throw new Error('Symlinks are not supported in upload backups')
    if (stat.isDirectory()) entries.push(...(await files(directory, relative)))
    else if (stat.isFile())
      entries.push({
        path: relative,
        bytes: stat.size,
        sha256: await fileHash(full),
      })
    else throw new Error('Nonregular upload file')
  }
  return entries
}
export async function json(file, value) {
  await mkdir(path.dirname(file), { recursive: true, mode: 0o700 })
  await writeFile(file, JSON.stringify(value, null, 2) + '\n', { mode: 0o600 })
}
export async function readJSON(file) {
  return JSON.parse(await readFile(file, 'utf8'))
}
export async function digest(client) {
  const output = { tables: {}, sequences: [] }
  await client.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY')
  try {
    const tables = await client.query(
      "SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename",
    )
    for (const { tablename } of tables.rows) {
      const quoted = '"' + tablename.replaceAll('"', '""') + '"',
        h = createHash('sha256')
      let count = 0
      await client.query(
        `DECLARE ops_rows NO SCROLL CURSOR FOR SELECT row_to_json(t)::text AS row FROM public.${quoted} t ORDER BY row_to_json(t)::text`,
      )
      for (;;) {
        const batch = await client.query('FETCH 500 FROM ops_rows')
        if (!batch.rowCount) break
        for (const row of batch.rows) {
          h.update(row.row + '\n')
          count++
        }
      }
      await client.query('CLOSE ops_rows')
      output.tables[tablename] = { rows: count, sha256: h.digest('hex') }
    }
    output.sequences = (
      await client.query(
        "SELECT sequencename,last_value::text FROM pg_sequences WHERE schemaname='public' ORDER BY sequencename",
      )
    ).rows
    await client.query('COMMIT')
    return output
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  }
}
export async function quiescent(client, allowedPID = 0) {
  if (process.env.OPS_WRITES_PAUSED !== 'yes')
    throw new Error('Stop app and worker, then set OPS_WRITES_PAUSED=yes')
  const peers = await client.query(
    "SELECT count(*)::int AS n FROM pg_stat_activity WHERE datname=current_database() AND backend_type='client backend' AND pid<>pg_backend_pid() AND pid<>$1",
    [allowedPID],
  )
  if (peers.rows[0].n)
    throw new Error(
      'Database still has other clients; stop the app, worker and editor sessions first',
    )
}
