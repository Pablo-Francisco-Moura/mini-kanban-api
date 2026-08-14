-- AlterTable
ALTER TABLE "Column" ADD COLUMN IF NOT EXISTS "columnColorId" INTEGER;

-- AddForeignKey
ALTER TABLE "Column" DROP CONSTRAINT IF EXISTS "Column_columnColorId_fkey";
ALTER TABLE "Column" ADD CONSTRAINT "Column_columnColorId_fkey" FOREIGN KEY ("columnColorId") REFERENCES "ColumnColor"("id") ON DELETE SET NULL ON UPDATE CASCADE;
