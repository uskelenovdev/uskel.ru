import { open, mkdir, copyFile, chmod, rename } from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import path from 'node:path'
import {
  dbIdentity,
  connect,
  quiescent,
  digest,
  files,
  fileHash,
  pgTool,
  json,
  readJSON,
  root,
} from './common.mjs'
export async function backup(directory, { allowedPID = 0 } = {}) {
  if (!directory || !path.isAbsolute(directory))
    throw new Error('BACKUP_DIR must be an absolute new directory')
  if (!process.env.MEDIA_DIR || !path.isAbsolute(process.env.MEDIA_DIR))
    throw new Error('MEDIA_DIR must be absolute')
  if (
    path.resolve(directory) === root ||
    path.resolve(directory).startsWith(root + path.sep)
  )
    throw new Error('Backups must be outside the checkout')
  if (
    directory === process.env.MEDIA_DIR ||
    directory.startsWith(process.env.MEDIA_DIR + path.sep)
  )
    throw new Error('Backup destination cannot be inside uploads')
  directory = path.resolve(directory)
  const client = await connect()
  try {
    await quiescent(client, allowedPID)
    await mkdir(directory, { mode: 0o700 })
    const uploads = await files(process.env.MEDIA_DIR)
    const data = await digest(client)
    const dump = await open(path.join(directory, 'database.dump'), 'wx', 0o600)
    try {
      await pgTool(
        'pg_dump',
        ['--format=custom', '--no-owner', '--no-acl'],
        process.env.DATABASE_URI,
        { stdio: ['ignore', dump.fd, 'inherit'] },
      )
    } finally {
      await dump.close()
    }
    for (const file of uploads) {
      const destination = path.join(directory, 'uploads', file.path)
      await mkdir(path.dirname(destination), { recursive: true, mode: 0o700 })
      await copyFile(path.join(process.env.MEDIA_DIR, file.path), destination)
      await chmod(destination, 0o600)
    }
    await mkdir(path.join(directory, 'uploads'), {
      recursive: true,
      mode: 0o700,
    })
    if (
      JSON.stringify(await files(process.env.MEDIA_DIR)) !==
      JSON.stringify(uploads)
    )
      throw new Error('Uploads changed during backup; bundle is incomplete')
    await quiescent(client, allowedPID)
    if (JSON.stringify(await digest(client)) !== JSON.stringify(data))
      throw new Error('Database changed during backup; bundle is incomplete')
    const manifest = {
      version: 1,
      sourceIdentity: dbIdentity(),
      createdAt: new Date().toISOString(),
      databaseSHA256: await fileHash(path.join(directory, 'database.dump')),
      uploads,
      data,
    }
    await json(path.join(directory, 'manifest.pending.json'), manifest)
    await rename(
      path.join(directory, 'manifest.pending.json'),
      path.join(directory, 'manifest.json'),
    )
    return manifest
  } finally {
    await client.end()
  }
}
export async function verifyBundle(directory) {
  const m = await readJSON(path.join(directory, 'manifest.json'))
  if (m.version !== 1 || !Array.isArray(m.uploads) || !m.data?.tables)
    throw new Error('Invalid backup manifest')
  if (
    (await fileHash(path.join(directory, 'database.dump'))) !== m.databaseSHA256
  )
    throw new Error('Database checksum mismatch')
  if (
    JSON.stringify(await files(path.join(directory, 'uploads'))) !==
    JSON.stringify(m.uploads)
  )
    throw new Error('Upload checksum mismatch')
  return m
}
export async function restore(directory, uri, media) {
  const target = new URL(uri)
  if (!/^uskel_restore_[a-z0-9_]+$/.test(target.pathname.slice(1)))
    throw new Error(
      'Restore only supports a disposable uskel_restore_* database',
    )
  if (
    !media ||
    !path.isAbsolute(media) ||
    path.resolve(media) === root ||
    path.resolve(media).startsWith(root + path.sep)
  )
    throw new Error(
      'Restore uploads into a new absolute directory outside the checkout',
    )
  const m = await verifyBundle(directory)
  if (dbIdentity(uri) === m.sourceIdentity)
    throw new Error('Restore source and destination must differ')
  const client = await connect(uri)
  try {
    const tables = await client.query(
      "SELECT count(*)::int AS n FROM pg_tables WHERE schemaname='public'",
    )
    if (tables.rows[0].n)
      throw new Error('Restore destination database must be empty')
    const peers = await client.query(
      "SELECT count(*)::int AS n FROM pg_stat_activity WHERE datname=current_database() AND backend_type='client backend' AND pid<>pg_backend_pid()",
    )
    if (peers.rows[0].n)
      throw new Error('Restore destination has other connections')
    await mkdir(media, { mode: 0o700 }) // Never merge/overwrite an existing upload directory.
    const stream = createReadStream(path.join(directory, 'database.dump'))
    await pgTool(
      'pg_restore',
      [
        '--dbname',
        decodeURIComponent(target.pathname.slice(1)),
        '--no-owner',
        '--no-acl',
        '--exit-on-error',
        '--single-transaction',
      ],
      uri,
      { stdio: ['pipe', 'inherit', 'inherit'], inputStream: stream },
    )
    for (const file of m.uploads) {
      const dest = path.join(media, file.path)
      await mkdir(path.dirname(dest), { recursive: true, mode: 0o700 })
      await copyFile(path.join(directory, 'uploads', file.path), dest)
      await chmod(dest, 0o600)
    }
    if (JSON.stringify(await digest(client)) !== JSON.stringify(m.data))
      throw new Error('Restored database differs from backup')
    if (JSON.stringify(await files(media)) !== JSON.stringify(m.uploads))
      throw new Error('Restored uploads differ from backup')
    return {
      verified: true,
      tableCount: Object.keys(m.data.tables).length,
      fileCount: m.uploads.length,
    }
  } finally {
    await client.end()
  }
}
if (process.argv[1] === import.meta.filename) {
  const command = process.argv[2]
  if (command === 'create') {
    await backup(process.env.BACKUP_DIR)
    console.log('Database and uploads backup completed.')
  } else if (command === 'verify') {
    await verifyBundle(process.env.BACKUP_DIR)
    console.log('Backup checksums verified.')
  } else if (command === 'restore-test')
    console.log(
      await restore(
        process.env.BACKUP_DIR,
        process.env.RESTORE_DATABASE_URI,
        process.env.RESTORE_MEDIA_DIR,
      ),
    )
  else throw new Error('Use create, verify or restore-test')
}
