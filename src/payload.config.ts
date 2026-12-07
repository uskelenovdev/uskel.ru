import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en } from '@payloadcms/translations/languages/en'
import { ru } from '@payloadcms/translations/languages/ru'
import { buildConfig } from 'payload'
import { IndexNowEvents } from './collections/IndexNowEvents'
import { indexNowTask } from './lib/seo/indexnow'
import { Users } from './collections/Users'
import { MailSettings } from './globals/MailSettings'
import { SiteSettings } from './globals/SiteSettings'
import { Pages, Services, Cases, Posts } from './collections/Content'
import {
  ServiceDirections,
  CaseCategories,
  Tags,
  ContentTypes,
  BlogCategories,
} from './collections/Taxonomies'
import {
  Media,
  Authors,
  SharedSections,
  Headers,
  Footers,
  Leads,
  Redirects,
} from './collections/Supporting'
import { hasJobsToken } from './lib/cms/scheduling'
import { authenticated, isAdmin } from './access'
import sharp from 'sharp'
import { emailAdapter } from './lib/email/config'
import { leadEmailTask } from './lib/email/leads'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

if (!process.env.PAYLOAD_SECRET || !process.env.DATABASE_URI) {
  throw new Error(
    'Missing PAYLOAD_SECRET or DATABASE_URI. Run npm run setup:local before starting.',
  )
}

export default buildConfig({
  serverURL,
  email: emailAdapter(),
  secret: process.env.PAYLOAD_SECRET,
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' — uskel.ru' },
    timezones: {
      defaultTimezone: 'Europe/Moscow',
      supportedTimezones: [
        { label: 'Москва (UTC+3)', value: 'Europe/Moscow' },
        { label: 'UTC', value: 'UTC' },
      ],
    },
  },
  collections: [
    IndexNowEvents,
    Users,
    Pages,
    Services,
    Cases,
    Posts,
    ServiceDirections,
    CaseCategories,
    ContentTypes,
    BlogCategories,
    Tags,
    Authors,
    Media,
    SharedSections,
    Headers,
    Footers,
    Leads,
    Redirects,
  ],
  globals: [SiteSettings, MailSettings],
  editor: lexicalEditor(),
  sharp,
  upload: { limits: { fileSize: 100 * 1024 * 1024 }, abortOnLimit: true },
  jobs: {
    tasks: [indexNowTask, leadEmailTask],
    enableConcurrencyControl: true,
    access: {
      run: ({ req }) => isAdmin(req.user) || hasJobsToken(req),
      queue: ({ req }) => Boolean(req.user),
      cancel: ({ req }) => Boolean(req.user),
    },
    deleteJobOnComplete: false,
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      labels: { singular: 'Задание', plural: 'Очередь публикаций' },
      admin: { ...defaultJobsCollection.admin, group: 'Блог', hidden: false },
      access: { ...defaultJobsCollection.access, read: authenticated },
    }),
  },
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
    push:
      process.env.NODE_ENV !== 'production' &&
      !['dev', 'production', 'test'].includes(
        process.env.DEPLOYMENT_ENV || 'local',
      ),
  }),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
}).then((config) => {
  // Payload registers its built-in task during sanitization, after user jobs config.
  const scheduledPublish = config.jobs.tasks?.find(
    (task) => task.slug === 'schedulePublish',
  )
  if (scheduledPublish) scheduledPublish.retries = 3
  return config
})
