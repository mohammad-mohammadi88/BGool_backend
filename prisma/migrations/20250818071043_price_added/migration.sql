-- AlterTable
ALTER TABLE "public"."Tournament" ADD COLUMN     "entryPrice" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "firstSpacePrice" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "secondSpacePrice" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "thirdSpacePrice" INTEGER NOT NULL DEFAULT 0;
