import express from "express";
import cors from "cors";
import "dotenv/config";

import { teamRouter, tournamentRouter, userRouter } from "./routes/index.js";
import { tournamentSchema } from "./validation/tournament.js";
import { verifyUserHandler } from "./controllers/varify.js";
import { handleDays, startServer } from "./utils/index.js";
import handleTournament from "./utils/handleTournoment.js";
import { auth, validation } from "./middlewares/index.js";
import defaults from "./config/defaults.js";
import prisma from "./db/prisma.js";

const intervals: NodeJS.Timeout[] = [];
const main = async () => {
    // connect to database
    await prisma.$connect();
    console.log("✅ Database connected");

    // reset 3days tournament
    intervals.push(handleDays(() => handleTournament("3day"), 15));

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
