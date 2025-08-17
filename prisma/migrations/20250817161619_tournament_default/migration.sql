/*
  Warnings:

  - Made the column `distinction` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "distinction" SET NOT NULL,
ALTER COLUMN "distinction" SET DEFAULT 0;
