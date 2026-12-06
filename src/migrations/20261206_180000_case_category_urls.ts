import {
  sql,
  type MigrateUpArgs,
  type MigrateDownArgs,
} from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    -- Refuse ambiguous archives before touching any editorial content.
    DO $$ BEGIN
      IF EXISTS (SELECT 1 FROM case_categories WHERE slug IN ('page', 'category'))
      OR EXISTS (
        SELECT 1 FROM case_categories c JOIN cases p ON p.url = '/cases/' || c.slug
      ) OR EXISTS (
        SELECT 1 FROM case_categories c JOIN redirects r ON r."from" = '/cases/' || c.slug
      ) THEN
        RAISE EXCEPTION 'Case category URL conflict: rename reserved/ambiguous category slugs before migration';
      END IF;
      IF EXISTS (SELECT 1 FROM cases p LEFT JOIN case_categories c ON c.id = p.category_id
        WHERE p._status = 'published' AND (c.slug IS NULL OR p.slug IS NULL)) THEN
        RAISE EXCEPTION 'Published case has no category or slug; assign it before migration';
      END IF;
      IF EXISTS (
        SELECT 1 FROM cases p JOIN case_categories c ON c.id = p.category_id
        JOIN redirects r ON r."from" = p.url
        WHERE p._status = 'published' AND p.url <> '/cases/' || c.slug || '/' || p.slug
        AND r."to" <> '/cases/' || c.slug || '/' || p.slug
      ) THEN RAISE EXCEPTION 'Existing case redirect conflicts with migrated URL'; END IF;
      IF EXISTS (SELECT 1 FROM cases p JOIN case_categories c ON c.id=p.category_id
        JOIN redirects r ON r."from"='/cases/' || c.slug || '/' || p.slug) THEN
        RAISE EXCEPTION 'New case URL conflicts with an existing redirect';
      END IF;
    END $$;
    DO $$ BEGIN
      IF EXISTS (SELECT 1 FROM case_categories c JOIN redirects r
        ON r."from" = '/cases/category/' || c.slug
        WHERE r."to" <> '/cases/' || c.slug) THEN
        RAISE EXCEPTION 'Existing legacy category redirect conflicts with migrated archive';
      END IF;
    END $$;
    INSERT INTO redirects ("from", "to", created_at, updated_at)
      SELECT p.url, '/cases/' || c.slug || '/' || p.slug, now(), now()
      FROM cases p JOIN case_categories c ON c.id = p.category_id
      WHERE p._status = 'published' AND p.url IS NOT NULL
      AND p.url <> '/cases/' || c.slug || '/' || p.slug
      ON CONFLICT ("from") DO NOTHING;
    INSERT INTO redirects ("from", "to", created_at, updated_at)
      SELECT '/cases/category/' || c.slug, '/cases/' || c.slug, now(), now()
      FROM case_categories c ON CONFLICT ("from") DO NOTHING;
    UPDATE cases p SET url = '/cases/' || c.slug || '/' || p.slug
      FROM case_categories c WHERE c.id = p.category_id AND p.slug IS NOT NULL;
    -- Preserve draft/published state and localized blocks; every version gets its own category URL.
    UPDATE _cases_v v SET version_url = '/cases/' || c.slug || '/' || v.version_slug
      FROM case_categories c WHERE c.id = v.version_category_id AND v.version_slug IS NOT NULL;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Reversing URLs after editors changed categories can destroy redirect history.
  void db
  throw new Error(
    'Case URL migration is forward-only. Restore a verified database backup to roll back.',
  )
}
