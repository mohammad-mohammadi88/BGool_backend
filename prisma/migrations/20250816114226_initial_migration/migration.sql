-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "Coin" INTEGER NOT NULL,
    "Icon" TEXT NOT NULL,
    "TournamentCount" INTEGER NOT NULL,
    "FirstSpaceCount" INTEGER NOT NULL,
    "SecondSpaceCount" INTEGER NOT NULL,
    "ThirdSpaceCount" INTEGER NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Team" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "tactic" TEXT NOT NULL,
    "players" INTEGER[],

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Team_userId_key" ON "public"."Team"("userId");

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_id_fkey" FOREIGN KEY ("id") REFERENCES "public"."Team"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;
