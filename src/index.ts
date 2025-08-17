import express from "express";
import cors from "cors";
import "dotenv/config";

import { tournamentStore, prisma, userStore } from "./db/index.js";
import { verifyUserHandler } from "./controllers/varify.js";
import { teamRouter, tournamentRouter, userRouter } from "./routes/index.js";
import { handleDays, startServer } from "./utils/index.js";
import type { Tournament } from "./db/tournament.js";
import defaults from "./config/defaults.js";
import auth from "./middlewares/auth.js";
import validation from "./middlewares/validation.js";
import { tournamentSchema } from "./validation/tournament.js";

const handleTournament = async (tournament: Tournament) => {
    const winners = await userStore.getTournametWinners(tournament);
    if (typeof winners !== "string") {
        await tournamentStore.addWinners(tournament, winners);
        await tournamentStore.resetTournament(tournament);
        await userStore.resetDistinctions(tournament);
    }
};

const intervals: NodeJS.Timeout[] = [];
const main = async () => {
    // connect to database
    await prisma.$connect();
    console.log("✅ Database connected");

    // reset 3days tournament
    intervals.push(handleDays(() => handleTournament("3day"), 3));

    // reset 7days tournament
    intervals.push(handleDays(() => handleTournament("1week"), 7));

    // reset 14days tournament
    intervals.push(handleDays(() => handleTournament("2week"), 14));

    const app = express();

    // middleware
    app.use(cors());
    app.use(express.json());

    // routes
    app.get("/icons", (_, res) => res.status(200).json(defaults.userIcons));
    app.post("/verify", verifyUserHandler);

    app.use(
        "/tournament",
        auth,
        validation(tournamentSchema),
        tournamentRouter
    );
    app.use("/user", auth, userRouter);
    app.use("/team", auth, teamRouter);

    // server start
    startServer(app, defaults.port);
};

main().catch((e) => {
    intervals.forEach((interval) => clearInterval(interval));
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
});
