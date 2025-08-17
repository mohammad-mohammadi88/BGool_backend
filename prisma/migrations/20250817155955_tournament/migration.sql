-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "distinction" INTEGER,
ADD COLUMN     "tournamentId" INTEGER;

-- CreateTable
CREATE TABLE "public"."Tournament" (
    "id" INTEGER NOT NULL,
    "players" INTEGER[]
);

-- CreateIndex
CREATE UNIQUE INDEX "Tournament_id_key" ON "public"."Tournament"("id");

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_tournamentId_fkey" FOREIGN KEY ("tournamentId") REFERENCES "public"."Tournament"("id") ON DELETE SET NULL ON UPDATE CASCADE;
