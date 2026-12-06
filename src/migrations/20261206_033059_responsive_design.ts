import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum__pages_v_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum_services_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum__services_v_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum_cases_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum__cases_v_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum_posts_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum__posts_v_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum_shared_sections_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TYPE "public"."enum__shared_sections_v_blocks_agency_intro_items_icon" AS ENUM('direct', 'design', 'development', 'experience', 'products', 'process');
  CREATE TABLE "pages_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar
  );

  CREATE TABLE "pages_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum_pages_blocks_agency_intro_items_icon",
    "image_id" integer
  );

  CREATE TABLE "pages_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar
  );

  CREATE TABLE "pages_blocks_benefits" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "pages_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum__pages_v_blocks_agency_intro_items_icon",
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_benefits" (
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

  CREATE TABLE "_pages_v_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar
  );

  CREATE TABLE "services_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum_services_blocks_agency_intro_items_icon",
    "image_id" integer
  );

  CREATE TABLE "services_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar
  );

  CREATE TABLE "services_blocks_benefits" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "services_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_services_v_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum__services_v_blocks_agency_intro_items_icon",
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_services_v_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_services_v_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_services_v_blocks_benefits" (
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

  CREATE TABLE "_services_v_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar
  );

  CREATE TABLE "cases_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum_cases_blocks_agency_intro_items_icon",
    "image_id" integer
  );

  CREATE TABLE "cases_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar
  );

  CREATE TABLE "cases_blocks_benefits" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "cases_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_cases_v_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum__cases_v_blocks_agency_intro_items_icon",
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_cases_v_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_cases_v_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_cases_v_blocks_benefits" (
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

  CREATE TABLE "_cases_v_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar
  );

  CREATE TABLE "posts_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum_posts_blocks_agency_intro_items_icon",
    "image_id" integer
  );

  CREATE TABLE "posts_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar
  );

  CREATE TABLE "posts_blocks_benefits" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "posts_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum__posts_v_blocks_agency_intro_items_icon",
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_posts_v_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_posts_v_blocks_benefits" (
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

  CREATE TABLE "_posts_v_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar
  );

  CREATE TABLE "shared_sections_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum_shared_sections_blocks_agency_intro_items_icon",
    "image_id" integer
  );

  CREATE TABLE "shared_sections_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar
  );

  CREATE TABLE "shared_sections_blocks_benefits" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "block_name" varchar
  );

  CREATE TABLE "shared_sections_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_agency_hero_lines" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "accent" varchar,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_agency_hero" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_agency_intro_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "highlight" varchar,
    "icon" "enum__shared_sections_v_blocks_agency_intro_items_icon",
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_agency_intro" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar,
    "heading" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_service_catalog" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_case_showcase" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "intro_title" varchar,
    "description" varchar,
    "more_label" varchar,
    "link_label" varchar,
    "link_href" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_benefits_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "text" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_shared_sections_v_blocks_benefits" (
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

  CREATE TABLE "_shared_sections_v_blocks_contact_panel" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "_locale" "_locales" NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "heading" varchar,
    "description" varchar,
    "name_label" varchar,
    "phone_label" varchar,
    "message_label" varchar,
    "submit_label" varchar,
    "success_message" varchar,
    "consent_label" varchar,
    "privacy_link" varchar,
    "_uuid" varchar,
    "block_name" varchar
  );

  ALTER TABLE "leads" ADD COLUMN "submission_i_d" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_pages_heading" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_pages_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_services_heading" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_services_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_cases_heading" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_cases_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_blog_heading" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_blog_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_blog_authors_heading" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_blog_tags_heading" varchar;
  ALTER TABLE "pages_blocks_agency_hero_lines" ADD CONSTRAINT "pages_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_agency_hero" ADD CONSTRAINT "pages_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_agency_intro_items" ADD CONSTRAINT "pages_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_agency_intro_items" ADD CONSTRAINT "pages_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_agency_intro" ADD CONSTRAINT "pages_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_catalog" ADD CONSTRAINT "pages_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_case_showcase" ADD CONSTRAINT "pages_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_benefits_items" ADD CONSTRAINT "pages_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_benefits" ADD CONSTRAINT "pages_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_panel" ADD CONSTRAINT "pages_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_agency_hero_lines" ADD CONSTRAINT "_pages_v_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_agency_hero" ADD CONSTRAINT "_pages_v_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_agency_intro_items" ADD CONSTRAINT "_pages_v_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_agency_intro_items" ADD CONSTRAINT "_pages_v_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_agency_intro" ADD CONSTRAINT "_pages_v_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_catalog" ADD CONSTRAINT "_pages_v_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_case_showcase" ADD CONSTRAINT "_pages_v_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_benefits_items" ADD CONSTRAINT "_pages_v_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_benefits" ADD CONSTRAINT "_pages_v_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_panel" ADD CONSTRAINT "_pages_v_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_agency_hero_lines" ADD CONSTRAINT "services_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_agency_hero" ADD CONSTRAINT "services_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_agency_intro_items" ADD CONSTRAINT "services_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_agency_intro_items" ADD CONSTRAINT "services_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_agency_intro" ADD CONSTRAINT "services_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_service_catalog" ADD CONSTRAINT "services_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_case_showcase" ADD CONSTRAINT "services_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_benefits_items" ADD CONSTRAINT "services_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_benefits" ADD CONSTRAINT "services_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_contact_panel" ADD CONSTRAINT "services_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_agency_hero_lines" ADD CONSTRAINT "_services_v_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_agency_hero" ADD CONSTRAINT "_services_v_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_agency_intro_items" ADD CONSTRAINT "_services_v_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_agency_intro_items" ADD CONSTRAINT "_services_v_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_agency_intro" ADD CONSTRAINT "_services_v_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_service_catalog" ADD CONSTRAINT "_services_v_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_case_showcase" ADD CONSTRAINT "_services_v_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_benefits_items" ADD CONSTRAINT "_services_v_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_benefits" ADD CONSTRAINT "_services_v_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_contact_panel" ADD CONSTRAINT "_services_v_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_agency_hero_lines" ADD CONSTRAINT "cases_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_agency_hero" ADD CONSTRAINT "cases_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_agency_intro_items" ADD CONSTRAINT "cases_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_agency_intro_items" ADD CONSTRAINT "cases_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_agency_intro" ADD CONSTRAINT "cases_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_service_catalog" ADD CONSTRAINT "cases_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_case_showcase" ADD CONSTRAINT "cases_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_benefits_items" ADD CONSTRAINT "cases_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_benefits" ADD CONSTRAINT "cases_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_contact_panel" ADD CONSTRAINT "cases_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_agency_hero_lines" ADD CONSTRAINT "_cases_v_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_agency_hero" ADD CONSTRAINT "_cases_v_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_agency_intro_items" ADD CONSTRAINT "_cases_v_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_agency_intro_items" ADD CONSTRAINT "_cases_v_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_agency_intro" ADD CONSTRAINT "_cases_v_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_service_catalog" ADD CONSTRAINT "_cases_v_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_case_showcase" ADD CONSTRAINT "_cases_v_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_benefits_items" ADD CONSTRAINT "_cases_v_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_benefits" ADD CONSTRAINT "_cases_v_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_contact_panel" ADD CONSTRAINT "_cases_v_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_agency_hero_lines" ADD CONSTRAINT "posts_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_agency_hero" ADD CONSTRAINT "posts_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_agency_intro_items" ADD CONSTRAINT "posts_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_agency_intro_items" ADD CONSTRAINT "posts_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_agency_intro" ADD CONSTRAINT "posts_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_service_catalog" ADD CONSTRAINT "posts_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_case_showcase" ADD CONSTRAINT "posts_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_benefits_items" ADD CONSTRAINT "posts_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_benefits" ADD CONSTRAINT "posts_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact_panel" ADD CONSTRAINT "posts_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_agency_hero_lines" ADD CONSTRAINT "_posts_v_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_agency_hero" ADD CONSTRAINT "_posts_v_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_agency_intro_items" ADD CONSTRAINT "_posts_v_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_agency_intro_items" ADD CONSTRAINT "_posts_v_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_agency_intro" ADD CONSTRAINT "_posts_v_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_service_catalog" ADD CONSTRAINT "_posts_v_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_case_showcase" ADD CONSTRAINT "_posts_v_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_benefits_items" ADD CONSTRAINT "_posts_v_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_benefits" ADD CONSTRAINT "_posts_v_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact_panel" ADD CONSTRAINT "_posts_v_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_agency_hero_lines" ADD CONSTRAINT "shared_sections_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_agency_hero" ADD CONSTRAINT "shared_sections_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_agency_intro_items" ADD CONSTRAINT "shared_sections_blocks_agency_intro_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_agency_intro_items" ADD CONSTRAINT "shared_sections_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_agency_intro" ADD CONSTRAINT "shared_sections_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_service_catalog" ADD CONSTRAINT "shared_sections_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_case_showcase" ADD CONSTRAINT "shared_sections_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_benefits_items" ADD CONSTRAINT "shared_sections_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_benefits" ADD CONSTRAINT "shared_sections_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_blocks_contact_panel" ADD CONSTRAINT "shared_sections_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_agency_hero_lines" ADD CONSTRAINT "_shared_sections_v_blocks_agency_hero_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v_blocks_agency_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_agency_hero" ADD CONSTRAINT "_shared_sections_v_blocks_agency_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_agency_intro_items" ADD CONSTRAINT "_shared_sections_v_blocks_agency_intro_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v_blocks_agency_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_agency_intro_items" ADD CONSTRAINT "_shared_sections_v_blocks_agency_intro_items_image__7adee597_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_agency_intro" ADD CONSTRAINT "_shared_sections_v_blocks_agency_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_service_catalog" ADD CONSTRAINT "_shared_sections_v_blocks_service_catalog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_case_showcase" ADD CONSTRAINT "_shared_sections_v_blocks_case_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_benefits_items" ADD CONSTRAINT "_shared_sections_v_blocks_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v_blocks_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_benefits" ADD CONSTRAINT "_shared_sections_v_blocks_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_blocks_contact_panel" ADD CONSTRAINT "_shared_sections_v_blocks_contact_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_agency_hero_lines_order_idx" ON "pages_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_agency_hero_lines_parent_id_idx" ON "pages_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_agency_hero_lines_locale_idx" ON "pages_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "pages_blocks_agency_hero_order_idx" ON "pages_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_agency_hero_parent_id_idx" ON "pages_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_agency_hero_path_idx" ON "pages_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_agency_hero_locale_idx" ON "pages_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "pages_blocks_agency_intro_items_order_idx" ON "pages_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_agency_intro_items_parent_id_idx" ON "pages_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_agency_intro_items_locale_idx" ON "pages_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_agency_intro_items_image_idx" ON "pages_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_agency_intro_order_idx" ON "pages_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_agency_intro_parent_id_idx" ON "pages_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_agency_intro_path_idx" ON "pages_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_agency_intro_locale_idx" ON "pages_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "pages_blocks_service_catalog_order_idx" ON "pages_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_catalog_parent_id_idx" ON "pages_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_catalog_path_idx" ON "pages_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "pages_blocks_service_catalog_locale_idx" ON "pages_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "pages_blocks_case_showcase_order_idx" ON "pages_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "pages_blocks_case_showcase_parent_id_idx" ON "pages_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_case_showcase_path_idx" ON "pages_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "pages_blocks_case_showcase_locale_idx" ON "pages_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "pages_blocks_benefits_items_order_idx" ON "pages_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_benefits_items_parent_id_idx" ON "pages_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_benefits_items_locale_idx" ON "pages_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_benefits_order_idx" ON "pages_blocks_benefits" USING btree ("_order");
  CREATE INDEX "pages_blocks_benefits_parent_id_idx" ON "pages_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_benefits_path_idx" ON "pages_blocks_benefits" USING btree ("_path");
  CREATE INDEX "pages_blocks_benefits_locale_idx" ON "pages_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "pages_blocks_contact_panel_order_idx" ON "pages_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_panel_parent_id_idx" ON "pages_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_panel_path_idx" ON "pages_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_panel_locale_idx" ON "pages_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_agency_hero_lines_order_idx" ON "_pages_v_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_agency_hero_lines_parent_id_idx" ON "_pages_v_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_agency_hero_lines_locale_idx" ON "_pages_v_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_agency_hero_order_idx" ON "_pages_v_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_agency_hero_parent_id_idx" ON "_pages_v_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_agency_hero_path_idx" ON "_pages_v_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_agency_hero_locale_idx" ON "_pages_v_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_agency_intro_items_order_idx" ON "_pages_v_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_agency_intro_items_parent_id_idx" ON "_pages_v_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_agency_intro_items_locale_idx" ON "_pages_v_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_agency_intro_items_image_idx" ON "_pages_v_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_agency_intro_order_idx" ON "_pages_v_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_agency_intro_parent_id_idx" ON "_pages_v_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_agency_intro_path_idx" ON "_pages_v_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_agency_intro_locale_idx" ON "_pages_v_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_service_catalog_order_idx" ON "_pages_v_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_catalog_parent_id_idx" ON "_pages_v_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_catalog_path_idx" ON "_pages_v_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_service_catalog_locale_idx" ON "_pages_v_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_case_showcase_order_idx" ON "_pages_v_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_case_showcase_parent_id_idx" ON "_pages_v_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_case_showcase_path_idx" ON "_pages_v_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_case_showcase_locale_idx" ON "_pages_v_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_benefits_items_order_idx" ON "_pages_v_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_benefits_items_parent_id_idx" ON "_pages_v_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_benefits_items_locale_idx" ON "_pages_v_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_benefits_order_idx" ON "_pages_v_blocks_benefits" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_benefits_parent_id_idx" ON "_pages_v_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_benefits_path_idx" ON "_pages_v_blocks_benefits" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_benefits_locale_idx" ON "_pages_v_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_contact_panel_order_idx" ON "_pages_v_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_panel_parent_id_idx" ON "_pages_v_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_panel_path_idx" ON "_pages_v_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_panel_locale_idx" ON "_pages_v_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "services_blocks_agency_hero_lines_order_idx" ON "services_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "services_blocks_agency_hero_lines_parent_id_idx" ON "services_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_agency_hero_lines_locale_idx" ON "services_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "services_blocks_agency_hero_order_idx" ON "services_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "services_blocks_agency_hero_parent_id_idx" ON "services_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_agency_hero_path_idx" ON "services_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "services_blocks_agency_hero_locale_idx" ON "services_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "services_blocks_agency_intro_items_order_idx" ON "services_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "services_blocks_agency_intro_items_parent_id_idx" ON "services_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_agency_intro_items_locale_idx" ON "services_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "services_blocks_agency_intro_items_image_idx" ON "services_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "services_blocks_agency_intro_order_idx" ON "services_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "services_blocks_agency_intro_parent_id_idx" ON "services_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_agency_intro_path_idx" ON "services_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "services_blocks_agency_intro_locale_idx" ON "services_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "services_blocks_service_catalog_order_idx" ON "services_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "services_blocks_service_catalog_parent_id_idx" ON "services_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_service_catalog_path_idx" ON "services_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "services_blocks_service_catalog_locale_idx" ON "services_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "services_blocks_case_showcase_order_idx" ON "services_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "services_blocks_case_showcase_parent_id_idx" ON "services_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_case_showcase_path_idx" ON "services_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "services_blocks_case_showcase_locale_idx" ON "services_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "services_blocks_benefits_items_order_idx" ON "services_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "services_blocks_benefits_items_parent_id_idx" ON "services_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_benefits_items_locale_idx" ON "services_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "services_blocks_benefits_order_idx" ON "services_blocks_benefits" USING btree ("_order");
  CREATE INDEX "services_blocks_benefits_parent_id_idx" ON "services_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_benefits_path_idx" ON "services_blocks_benefits" USING btree ("_path");
  CREATE INDEX "services_blocks_benefits_locale_idx" ON "services_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "services_blocks_contact_panel_order_idx" ON "services_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "services_blocks_contact_panel_parent_id_idx" ON "services_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_contact_panel_path_idx" ON "services_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "services_blocks_contact_panel_locale_idx" ON "services_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_agency_hero_lines_order_idx" ON "_services_v_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_agency_hero_lines_parent_id_idx" ON "_services_v_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_agency_hero_lines_locale_idx" ON "_services_v_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_agency_hero_order_idx" ON "_services_v_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_agency_hero_parent_id_idx" ON "_services_v_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_agency_hero_path_idx" ON "_services_v_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_agency_hero_locale_idx" ON "_services_v_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_agency_intro_items_order_idx" ON "_services_v_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_agency_intro_items_parent_id_idx" ON "_services_v_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_agency_intro_items_locale_idx" ON "_services_v_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_agency_intro_items_image_idx" ON "_services_v_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_agency_intro_order_idx" ON "_services_v_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_agency_intro_parent_id_idx" ON "_services_v_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_agency_intro_path_idx" ON "_services_v_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_agency_intro_locale_idx" ON "_services_v_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_service_catalog_order_idx" ON "_services_v_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_service_catalog_parent_id_idx" ON "_services_v_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_service_catalog_path_idx" ON "_services_v_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_service_catalog_locale_idx" ON "_services_v_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_case_showcase_order_idx" ON "_services_v_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_case_showcase_parent_id_idx" ON "_services_v_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_case_showcase_path_idx" ON "_services_v_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_case_showcase_locale_idx" ON "_services_v_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_benefits_items_order_idx" ON "_services_v_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_benefits_items_parent_id_idx" ON "_services_v_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_benefits_items_locale_idx" ON "_services_v_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_benefits_order_idx" ON "_services_v_blocks_benefits" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_benefits_parent_id_idx" ON "_services_v_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_benefits_path_idx" ON "_services_v_blocks_benefits" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_benefits_locale_idx" ON "_services_v_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_contact_panel_order_idx" ON "_services_v_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_contact_panel_parent_id_idx" ON "_services_v_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_contact_panel_path_idx" ON "_services_v_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_contact_panel_locale_idx" ON "_services_v_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "cases_blocks_agency_hero_lines_order_idx" ON "cases_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "cases_blocks_agency_hero_lines_parent_id_idx" ON "cases_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_agency_hero_lines_locale_idx" ON "cases_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "cases_blocks_agency_hero_order_idx" ON "cases_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "cases_blocks_agency_hero_parent_id_idx" ON "cases_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_agency_hero_path_idx" ON "cases_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "cases_blocks_agency_hero_locale_idx" ON "cases_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "cases_blocks_agency_intro_items_order_idx" ON "cases_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "cases_blocks_agency_intro_items_parent_id_idx" ON "cases_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_agency_intro_items_locale_idx" ON "cases_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "cases_blocks_agency_intro_items_image_idx" ON "cases_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "cases_blocks_agency_intro_order_idx" ON "cases_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "cases_blocks_agency_intro_parent_id_idx" ON "cases_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_agency_intro_path_idx" ON "cases_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "cases_blocks_agency_intro_locale_idx" ON "cases_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "cases_blocks_service_catalog_order_idx" ON "cases_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "cases_blocks_service_catalog_parent_id_idx" ON "cases_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_service_catalog_path_idx" ON "cases_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "cases_blocks_service_catalog_locale_idx" ON "cases_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "cases_blocks_case_showcase_order_idx" ON "cases_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "cases_blocks_case_showcase_parent_id_idx" ON "cases_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_case_showcase_path_idx" ON "cases_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "cases_blocks_case_showcase_locale_idx" ON "cases_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "cases_blocks_benefits_items_order_idx" ON "cases_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "cases_blocks_benefits_items_parent_id_idx" ON "cases_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_benefits_items_locale_idx" ON "cases_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "cases_blocks_benefits_order_idx" ON "cases_blocks_benefits" USING btree ("_order");
  CREATE INDEX "cases_blocks_benefits_parent_id_idx" ON "cases_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_benefits_path_idx" ON "cases_blocks_benefits" USING btree ("_path");
  CREATE INDEX "cases_blocks_benefits_locale_idx" ON "cases_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "cases_blocks_contact_panel_order_idx" ON "cases_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "cases_blocks_contact_panel_parent_id_idx" ON "cases_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_contact_panel_path_idx" ON "cases_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "cases_blocks_contact_panel_locale_idx" ON "cases_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_agency_hero_lines_order_idx" ON "_cases_v_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_agency_hero_lines_parent_id_idx" ON "_cases_v_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_agency_hero_lines_locale_idx" ON "_cases_v_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_agency_hero_order_idx" ON "_cases_v_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_agency_hero_parent_id_idx" ON "_cases_v_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_agency_hero_path_idx" ON "_cases_v_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_agency_hero_locale_idx" ON "_cases_v_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_agency_intro_items_order_idx" ON "_cases_v_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_agency_intro_items_parent_id_idx" ON "_cases_v_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_agency_intro_items_locale_idx" ON "_cases_v_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_agency_intro_items_image_idx" ON "_cases_v_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_agency_intro_order_idx" ON "_cases_v_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_agency_intro_parent_id_idx" ON "_cases_v_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_agency_intro_path_idx" ON "_cases_v_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_agency_intro_locale_idx" ON "_cases_v_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_service_catalog_order_idx" ON "_cases_v_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_service_catalog_parent_id_idx" ON "_cases_v_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_service_catalog_path_idx" ON "_cases_v_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_service_catalog_locale_idx" ON "_cases_v_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_case_showcase_order_idx" ON "_cases_v_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_case_showcase_parent_id_idx" ON "_cases_v_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_case_showcase_path_idx" ON "_cases_v_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_case_showcase_locale_idx" ON "_cases_v_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_benefits_items_order_idx" ON "_cases_v_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_benefits_items_parent_id_idx" ON "_cases_v_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_benefits_items_locale_idx" ON "_cases_v_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_benefits_order_idx" ON "_cases_v_blocks_benefits" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_benefits_parent_id_idx" ON "_cases_v_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_benefits_path_idx" ON "_cases_v_blocks_benefits" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_benefits_locale_idx" ON "_cases_v_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "_cases_v_blocks_contact_panel_order_idx" ON "_cases_v_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_contact_panel_parent_id_idx" ON "_cases_v_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_contact_panel_path_idx" ON "_cases_v_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_contact_panel_locale_idx" ON "_cases_v_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "posts_blocks_agency_hero_lines_order_idx" ON "posts_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "posts_blocks_agency_hero_lines_parent_id_idx" ON "posts_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_agency_hero_lines_locale_idx" ON "posts_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "posts_blocks_agency_hero_order_idx" ON "posts_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_agency_hero_parent_id_idx" ON "posts_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_agency_hero_path_idx" ON "posts_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "posts_blocks_agency_hero_locale_idx" ON "posts_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "posts_blocks_agency_intro_items_order_idx" ON "posts_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_agency_intro_items_parent_id_idx" ON "posts_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_agency_intro_items_locale_idx" ON "posts_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "posts_blocks_agency_intro_items_image_idx" ON "posts_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "posts_blocks_agency_intro_order_idx" ON "posts_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "posts_blocks_agency_intro_parent_id_idx" ON "posts_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_agency_intro_path_idx" ON "posts_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "posts_blocks_agency_intro_locale_idx" ON "posts_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "posts_blocks_service_catalog_order_idx" ON "posts_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "posts_blocks_service_catalog_parent_id_idx" ON "posts_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_service_catalog_path_idx" ON "posts_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "posts_blocks_service_catalog_locale_idx" ON "posts_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "posts_blocks_case_showcase_order_idx" ON "posts_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "posts_blocks_case_showcase_parent_id_idx" ON "posts_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_case_showcase_path_idx" ON "posts_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "posts_blocks_case_showcase_locale_idx" ON "posts_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "posts_blocks_benefits_items_order_idx" ON "posts_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_benefits_items_parent_id_idx" ON "posts_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_benefits_items_locale_idx" ON "posts_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "posts_blocks_benefits_order_idx" ON "posts_blocks_benefits" USING btree ("_order");
  CREATE INDEX "posts_blocks_benefits_parent_id_idx" ON "posts_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_benefits_path_idx" ON "posts_blocks_benefits" USING btree ("_path");
  CREATE INDEX "posts_blocks_benefits_locale_idx" ON "posts_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "posts_blocks_contact_panel_order_idx" ON "posts_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "posts_blocks_contact_panel_parent_id_idx" ON "posts_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contact_panel_path_idx" ON "posts_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "posts_blocks_contact_panel_locale_idx" ON "posts_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_agency_hero_lines_order_idx" ON "_posts_v_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_agency_hero_lines_parent_id_idx" ON "_posts_v_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_agency_hero_lines_locale_idx" ON "_posts_v_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_agency_hero_order_idx" ON "_posts_v_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_agency_hero_parent_id_idx" ON "_posts_v_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_agency_hero_path_idx" ON "_posts_v_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_agency_hero_locale_idx" ON "_posts_v_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_agency_intro_items_order_idx" ON "_posts_v_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_agency_intro_items_parent_id_idx" ON "_posts_v_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_agency_intro_items_locale_idx" ON "_posts_v_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_agency_intro_items_image_idx" ON "_posts_v_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_agency_intro_order_idx" ON "_posts_v_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_agency_intro_parent_id_idx" ON "_posts_v_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_agency_intro_path_idx" ON "_posts_v_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_agency_intro_locale_idx" ON "_posts_v_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_service_catalog_order_idx" ON "_posts_v_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_service_catalog_parent_id_idx" ON "_posts_v_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_service_catalog_path_idx" ON "_posts_v_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_service_catalog_locale_idx" ON "_posts_v_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_case_showcase_order_idx" ON "_posts_v_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_case_showcase_parent_id_idx" ON "_posts_v_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_case_showcase_path_idx" ON "_posts_v_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_case_showcase_locale_idx" ON "_posts_v_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_benefits_items_order_idx" ON "_posts_v_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_benefits_items_parent_id_idx" ON "_posts_v_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_benefits_items_locale_idx" ON "_posts_v_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_benefits_order_idx" ON "_posts_v_blocks_benefits" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_benefits_parent_id_idx" ON "_posts_v_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_benefits_path_idx" ON "_posts_v_blocks_benefits" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_benefits_locale_idx" ON "_posts_v_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "_posts_v_blocks_contact_panel_order_idx" ON "_posts_v_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contact_panel_parent_id_idx" ON "_posts_v_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contact_panel_path_idx" ON "_posts_v_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_contact_panel_locale_idx" ON "_posts_v_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_agency_hero_lines_order_idx" ON "shared_sections_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_agency_hero_lines_parent_id_idx" ON "shared_sections_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_agency_hero_lines_locale_idx" ON "shared_sections_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_agency_hero_order_idx" ON "shared_sections_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_agency_hero_parent_id_idx" ON "shared_sections_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_agency_hero_path_idx" ON "shared_sections_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_agency_hero_locale_idx" ON "shared_sections_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_agency_intro_items_order_idx" ON "shared_sections_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_agency_intro_items_parent_id_idx" ON "shared_sections_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_agency_intro_items_locale_idx" ON "shared_sections_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_agency_intro_items_image_idx" ON "shared_sections_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "shared_sections_blocks_agency_intro_order_idx" ON "shared_sections_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_agency_intro_parent_id_idx" ON "shared_sections_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_agency_intro_path_idx" ON "shared_sections_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_agency_intro_locale_idx" ON "shared_sections_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_service_catalog_order_idx" ON "shared_sections_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_service_catalog_parent_id_idx" ON "shared_sections_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_service_catalog_path_idx" ON "shared_sections_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_service_catalog_locale_idx" ON "shared_sections_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_case_showcase_order_idx" ON "shared_sections_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_case_showcase_parent_id_idx" ON "shared_sections_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_case_showcase_path_idx" ON "shared_sections_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_case_showcase_locale_idx" ON "shared_sections_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_benefits_items_order_idx" ON "shared_sections_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_benefits_items_parent_id_idx" ON "shared_sections_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_benefits_items_locale_idx" ON "shared_sections_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_benefits_order_idx" ON "shared_sections_blocks_benefits" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_benefits_parent_id_idx" ON "shared_sections_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_benefits_path_idx" ON "shared_sections_blocks_benefits" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_benefits_locale_idx" ON "shared_sections_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "shared_sections_blocks_contact_panel_order_idx" ON "shared_sections_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "shared_sections_blocks_contact_panel_parent_id_idx" ON "shared_sections_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_blocks_contact_panel_path_idx" ON "shared_sections_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "shared_sections_blocks_contact_panel_locale_idx" ON "shared_sections_blocks_contact_panel" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_agency_hero_lines_order_idx" ON "_shared_sections_v_blocks_agency_hero_lines" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_agency_hero_lines_parent_id_idx" ON "_shared_sections_v_blocks_agency_hero_lines" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_agency_hero_lines_locale_idx" ON "_shared_sections_v_blocks_agency_hero_lines" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_agency_hero_order_idx" ON "_shared_sections_v_blocks_agency_hero" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_agency_hero_parent_id_idx" ON "_shared_sections_v_blocks_agency_hero" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_agency_hero_path_idx" ON "_shared_sections_v_blocks_agency_hero" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_agency_hero_locale_idx" ON "_shared_sections_v_blocks_agency_hero" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_items_order_idx" ON "_shared_sections_v_blocks_agency_intro_items" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_items_parent_id_idx" ON "_shared_sections_v_blocks_agency_intro_items" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_items_locale_idx" ON "_shared_sections_v_blocks_agency_intro_items" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_items_image_idx" ON "_shared_sections_v_blocks_agency_intro_items" USING btree ("image_id");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_order_idx" ON "_shared_sections_v_blocks_agency_intro" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_parent_id_idx" ON "_shared_sections_v_blocks_agency_intro" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_path_idx" ON "_shared_sections_v_blocks_agency_intro" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_agency_intro_locale_idx" ON "_shared_sections_v_blocks_agency_intro" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_service_catalog_order_idx" ON "_shared_sections_v_blocks_service_catalog" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_service_catalog_parent_id_idx" ON "_shared_sections_v_blocks_service_catalog" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_service_catalog_path_idx" ON "_shared_sections_v_blocks_service_catalog" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_service_catalog_locale_idx" ON "_shared_sections_v_blocks_service_catalog" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_case_showcase_order_idx" ON "_shared_sections_v_blocks_case_showcase" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_case_showcase_parent_id_idx" ON "_shared_sections_v_blocks_case_showcase" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_case_showcase_path_idx" ON "_shared_sections_v_blocks_case_showcase" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_case_showcase_locale_idx" ON "_shared_sections_v_blocks_case_showcase" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_benefits_items_order_idx" ON "_shared_sections_v_blocks_benefits_items" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_benefits_items_parent_id_idx" ON "_shared_sections_v_blocks_benefits_items" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_benefits_items_locale_idx" ON "_shared_sections_v_blocks_benefits_items" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_benefits_order_idx" ON "_shared_sections_v_blocks_benefits" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_benefits_parent_id_idx" ON "_shared_sections_v_blocks_benefits" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_benefits_path_idx" ON "_shared_sections_v_blocks_benefits" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_benefits_locale_idx" ON "_shared_sections_v_blocks_benefits" USING btree ("_locale");
  CREATE INDEX "_shared_sections_v_blocks_contact_panel_order_idx" ON "_shared_sections_v_blocks_contact_panel" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_blocks_contact_panel_parent_id_idx" ON "_shared_sections_v_blocks_contact_panel" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_blocks_contact_panel_path_idx" ON "_shared_sections_v_blocks_contact_panel" USING btree ("_path");
  CREATE INDEX "_shared_sections_v_blocks_contact_panel_locale_idx" ON "_shared_sections_v_blocks_contact_panel" USING btree ("_locale");
  CREATE UNIQUE INDEX "leads_submission_i_d_idx" ON "leads" USING btree ("submission_i_d");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_services_v_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "shared_sections_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_agency_hero_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_agency_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_agency_intro_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_agency_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_service_catalog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_case_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_benefits_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_shared_sections_v_blocks_contact_panel" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "pages_blocks_agency_hero" CASCADE;
  DROP TABLE "pages_blocks_agency_intro_items" CASCADE;
  DROP TABLE "pages_blocks_agency_intro" CASCADE;
  DROP TABLE "pages_blocks_service_catalog" CASCADE;
  DROP TABLE "pages_blocks_case_showcase" CASCADE;
  DROP TABLE "pages_blocks_benefits_items" CASCADE;
  DROP TABLE "pages_blocks_benefits" CASCADE;
  DROP TABLE "pages_blocks_contact_panel" CASCADE;
  DROP TABLE "_pages_v_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_agency_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_agency_intro_items" CASCADE;
  DROP TABLE "_pages_v_blocks_agency_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_service_catalog" CASCADE;
  DROP TABLE "_pages_v_blocks_case_showcase" CASCADE;
  DROP TABLE "_pages_v_blocks_benefits_items" CASCADE;
  DROP TABLE "_pages_v_blocks_benefits" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_panel" CASCADE;
  DROP TABLE "services_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "services_blocks_agency_hero" CASCADE;
  DROP TABLE "services_blocks_agency_intro_items" CASCADE;
  DROP TABLE "services_blocks_agency_intro" CASCADE;
  DROP TABLE "services_blocks_service_catalog" CASCADE;
  DROP TABLE "services_blocks_case_showcase" CASCADE;
  DROP TABLE "services_blocks_benefits_items" CASCADE;
  DROP TABLE "services_blocks_benefits" CASCADE;
  DROP TABLE "services_blocks_contact_panel" CASCADE;
  DROP TABLE "_services_v_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "_services_v_blocks_agency_hero" CASCADE;
  DROP TABLE "_services_v_blocks_agency_intro_items" CASCADE;
  DROP TABLE "_services_v_blocks_agency_intro" CASCADE;
  DROP TABLE "_services_v_blocks_service_catalog" CASCADE;
  DROP TABLE "_services_v_blocks_case_showcase" CASCADE;
  DROP TABLE "_services_v_blocks_benefits_items" CASCADE;
  DROP TABLE "_services_v_blocks_benefits" CASCADE;
  DROP TABLE "_services_v_blocks_contact_panel" CASCADE;
  DROP TABLE "cases_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "cases_blocks_agency_hero" CASCADE;
  DROP TABLE "cases_blocks_agency_intro_items" CASCADE;
  DROP TABLE "cases_blocks_agency_intro" CASCADE;
  DROP TABLE "cases_blocks_service_catalog" CASCADE;
  DROP TABLE "cases_blocks_case_showcase" CASCADE;
  DROP TABLE "cases_blocks_benefits_items" CASCADE;
  DROP TABLE "cases_blocks_benefits" CASCADE;
  DROP TABLE "cases_blocks_contact_panel" CASCADE;
  DROP TABLE "_cases_v_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "_cases_v_blocks_agency_hero" CASCADE;
  DROP TABLE "_cases_v_blocks_agency_intro_items" CASCADE;
  DROP TABLE "_cases_v_blocks_agency_intro" CASCADE;
  DROP TABLE "_cases_v_blocks_service_catalog" CASCADE;
  DROP TABLE "_cases_v_blocks_case_showcase" CASCADE;
  DROP TABLE "_cases_v_blocks_benefits_items" CASCADE;
  DROP TABLE "_cases_v_blocks_benefits" CASCADE;
  DROP TABLE "_cases_v_blocks_contact_panel" CASCADE;
  DROP TABLE "posts_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "posts_blocks_agency_hero" CASCADE;
  DROP TABLE "posts_blocks_agency_intro_items" CASCADE;
  DROP TABLE "posts_blocks_agency_intro" CASCADE;
  DROP TABLE "posts_blocks_service_catalog" CASCADE;
  DROP TABLE "posts_blocks_case_showcase" CASCADE;
  DROP TABLE "posts_blocks_benefits_items" CASCADE;
  DROP TABLE "posts_blocks_benefits" CASCADE;
  DROP TABLE "posts_blocks_contact_panel" CASCADE;
  DROP TABLE "_posts_v_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "_posts_v_blocks_agency_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_agency_intro_items" CASCADE;
  DROP TABLE "_posts_v_blocks_agency_intro" CASCADE;
  DROP TABLE "_posts_v_blocks_service_catalog" CASCADE;
  DROP TABLE "_posts_v_blocks_case_showcase" CASCADE;
  DROP TABLE "_posts_v_blocks_benefits_items" CASCADE;
  DROP TABLE "_posts_v_blocks_benefits" CASCADE;
  DROP TABLE "_posts_v_blocks_contact_panel" CASCADE;
  DROP TABLE "shared_sections_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "shared_sections_blocks_agency_hero" CASCADE;
  DROP TABLE "shared_sections_blocks_agency_intro_items" CASCADE;
  DROP TABLE "shared_sections_blocks_agency_intro" CASCADE;
  DROP TABLE "shared_sections_blocks_service_catalog" CASCADE;
  DROP TABLE "shared_sections_blocks_case_showcase" CASCADE;
  DROP TABLE "shared_sections_blocks_benefits_items" CASCADE;
  DROP TABLE "shared_sections_blocks_benefits" CASCADE;
  DROP TABLE "shared_sections_blocks_contact_panel" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_agency_hero_lines" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_agency_hero" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_agency_intro_items" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_agency_intro" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_service_catalog" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_case_showcase" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_benefits_items" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_benefits" CASCADE;
  DROP TABLE "_shared_sections_v_blocks_contact_panel" CASCADE;
  DROP INDEX "leads_submission_i_d_idx";
  ALTER TABLE "leads" DROP COLUMN "submission_i_d";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_pages_heading";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_pages_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_services_heading";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_services_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_cases_heading";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_cases_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_blog_heading";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_blog_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_blog_authors_heading";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_blog_tags_heading";
  DROP TYPE "public"."enum_pages_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum_services_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum__services_v_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum_cases_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum__cases_v_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum_posts_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum__posts_v_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum_shared_sections_blocks_agency_intro_items_icon";
  DROP TYPE "public"."enum__shared_sections_v_blocks_agency_intro_items_icon";`)
}
