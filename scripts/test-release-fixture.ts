import { getPayload } from 'payload'
import {
  sql,
  type MigrateUpArgs,
  type MigrateDownArgs,
} from '@payloadcms/db-postgres'
import config from '../src/payload.config'
import { migrations } from '../src/migrations'
if (
  !/^uskel_restore_source_[a-z0-9_]+$/.test(
    new URL(process.env.DATABASE_URI!).pathname.slice(1),
  )
)
  throw new Error('Disposable fixture database required')
const payload = await getPayload({ config })
try {
  await payload.db.migrate({
    migrations: migrations
      .slice(0, -1)
      .map((m) => ({
        name: m.name,
        up: (args) => m.up(args as MigrateUpArgs),
        down: (args) => m.down(args as MigrateDownArgs),
      })),
  })
  await payload.create({
    collection: 'users',
    data: {
      email: 'restore-check@example.invalid',
      password: 'isolated-test-only-password-4.1',
      name: 'Restore test',
      role: 'admin',
    },
  })
  const post = await payload.create({
    collection: 'posts',
    draft: true,
    data: {
      title: 'Неопубликованные правки восстановления',
      slug: 'restore-draft',
      enabledLocales: ['ru'],
      _status: 'draft',
    },
  })
  await payload.jobs.queue({
    task: 'schedulePublish',
    waitUntil: new Date(Date.now() + 86400000),
    input: {
      type: 'publish',
      locale: 'ru',
      doc: { relationTo: 'posts', value: String(post.id) as unknown as number },
    },
  })
  await payload.db.drizzle.execute(
    sql`INSERT INTO leads (name,phone,message,source,submission_i_d,status) VALUES ('Заявка до обновления','+79990000001','Сохранить при миграции','/contacts/','00000000-0000-4000-8000-000000000041','new')`,
  )
} finally {
  await payload.destroy()
}
