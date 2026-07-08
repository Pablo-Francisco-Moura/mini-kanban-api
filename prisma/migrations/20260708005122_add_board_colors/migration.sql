-- AlterTable
ALTER TABLE "Board" ADD COLUMN     "boardColorId" TEXT;

-- CreateTable
CREATE TABLE "BoardColor" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "hex" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BoardColor_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Board" ADD CONSTRAINT "Board_boardColorId_fkey" FOREIGN KEY ("boardColorId") REFERENCES "BoardColor"("id") ON DELETE SET NULL ON UPDATE CASCADE;
