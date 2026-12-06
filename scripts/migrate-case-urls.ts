// Run only this data migration on a schema-push database; never replay initial schema migrations.
import { getPayload } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import config from '../src/payload.config'
import { up } from '../src/migrations/20261206_180000_case_category_urls'

const apply = process.argv.includes('--apply')
const payload = await getPayload({ config })
const dryRun = new Error('dry run rollback')
try {
  await payload.db.drizzle.transaction(async (db) => {
    await up({ db } as unknown as Parameters<typeof up>[0])
    const result = await db.execute(
      sql`SELECT count(*)::int AS cases FROM cases`,
    )
    console.log(
      `Case URL preflight and conversion passed (${result.rows[0].cases} cases). ${apply ? 'Committing transaction.' : 'Dry run: rolling back all writes. Pass --apply after making a backup.'}`,
    )
    if (!apply) throw dryRun
  })
} catch (error) {
  if (error !== dryRun) throw error
} finally {
  await payload.destroy()
}
