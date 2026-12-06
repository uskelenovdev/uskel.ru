import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en } from '@payloadcms/translations/languages/en'
import { ru } from '@payloadcms/translations/languages/ru'
import { buildConfig } from 'payload'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

if (!process.env.PAYLOAD_SECRET || !process.env.DATABASE_URI) {
  throw new Error('Missing PAYLOAD_SECRET or DATABASE_URI. Run npm run setup:local before starting.')
}

export default buildConfig({
  serverURL,
  secret: process.env.PAYLOAD_SECRET,
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' — uskel.ru' },
  },
  collections: [Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  localization: {
    locales: [
      { code: 'ru', label: 'Русский' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'ru',
    fallback: false,
  },
  i18n: { supportedLanguages: { ru, en }, fallbackLanguage: 'ru' },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI },
    // Schema push is for local development; production uses versioned migrations.
    push: process.env.NODE_ENV !== 'production',
  }),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
