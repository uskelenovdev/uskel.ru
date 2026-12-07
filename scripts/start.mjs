import { spawn } from 'node:child_process'
import { cp, access } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const output = path.join(root, '.next/standalone')
await access(path.join(output, 'server.js'))
await cp(path.join(root, '.next/static'), path.join(output, '.next/static'), { recursive: true })
try {
  await access(path.join(root, 'public'))
  await cp(path.join(root, 'public'), path.join(output, 'public'), { recursive: true })
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const child = spawn(process.execPath, [path.join(output, 'server.js')], {
  cwd: root,
  stdio: 'inherit',
  env: {
    ...process.env,
    // Next standalone changes cwd to its build folder. Uploads must stay with
    // the project (or the configured persistent directory), shared with CLI.
    MEDIA_DIR: path.resolve(root, process.env.MEDIA_DIR || 'media'),
    HOSTNAME: process.env.APP_HOST || 'localhost',
    PORT: process.env.PORT || '3000',
  },
})
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal))
}
child.on('error', (error) => { console.error(error); process.exitCode = 1 })
child.on('exit', (code) => { process.exitCode = code ?? 1 })
