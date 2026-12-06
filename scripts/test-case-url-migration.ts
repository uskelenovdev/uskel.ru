import assert from 'node:assert/strict'
import { getPayload } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import config from '../src/payload.config'
import { up } from '../src/migrations/20261206_180000_case_category_urls'

const database = new URL(process.env.DATABASE_URI || '').pathname.slice(1)
assert.match(
  database,
  /^(uskel_case_urls_|uskel_ci$)/,
  'migration tests require an isolated database',
)
const payload = await getPayload({ config })
const rollback = new Error('test rollback')
try {
  await payload.db.drizzle.transaction(async (db) => {
    const category = await db.execute(
      sql`INSERT INTO case_categories(slug) VALUES ('migration-web') RETURNING id`,
    )
    const categoryID = category.rows[0].id as number
    const project = await db.execute(
      sql`INSERT INTO cases(slug,url,category_id,_status) VALUES ('migration-project','/cases/migration-project',${categoryID},'published') RETURNING id`,
    )
    const projectID = project.rows[0].id as number
    await db.execute(
      sql`INSERT INTO _cases_v(parent_id,version_slug,version_url,version_category_id,version__status,latest) VALUES (${projectID},'migration-project','/cases/migration-project',${categoryID},'published',false), (${projectID},'pending-project','/cases/pending-project',${categoryID},'draft',true)`,
    )
    const before = await db.execute(
      sql`SELECT updated_at, _status FROM cases WHERE id=${projectID}`,
    )
    const args = { db } as unknown as Parameters<typeof up>[0]
    await up(args)
    await up(args)
    const after = await db.execute(
      sql`SELECT url, updated_at, _status FROM cases WHERE id=${projectID}`,
    )
    assert.equal(after.rows[0].url, '/cases/migration-web/migration-project')
    assert.equal(
      String(after.rows[0].updated_at),
      String(before.rows[0].updated_at),
    )
    assert.equal(after.rows[0]._status, 'published')
    const versions = await db.execute(
      sql`SELECT version_url,version__status,latest FROM _cases_v WHERE parent_id=${projectID} ORDER BY id`,
    )
    assert.deepEqual(
      versions.rows.map((v) => [v.version_url, v.version__status, v.latest]),
      [
        ['/cases/migration-web/migration-project', 'published', false],
        ['/cases/migration-web/pending-project', 'draft', true],
      ],
    )
    const redirects = await db.execute(
      sql`SELECT "from","to" FROM redirects WHERE "from" IN ('/cases/migration-project','/cases/category/migration-web') ORDER BY "from"`,
    )
    assert.deepEqual(
      redirects.rows.map((r) => [r.from, r.to]),
      [
        ['/cases/category/migration-web', '/cases/migration-web'],
        ['/cases/migration-project', '/cases/migration-web/migration-project'],
      ],
    )
    // A conflicting legacy case/archive namespace must fail before changing content.
    await db.execute(
      sql`INSERT INTO case_categories(slug) VALUES ('migration-conflict')`,
    )
    await db.execute(
      sql`UPDATE cases SET url='/cases/migration-conflict' WHERE id=${projectID}`,
    )
    await db.execute(sql`SAVEPOINT conflict_check`)
    await assert.rejects(
      () => up(args),
      /Case category URL conflict|Failed query/,
    )
    await db.execute(sql`ROLLBACK TO SAVEPOINT conflict_check`)
    assert.equal(
      (await db.execute(sql`SELECT url FROM cases WHERE id=${projectID}`))
        .rows[0].url,
      '/cases/migration-conflict',
    )
    throw rollback
  })
} catch (error) {
  if (error !== rollback) throw error
} finally {
  await payload.destroy()
}
console.log(
  'PASS isolated case URL migration: published/draft versions, unchanged timestamps, aliases, idempotency, atomic conflict refusal; fixture transaction rolled back',
)
