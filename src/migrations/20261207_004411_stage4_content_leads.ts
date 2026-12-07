import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_leads_notification_status" AS ENUM('pending', 'sent', 'error');
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'leadEmail' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'leadEmail' BEFORE 'schedulePublish';
  CREATE TABLE "mail_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from_address" varchar,
  	"from_name" varchar DEFAULT 'uskel.ru',
  	"to_address" varchar DEFAULT 'info@uskelenov.ru' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "leads" ADD COLUMN "landing_page" varchar;
  ALTER TABLE "leads" ADD COLUMN "referrer" varchar;
  ALTER TABLE "leads" ADD COLUMN "consent_at" timestamp(3) with time zone;
  ALTER TABLE "leads" ADD COLUMN "notification_status" "enum_leads_notification_status" DEFAULT 'pending';
  ALTER TABLE "leads" ADD COLUMN "notification_requested_at" timestamp(3) with time zone;
  ALTER TABLE "leads" ADD COLUMN "notification_sent_at" timestamp(3) with time zone;
  ALTER TABLE "leads" ADD COLUMN "notification_last_error" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "mail_settings" CASCADE;
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'indexNow', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'indexNow', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  ALTER TABLE "leads" DROP COLUMN "landing_page";
  ALTER TABLE "leads" DROP COLUMN "referrer";
  ALTER TABLE "leads" DROP COLUMN "consent_at";
  ALTER TABLE "leads" DROP COLUMN "notification_status";
  ALTER TABLE "leads" DROP COLUMN "notification_requested_at";
  ALTER TABLE "leads" DROP COLUMN "notification_sent_at";
  ALTER TABLE "leads" DROP COLUMN "notification_last_error";
  DROP TYPE "public"."enum_leads_notification_status";`)
}
