-- Safe migration for environments that still contain legacy UUID-based IDs.
-- This migration only runs when the existing columns are not already integers.

DO $$
DECLARE
    board_id_type text;
    column_id_type text;
    card_id_type text;
BEGIN
    SELECT data_type INTO board_id_type
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'Board' AND column_name = 'id';

    IF board_id_type IS NOT NULL AND board_id_type NOT IN ('integer', 'int4') THEN
        ALTER TABLE "Board" ADD COLUMN IF NOT EXISTS "legacy_id" TEXT;
        UPDATE "Board" SET "legacy_id" = "id"::text WHERE "legacy_id" IS NULL;

        ALTER TABLE "Board" ADD COLUMN IF NOT EXISTS "id_new" INTEGER;
        UPDATE "Board"
        SET "id_new" = sub.new_id
        FROM (
            SELECT "legacy_id" AS old_id,
                   row_number() OVER (ORDER BY "createdAt", "legacy_id") AS new_id
            FROM "Board"
        ) AS sub
        WHERE "Board"."legacy_id" = sub.old_id;

        ALTER TABLE "Board" DROP CONSTRAINT IF EXISTS "Board_pkey";
        ALTER TABLE "Board" DROP COLUMN "id";
        ALTER TABLE "Board" RENAME COLUMN "id_new" TO "id";
        ALTER TABLE "Board" ALTER COLUMN "id" SET NOT NULL;
        ALTER TABLE "Board" ADD PRIMARY KEY ("id");
    END IF;

    SELECT data_type INTO column_id_type
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'Column' AND column_name = 'id';

    IF column_id_type IS NOT NULL AND column_id_type NOT IN ('integer', 'int4') THEN
        ALTER TABLE "Column" DROP CONSTRAINT IF EXISTS "Column_boardId_fkey";
        ALTER TABLE "Column" DROP CONSTRAINT IF EXISTS "Column_pkey";

        ALTER TABLE "Column" ADD COLUMN IF NOT EXISTS "legacy_id" TEXT;
        UPDATE "Column" SET "legacy_id" = "id"::text WHERE "legacy_id" IS NULL;

        ALTER TABLE "Column" ADD COLUMN IF NOT EXISTS "id_new" INTEGER;
        UPDATE "Column"
        SET "id_new" = sub.new_id
        FROM (
            SELECT "legacy_id" AS old_id,
                   row_number() OVER (ORDER BY "createdAt", "legacy_id") AS new_id
            FROM "Column"
        ) AS sub
        WHERE "Column"."legacy_id" = sub.old_id;

        ALTER TABLE "Column" ADD COLUMN IF NOT EXISTS "boardId_new" INTEGER;
        UPDATE "Column"
        SET "boardId_new" = (
            SELECT "id_new"
            FROM "Board"
            WHERE "Board"."legacy_id" = "Column"."boardId"::text
        )
        WHERE "boardId_new" IS NULL;

        ALTER TABLE "Column" DROP COLUMN "id";
        ALTER TABLE "Column" RENAME COLUMN "id_new" TO "id";
        ALTER TABLE "Column" DROP COLUMN "boardId";
        ALTER TABLE "Column" RENAME COLUMN "boardId_new" TO "boardId";
        ALTER TABLE "Column" ALTER COLUMN "id" SET NOT NULL;
        ALTER TABLE "Column" ALTER COLUMN "boardId" SET NOT NULL;
        ALTER TABLE "Column" ADD PRIMARY KEY ("id");
        ALTER TABLE "Column" ADD CONSTRAINT "Column_boardId_fkey"
            FOREIGN KEY ("boardId") REFERENCES "Board"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;

    SELECT data_type INTO card_id_type
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'Card' AND column_name = 'id';

    IF card_id_type IS NOT NULL AND card_id_type NOT IN ('integer', 'int4') THEN
        ALTER TABLE "Card" DROP CONSTRAINT IF EXISTS "Card_columnId_fkey";
        ALTER TABLE "Card" DROP CONSTRAINT IF EXISTS "Card_pkey";

        ALTER TABLE "Card" ADD COLUMN IF NOT EXISTS "legacy_id" TEXT;
        UPDATE "Card" SET "legacy_id" = "id"::text WHERE "legacy_id" IS NULL;

        ALTER TABLE "Card" ADD COLUMN IF NOT EXISTS "id_new" INTEGER;
        UPDATE "Card"
        SET "id_new" = sub.new_id
        FROM (
            SELECT "legacy_id" AS old_id,
                   row_number() OVER (ORDER BY "createdAt", "legacy_id") AS new_id
            FROM "Card"
        ) AS sub
        WHERE "Card"."legacy_id" = sub.old_id;

        ALTER TABLE "Card" ADD COLUMN IF NOT EXISTS "columnId_new" INTEGER;
        UPDATE "Card"
        SET "columnId_new" = (
            SELECT "id_new"
            FROM "Column"
            WHERE "Column"."legacy_id" = "Card"."columnId"::text
        )
        WHERE "columnId_new" IS NULL;

        ALTER TABLE "Card" DROP COLUMN "id";
        ALTER TABLE "Card" RENAME COLUMN "id_new" TO "id";
        ALTER TABLE "Card" DROP COLUMN "columnId";
        ALTER TABLE "Card" RENAME COLUMN "columnId_new" TO "columnId";
        ALTER TABLE "Card" ALTER COLUMN "id" SET NOT NULL;
        ALTER TABLE "Card" ALTER COLUMN "columnId" SET NOT NULL;
        ALTER TABLE "Card" ADD PRIMARY KEY ("id");
        ALTER TABLE "Card" ADD CONSTRAINT "Card_columnId_fkey"
            FOREIGN KEY ("columnId") REFERENCES "Column"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;
