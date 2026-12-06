import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_indexnow_events_status" AS ENUM('pending', 'sent', 'skipped');
  CREATE TYPE "public"."enum_content_types_schema_type" AS ENUM('BlogPosting', 'Article', 'NewsArticle');
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'indexNow' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'indexNow' BEFORE 'schedulePublish';
  CREATE TABLE "indexnow_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"fingerprint" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"status" "enum_indexnow_events_status" DEFAULT 'pending',
  	"http_status" numeric,
  	"last_error" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "pages" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "_pages_v" ADD COLUMN "version_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "services" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "_services_v" ADD COLUMN "version_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "cases" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "_cases_v" ADD COLUMN "version_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "posts" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "posts" ADD COLUMN "fresh_feed" boolean DEFAULT false;
  ALTER TABLE "posts" ADD COLUMN "video_thumbnail_id" integer;
  ALTER TABLE "posts" ADD COLUMN "video_file_id" integer;
  ALTER TABLE "posts" ADD COLUMN "video_uploaded_at" timestamp(3) with time zone;
  ALTER TABLE "posts_locales" ADD COLUMN "video_name" varchar;
  ALTER TABLE "posts_locales" ADD COLUMN "video_description" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN "version_fresh_feed" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN "version_video_thumbnail_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_video_file_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_video_uploaded_at" timestamp(3) with time zone;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_video_name" varchar;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_video_description" varchar;
  ALTER TABLE "service_directions" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "case_categories" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "content_types" ADD COLUMN "schema_type" "enum_content_types_schema_type" DEFAULT 'BlogPosting';
  ALTER TABLE "content_types" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "blog_categories" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "tags" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "authors" ADD COLUMN "seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "payload_jobs" ADD COLUMN "concurrency_key" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "indexnow_events_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "organization_name" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "organization_logo_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "organization_address" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "sections_pages_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "sections_pages_seo_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_pages_seo_no_index" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "sections_services_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "sections_services_seo_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_services_seo_no_index" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "sections_cases_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "sections_cases_seo_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_cases_seo_no_index" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "sections_blog_seo_index_ready" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "sections_blog_seo_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_blog_seo_no_index" boolean DEFAULT false;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_pages_seo_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_pages_seo_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_services_seo_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_services_seo_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_cases_seo_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_cases_seo_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_blog_seo_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_blog_seo_description" varchar;
  CREATE UNIQUE INDEX "indexnow_events_fingerprint_idx" ON "indexnow_events" USING btree ("fingerprint");
  CREATE INDEX "indexnow_events_updated_at_idx" ON "indexnow_events" USING btree ("updated_at");
  CREATE INDEX "indexnow_events_created_at_idx" ON "indexnow_events" USING btree ("created_at");
  ALTER TABLE "posts" ADD CONSTRAINT "posts_video_thumbnail_id_media_id_fk" FOREIGN KEY ("video_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_video_file_id_media_id_fk" FOREIGN KEY ("video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_video_thumbnail_id_media_id_fk" FOREIGN KEY ("version_video_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_video_file_id_media_id_fk" FOREIGN KEY ("version_video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_indexnow_events_fk" FOREIGN KEY ("indexnow_events_id") REFERENCES "public"."indexnow_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_organization_logo_id_media_id_fk" FOREIGN KEY ("organization_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_pages_seo_image_id_media_id_fk" FOREIGN KEY ("sections_pages_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_services_seo_image_id_media_id_fk" FOREIGN KEY ("sections_services_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_cases_seo_image_id_media_id_fk" FOREIGN KEY ("sections_cases_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_blog_seo_image_id_media_id_fk" FOREIGN KEY ("sections_blog_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "posts_video_video_thumbnail_idx" ON "posts" USING btree ("video_thumbnail_id");
  CREATE INDEX "posts_video_video_file_idx" ON "posts" USING btree ("video_file_id");
  CREATE INDEX "_posts_v_version_video_version_video_thumbnail_idx" ON "_posts_v" USING btree ("version_video_thumbnail_id");
  CREATE INDEX "_posts_v_version_video_version_video_file_idx" ON "_posts_v" USING btree ("version_video_file_id");
  CREATE INDEX "payload_jobs_concurrency_key_idx" ON "payload_jobs" USING btree ("concurrency_key");
  CREATE INDEX "payload_locked_documents_rels_indexnow_events_id_idx" ON "payload_locked_documents_rels" USING btree ("indexnow_events_id");
  CREATE INDEX "site_settings_organization_organization_logo_idx" ON "site_settings" USING btree ("organization_logo_id");
  CREATE INDEX "site_settings_sections_pages_seo_sections_pages_seo_imag_idx" ON "site_settings" USING btree ("sections_pages_seo_image_id");
  CREATE INDEX "site_settings_sections_services_seo_sections_services_se_idx" ON "site_settings" USING btree ("sections_services_seo_image_id");
  CREATE INDEX "site_settings_sections_cases_seo_sections_cases_seo_imag_idx" ON "site_settings" USING btree ("sections_cases_seo_image_id");
  CREATE INDEX "site_settings_sections_blog_seo_sections_blog_seo_image_idx" ON "site_settings" USING btree ("sections_blog_seo_image_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "indexnow_events" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "indexnow_events" CASCADE;
  ALTER TABLE "posts" DROP CONSTRAINT "posts_video_thumbnail_id_media_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_video_file_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_video_thumbnail_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_video_file_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_indexnow_events_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_organization_logo_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_pages_seo_image_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_services_seo_image_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_cases_seo_image_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_blog_seo_image_id_media_id_fk";
  
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  DROP INDEX "posts_video_video_thumbnail_idx";
  DROP INDEX "posts_video_video_file_idx";
  DROP INDEX "_posts_v_version_video_version_video_thumbnail_idx";
  DROP INDEX "_posts_v_version_video_version_video_file_idx";
  DROP INDEX "payload_jobs_concurrency_key_idx";
  DROP INDEX "payload_locked_documents_rels_indexnow_events_id_idx";
  DROP INDEX "site_settings_organization_organization_logo_idx";
  DROP INDEX "site_settings_sections_pages_seo_sections_pages_seo_imag_idx";
  DROP INDEX "site_settings_sections_services_seo_sections_services_se_idx";
  DROP INDEX "site_settings_sections_cases_seo_sections_cases_seo_imag_idx";
  DROP INDEX "site_settings_sections_blog_seo_sections_blog_seo_image_idx";
  ALTER TABLE "pages" DROP COLUMN "seo_index_ready";
  ALTER TABLE "_pages_v" DROP COLUMN "version_seo_index_ready";
  ALTER TABLE "services" DROP COLUMN "seo_index_ready";
  ALTER TABLE "_services_v" DROP COLUMN "version_seo_index_ready";
  ALTER TABLE "cases" DROP COLUMN "seo_index_ready";
  ALTER TABLE "_cases_v" DROP COLUMN "version_seo_index_ready";
  ALTER TABLE "posts" DROP COLUMN "seo_index_ready";
  ALTER TABLE "posts" DROP COLUMN "fresh_feed";
  ALTER TABLE "posts" DROP COLUMN "video_thumbnail_id";
  ALTER TABLE "posts" DROP COLUMN "video_file_id";
  ALTER TABLE "posts" DROP COLUMN "video_uploaded_at";
  ALTER TABLE "posts_locales" DROP COLUMN "video_name";
  ALTER TABLE "posts_locales" DROP COLUMN "video_description";
  ALTER TABLE "_posts_v" DROP COLUMN "version_seo_index_ready";
  ALTER TABLE "_posts_v" DROP COLUMN "version_fresh_feed";
  ALTER TABLE "_posts_v" DROP COLUMN "version_video_thumbnail_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_video_file_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_video_uploaded_at";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_video_name";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_video_description";
  ALTER TABLE "service_directions" DROP COLUMN "seo_index_ready";
  ALTER TABLE "case_categories" DROP COLUMN "seo_index_ready";
  ALTER TABLE "content_types" DROP COLUMN "schema_type";
  ALTER TABLE "content_types" DROP COLUMN "seo_index_ready";
  ALTER TABLE "blog_categories" DROP COLUMN "seo_index_ready";
  ALTER TABLE "tags" DROP COLUMN "seo_index_ready";
  ALTER TABLE "authors" DROP COLUMN "seo_index_ready";
  ALTER TABLE "payload_jobs" DROP COLUMN "concurrency_key";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "indexnow_events_id";
  ALTER TABLE "site_settings" DROP COLUMN "organization_name";
  ALTER TABLE "site_settings" DROP COLUMN "organization_logo_id";
  ALTER TABLE "site_settings" DROP COLUMN "organization_address";
  ALTER TABLE "site_settings" DROP COLUMN "sections_pages_seo_index_ready";
  ALTER TABLE "site_settings" DROP COLUMN "sections_pages_seo_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_pages_seo_no_index";
  ALTER TABLE "site_settings" DROP COLUMN "sections_services_seo_index_ready";
  ALTER TABLE "site_settings" DROP COLUMN "sections_services_seo_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_services_seo_no_index";
  ALTER TABLE "site_settings" DROP COLUMN "sections_cases_seo_index_ready";
  ALTER TABLE "site_settings" DROP COLUMN "sections_cases_seo_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_cases_seo_no_index";
  ALTER TABLE "site_settings" DROP COLUMN "sections_blog_seo_index_ready";
  ALTER TABLE "site_settings" DROP COLUMN "sections_blog_seo_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_blog_seo_no_index";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_pages_seo_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_pages_seo_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_services_seo_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_services_seo_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_cases_seo_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_cases_seo_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_blog_seo_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_blog_seo_description";
  DROP TYPE "public"."enum_indexnow_events_status";
  DROP TYPE "public"."enum_content_types_schema_type";`)
}
