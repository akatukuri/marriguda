CREATE TYPE "PublishStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');
CREATE TYPE "MessageStatus" AS ENUM ('NEW', 'IN_REVIEW', 'RESOLVED', 'SPAM');
CREATE TYPE "RoleCode" AS ENUM ('ADMIN', 'EDITOR');

CREATE TABLE "users" (
  "id" TEXT NOT NULL,
  "email" VARCHAR(254) NOT NULL,
  "password_hash" VARCHAR(255) NOT NULL,
  "display_name" VARCHAR(100) NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT true,
  "token_version" INTEGER NOT NULL DEFAULT 0,
  "last_login_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "roles" (
  "id" TEXT NOT NULL,
  "code" "RoleCode" NOT NULL,
  "name" VARCHAR(80) NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

INSERT INTO "roles" ("id", "code", "name") VALUES
  ('role_admin', 'ADMIN', 'Administrator'),
  ('role_editor', 'EDITOR', 'Content editor');

CREATE TABLE "user_roles" (
  "user_id" TEXT NOT NULL,
  "role_id" TEXT NOT NULL,
  CONSTRAINT "user_roles_pkey" PRIMARY KEY ("user_id", "role_id")
);

CREATE TABLE "attractions" (
  "id" TEXT NOT NULL,
  "slug" VARCHAR(160) NOT NULL,
  "name" VARCHAR(160) NOT NULL,
  "category" VARCHAR(80) NOT NULL,
  "summary" VARCHAR(320) NOT NULL,
  "body" TEXT NOT NULL,
  "cover_image_url" VARCHAR(2048),
  "image_alt" VARCHAR(240),
  "latitude" DECIMAL(9,6),
  "longitude" DECIMAL(9,6),
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "published_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "attractions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "festivals" (
  "id" TEXT NOT NULL,
  "slug" VARCHAR(160) NOT NULL,
  "name" VARCHAR(160) NOT NULL,
  "summary" VARCHAR(320) NOT NULL,
  "body" TEXT NOT NULL,
  "starts_on" DATE,
  "ends_on" DATE,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "published_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "festivals_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "events" (
  "id" TEXT NOT NULL,
  "slug" VARCHAR(160) NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "category" VARCHAR(80) NOT NULL,
  "summary" VARCHAR(320) NOT NULL,
  "body" TEXT NOT NULL,
  "starts_at" TIMESTAMPTZ(3),
  "ends_at" TIMESTAMPTZ(3),
  "venue" VARCHAR(200),
  "cover_image_url" VARCHAR(2048),
  "image_alt" VARCHAR(240),
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "festival_id" TEXT,
  "published_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "events_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "gallery_images" (
  "id" TEXT NOT NULL,
  "image_url" VARCHAR(2048) NOT NULL,
  "alt_text" VARCHAR(240) NOT NULL,
  "caption" VARCHAR(320),
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  "is_published" BOOLEAN NOT NULL DEFAULT false,
  "attraction_id" TEXT,
  "event_id" TEXT,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "gallery_images_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "community_projects" (
  "id" TEXT NOT NULL,
  "slug" VARCHAR(160) NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "summary" VARCHAR(320) NOT NULL,
  "body" TEXT NOT NULL,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "starts_on" DATE,
  "ends_on" DATE,
  "image_url" VARCHAR(2048),
  "published_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "community_projects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "testimonials" (
  "id" TEXT NOT NULL,
  "quote" VARCHAR(1000) NOT NULL,
  "author_name" VARCHAR(120) NOT NULL,
  "author_label" VARCHAR(120),
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "approved_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "testimonials_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "contact_messages" (
  "id" TEXT NOT NULL,
  "name" VARCHAR(100) NOT NULL,
  "email" VARCHAR(254) NOT NULL,
  "subject" VARCHAR(120) NOT NULL,
  "message" VARCHAR(3000) NOT NULL,
  "status" "MessageStatus" NOT NULL DEFAULT 'NEW',
  "source_ip_hash" VARCHAR(128),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "contact_messages_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "village_services" (
  "id" TEXT NOT NULL,
  "slug" VARCHAR(160) NOT NULL,
  "name" VARCHAR(160) NOT NULL,
  "category" VARCHAR(80) NOT NULL,
  "summary" VARCHAR(320) NOT NULL,
  "phone" VARCHAR(40),
  "email" VARCHAR(254),
  "address" VARCHAR(320),
  "website_url" VARCHAR(2048),
  "opening_hours" JSONB,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "published_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "village_services_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE INDEX "users_is_active_created_at_idx" ON "users"("is_active", "created_at");
CREATE UNIQUE INDEX "roles_code_key" ON "roles"("code");
CREATE INDEX "user_roles_role_id_user_id_idx" ON "user_roles"("role_id", "user_id");
CREATE UNIQUE INDEX "attractions_slug_key" ON "attractions"("slug");
CREATE INDEX "attractions_status_published_at_idx" ON "attractions"("status", "published_at");
CREATE INDEX "attractions_category_status_idx" ON "attractions"("category", "status");
CREATE UNIQUE INDEX "festivals_slug_key" ON "festivals"("slug");
CREATE INDEX "festivals_status_starts_on_idx" ON "festivals"("status", "starts_on");
CREATE UNIQUE INDEX "events_slug_key" ON "events"("slug");
CREATE INDEX "events_status_starts_at_idx" ON "events"("status", "starts_at");
CREATE INDEX "events_festival_id_starts_at_idx" ON "events"("festival_id", "starts_at");
CREATE INDEX "gallery_images_is_published_sort_order_idx" ON "gallery_images"("is_published", "sort_order");
CREATE INDEX "gallery_images_attraction_id_idx" ON "gallery_images"("attraction_id");
CREATE INDEX "gallery_images_event_id_idx" ON "gallery_images"("event_id");
CREATE UNIQUE INDEX "community_projects_slug_key" ON "community_projects"("slug");
CREATE INDEX "community_projects_status_starts_on_idx" ON "community_projects"("status", "starts_on");
CREATE INDEX "testimonials_status_approved_at_idx" ON "testimonials"("status", "approved_at");
CREATE INDEX "contact_messages_status_created_at_idx" ON "contact_messages"("status", "created_at");
CREATE INDEX "contact_messages_email_created_at_idx" ON "contact_messages"("email", "created_at");
CREATE UNIQUE INDEX "village_services_slug_key" ON "village_services"("slug");
CREATE INDEX "village_services_category_status_idx" ON "village_services"("category", "status");
CREATE INDEX "village_services_status_published_at_idx" ON "village_services"("status", "published_at");

ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "events" ADD CONSTRAINT "events_festival_id_fkey" FOREIGN KEY ("festival_id") REFERENCES "festivals"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "gallery_images" ADD CONSTRAINT "gallery_images_attraction_id_fkey" FOREIGN KEY ("attraction_id") REFERENCES "attractions"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "gallery_images" ADD CONSTRAINT "gallery_images_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "events"("id") ON DELETE SET NULL ON UPDATE CASCADE;
