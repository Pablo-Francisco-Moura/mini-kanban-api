/*
  Warnings:

  - The `boardColorId` column on the `Board` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `BoardColor` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `BoardColor` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- DropForeignKey
ALTER TABLE "Board" DROP CONSTRAINT "Board_boardColorId_fkey";

-- AlterTable
ALTER TABLE "Board" DROP COLUMN "boardColorId",
ADD COLUMN     "boardColorId" INTEGER;

-- AlterTable
ALTER TABLE "BoardColor" DROP CONSTRAINT "BoardColor_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "BoardColor_pkey" PRIMARY KEY ("id");

-- AddForeignKey
ALTER TABLE "Board" ADD CONSTRAINT "Board_boardColorId_fkey" FOREIGN KEY ("boardColorId") REFERENCES "BoardColor"("id") ON DELETE SET NULL ON UPDATE CASCADE;
