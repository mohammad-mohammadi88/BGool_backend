-- DropForeignKey
ALTER TABLE "public"."User" DROP CONSTRAINT "User_id_fkey";

-- AddForeignKey
ALTER TABLE "public"."Team" ADD CONSTRAINT "Team_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
