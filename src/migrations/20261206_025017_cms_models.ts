import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_pages_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_services_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_version_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_published_locale" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_cases_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_cases_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cases_v_version_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum__cases_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cases_v_published_locale" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_posts_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_content_types_category_mode" AS ENUM('required', 'none');
  CREATE TYPE "public"."enum_shared_sections_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_shared_sections_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__shared_sections_v_version_enabled_locales" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum__shared_sections_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__shared_sections_v_published_locale" AS ENUM('ru', 'en');
  CREATE TYPE "public"."enum_headers_variant" AS ENUM('default', 'blog');
  CREATE TYPE "public"."enum_footers_variant" AS ENUM('default', 'blog');
  CREATE TYPE "public"."enum_leads_status" AS ENUM('new', 'contacted', 'closed');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TABLE "pages_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum_pages_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "pages_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "pages_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer
  );

  CREATE TABLE "pages_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "pages_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "section_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "pages" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar,
    "url" varchar,
    "cover_id" integer,
    "header_id" integer,
    "footer_id" integer,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "published_at" timestamp(3) with time zone,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_pages_status" DEFAULT 'draft'
  );

  CREATE TABLE "pages_locales" (
    "title" varchar,
    "excerpt" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "pages_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "_pages_v_version_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum__pages_v_version_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "section_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_slug" varchar,
    "version_url" varchar,
    "version_cover_id" integer,
    "version_header_id" integer,
    "version_footer_id" integer,
    "version_seo_image_id" integer,
    "version_seo_no_index" boolean DEFAULT false,
    "version_published_at" timestamp(3) with time zone,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__pages_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__pages_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_pages_v_locales" (
    "version_title" varchar,
    "version_excerpt" varchar,
    "version_seo_title" varchar,
    "version_seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "services_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum_services_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "services_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "services_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer
  );

  CREATE TABLE "services_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "services_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "section_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "services" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar,
    "url" varchar,
    "cover_id" integer,
    "header_id" integer,
    "footer_id" integer,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "published_at" timestamp(3) with time zone,
    "direction_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_services_status" DEFAULT 'draft'
  );

  CREATE TABLE "services_locales" (
    "title" varchar,
    "excerpt" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "services_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "_services_v_version_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum__services_v_version_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "_services_v_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_services_v_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_services_v_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_services_v_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "section_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_slug" varchar,
    "version_url" varchar,
    "version_cover_id" integer,
    "version_header_id" integer,
    "version_footer_id" integer,
    "version_seo_image_id" integer,
    "version_seo_no_index" boolean DEFAULT false,
    "version_published_at" timestamp(3) with time zone,
    "version_direction_id" integer,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__services_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__services_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_services_v_locales" (
    "version_title" varchar,
    "version_excerpt" varchar,
    "version_seo_title" varchar,
    "version_seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_services_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "cases_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum_cases_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "cases_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "cases_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer
  );

  CREATE TABLE "cases_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "cases_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "section_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "cases" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar,
    "url" varchar,
    "cover_id" integer,
    "header_id" integer,
    "footer_id" integer,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "published_at" timestamp(3) with time zone,
    "category_id" integer,
    "year" numeric,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_cases_status" DEFAULT 'draft'
  );

  CREATE TABLE "cases_locales" (
    "title" varchar,
    "excerpt" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "cases_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "_cases_v_version_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum__cases_v_version_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "_cases_v_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_cases_v_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_cases_v_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_cases_v_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "section_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_slug" varchar,
    "version_url" varchar,
    "version_cover_id" integer,
    "version_header_id" integer,
    "version_footer_id" integer,
    "version_seo_image_id" integer,
    "version_seo_no_index" boolean DEFAULT false,
    "version_published_at" timestamp(3) with time zone,
    "version_category_id" integer,
    "version_year" numeric,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__cases_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__cases_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_cases_v_locales" (
    "version_title" varchar,
    "version_excerpt" varchar,
    "version_seo_title" varchar,
    "version_seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_cases_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "posts_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum_posts_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "posts_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "posts_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer
  );

  CREATE TABLE "posts_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "posts_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "section_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "posts" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar,
    "url" varchar,
    "cover_id" integer,
    "header_id" integer,
    "footer_id" integer,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "published_at" timestamp(3) with time zone,
    "content_type_id" integer,
    "category_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_posts_status" DEFAULT 'draft'
  );

  CREATE TABLE "posts_locales" (
    "title" varchar,
    "excerpt" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "posts_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer,
    "authors_id" integer,
    "tags_id" integer
  );

  CREATE TABLE "_posts_v_version_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum__posts_v_version_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "_posts_v_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_shared" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "section_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_slug" varchar,
    "version_url" varchar,
    "version_cover_id" integer,
    "version_header_id" integer,
    "version_footer_id" integer,
    "version_seo_image_id" integer,
    "version_seo_no_index" boolean DEFAULT false,
    "version_published_at" timestamp(3) with time zone,
    "version_content_type_id" integer,
    "version_category_id" integer,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__posts_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__posts_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_posts_v_locales" (
    "version_title" varchar,
    "version_excerpt" varchar,
    "version_seo_title" varchar,
    "version_seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_posts_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer,
    "authors_id" integer,
    "tags_id" integer
  );

  CREATE TABLE "service_directions" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar NOT NULL,
    "parent_id" integer,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "service_directions_locales" (
    "title" varchar NOT NULL,
    "description" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "case_categories" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar NOT NULL,
    "parent_id" integer,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "case_categories_locales" (
    "title" varchar NOT NULL,
    "description" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "content_types" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar NOT NULL,
    "category_mode" "enum_content_types_category_mode" DEFAULT 'none' NOT NULL,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "content_types_locales" (
    "title" varchar NOT NULL,
    "description" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "blog_categories" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar NOT NULL,
    "content_type_id" integer NOT NULL,
    "key" varchar,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "blog_categories_locales" (
    "title" varchar NOT NULL,
    "description" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "tags" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar NOT NULL,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "tags_locales" (
    "title" varchar NOT NULL,
    "description" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "authors_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "href" varchar NOT NULL
  );

  CREATE TABLE "authors" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar NOT NULL,
    "photo_id" integer,
    "seo_image_id" integer,
    "seo_no_index" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "authors_locales" (
    "title" varchar NOT NULL,
    "bio" varchar,
    "seo_title" varchar,
    "seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "media" (
    "id" serial PRIMARY KEY NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "url" varchar,
    "thumbnail_u_r_l" varchar,
    "filename" varchar,
    "mime_type" varchar,
    "filesize" numeric,
    "width" numeric,
    "height" numeric,
    "focal_x" numeric,
    "focal_y" numeric,
    "sizes_thumbnail_url" varchar,
    "sizes_thumbnail_width" numeric,
    "sizes_thumbnail_height" numeric,
    "sizes_thumbnail_mime_type" varchar,
    "sizes_thumbnail_filesize" numeric,
    "sizes_thumbnail_filename" varchar
  );

  CREATE TABLE "media_locales" (
    "alt" varchar,
    "caption" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "shared_sections_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum_shared_sections_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "shared_sections_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "shared_sections_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer
  );

  CREATE TABLE "shared_sections_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar
  );

  CREATE TABLE "shared_sections_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_shared_sections_status" DEFAULT 'draft'
  );

  CREATE TABLE "shared_sections_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "_shared_sections_v_version_enabled_locales" (
    "order" integer NOT NULL,
    "parent_id" integer NOT NULL,
    "value" "enum__shared_sections_v_version_enabled_locales",
    "id" serial PRIMARY KEY NOT NULL
  );

  CREATE TABLE "_shared_sections_v_blocks_hero_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "description" varchar,
    "image_id" integer,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_text" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "body" jsonb,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_media" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "file_id" integer,
    "caption" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_gallery" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_features_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "icon_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_cta_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "href" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_cta" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_services" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_cases" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_title" varchar,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__shared_sections_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__shared_sections_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_shared_sections_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "locale" "_locales",
    "media_id" integer,
    "services_id" integer,
    "cases_id" integer
  );

  CREATE TABLE "headers_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "href" varchar NOT NULL
  );

  CREATE TABLE "headers" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar NOT NULL,
    "variant" "enum_headers_variant" DEFAULT 'default' NOT NULL,
    "logo_id" integer,
    "brand" varchar DEFAULT 'USKEL',
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "headers_locales" (
    "description" varchar,
    "button_label" varchar,
    "button_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "footers_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "href" varchar NOT NULL
  );

  CREATE TABLE "footers" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar NOT NULL,
    "variant" "enum_footers_variant" DEFAULT 'default' NOT NULL,
    "logo_id" integer,
    "brand" varchar DEFAULT 'USKEL',
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "footers_locales" (
    "description" varchar,
    "button_label" varchar,
    "button_href" varchar,
    "copyright" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "leads" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar NOT NULL,
    "phone" varchar,
    "email" varchar,
    "message" varchar,
    "source" varchar,
    "utm_source" varchar,
    "utm_medium" varchar,
    "utm_campaign" varchar,
    "utm_term" varchar,
    "utm_content" varchar,
    "status" "enum_leads_status" DEFAULT 'new',
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "redirects" (
    "id" serial PRIMARY KEY NOT NULL,
    "from" varchar NOT NULL,
    "to" varchar NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_jobs_log" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "executed_at" timestamp(3) with time zone NOT NULL,
    "completed_at" timestamp(3) with time zone NOT NULL,
    "task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
    "task_i_d" varchar NOT NULL,
    "input" jsonb,
    "output" jsonb,
    "state" "enum_payload_jobs_log_state" NOT NULL,
    "error" jsonb
  );

  CREATE TABLE "payload_jobs" (
    "id" serial PRIMARY KEY NOT NULL,
    "input" jsonb,
    "completed_at" timestamp(3) with time zone,
    "total_tried" numeric DEFAULT 0,
    "has_error" boolean DEFAULT false,
    "error" jsonb,
    "task_slug" "enum_payload_jobs_task_slug",
    "queue" varchar DEFAULT 'default',
    "wait_until" timestamp(3) with time zone,
    "processing" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  ALTER TABLE "users" ADD COLUMN "role" "enum_users_role" DEFAULT 'editor' NOT NULL;
  UPDATE "users" SET "role" = 'admin';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "cases_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "service_directions_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "case_categories_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "content_types_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "blog_categories_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tags_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "authors_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "shared_sections_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "headers_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "footers_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "leads_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "redirects_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "phone" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "email" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "default_header_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "default_footer_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_pages_header_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_pages_footer_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_services_header_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_services_footer_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_cases_header_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_cases_footer_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_blog_header_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "sections_blog_footer_id" integer;
  ALTER TABLE "pages_enabled_locales" ADD CONSTRAINT "pages_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_links" ADD CONSTRAINT "pages_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text" ADD CONSTRAINT "pages_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media" ADD CONSTRAINT "pages_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media" ADD CONSTRAINT "pages_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features_items" ADD CONSTRAINT "pages_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_features_items" ADD CONSTRAINT "pages_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_features" ADD CONSTRAINT "pages_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_links" ADD CONSTRAINT "pages_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services" ADD CONSTRAINT "pages_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cases" ADD CONSTRAINT "pages_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_shared" ADD CONSTRAINT "pages_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_shared" ADD CONSTRAINT "pages_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_header_id_headers_id_fk" FOREIGN KEY ("header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_footer_id_footers_id_fk" FOREIGN KEY ("footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_enabled_locales" ADD CONSTRAINT "_pages_v_version_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_links" ADD CONSTRAINT "_pages_v_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text" ADD CONSTRAINT "_pages_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media" ADD CONSTRAINT "_pages_v_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media" ADD CONSTRAINT "_pages_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features_items" ADD CONSTRAINT "_pages_v_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features_items" ADD CONSTRAINT "_pages_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_features" ADD CONSTRAINT "_pages_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_links" ADD CONSTRAINT "_pages_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services" ADD CONSTRAINT "_pages_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cases" ADD CONSTRAINT "_pages_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_shared" ADD CONSTRAINT "_pages_v_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_shared" ADD CONSTRAINT "_pages_v_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_header_id_headers_id_fk" FOREIGN KEY ("version_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_footer_id_footers_id_fk" FOREIGN KEY ("version_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_enabled_locales" ADD CONSTRAINT "services_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_links" ADD CONSTRAINT "services_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_text" ADD CONSTRAINT "services_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_media" ADD CONSTRAINT "services_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_media" ADD CONSTRAINT "services_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_gallery" ADD CONSTRAINT "services_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_features_items" ADD CONSTRAINT "services_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_features_items" ADD CONSTRAINT "services_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_features" ADD CONSTRAINT "services_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta_links" ADD CONSTRAINT "services_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta" ADD CONSTRAINT "services_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_services" ADD CONSTRAINT "services_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cases" ADD CONSTRAINT "services_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_shared" ADD CONSTRAINT "services_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_shared" ADD CONSTRAINT "services_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_header_id_headers_id_fk" FOREIGN KEY ("header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_footer_id_footers_id_fk" FOREIGN KEY ("footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_direction_id_service_directions_id_fk" FOREIGN KEY ("direction_id") REFERENCES "public"."service_directions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_enabled_locales" ADD CONSTRAINT "_services_v_version_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_links" ADD CONSTRAINT "_services_v_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_text" ADD CONSTRAINT "_services_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_media" ADD CONSTRAINT "_services_v_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_media" ADD CONSTRAINT "_services_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_gallery" ADD CONSTRAINT "_services_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_features_items" ADD CONSTRAINT "_services_v_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_features_items" ADD CONSTRAINT "_services_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_features" ADD CONSTRAINT "_services_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta_links" ADD CONSTRAINT "_services_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta" ADD CONSTRAINT "_services_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_services" ADD CONSTRAINT "_services_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cases" ADD CONSTRAINT "_services_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_shared" ADD CONSTRAINT "_services_v_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_shared" ADD CONSTRAINT "_services_v_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_header_id_headers_id_fk" FOREIGN KEY ("version_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_footer_id_footers_id_fk" FOREIGN KEY ("version_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_direction_id_service_directions_id_fk" FOREIGN KEY ("version_direction_id") REFERENCES "public"."service_directions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_enabled_locales" ADD CONSTRAINT "cases_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_hero_links" ADD CONSTRAINT "cases_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_hero" ADD CONSTRAINT "cases_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_hero" ADD CONSTRAINT "cases_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_text" ADD CONSTRAINT "cases_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_media" ADD CONSTRAINT "cases_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_media" ADD CONSTRAINT "cases_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_gallery" ADD CONSTRAINT "cases_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_features_items" ADD CONSTRAINT "cases_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_features_items" ADD CONSTRAINT "cases_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_features" ADD CONSTRAINT "cases_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_cta_links" ADD CONSTRAINT "cases_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_cta" ADD CONSTRAINT "cases_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_services" ADD CONSTRAINT "cases_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_cases" ADD CONSTRAINT "cases_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_shared" ADD CONSTRAINT "cases_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_shared" ADD CONSTRAINT "cases_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases" ADD CONSTRAINT "cases_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases" ADD CONSTRAINT "cases_header_id_headers_id_fk" FOREIGN KEY ("header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases" ADD CONSTRAINT "cases_footer_id_footers_id_fk" FOREIGN KEY ("footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases" ADD CONSTRAINT "cases_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases" ADD CONSTRAINT "cases_category_id_case_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."case_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_locales" ADD CONSTRAINT "cases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_version_enabled_locales" ADD CONSTRAINT "_cases_v_version_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_hero_links" ADD CONSTRAINT "_cases_v_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_hero" ADD CONSTRAINT "_cases_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_hero" ADD CONSTRAINT "_cases_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_text" ADD CONSTRAINT "_cases_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_media" ADD CONSTRAINT "_cases_v_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_media" ADD CONSTRAINT "_cases_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_gallery" ADD CONSTRAINT "_cases_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_features_items" ADD CONSTRAINT "_cases_v_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_features_items" ADD CONSTRAINT "_cases_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_features" ADD CONSTRAINT "_cases_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_cta_links" ADD CONSTRAINT "_cases_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_cta" ADD CONSTRAINT "_cases_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_services" ADD CONSTRAINT "_cases_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_cases" ADD CONSTRAINT "_cases_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_shared" ADD CONSTRAINT "_cases_v_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_shared" ADD CONSTRAINT "_cases_v_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_parent_id_cases_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cases"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_version_header_id_headers_id_fk" FOREIGN KEY ("version_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_version_footer_id_footers_id_fk" FOREIGN KEY ("version_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v" ADD CONSTRAINT "_cases_v_version_category_id_case_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."case_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_locales" ADD CONSTRAINT "_cases_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_enabled_locales" ADD CONSTRAINT "posts_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero_links" ADD CONSTRAINT "posts_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text" ADD CONSTRAINT "posts_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_media" ADD CONSTRAINT "posts_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_media" ADD CONSTRAINT "posts_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery" ADD CONSTRAINT "posts_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_features_items" ADD CONSTRAINT "posts_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_features_items" ADD CONSTRAINT "posts_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_features" ADD CONSTRAINT "posts_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta_links" ADD CONSTRAINT "posts_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta" ADD CONSTRAINT "posts_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_services" ADD CONSTRAINT "posts_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cases" ADD CONSTRAINT "posts_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_shared" ADD CONSTRAINT "posts_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_shared" ADD CONSTRAINT "posts_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_header_id_headers_id_fk" FOREIGN KEY ("header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_footer_id_footers_id_fk" FOREIGN KEY ("footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_content_type_id_content_types_id_fk" FOREIGN KEY ("content_type_id") REFERENCES "public"."content_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_category_id_blog_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."blog_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_enabled_locales" ADD CONSTRAINT "_posts_v_version_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero_links" ADD CONSTRAINT "_posts_v_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text" ADD CONSTRAINT "_posts_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_media" ADD CONSTRAINT "_posts_v_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_media" ADD CONSTRAINT "_posts_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery" ADD CONSTRAINT "_posts_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_features_items" ADD CONSTRAINT "_posts_v_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_features_items" ADD CONSTRAINT "_posts_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_features" ADD CONSTRAINT "_posts_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta_links" ADD CONSTRAINT "_posts_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta" ADD CONSTRAINT "_posts_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_services" ADD CONSTRAINT "_posts_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cases" ADD CONSTRAINT "_posts_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_shared" ADD CONSTRAINT "_posts_v_blocks_shared_section_id_shared_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_shared" ADD CONSTRAINT "_posts_v_blocks_shared_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_header_id_headers_id_fk" FOREIGN KEY ("version_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_footer_id_footers_id_fk" FOREIGN KEY ("version_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_content_type_id_content_types_id_fk" FOREIGN KEY ("version_content_type_id") REFERENCES "public"."content_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_category_id_blog_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."blog_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_directions" ADD CONSTRAINT "service_directions_parent_id_service_directions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."service_directions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_directions" ADD CONSTRAINT "service_directions_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_directions_locales" ADD CONSTRAINT "service_directions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_directions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_categories" ADD CONSTRAINT "case_categories_parent_id_case_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_categories" ADD CONSTRAINT "case_categories_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_categories_locales" ADD CONSTRAINT "case_categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "content_types" ADD CONSTRAINT "content_types_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "content_types_locales" ADD CONSTRAINT "content_types_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."content_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_categories" ADD CONSTRAINT "blog_categories_content_type_id_content_types_id_fk" FOREIGN KEY ("content_type_id") REFERENCES "public"."content_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_categories" ADD CONSTRAINT "blog_categories_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_categories_locales" ADD CONSTRAINT "blog_categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags" ADD CONSTRAINT "tags_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tags_locales" ADD CONSTRAINT "tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors_links" ADD CONSTRAINT "authors_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors" ADD CONSTRAINT "authors_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "authors" ADD CONSTRAINT "authors_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "authors_locales" ADD CONSTRAINT "authors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_enabled_locales" ADD CONSTRAINT "shared_sections_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_hero_links" ADD CONSTRAINT "shared_sections_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_hero" ADD CONSTRAINT "shared_sections_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_hero" ADD CONSTRAINT "shared_sections_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_text" ADD CONSTRAINT "shared_sections_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_media" ADD CONSTRAINT "shared_sections_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_media" ADD CONSTRAINT "shared_sections_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_gallery" ADD CONSTRAINT "shared_sections_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_features_items" ADD CONSTRAINT "shared_sections_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_features_items" ADD CONSTRAINT "shared_sections_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_features" ADD CONSTRAINT "shared_sections_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_cta_links" ADD CONSTRAINT "shared_sections_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_cta" ADD CONSTRAINT "shared_sections_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_services" ADD CONSTRAINT "shared_sections_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_cases" ADD CONSTRAINT "shared_sections_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_rels" ADD CONSTRAINT "shared_sections_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_rels" ADD CONSTRAINT "shared_sections_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_rels" ADD CONSTRAINT "shared_sections_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_rels" ADD CONSTRAINT "shared_sections_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_version_enabled_locales" ADD CONSTRAINT "_shared_sections_v_version_enabled_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_hero_links" ADD CONSTRAINT "_shared_sections_v_blocks_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_hero" ADD CONSTRAINT "_shared_sections_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_hero" ADD CONSTRAINT "_shared_sections_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_text" ADD CONSTRAINT "_shared_sections_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_media" ADD CONSTRAINT "_shared_sections_v_blocks_media_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_media" ADD CONSTRAINT "_shared_sections_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_gallery" ADD CONSTRAINT "_shared_sections_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_features_items" ADD CONSTRAINT "_shared_sections_v_blocks_features_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_features_items" ADD CONSTRAINT "_shared_sections_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_features" ADD CONSTRAINT "_shared_sections_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_cta_links" ADD CONSTRAINT "_shared_sections_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_cta" ADD CONSTRAINT "_shared_sections_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_services" ADD CONSTRAINT "_shared_sections_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_cases" ADD CONSTRAINT "_shared_sections_v_blocks_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v" ADD CONSTRAINT "_shared_sections_v_parent_id_shared_sections_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_rels" ADD CONSTRAINT "_shared_sections_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_rels" ADD CONSTRAINT "_shared_sections_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_rels" ADD CONSTRAINT "_shared_sections_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_rels" ADD CONSTRAINT "_shared_sections_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "headers_links" ADD CONSTRAINT "headers_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "headers" ADD CONSTRAINT "headers_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "headers_locales" ADD CONSTRAINT "headers_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_links" ADD CONSTRAINT "footers_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers" ADD CONSTRAINT "footers_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footers_locales" ADD CONSTRAINT "footers_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_enabled_locales_order_idx" ON "pages_enabled_locales" USING btree ("order");
  CREATE INDEX "pages_enabled_locales_parent_idx" ON "pages_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_hero_links_order_idx" ON "pages_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_links_parent_id_idx" ON "pages_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_links_locale_idx" ON "pages_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_locale_idx" ON "pages_blocks_hero" USING btree ("_locale");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_text_order_idx" ON "pages_blocks_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_parent_id_idx" ON "pages_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_path_idx" ON "pages_blocks_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_locale_idx" ON "pages_blocks_text" USING btree ("_locale");
  CREATE INDEX "pages_blocks_media_order_idx" ON "pages_blocks_media" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_parent_id_idx" ON "pages_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_path_idx" ON "pages_blocks_media" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_locale_idx" ON "pages_blocks_media" USING btree ("_locale");
  CREATE INDEX "pages_blocks_media_file_idx" ON "pages_blocks_media" USING btree ("file_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_gallery_locale_idx" ON "pages_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "pages_blocks_features_items_order_idx" ON "pages_blocks_features_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_items_parent_id_idx" ON "pages_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_items_locale_idx" ON "pages_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_features_items_icon_idx" ON "pages_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_features_order_idx" ON "pages_blocks_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_parent_id_idx" ON "pages_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_path_idx" ON "pages_blocks_features" USING btree ("_path");
  CREATE INDEX "pages_blocks_features_locale_idx" ON "pages_blocks_features" USING btree ("_locale");
  CREATE INDEX "pages_blocks_cta_links_order_idx" ON "pages_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_links_parent_id_idx" ON "pages_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_links_locale_idx" ON "pages_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_locale_idx" ON "pages_blocks_cta" USING btree ("_locale");
  CREATE INDEX "pages_blocks_services_order_idx" ON "pages_blocks_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_parent_id_idx" ON "pages_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_path_idx" ON "pages_blocks_services" USING btree ("_path");
  CREATE INDEX "pages_blocks_services_locale_idx" ON "pages_blocks_services" USING btree ("_locale");
  CREATE INDEX "pages_blocks_cases_order_idx" ON "pages_blocks_cases" USING btree ("_order");
  CREATE INDEX "pages_blocks_cases_parent_id_idx" ON "pages_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cases_path_idx" ON "pages_blocks_cases" USING btree ("_path");
  CREATE INDEX "pages_blocks_cases_locale_idx" ON "pages_blocks_cases" USING btree ("_locale");
  CREATE INDEX "pages_blocks_shared_order_idx" ON "pages_blocks_shared" USING btree ("_order");
  CREATE INDEX "pages_blocks_shared_parent_id_idx" ON "pages_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_shared_path_idx" ON "pages_blocks_shared" USING btree ("_path");
  CREATE INDEX "pages_blocks_shared_locale_idx" ON "pages_blocks_shared" USING btree ("_locale");
  CREATE INDEX "pages_blocks_shared_section_idx" ON "pages_blocks_shared" USING btree ("section_id");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE UNIQUE INDEX "pages_url_idx" ON "pages" USING btree ("url");
  CREATE INDEX "pages_cover_idx" ON "pages" USING btree ("cover_id");
  CREATE INDEX "pages_header_idx" ON "pages" USING btree ("header_id");
  CREATE INDEX "pages_footer_idx" ON "pages" USING btree ("footer_id");
  CREATE INDEX "pages_seo_seo_image_idx" ON "pages" USING btree ("seo_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_locale_idx" ON "pages_rels" USING btree ("locale");
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id","locale");
  CREATE INDEX "pages_rels_services_id_idx" ON "pages_rels" USING btree ("services_id","locale");
  CREATE INDEX "pages_rels_cases_id_idx" ON "pages_rels" USING btree ("cases_id","locale");
  CREATE INDEX "_pages_v_version_enabled_locales_order_idx" ON "_pages_v_version_enabled_locales" USING btree ("order");
  CREATE INDEX "_pages_v_version_enabled_locales_parent_idx" ON "_pages_v_version_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_hero_links_order_idx" ON "_pages_v_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_links_parent_id_idx" ON "_pages_v_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_links_locale_idx" ON "_pages_v_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_locale_idx" ON "_pages_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_hero_image_idx" ON "_pages_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_text_order_idx" ON "_pages_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_parent_id_idx" ON "_pages_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_path_idx" ON "_pages_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_locale_idx" ON "_pages_v_blocks_text" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_media_order_idx" ON "_pages_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_parent_id_idx" ON "_pages_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_path_idx" ON "_pages_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_locale_idx" ON "_pages_v_blocks_media" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_media_file_idx" ON "_pages_v_blocks_media" USING btree ("file_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_gallery_locale_idx" ON "_pages_v_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_features_items_order_idx" ON "_pages_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_items_parent_id_idx" ON "_pages_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_items_locale_idx" ON "_pages_v_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_features_items_icon_idx" ON "_pages_v_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_features_order_idx" ON "_pages_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_parent_id_idx" ON "_pages_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_path_idx" ON "_pages_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_features_locale_idx" ON "_pages_v_blocks_features" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_cta_links_order_idx" ON "_pages_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_links_parent_id_idx" ON "_pages_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_links_locale_idx" ON "_pages_v_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_locale_idx" ON "_pages_v_blocks_cta" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_services_order_idx" ON "_pages_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_parent_id_idx" ON "_pages_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_path_idx" ON "_pages_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_services_locale_idx" ON "_pages_v_blocks_services" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_cases_order_idx" ON "_pages_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cases_parent_id_idx" ON "_pages_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cases_path_idx" ON "_pages_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cases_locale_idx" ON "_pages_v_blocks_cases" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_shared_order_idx" ON "_pages_v_blocks_shared" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_shared_parent_id_idx" ON "_pages_v_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_shared_path_idx" ON "_pages_v_blocks_shared" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_shared_locale_idx" ON "_pages_v_blocks_shared" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_shared_section_idx" ON "_pages_v_blocks_shared" USING btree ("section_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_url_idx" ON "_pages_v" USING btree ("version_url");
  CREATE INDEX "_pages_v_version_version_cover_idx" ON "_pages_v" USING btree ("version_cover_id");
  CREATE INDEX "_pages_v_version_version_header_idx" ON "_pages_v" USING btree ("version_header_id");
  CREATE INDEX "_pages_v_version_version_footer_idx" ON "_pages_v" USING btree ("version_footer_id");
  CREATE INDEX "_pages_v_version_seo_version_seo_image_idx" ON "_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_locale_idx" ON "_pages_v_rels" USING btree ("locale");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id","locale");
  CREATE INDEX "_pages_v_rels_services_id_idx" ON "_pages_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_pages_v_rels_cases_id_idx" ON "_pages_v_rels" USING btree ("cases_id","locale");
  CREATE INDEX "services_enabled_locales_order_idx" ON "services_enabled_locales" USING btree ("order");
  CREATE INDEX "services_enabled_locales_parent_idx" ON "services_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "services_blocks_hero_links_order_idx" ON "services_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_links_parent_id_idx" ON "services_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_links_locale_idx" ON "services_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "services_blocks_hero_order_idx" ON "services_blocks_hero" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_parent_id_idx" ON "services_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_path_idx" ON "services_blocks_hero" USING btree ("_path");
  CREATE INDEX "services_blocks_hero_locale_idx" ON "services_blocks_hero" USING btree ("_locale");
  CREATE INDEX "services_blocks_hero_image_idx" ON "services_blocks_hero" USING btree ("image_id");
  CREATE INDEX "services_blocks_text_order_idx" ON "services_blocks_text" USING btree ("_order");
  CREATE INDEX "services_blocks_text_parent_id_idx" ON "services_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_text_path_idx" ON "services_blocks_text" USING btree ("_path");
  CREATE INDEX "services_blocks_text_locale_idx" ON "services_blocks_text" USING btree ("_locale");
  CREATE INDEX "services_blocks_media_order_idx" ON "services_blocks_media" USING btree ("_order");
  CREATE INDEX "services_blocks_media_parent_id_idx" ON "services_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_media_path_idx" ON "services_blocks_media" USING btree ("_path");
  CREATE INDEX "services_blocks_media_locale_idx" ON "services_blocks_media" USING btree ("_locale");
  CREATE INDEX "services_blocks_media_file_idx" ON "services_blocks_media" USING btree ("file_id");
  CREATE INDEX "services_blocks_gallery_order_idx" ON "services_blocks_gallery" USING btree ("_order");
  CREATE INDEX "services_blocks_gallery_parent_id_idx" ON "services_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_gallery_path_idx" ON "services_blocks_gallery" USING btree ("_path");
  CREATE INDEX "services_blocks_gallery_locale_idx" ON "services_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "services_blocks_features_items_order_idx" ON "services_blocks_features_items" USING btree ("_order");
  CREATE INDEX "services_blocks_features_items_parent_id_idx" ON "services_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_features_items_locale_idx" ON "services_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "services_blocks_features_items_icon_idx" ON "services_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "services_blocks_features_order_idx" ON "services_blocks_features" USING btree ("_order");
  CREATE INDEX "services_blocks_features_parent_id_idx" ON "services_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_features_path_idx" ON "services_blocks_features" USING btree ("_path");
  CREATE INDEX "services_blocks_features_locale_idx" ON "services_blocks_features" USING btree ("_locale");
  CREATE INDEX "services_blocks_cta_links_order_idx" ON "services_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "services_blocks_cta_links_parent_id_idx" ON "services_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_cta_links_locale_idx" ON "services_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "services_blocks_cta_order_idx" ON "services_blocks_cta" USING btree ("_order");
  CREATE INDEX "services_blocks_cta_parent_id_idx" ON "services_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_cta_path_idx" ON "services_blocks_cta" USING btree ("_path");
  CREATE INDEX "services_blocks_cta_locale_idx" ON "services_blocks_cta" USING btree ("_locale");
  CREATE INDEX "services_blocks_services_order_idx" ON "services_blocks_services" USING btree ("_order");
  CREATE INDEX "services_blocks_services_parent_id_idx" ON "services_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_services_path_idx" ON "services_blocks_services" USING btree ("_path");
  CREATE INDEX "services_blocks_services_locale_idx" ON "services_blocks_services" USING btree ("_locale");
  CREATE INDEX "services_blocks_cases_order_idx" ON "services_blocks_cases" USING btree ("_order");
  CREATE INDEX "services_blocks_cases_parent_id_idx" ON "services_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_cases_path_idx" ON "services_blocks_cases" USING btree ("_path");
  CREATE INDEX "services_blocks_cases_locale_idx" ON "services_blocks_cases" USING btree ("_locale");
  CREATE INDEX "services_blocks_shared_order_idx" ON "services_blocks_shared" USING btree ("_order");
  CREATE INDEX "services_blocks_shared_parent_id_idx" ON "services_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_shared_path_idx" ON "services_blocks_shared" USING btree ("_path");
  CREATE INDEX "services_blocks_shared_locale_idx" ON "services_blocks_shared" USING btree ("_locale");
  CREATE INDEX "services_blocks_shared_section_idx" ON "services_blocks_shared" USING btree ("section_id");
  CREATE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE UNIQUE INDEX "services_url_idx" ON "services" USING btree ("url");
  CREATE INDEX "services_cover_idx" ON "services" USING btree ("cover_id");
  CREATE INDEX "services_header_idx" ON "services" USING btree ("header_id");
  CREATE INDEX "services_footer_idx" ON "services" USING btree ("footer_id");
  CREATE INDEX "services_seo_seo_image_idx" ON "services" USING btree ("seo_image_id");
  CREATE INDEX "services_direction_idx" ON "services" USING btree ("direction_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_locales_parent_id_idx" ON "services_locales" USING btree ("_parent_id");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_locale_idx" ON "services_rels" USING btree ("locale");
  CREATE INDEX "services_rels_media_id_idx" ON "services_rels" USING btree ("media_id","locale");
  CREATE INDEX "services_rels_services_id_idx" ON "services_rels" USING btree ("services_id","locale");
  CREATE INDEX "services_rels_cases_id_idx" ON "services_rels" USING btree ("cases_id","locale");
  CREATE INDEX "_services_v_version_enabled_locales_order_idx" ON "_services_v_version_enabled_locales" USING btree ("order");
  CREATE INDEX "_services_v_version_enabled_locales_parent_idx" ON "_services_v_version_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "_services_v_blocks_hero_links_order_idx" ON "_services_v_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_links_parent_id_idx" ON "_services_v_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_links_locale_idx" ON "_services_v_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_hero_order_idx" ON "_services_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_parent_id_idx" ON "_services_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_path_idx" ON "_services_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_hero_locale_idx" ON "_services_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_hero_image_idx" ON "_services_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_text_order_idx" ON "_services_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_text_parent_id_idx" ON "_services_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_text_path_idx" ON "_services_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_text_locale_idx" ON "_services_v_blocks_text" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_media_order_idx" ON "_services_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_media_parent_id_idx" ON "_services_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_media_path_idx" ON "_services_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_media_locale_idx" ON "_services_v_blocks_media" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_media_file_idx" ON "_services_v_blocks_media" USING btree ("file_id");
  CREATE INDEX "_services_v_blocks_gallery_order_idx" ON "_services_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_gallery_parent_id_idx" ON "_services_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_gallery_path_idx" ON "_services_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_gallery_locale_idx" ON "_services_v_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_features_items_order_idx" ON "_services_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_features_items_parent_id_idx" ON "_services_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_features_items_locale_idx" ON "_services_v_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_features_items_icon_idx" ON "_services_v_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "_services_v_blocks_features_order_idx" ON "_services_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_features_parent_id_idx" ON "_services_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_features_path_idx" ON "_services_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_features_locale_idx" ON "_services_v_blocks_features" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_cta_links_order_idx" ON "_services_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_cta_links_parent_id_idx" ON "_services_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_cta_links_locale_idx" ON "_services_v_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_cta_order_idx" ON "_services_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_cta_parent_id_idx" ON "_services_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_cta_path_idx" ON "_services_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_cta_locale_idx" ON "_services_v_blocks_cta" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_services_order_idx" ON "_services_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_services_parent_id_idx" ON "_services_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_services_path_idx" ON "_services_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_services_locale_idx" ON "_services_v_blocks_services" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_cases_order_idx" ON "_services_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_cases_parent_id_idx" ON "_services_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_cases_path_idx" ON "_services_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_cases_locale_idx" ON "_services_v_blocks_cases" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_shared_order_idx" ON "_services_v_blocks_shared" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_shared_parent_id_idx" ON "_services_v_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_shared_path_idx" ON "_services_v_blocks_shared" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_shared_locale_idx" ON "_services_v_blocks_shared" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_shared_section_idx" ON "_services_v_blocks_shared" USING btree ("section_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_url_idx" ON "_services_v" USING btree ("version_url");
  CREATE INDEX "_services_v_version_version_cover_idx" ON "_services_v" USING btree ("version_cover_id");
  CREATE INDEX "_services_v_version_version_header_idx" ON "_services_v" USING btree ("version_header_id");
  CREATE INDEX "_services_v_version_version_footer_idx" ON "_services_v" USING btree ("version_footer_id");
  CREATE INDEX "_services_v_version_seo_version_seo_image_idx" ON "_services_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_services_v_version_version_direction_idx" ON "_services_v" USING btree ("version_direction_id");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_snapshot_idx" ON "_services_v" USING btree ("snapshot");
  CREATE INDEX "_services_v_published_locale_idx" ON "_services_v" USING btree ("published_locale");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_services_v_locales_locale_parent_id_unique" ON "_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_locales_parent_id_idx" ON "_services_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_rels_order_idx" ON "_services_v_rels" USING btree ("order");
  CREATE INDEX "_services_v_rels_parent_idx" ON "_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_services_v_rels_path_idx" ON "_services_v_rels" USING btree ("path");
  CREATE INDEX "_services_v_rels_locale_idx" ON "_services_v_rels" USING btree ("locale");
  CREATE INDEX "_services_v_rels_media_id_idx" ON "_services_v_rels" USING btree ("media_id","locale");
  CREATE INDEX "_services_v_rels_services_id_idx" ON "_services_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_services_v_rels_cases_id_idx" ON "_services_v_rels" USING btree ("cases_id","locale");
  CREATE INDEX "cases_enabled_locales_order_idx" ON "cases_enabled_locales" USING btree ("order");
  CREATE INDEX "cases_enabled_locales_parent_idx" ON "cases_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "cases_blocks_hero_links_order_idx" ON "cases_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "cases_blocks_hero_links_parent_id_idx" ON "cases_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_hero_links_locale_idx" ON "cases_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "cases_blocks_hero_order_idx" ON "cases_blocks_hero" USING btree ("_order");
  CREATE INDEX "cases_blocks_hero_parent_id_idx" ON "cases_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_hero_path_idx" ON "cases_blocks_hero" USING btree ("_path");
  CREATE INDEX "cases_blocks_hero_locale_idx" ON "cases_blocks_hero" USING btree ("_locale");
  CREATE INDEX "cases_blocks_hero_image_idx" ON "cases_blocks_hero" USING btree ("image_id");
  CREATE INDEX "cases_blocks_text_order_idx" ON "cases_blocks_text" USING btree ("_order");
  CREATE INDEX "cases_blocks_text_parent_id_idx" ON "cases_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_text_path_idx" ON "cases_blocks_text" USING btree ("_path");
  CREATE INDEX "cases_blocks_text_locale_idx" ON "cases_blocks_text" USING btree ("_locale");
  CREATE INDEX "cases_blocks_media_order_idx" ON "cases_blocks_media" USING btree ("_order");
  CREATE INDEX "cases_blocks_media_parent_id_idx" ON "cases_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_media_path_idx" ON "cases_blocks_media" USING btree ("_path");
  CREATE INDEX "cases_blocks_media_locale_idx" ON "cases_blocks_media" USING btree ("_locale");
  CREATE INDEX "cases_blocks_media_file_idx" ON "cases_blocks_media" USING btree ("file_id");
  CREATE INDEX "cases_blocks_gallery_order_idx" ON "cases_blocks_gallery" USING btree ("_order");
  CREATE INDEX "cases_blocks_gallery_parent_id_idx" ON "cases_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_gallery_path_idx" ON "cases_blocks_gallery" USING btree ("_path");
  CREATE INDEX "cases_blocks_gallery_locale_idx" ON "cases_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "cases_blocks_features_items_order_idx" ON "cases_blocks_features_items" USING btree ("_order");
  CREATE INDEX "cases_blocks_features_items_parent_id_idx" ON "cases_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_features_items_locale_idx" ON "cases_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "cases_blocks_features_items_icon_idx" ON "cases_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "cases_blocks_features_order_idx" ON "cases_blocks_features" USING btree ("_order");
  CREATE INDEX "cases_blocks_features_parent_id_idx" ON "cases_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_features_path_idx" ON "cases_blocks_features" USING btree ("_path");
  CREATE INDEX "cases_blocks_features_locale_idx" ON "cases_blocks_features" USING btree ("_locale");
  CREATE INDEX "cases_blocks_cta_links_order_idx" ON "cases_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "cases_blocks_cta_links_parent_id_idx" ON "cases_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_cta_links_locale_idx" ON "cases_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "cases_blocks_cta_order_idx" ON "cases_blocks_cta" USING btree ("_order");
  CREATE INDEX "cases_blocks_cta_parent_id_idx" ON "cases_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_cta_path_idx" ON "cases_blocks_cta" USING btree ("_path");
  CREATE INDEX "cases_blocks_cta_locale_idx" ON "cases_blocks_cta" USING btree ("_locale");
  CREATE INDEX "cases_blocks_services_order_idx" ON "cases_blocks_services" USING btree ("_order");
  CREATE INDEX "cases_blocks_services_parent_id_idx" ON "cases_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_services_path_idx" ON "cases_blocks_services" USING btree ("_path");
  CREATE INDEX "cases_blocks_services_locale_idx" ON "cases_blocks_services" USING btree ("_locale");
  CREATE INDEX "cases_blocks_cases_order_idx" ON "cases_blocks_cases" USING btree ("_order");
  CREATE INDEX "cases_blocks_cases_parent_id_idx" ON "cases_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_cases_path_idx" ON "cases_blocks_cases" USING btree ("_path");
  CREATE INDEX "cases_blocks_cases_locale_idx" ON "cases_blocks_cases" USING btree ("_locale");
  CREATE INDEX "cases_blocks_shared_order_idx" ON "cases_blocks_shared" USING btree ("_order");
  CREATE INDEX "cases_blocks_shared_parent_id_idx" ON "cases_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_shared_path_idx" ON "cases_blocks_shared" USING btree ("_path");
  CREATE INDEX "cases_blocks_shared_locale_idx" ON "cases_blocks_shared" USING btree ("_locale");
  CREATE INDEX "cases_blocks_shared_section_idx" ON "cases_blocks_shared" USING btree ("section_id");
  CREATE INDEX "cases_slug_idx" ON "cases" USING btree ("slug");
  CREATE UNIQUE INDEX "cases_url_idx" ON "cases" USING btree ("url");
  CREATE INDEX "cases_cover_idx" ON "cases" USING btree ("cover_id");
  CREATE INDEX "cases_header_idx" ON "cases" USING btree ("header_id");
  CREATE INDEX "cases_footer_idx" ON "cases" USING btree ("footer_id");
  CREATE INDEX "cases_seo_seo_image_idx" ON "cases" USING btree ("seo_image_id");
  CREATE INDEX "cases_category_idx" ON "cases" USING btree ("category_id");
  CREATE INDEX "cases_updated_at_idx" ON "cases" USING btree ("updated_at");
  CREATE INDEX "cases_created_at_idx" ON "cases" USING btree ("created_at");
  CREATE INDEX "cases__status_idx" ON "cases" USING btree ("_status");
  CREATE UNIQUE INDEX "cases_locales_locale_parent_id_unique" ON "cases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cases_locales_parent_id_idx" ON "cases_locales" USING btree ("_parent_id");
  CREATE INDEX "cases_rels_order_idx" ON "cases_rels" USING btree ("order");
  CREATE INDEX "cases_rels_parent_idx" ON "cases_rels" USING btree ("parent_id");
  CREATE INDEX "cases_rels_path_idx" ON "cases_rels" USING btree ("path");
  CREATE INDEX "cases_rels_locale_idx" ON "cases_rels" USING btree ("locale");
  CREATE INDEX "cases_rels_media_id_idx" ON "cases_rels" USING btree ("media_id","locale");
  CREATE INDEX "cases_rels_services_id_idx" ON "cases_rels" USING btree ("services_id","locale");
  CREATE INDEX "cases_rels_cases_id_idx" ON "cases_rels" USING btree ("cases_id","locale");
  CREATE INDEX "_cases_v_version_enabled_locales_order_idx" ON "_cases_v_version_enabled_locales" USING btree ("order");
  CREATE INDEX "_cases_v_version_enabled_locales_parent_idx" ON "_cases_v_version_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "_cases_v_blocks_hero_links_order_idx" ON "_cases_v_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_hero_links_parent_id_idx" ON "_cases_v_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_hero_links_locale_idx" ON "_cases_v_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_hero_order_idx" ON "_cases_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_hero_parent_id_idx" ON "_cases_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_hero_path_idx" ON "_cases_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_hero_locale_idx" ON "_cases_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_hero_image_idx" ON "_cases_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_text_order_idx" ON "_cases_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_text_parent_id_idx" ON "_cases_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_text_path_idx" ON "_cases_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_text_locale_idx" ON "_cases_v_blocks_text" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_media_order_idx" ON "_cases_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_media_parent_id_idx" ON "_cases_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_media_path_idx" ON "_cases_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_media_locale_idx" ON "_cases_v_blocks_media" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_media_file_idx" ON "_cases_v_blocks_media" USING btree ("file_id");
  CREATE INDEX "_cases_v_blocks_gallery_order_idx" ON "_cases_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_gallery_parent_id_idx" ON "_cases_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_gallery_path_idx" ON "_cases_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_gallery_locale_idx" ON "_cases_v_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_features_items_order_idx" ON "_cases_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_features_items_parent_id_idx" ON "_cases_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_features_items_locale_idx" ON "_cases_v_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_features_items_icon_idx" ON "_cases_v_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "_cases_v_blocks_features_order_idx" ON "_cases_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_features_parent_id_idx" ON "_cases_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_features_path_idx" ON "_cases_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_features_locale_idx" ON "_cases_v_blocks_features" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_cta_links_order_idx" ON "_cases_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_cta_links_parent_id_idx" ON "_cases_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_cta_links_locale_idx" ON "_cases_v_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_cta_order_idx" ON "_cases_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_cta_parent_id_idx" ON "_cases_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_cta_path_idx" ON "_cases_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_cta_locale_idx" ON "_cases_v_blocks_cta" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_services_order_idx" ON "_cases_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_services_parent_id_idx" ON "_cases_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_services_path_idx" ON "_cases_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_services_locale_idx" ON "_cases_v_blocks_services" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_cases_order_idx" ON "_cases_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_cases_parent_id_idx" ON "_cases_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_cases_path_idx" ON "_cases_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_cases_locale_idx" ON "_cases_v_blocks_cases" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_shared_order_idx" ON "_cases_v_blocks_shared" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_shared_parent_id_idx" ON "_cases_v_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_shared_path_idx" ON "_cases_v_blocks_shared" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_shared_locale_idx" ON "_cases_v_blocks_shared" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_shared_section_idx" ON "_cases_v_blocks_shared" USING btree ("section_id");
  CREATE INDEX "_cases_v_parent_idx" ON "_cases_v" USING btree ("parent_id");
  CREATE INDEX "_cases_v_version_version_slug_idx" ON "_cases_v" USING btree ("version_slug");
  CREATE INDEX "_cases_v_version_version_url_idx" ON "_cases_v" USING btree ("version_url");
  CREATE INDEX "_cases_v_version_version_cover_idx" ON "_cases_v" USING btree ("version_cover_id");
  CREATE INDEX "_cases_v_version_version_header_idx" ON "_cases_v" USING btree ("version_header_id");
  CREATE INDEX "_cases_v_version_version_footer_idx" ON "_cases_v" USING btree ("version_footer_id");
  CREATE INDEX "_cases_v_version_seo_version_seo_image_idx" ON "_cases_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_cases_v_version_version_category_idx" ON "_cases_v" USING btree ("version_category_id");
  CREATE INDEX "_cases_v_version_version_updated_at_idx" ON "_cases_v" USING btree ("version_updated_at");
  CREATE INDEX "_cases_v_version_version_created_at_idx" ON "_cases_v" USING btree ("version_created_at");
  CREATE INDEX "_cases_v_version_version__status_idx" ON "_cases_v" USING btree ("version__status");
  CREATE INDEX "_cases_v_created_at_idx" ON "_cases_v" USING btree ("created_at");
  CREATE INDEX "_cases_v_updated_at_idx" ON "_cases_v" USING btree ("updated_at");
  CREATE INDEX "_cases_v_snapshot_idx" ON "_cases_v" USING btree ("snapshot");
  CREATE INDEX "_cases_v_published_locale_idx" ON "_cases_v" USING btree ("published_locale");
  CREATE INDEX "_cases_v_latest_idx" ON "_cases_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_cases_v_locales_locale_parent_id_unique" ON "_cases_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cases_v_locales_parent_id_idx" ON "_cases_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_rels_order_idx" ON "_cases_v_rels" USING btree ("order");
  CREATE INDEX "_cases_v_rels_parent_idx" ON "_cases_v_rels" USING btree ("parent_id");
  CREATE INDEX "_cases_v_rels_path_idx" ON "_cases_v_rels" USING btree ("path");
  CREATE INDEX "_cases_v_rels_locale_idx" ON "_cases_v_rels" USING btree ("locale");
  CREATE INDEX "_cases_v_rels_media_id_idx" ON "_cases_v_rels" USING btree ("media_id","locale");
  CREATE INDEX "_cases_v_rels_services_id_idx" ON "_cases_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_cases_v_rels_cases_id_idx" ON "_cases_v_rels" USING btree ("cases_id","locale");
  CREATE INDEX "posts_enabled_locales_order_idx" ON "posts_enabled_locales" USING btree ("order");
  CREATE INDEX "posts_enabled_locales_parent_idx" ON "posts_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "posts_blocks_hero_links_order_idx" ON "posts_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_hero_links_parent_id_idx" ON "posts_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_links_locale_idx" ON "posts_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "posts_blocks_hero_order_idx" ON "posts_blocks_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_hero_parent_id_idx" ON "posts_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_path_idx" ON "posts_blocks_hero" USING btree ("_path");
  CREATE INDEX "posts_blocks_hero_locale_idx" ON "posts_blocks_hero" USING btree ("_locale");
  CREATE INDEX "posts_blocks_hero_image_idx" ON "posts_blocks_hero" USING btree ("image_id");
  CREATE INDEX "posts_blocks_text_order_idx" ON "posts_blocks_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_parent_id_idx" ON "posts_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_path_idx" ON "posts_blocks_text" USING btree ("_path");
  CREATE INDEX "posts_blocks_text_locale_idx" ON "posts_blocks_text" USING btree ("_locale");
  CREATE INDEX "posts_blocks_media_order_idx" ON "posts_blocks_media" USING btree ("_order");
  CREATE INDEX "posts_blocks_media_parent_id_idx" ON "posts_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_media_path_idx" ON "posts_blocks_media" USING btree ("_path");
  CREATE INDEX "posts_blocks_media_locale_idx" ON "posts_blocks_media" USING btree ("_locale");
  CREATE INDEX "posts_blocks_media_file_idx" ON "posts_blocks_media" USING btree ("file_id");
  CREATE INDEX "posts_blocks_gallery_order_idx" ON "posts_blocks_gallery" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_parent_id_idx" ON "posts_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_path_idx" ON "posts_blocks_gallery" USING btree ("_path");
  CREATE INDEX "posts_blocks_gallery_locale_idx" ON "posts_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "posts_blocks_features_items_order_idx" ON "posts_blocks_features_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_features_items_parent_id_idx" ON "posts_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_features_items_locale_idx" ON "posts_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "posts_blocks_features_items_icon_idx" ON "posts_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "posts_blocks_features_order_idx" ON "posts_blocks_features" USING btree ("_order");
  CREATE INDEX "posts_blocks_features_parent_id_idx" ON "posts_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_features_path_idx" ON "posts_blocks_features" USING btree ("_path");
  CREATE INDEX "posts_blocks_features_locale_idx" ON "posts_blocks_features" USING btree ("_locale");
  CREATE INDEX "posts_blocks_cta_links_order_idx" ON "posts_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_cta_links_parent_id_idx" ON "posts_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_links_locale_idx" ON "posts_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "posts_blocks_cta_order_idx" ON "posts_blocks_cta" USING btree ("_order");
  CREATE INDEX "posts_blocks_cta_parent_id_idx" ON "posts_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_path_idx" ON "posts_blocks_cta" USING btree ("_path");
  CREATE INDEX "posts_blocks_cta_locale_idx" ON "posts_blocks_cta" USING btree ("_locale");
  CREATE INDEX "posts_blocks_services_order_idx" ON "posts_blocks_services" USING btree ("_order");
  CREATE INDEX "posts_blocks_services_parent_id_idx" ON "posts_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_services_path_idx" ON "posts_blocks_services" USING btree ("_path");
  CREATE INDEX "posts_blocks_services_locale_idx" ON "posts_blocks_services" USING btree ("_locale");
  CREATE INDEX "posts_blocks_cases_order_idx" ON "posts_blocks_cases" USING btree ("_order");
  CREATE INDEX "posts_blocks_cases_parent_id_idx" ON "posts_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cases_path_idx" ON "posts_blocks_cases" USING btree ("_path");
  CREATE INDEX "posts_blocks_cases_locale_idx" ON "posts_blocks_cases" USING btree ("_locale");
  CREATE INDEX "posts_blocks_shared_order_idx" ON "posts_blocks_shared" USING btree ("_order");
  CREATE INDEX "posts_blocks_shared_parent_id_idx" ON "posts_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_shared_path_idx" ON "posts_blocks_shared" USING btree ("_path");
  CREATE INDEX "posts_blocks_shared_locale_idx" ON "posts_blocks_shared" USING btree ("_locale");
  CREATE INDEX "posts_blocks_shared_section_idx" ON "posts_blocks_shared" USING btree ("section_id");
  CREATE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE UNIQUE INDEX "posts_url_idx" ON "posts" USING btree ("url");
  CREATE INDEX "posts_cover_idx" ON "posts" USING btree ("cover_id");
  CREATE INDEX "posts_header_idx" ON "posts" USING btree ("header_id");
  CREATE INDEX "posts_footer_idx" ON "posts" USING btree ("footer_id");
  CREATE INDEX "posts_seo_seo_image_idx" ON "posts" USING btree ("seo_image_id");
  CREATE INDEX "posts_content_type_idx" ON "posts" USING btree ("content_type_id");
  CREATE INDEX "posts_category_idx" ON "posts" USING btree ("category_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_locale_idx" ON "posts_rels" USING btree ("locale");
  CREATE INDEX "posts_rels_media_id_idx" ON "posts_rels" USING btree ("media_id","locale");
  CREATE INDEX "posts_rels_services_id_idx" ON "posts_rels" USING btree ("services_id","locale");
  CREATE INDEX "posts_rels_cases_id_idx" ON "posts_rels" USING btree ("cases_id","locale");
  CREATE INDEX "posts_rels_authors_id_idx" ON "posts_rels" USING btree ("authors_id","locale");
  CREATE INDEX "posts_rels_tags_id_idx" ON "posts_rels" USING btree ("tags_id","locale");
  CREATE INDEX "_posts_v_version_enabled_locales_order_idx" ON "_posts_v_version_enabled_locales" USING btree ("order");
  CREATE INDEX "_posts_v_version_enabled_locales_parent_idx" ON "_posts_v_version_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "_posts_v_blocks_hero_links_order_idx" ON "_posts_v_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_hero_links_parent_id_idx" ON "_posts_v_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_links_locale_idx" ON "_posts_v_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_hero_order_idx" ON "_posts_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_hero_parent_id_idx" ON "_posts_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_path_idx" ON "_posts_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_hero_locale_idx" ON "_posts_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_hero_image_idx" ON "_posts_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_text_order_idx" ON "_posts_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_parent_id_idx" ON "_posts_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_path_idx" ON "_posts_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_text_locale_idx" ON "_posts_v_blocks_text" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_media_order_idx" ON "_posts_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_media_parent_id_idx" ON "_posts_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_media_path_idx" ON "_posts_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_media_locale_idx" ON "_posts_v_blocks_media" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_media_file_idx" ON "_posts_v_blocks_media" USING btree ("file_id");
  CREATE INDEX "_posts_v_blocks_gallery_order_idx" ON "_posts_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_parent_id_idx" ON "_posts_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_path_idx" ON "_posts_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_gallery_locale_idx" ON "_posts_v_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_features_items_order_idx" ON "_posts_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_features_items_parent_id_idx" ON "_posts_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_features_items_locale_idx" ON "_posts_v_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_features_items_icon_idx" ON "_posts_v_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "_posts_v_blocks_features_order_idx" ON "_posts_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_features_parent_id_idx" ON "_posts_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_features_path_idx" ON "_posts_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_features_locale_idx" ON "_posts_v_blocks_features" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_cta_links_order_idx" ON "_posts_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cta_links_parent_id_idx" ON "_posts_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_links_locale_idx" ON "_posts_v_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_cta_order_idx" ON "_posts_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cta_parent_id_idx" ON "_posts_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_path_idx" ON "_posts_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_cta_locale_idx" ON "_posts_v_blocks_cta" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_services_order_idx" ON "_posts_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_services_parent_id_idx" ON "_posts_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_services_path_idx" ON "_posts_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_services_locale_idx" ON "_posts_v_blocks_services" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_cases_order_idx" ON "_posts_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cases_parent_id_idx" ON "_posts_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cases_path_idx" ON "_posts_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_cases_locale_idx" ON "_posts_v_blocks_cases" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_shared_order_idx" ON "_posts_v_blocks_shared" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_shared_parent_id_idx" ON "_posts_v_blocks_shared" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_shared_path_idx" ON "_posts_v_blocks_shared" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_shared_locale_idx" ON "_posts_v_blocks_shared" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_shared_section_idx" ON "_posts_v_blocks_shared" USING btree ("section_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_url_idx" ON "_posts_v" USING btree ("version_url");
  CREATE INDEX "_posts_v_version_version_cover_idx" ON "_posts_v" USING btree ("version_cover_id");
  CREATE INDEX "_posts_v_version_version_header_idx" ON "_posts_v" USING btree ("version_header_id");
  CREATE INDEX "_posts_v_version_version_footer_idx" ON "_posts_v" USING btree ("version_footer_id");
  CREATE INDEX "_posts_v_version_seo_version_seo_image_idx" ON "_posts_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_posts_v_version_version_content_type_idx" ON "_posts_v" USING btree ("version_content_type_id");
  CREATE INDEX "_posts_v_version_version_category_idx" ON "_posts_v" USING btree ("version_category_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_locale_idx" ON "_posts_v_rels" USING btree ("locale");
  CREATE INDEX "_posts_v_rels_media_id_idx" ON "_posts_v_rels" USING btree ("media_id","locale");
  CREATE INDEX "_posts_v_rels_services_id_idx" ON "_posts_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_posts_v_rels_cases_id_idx" ON "_posts_v_rels" USING btree ("cases_id","locale");
  CREATE INDEX "_posts_v_rels_authors_id_idx" ON "_posts_v_rels" USING btree ("authors_id","locale");
  CREATE INDEX "_posts_v_rels_tags_id_idx" ON "_posts_v_rels" USING btree ("tags_id","locale");
  CREATE UNIQUE INDEX "service_directions_slug_idx" ON "service_directions" USING btree ("slug");
  CREATE INDEX "service_directions_parent_idx" ON "service_directions" USING btree ("parent_id");
  CREATE INDEX "service_directions_seo_seo_image_idx" ON "service_directions" USING btree ("seo_image_id");
  CREATE INDEX "service_directions_updated_at_idx" ON "service_directions" USING btree ("updated_at");
  CREATE INDEX "service_directions_created_at_idx" ON "service_directions" USING btree ("created_at");
  CREATE UNIQUE INDEX "service_directions_locales_locale_parent_id_unique" ON "service_directions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "service_directions_locales_parent_id_idx" ON "service_directions_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "case_categories_slug_idx" ON "case_categories" USING btree ("slug");
  CREATE INDEX "case_categories_parent_idx" ON "case_categories" USING btree ("parent_id");
  CREATE INDEX "case_categories_seo_seo_image_idx" ON "case_categories" USING btree ("seo_image_id");
  CREATE INDEX "case_categories_updated_at_idx" ON "case_categories" USING btree ("updated_at");
  CREATE INDEX "case_categories_created_at_idx" ON "case_categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "case_categories_locales_locale_parent_id_unique" ON "case_categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "case_categories_locales_parent_id_idx" ON "case_categories_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "content_types_slug_idx" ON "content_types" USING btree ("slug");
  CREATE INDEX "content_types_seo_seo_image_idx" ON "content_types" USING btree ("seo_image_id");
  CREATE INDEX "content_types_updated_at_idx" ON "content_types" USING btree ("updated_at");
  CREATE INDEX "content_types_created_at_idx" ON "content_types" USING btree ("created_at");
  CREATE UNIQUE INDEX "content_types_locales_locale_parent_id_unique" ON "content_types_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "content_types_locales_parent_id_idx" ON "content_types_locales" USING btree ("_parent_id");
  CREATE INDEX "blog_categories_slug_idx" ON "blog_categories" USING btree ("slug");
  CREATE INDEX "blog_categories_content_type_idx" ON "blog_categories" USING btree ("content_type_id");
  CREATE UNIQUE INDEX "blog_categories_key_idx" ON "blog_categories" USING btree ("key");
  CREATE INDEX "blog_categories_seo_seo_image_idx" ON "blog_categories" USING btree ("seo_image_id");
  CREATE INDEX "blog_categories_updated_at_idx" ON "blog_categories" USING btree ("updated_at");
  CREATE INDEX "blog_categories_created_at_idx" ON "blog_categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "blog_categories_locales_locale_parent_id_unique" ON "blog_categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "blog_categories_locales_parent_id_idx" ON "blog_categories_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_seo_seo_image_idx" ON "tags" USING btree ("seo_image_id");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE UNIQUE INDEX "tags_locales_locale_parent_id_unique" ON "tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "tags_locales_parent_id_idx" ON "tags_locales" USING btree ("_parent_id");
  CREATE INDEX "authors_links_order_idx" ON "authors_links" USING btree ("_order");
  CREATE INDEX "authors_links_parent_id_idx" ON "authors_links" USING btree ("_parent_id");
  CREATE INDEX "authors_links_locale_idx" ON "authors_links" USING btree ("_locale");
  CREATE UNIQUE INDEX "authors_slug_idx" ON "authors" USING btree ("slug");
  CREATE INDEX "authors_photo_idx" ON "authors" USING btree ("photo_id");
  CREATE INDEX "authors_seo_seo_image_idx" ON "authors" USING btree ("seo_image_id");
  CREATE INDEX "authors_updated_at_idx" ON "authors" USING btree ("updated_at");
  CREATE INDEX "authors_created_at_idx" ON "authors" USING btree ("created_at");
  CREATE UNIQUE INDEX "authors_locales_locale_parent_id_unique" ON "authors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "authors_locales_parent_id_idx" ON "authors_locales" USING btree ("_parent_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_enabled_locales_order_idx" ON "shared_sections_enabled_locales" USING btree ("order");
  CREATE INDEX "shared_sections_enabled_locales_parent_idx" ON "shared_sections_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "shared_sections_blocks_hero_links_order_idx" ON "shared_sections_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_hero_links_parent_id_idx" ON "shared_sections_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_hero_links_locale_idx" ON "shared_sections_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_hero_order_idx" ON "shared_sections_blocks_hero" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_hero_parent_id_idx" ON "shared_sections_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_hero_path_idx" ON "shared_sections_blocks_hero" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_hero_locale_idx" ON "shared_sections_blocks_hero" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_hero_image_idx" ON "shared_sections_blocks_hero" USING btree ("image_id");
  CREATE INDEX "shared_sections_blocks_text_order_idx" ON "shared_sections_blocks_text" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_text_parent_id_idx" ON "shared_sections_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_text_path_idx" ON "shared_sections_blocks_text" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_text_locale_idx" ON "shared_sections_blocks_text" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_media_order_idx" ON "shared_sections_blocks_media" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_media_parent_id_idx" ON "shared_sections_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_media_path_idx" ON "shared_sections_blocks_media" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_media_locale_idx" ON "shared_sections_blocks_media" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_media_file_idx" ON "shared_sections_blocks_media" USING btree ("file_id");
  CREATE INDEX "shared_sections_blocks_gallery_order_idx" ON "shared_sections_blocks_gallery" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_gallery_parent_id_idx" ON "shared_sections_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_gallery_path_idx" ON "shared_sections_blocks_gallery" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_gallery_locale_idx" ON "shared_sections_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_features_items_order_idx" ON "shared_sections_blocks_features_items" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_features_items_parent_id_idx" ON "shared_sections_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_features_items_locale_idx" ON "shared_sections_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_features_items_icon_idx" ON "shared_sections_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "shared_sections_blocks_features_order_idx" ON "shared_sections_blocks_features" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_features_parent_id_idx" ON "shared_sections_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_features_path_idx" ON "shared_sections_blocks_features" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_features_locale_idx" ON "shared_sections_blocks_features" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_cta_links_order_idx" ON "shared_sections_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_cta_links_parent_id_idx" ON "shared_sections_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_cta_links_locale_idx" ON "shared_sections_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_cta_order_idx" ON "shared_sections_blocks_cta" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_cta_parent_id_idx" ON "shared_sections_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_cta_path_idx" ON "shared_sections_blocks_cta" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_cta_locale_idx" ON "shared_sections_blocks_cta" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_services_order_idx" ON "shared_sections_blocks_services" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_services_parent_id_idx" ON "shared_sections_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_services_path_idx" ON "shared_sections_blocks_services" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_services_locale_idx" ON "shared_sections_blocks_services" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_cases_order_idx" ON "shared_sections_blocks_cases" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_cases_parent_id_idx" ON "shared_sections_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_cases_path_idx" ON "shared_sections_blocks_cases" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_cases_locale_idx" ON "shared_sections_blocks_cases" USING btree ("_locale");
  CREATE INDEX "shared_sections_updated_at_idx" ON "shared_sections" USING btree ("updated_at");
  CREATE INDEX "shared_sections_created_at_idx" ON "shared_sections" USING btree ("created_at");
  CREATE INDEX "shared_sections__status_idx" ON "shared_sections" USING btree ("_status");
  CREATE INDEX "shared_sections_rels_order_idx" ON "shared_sections_rels" USING btree ("order");
  CREATE INDEX "shared_sections_rels_parent_idx" ON "shared_sections_rels" USING btree ("parent_id");
  CREATE INDEX "shared_sections_rels_path_idx" ON "shared_sections_rels" USING btree ("path");
  CREATE INDEX "shared_sections_rels_locale_idx" ON "shared_sections_rels" USING btree ("locale");
  CREATE INDEX "shared_sections_rels_media_id_idx" ON "shared_sections_rels" USING btree ("media_id","locale");
  CREATE INDEX "shared_sections_rels_services_id_idx" ON "shared_sections_rels" USING btree ("services_id","locale");
  CREATE INDEX "shared_sections_rels_cases_id_idx" ON "shared_sections_rels" USING btree ("cases_id","locale");
  CREATE INDEX "_shared_sections_v_version_enabled_locales_order_idx" ON "_shared_sections_v_version_enabled_locales" USING btree ("order");
  CREATE INDEX "_shared_sections_v_version_enabled_locales_parent_idx" ON "_shared_sections_v_version_enabled_locales" USING btree ("parent_id");
  CREATE INDEX "_shared_sections_v_blocks_hero_links_order_idx" ON "_shared_sections_v_blocks_hero_links" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_hero_links_parent_id_idx" ON "_shared_sections_v_blocks_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_hero_links_locale_idx" ON "_shared_sections_v_blocks_hero_links" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_hero_order_idx" ON "_shared_sections_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_hero_parent_id_idx" ON "_shared_sections_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_hero_path_idx" ON "_shared_sections_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_hero_locale_idx" ON "_shared_sections_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_hero_image_idx" ON "_shared_sections_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_shared_sections_v_blocks_text_order_idx" ON "_shared_sections_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_text_parent_id_idx" ON "_shared_sections_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_text_path_idx" ON "_shared_sections_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_text_locale_idx" ON "_shared_sections_v_blocks_text" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_media_order_idx" ON "_shared_sections_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_media_parent_id_idx" ON "_shared_sections_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_media_path_idx" ON "_shared_sections_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_media_locale_idx" ON "_shared_sections_v_blocks_media" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_media_file_idx" ON "_shared_sections_v_blocks_media" USING btree ("file_id");
  CREATE INDEX "_shared_sections_v_blocks_gallery_order_idx" ON "_shared_sections_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_gallery_parent_id_idx" ON "_shared_sections_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_gallery_path_idx" ON "_shared_sections_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_gallery_locale_idx" ON "_shared_sections_v_blocks_gallery" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_features_items_order_idx" ON "_shared_sections_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_features_items_parent_id_idx" ON "_shared_sections_v_blocks_features_items" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_features_items_locale_idx" ON "_shared_sections_v_blocks_features_items" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_features_items_icon_idx" ON "_shared_sections_v_blocks_features_items" USING btree ("icon_id");
  CREATE INDEX "_shared_sections_v_blocks_features_order_idx" ON "_shared_sections_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_features_parent_id_idx" ON "_shared_sections_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_features_path_idx" ON "_shared_sections_v_blocks_features" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_features_locale_idx" ON "_shared_sections_v_blocks_features" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_cta_links_order_idx" ON "_shared_sections_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_cta_links_parent_id_idx" ON "_shared_sections_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_cta_links_locale_idx" ON "_shared_sections_v_blocks_cta_links" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_cta_order_idx" ON "_shared_sections_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_cta_parent_id_idx" ON "_shared_sections_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_cta_path_idx" ON "_shared_sections_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_cta_locale_idx" ON "_shared_sections_v_blocks_cta" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_services_order_idx" ON "_shared_sections_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_services_parent_id_idx" ON "_shared_sections_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_services_path_idx" ON "_shared_sections_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_services_locale_idx" ON "_shared_sections_v_blocks_services" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_cases_order_idx" ON "_shared_sections_v_blocks_cases" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_cases_parent_id_idx" ON "_shared_sections_v_blocks_cases" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_cases_path_idx" ON "_shared_sections_v_blocks_cases" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_cases_locale_idx" ON "_shared_sections_v_blocks_cases" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_parent_idx" ON "_shared_sections_v" USING btree ("parent_id");
  CREATE INDEX "_shared_sections_v_version_version_updated_at_idx" ON "_shared_sections_v" USING btree ("version_updated_at");
  CREATE INDEX "_shared_sections_v_version_version_created_at_idx" ON "_shared_sections_v" USING btree ("version_created_at");
  CREATE INDEX "_shared_sections_v_version_version__status_idx" ON "_shared_sections_v" USING btree ("version__status");
  CREATE INDEX "_shared_sections_v_created_at_idx" ON "_shared_sections_v" USING btree ("created_at");
  CREATE INDEX "_shared_sections_v_updated_at_idx" ON "_shared_sections_v" USING btree ("updated_at");
  CREATE INDEX "_shared_sections_v_snapshot_idx" ON "_shared_sections_v" USING btree ("snapshot");
  CREATE INDEX "_shared_sections_v_published_locale_idx" ON "_shared_sections_v" USING btree ("published_locale");
  CREATE INDEX "_shared_sections_v_latest_idx" ON "_shared_sections_v" USING btree ("latest");
  CREATE INDEX "_shared_sections_v_rels_order_idx" ON "_shared_sections_v_rels" USING btree ("order");
  CREATE INDEX "_shared_sections_v_rels_parent_idx" ON "_shared_sections_v_rels" USING btree ("parent_id");
  CREATE INDEX "_shared_sections_v_rels_path_idx" ON "_shared_sections_v_rels" USING btree ("path");
  CREATE INDEX "_shared_sections_v_rels_locale_idx" ON "_shared_sections_v_rels" USING btree ("locale");
  CREATE INDEX "_shared_sections_v_rels_media_id_idx" ON "_shared_sections_v_rels" USING btree ("media_id","locale");
  CREATE INDEX "_shared_sections_v_rels_services_id_idx" ON "_shared_sections_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_shared_sections_v_rels_cases_id_idx" ON "_shared_sections_v_rels" USING btree ("cases_id","locale");
  CREATE INDEX "headers_links_order_idx" ON "headers_links" USING btree ("_order");
  CREATE INDEX "headers_links_parent_id_idx" ON "headers_links" USING btree ("_parent_id");
  CREATE INDEX "headers_links_locale_idx" ON "headers_links" USING btree ("_locale");
  CREATE INDEX "headers_logo_idx" ON "headers" USING btree ("logo_id");
  CREATE INDEX "headers_updated_at_idx" ON "headers" USING btree ("updated_at");
  CREATE INDEX "headers_created_at_idx" ON "headers" USING btree ("created_at");
  CREATE UNIQUE INDEX "headers_locales_locale_parent_id_unique" ON "headers_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "headers_locales_parent_id_idx" ON "headers_locales" USING btree ("_parent_id");
  CREATE INDEX "footers_links_order_idx" ON "footers_links" USING btree ("_order");
  CREATE INDEX "footers_links_parent_id_idx" ON "footers_links" USING btree ("_parent_id");
  CREATE INDEX "footers_links_locale_idx" ON "footers_links" USING btree ("_locale");
  CREATE INDEX "footers_logo_idx" ON "footers" USING btree ("logo_id");
  CREATE INDEX "footers_updated_at_idx" ON "footers" USING btree ("updated_at");
  CREATE INDEX "footers_created_at_idx" ON "footers" USING btree ("created_at");
  CREATE UNIQUE INDEX "footers_locales_locale_parent_id_unique" ON "footers_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footers_locales_parent_id_idx" ON "footers_locales" USING btree ("_parent_id");
  CREATE INDEX "leads_updated_at_idx" ON "leads" USING btree ("updated_at");
  CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_service_directions_fk" FOREIGN KEY ("service_directions_id") REFERENCES "public"."service_directions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_categories_fk" FOREIGN KEY ("case_categories_id") REFERENCES "public"."case_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_content_types_fk" FOREIGN KEY ("content_types_id") REFERENCES "public"."content_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_categories_fk" FOREIGN KEY ("blog_categories_id") REFERENCES "public"."blog_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_shared_sections_fk" FOREIGN KEY ("shared_sections_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_headers_fk" FOREIGN KEY ("headers_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_footers_fk" FOREIGN KEY ("footers_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_header_id_headers_id_fk" FOREIGN KEY ("default_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_footer_id_footers_id_fk" FOREIGN KEY ("default_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_pages_header_id_headers_id_fk" FOREIGN KEY ("sections_pages_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_pages_footer_id_footers_id_fk" FOREIGN KEY ("sections_pages_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_services_header_id_headers_id_fk" FOREIGN KEY ("sections_services_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_services_footer_id_footers_id_fk" FOREIGN KEY ("sections_services_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_cases_header_id_headers_id_fk" FOREIGN KEY ("sections_cases_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_cases_footer_id_footers_id_fk" FOREIGN KEY ("sections_cases_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_blog_header_id_headers_id_fk" FOREIGN KEY ("sections_blog_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_sections_blog_footer_id_footers_id_fk" FOREIGN KEY ("sections_blog_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_cases_id_idx" ON "payload_locked_documents_rels" USING btree ("cases_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_service_directions_id_idx" ON "payload_locked_documents_rels" USING btree ("service_directions_id");
  CREATE INDEX "payload_locked_documents_rels_case_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("case_categories_id");
  CREATE INDEX "payload_locked_documents_rels_content_types_id_idx" ON "payload_locked_documents_rels" USING btree ("content_types_id");
  CREATE INDEX "payload_locked_documents_rels_blog_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_categories_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_authors_id_idx" ON "payload_locked_documents_rels" USING btree ("authors_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_shared_sections_id_idx" ON "payload_locked_documents_rels" USING btree ("shared_sections_id");
  CREATE INDEX "payload_locked_documents_rels_headers_id_idx" ON "payload_locked_documents_rels" USING btree ("headers_id");
  CREATE INDEX "payload_locked_documents_rels_footers_id_idx" ON "payload_locked_documents_rels" USING btree ("footers_id");
  CREATE INDEX "payload_locked_documents_rels_leads_id_idx" ON "payload_locked_documents_rels" USING btree ("leads_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "site_settings_default_header_idx" ON "site_settings" USING btree ("default_header_id");
  CREATE INDEX "site_settings_default_footer_idx" ON "site_settings" USING btree ("default_footer_id");
  CREATE INDEX "site_settings_sections_pages_sections_pages_header_idx" ON "site_settings" USING btree ("sections_pages_header_id");
  CREATE INDEX "site_settings_sections_pages_sections_pages_footer_idx" ON "site_settings" USING btree ("sections_pages_footer_id");
  CREATE INDEX "site_settings_sections_services_sections_services_header_idx" ON "site_settings" USING btree ("sections_services_header_id");
  CREATE INDEX "site_settings_sections_services_sections_services_footer_idx" ON "site_settings" USING btree ("sections_services_footer_id");
  CREATE INDEX "site_settings_sections_cases_sections_cases_header_idx" ON "site_settings" USING btree ("sections_cases_header_id");
  CREATE INDEX "site_settings_sections_cases_sections_cases_footer_idx" ON "site_settings" USING btree ("sections_cases_footer_id");
  CREATE INDEX "site_settings_sections_blog_sections_blog_header_idx" ON "site_settings" USING btree ("sections_blog_header_id");
  CREATE INDEX "site_settings_sections_blog_sections_blog_footer_idx" ON "site_settings" USING btree ("sections_blog_footer_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_version_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_version_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_version_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_shared" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "service_directions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "service_directions_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "case_categories_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "content_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "content_types_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "blog_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "blog_categories_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "authors_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "authors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "authors_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_version_enabled_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "leads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "redirects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_enabled_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_links" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_text" CASCADE;
  DROP TABLE "pages_blocks_media" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_features_items" CASCADE;
  DROP TABLE "pages_blocks_features" CASCADE;
  DROP TABLE "pages_blocks_cta_links" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_services" CASCADE;
  DROP TABLE "pages_blocks_cases" CASCADE;
  DROP TABLE "pages_blocks_shared" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_version_enabled_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_links" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_text" CASCADE;
  DROP TABLE "_pages_v_blocks_media" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_features_items" CASCADE;
  DROP TABLE "_pages_v_blocks_features" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_links" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_services" CASCADE;
  DROP TABLE "_pages_v_blocks_cases" CASCADE;
  DROP TABLE "_pages_v_blocks_shared" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "services_enabled_locales" CASCADE;
  DROP TABLE "services_blocks_hero_links" CASCADE;
  DROP TABLE "services_blocks_hero" CASCADE;
  DROP TABLE "services_blocks_text" CASCADE;
  DROP TABLE "services_blocks_media" CASCADE;
  DROP TABLE "services_blocks_gallery" CASCADE;
  DROP TABLE "services_blocks_features_items" CASCADE;
  DROP TABLE "services_blocks_features" CASCADE;
  DROP TABLE "services_blocks_cta_links" CASCADE;
  DROP TABLE "services_blocks_cta" CASCADE;
  DROP TABLE "services_blocks_services" CASCADE;
  DROP TABLE "services_blocks_cases" CASCADE;
  DROP TABLE "services_blocks_shared" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "_services_v_version_enabled_locales" CASCADE;
  DROP TABLE "_services_v_blocks_hero_links" CASCADE;
  DROP TABLE "_services_v_blocks_hero" CASCADE;
  DROP TABLE "_services_v_blocks_text" CASCADE;
  DROP TABLE "_services_v_blocks_media" CASCADE;
  DROP TABLE "_services_v_blocks_gallery" CASCADE;
  DROP TABLE "_services_v_blocks_features_items" CASCADE;
  DROP TABLE "_services_v_blocks_features" CASCADE;
  DROP TABLE "_services_v_blocks_cta_links" CASCADE;
  DROP TABLE "_services_v_blocks_cta" CASCADE;
  DROP TABLE "_services_v_blocks_services" CASCADE;
  DROP TABLE "_services_v_blocks_cases" CASCADE;
  DROP TABLE "_services_v_blocks_shared" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_locales" CASCADE;
  DROP TABLE "_services_v_rels" CASCADE;
  DROP TABLE "cases_enabled_locales" CASCADE;
  DROP TABLE "cases_blocks_hero_links" CASCADE;
  DROP TABLE "cases_blocks_hero" CASCADE;
  DROP TABLE "cases_blocks_text" CASCADE;
  DROP TABLE "cases_blocks_media" CASCADE;
  DROP TABLE "cases_blocks_gallery" CASCADE;
  DROP TABLE "cases_blocks_features_items" CASCADE;
  DROP TABLE "cases_blocks_features" CASCADE;
  DROP TABLE "cases_blocks_cta_links" CASCADE;
  DROP TABLE "cases_blocks_cta" CASCADE;
  DROP TABLE "cases_blocks_services" CASCADE;
  DROP TABLE "cases_blocks_cases" CASCADE;
  DROP TABLE "cases_blocks_shared" CASCADE;
  DROP TABLE "cases" CASCADE;
  DROP TABLE "cases_locales" CASCADE;
  DROP TABLE "cases_rels" CASCADE;
  DROP TABLE "_cases_v_version_enabled_locales" CASCADE;
  DROP TABLE "_cases_v_blocks_hero_links" CASCADE;
  DROP TABLE "_cases_v_blocks_hero" CASCADE;
  DROP TABLE "_cases_v_blocks_text" CASCADE;
  DROP TABLE "_cases_v_blocks_media" CASCADE;
  DROP TABLE "_cases_v_blocks_gallery" CASCADE;
  DROP TABLE "_cases_v_blocks_features_items" CASCADE;
  DROP TABLE "_cases_v_blocks_features" CASCADE;
  DROP TABLE "_cases_v_blocks_cta_links" CASCADE;
  DROP TABLE "_cases_v_blocks_cta" CASCADE;
  DROP TABLE "_cases_v_blocks_services" CASCADE;
  DROP TABLE "_cases_v_blocks_cases" CASCADE;
  DROP TABLE "_cases_v_blocks_shared" CASCADE;
  DROP TABLE "_cases_v" CASCADE;
  DROP TABLE "_cases_v_locales" CASCADE;
  DROP TABLE "_cases_v_rels" CASCADE;
  DROP TABLE "posts_enabled_locales" CASCADE;
  DROP TABLE "posts_blocks_hero_links" CASCADE;
  DROP TABLE "posts_blocks_hero" CASCADE;
  DROP TABLE "posts_blocks_text" CASCADE;
  DROP TABLE "posts_blocks_media" CASCADE;
  DROP TABLE "posts_blocks_gallery" CASCADE;
  DROP TABLE "posts_blocks_features_items" CASCADE;
  DROP TABLE "posts_blocks_features" CASCADE;
  DROP TABLE "posts_blocks_cta_links" CASCADE;
  DROP TABLE "posts_blocks_cta" CASCADE;
  DROP TABLE "posts_blocks_services" CASCADE;
  DROP TABLE "posts_blocks_cases" CASCADE;
  DROP TABLE "posts_blocks_shared" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_version_enabled_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_hero_links" CASCADE;
  DROP TABLE "_posts_v_blocks_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_text" CASCADE;
  DROP TABLE "_posts_v_blocks_media" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery" CASCADE;
  DROP TABLE "_posts_v_blocks_features_items" CASCADE;
  DROP TABLE "_posts_v_blocks_features" CASCADE;
  DROP TABLE "_posts_v_blocks_cta_links" CASCADE;
  DROP TABLE "_posts_v_blocks_cta" CASCADE;
  DROP TABLE "_posts_v_blocks_services" CASCADE;
  DROP TABLE "_posts_v_blocks_cases" CASCADE;
  DROP TABLE "_posts_v_blocks_shared" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "service_directions" CASCADE;
  DROP TABLE "service_directions_locales" CASCADE;
  DROP TABLE "case_categories" CASCADE;
  DROP TABLE "case_categories_locales" CASCADE;
  DROP TABLE "content_types" CASCADE;
  DROP TABLE "content_types_locales" CASCADE;
  DROP TABLE "blog_categories" CASCADE;
  DROP TABLE "blog_categories_locales" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_locales" CASCADE;
  DROP TABLE "authors_links" CASCADE;
  DROP TABLE "authors" CASCADE;
  DROP TABLE "authors_locales" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "shared_sections_enabled_locales" CASCADE;
  DROP TABLE "shared_sections_blocks_hero_links" CASCADE;
  DROP TABLE "shared_sections_blocks_hero" CASCADE;
  DROP TABLE "shared_sections_blocks_text" CASCADE;
  DROP TABLE "shared_sections_blocks_media" CASCADE;
  DROP TABLE "shared_sections_blocks_gallery" CASCADE;
  DROP TABLE "shared_sections_blocks_features_items" CASCADE;
  DROP TABLE "shared_sections_blocks_features" CASCADE;
  DROP TABLE "shared_sections_blocks_cta_links" CASCADE;
  DROP TABLE "shared_sections_blocks_cta" CASCADE;
  DROP TABLE "shared_sections_blocks_services" CASCADE;
  DROP TABLE "shared_sections_blocks_cases" CASCADE;
  DROP TABLE "shared_sections" CASCADE;
  DROP TABLE "shared_sections_rels" CASCADE;
  DROP TABLE "_shared_sections_v_version_enabled_locales" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_hero_links" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_hero" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_text" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_media" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_gallery" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_features_items" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_features" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_cta_links" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_cta" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_services" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_cases" CASCADE;
  DROP TABLE "_shared_sections_v" CASCADE;
  DROP TABLE "_shared_sections_v_rels" CASCADE;
  DROP TABLE "headers_links" CASCADE;
  DROP TABLE "headers" CASCADE;
  DROP TABLE "headers_locales" CASCADE;
  DROP TABLE "footers_links" CASCADE;
  DROP TABLE "footers" CASCADE;
  DROP TABLE "footers_locales" CASCADE;
  DROP TABLE "leads" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pages_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_services_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_cases_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_posts_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_service_directions_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_case_categories_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_content_types_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_blog_categories_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tags_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_authors_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_shared_sections_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_headers_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_footers_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_leads_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_redirects_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_default_header_id_headers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_default_footer_id_footers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_pages_header_id_headers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_pages_footer_id_footers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_services_header_id_headers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_services_footer_id_footers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_cases_header_id_headers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_cases_footer_id_footers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_blog_header_id_headers_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_sections_blog_footer_id_footers_id_fk";

  DROP INDEX "payload_locked_documents_rels_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_cases_id_idx";
  DROP INDEX "payload_locked_documents_rels_posts_id_idx";
  DROP INDEX "payload_locked_documents_rels_service_directions_id_idx";
  DROP INDEX "payload_locked_documents_rels_case_categories_id_idx";
  DROP INDEX "payload_locked_documents_rels_content_types_id_idx";
  DROP INDEX "payload_locked_documents_rels_blog_categories_id_idx";
  DROP INDEX "payload_locked_documents_rels_tags_id_idx";
  DROP INDEX "payload_locked_documents_rels_authors_id_idx";
  DROP INDEX "payload_locked_documents_rels_media_id_idx";
  DROP INDEX "payload_locked_documents_rels_shared_sections_id_idx";
  DROP INDEX "payload_locked_documents_rels_headers_id_idx";
  DROP INDEX "payload_locked_documents_rels_footers_id_idx";
  DROP INDEX "payload_locked_documents_rels_leads_id_idx";
  DROP INDEX "payload_locked_documents_rels_redirects_id_idx";
  DROP INDEX "site_settings_default_header_idx";
  DROP INDEX "site_settings_default_footer_idx";
  DROP INDEX "site_settings_sections_pages_sections_pages_header_idx";
  DROP INDEX "site_settings_sections_pages_sections_pages_footer_idx";
  DROP INDEX "site_settings_sections_services_sections_services_header_idx";
  DROP INDEX "site_settings_sections_services_sections_services_footer_idx";
  DROP INDEX "site_settings_sections_cases_sections_cases_header_idx";
  DROP INDEX "site_settings_sections_cases_sections_cases_footer_idx";
  DROP INDEX "site_settings_sections_blog_sections_blog_header_idx";
  DROP INDEX "site_settings_sections_blog_sections_blog_footer_idx";
  ALTER TABLE "users" DROP COLUMN "role";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "cases_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "posts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "service_directions_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "case_categories_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "content_types_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "blog_categories_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tags_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "authors_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "shared_sections_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "headers_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "footers_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "leads_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "redirects_id";
  ALTER TABLE "site_settings" DROP COLUMN "phone";
  ALTER TABLE "site_settings" DROP COLUMN "email";
  ALTER TABLE "site_settings" DROP COLUMN "default_header_id";
  ALTER TABLE "site_settings" DROP COLUMN "default_footer_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_pages_header_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_pages_footer_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_services_header_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_services_footer_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_cases_header_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_cases_footer_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_blog_header_id";
  ALTER TABLE "site_settings" DROP COLUMN "sections_blog_footer_id";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_pages_enabled_locales";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_enabled_locales";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_services_enabled_locales";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_enabled_locales";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum__services_v_published_locale";
  DROP TYPE "public"."enum_cases_enabled_locales";
  DROP TYPE "public"."enum_cases_status";
  DROP TYPE "public"."enum__cases_v_version_enabled_locales";
  DROP TYPE "public"."enum__cases_v_version_status";
  DROP TYPE "public"."enum__cases_v_published_locale";
  DROP TYPE "public"."enum_posts_enabled_locales";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_enabled_locales";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_content_types_category_mode";
  DROP TYPE "public"."enum_shared_sections_enabled_locales";
  DROP TYPE "public"."enum_shared_sections_status";
  DROP TYPE "public"."enum__shared_sections_v_version_enabled_locales";
  DROP TYPE "public"."enum__shared_sections_v_version_status";
  DROP TYPE "public"."enum__shared_sections_v_published_locale";
  DROP TYPE "public"."enum_headers_variant";
  DROP TYPE "public"."enum_footers_variant";
  DROP TYPE "public"."enum_leads_status";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";`)
}
