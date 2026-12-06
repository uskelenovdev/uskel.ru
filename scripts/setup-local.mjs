import { randomBytes } from 'node:crypto'
import { writeFile } from 'node:fs/promises'

const password = randomBytes(24).toString('hex')
const secret = randomBytes(48).toString('hex')
const contents = `POSTGRES_DB=uskel
POSTGRES_USER=uskel
POSTGRES_PASSWORD=${password}
POSTGRES_PORT=55432
DATABASE_URI=postgresql://uskel:${password}@127.0.0.1:55432/uskel
PAYLOAD_SECRET=${secret}
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
`

try {
  await writeFile(new URL('../.env', import.meta.url), contents, { flag: 'wx', mode: 0o600 })
  console.log('Created .env with unique local credentials. Existing files are never overwritten.')
} catch (error) {
  if (error.code !== 'EEXIST') throw error
  console.log('.env already exists; left unchanged.')
}
