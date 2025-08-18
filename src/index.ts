import express from "express";
import cors from "cors";
import "dotenv/config";

import { teamRouter, tournamentRouter, userRouter } from "./routes/index.js";
import { auth, tournamentChecker, validation } from "./middlewares/index.js";
import { tournamentSchema } from "./validation/tournament.js";
import { verifyUserHandler } from "./controllers/varify.js";
import defaults from "./config/defaults.js";
import startServer from "./utils/server.js";
import prisma from "./db/prisma.js";

const main = async () => {
    // connect to database
    await prisma.$connect();
    console.log("✅ Database connected");

    const app = express();

    // middleware
    app.use(cors());
    app.use(express.json());
    app.use(tournamentChecker);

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
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
});
