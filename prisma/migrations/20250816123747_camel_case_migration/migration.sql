/*
  Warnings:

  - You are about to drop the column `Coin` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `FirstSpaceCount` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `Icon` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `SecondSpaceCount` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `ThirdSpaceCount` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `TournamentCount` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "Coin",
DROP COLUMN "FirstSpaceCount",
DROP COLUMN "Icon",
DROP COLUMN "SecondSpaceCount",
DROP COLUMN "ThirdSpaceCount",
DROP COLUMN "TournamentCount",
ADD COLUMN     "coin" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "firstSpaceCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "icon" TEXT NOT NULL DEFAULT 'football',
ADD COLUMN     "secondSpaceCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "thirdSpaceCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "tournamentCount" INTEGER NOT NULL DEFAULT 0;
