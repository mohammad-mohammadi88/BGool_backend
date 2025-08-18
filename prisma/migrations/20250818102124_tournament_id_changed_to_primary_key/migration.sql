-- AlterTable
CREATE SEQUENCE "public".tournament_id_seq;
ALTER TABLE "public"."Tournament" ALTER COLUMN "id" SET DEFAULT nextval('"public".tournament_id_seq'),
ADD CONSTRAINT "Tournament_pkey" PRIMARY KEY ("id");
ALTER SEQUENCE "public".tournament_id_seq OWNED BY "public"."Tournament"."id";

-- DropIndex
DROP INDEX "public"."Tournament_id_key";
