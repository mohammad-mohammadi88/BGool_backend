import express from "express";
import cors from "cors";
import "dotenv/config";

import { teamRouter, userRouter } from "./routes/index.js";
import startServer from "./utils/server.js";
import defaults from "./config/defaults.js";
import prisma from "./db/prisma.js";

const main = async () => {
    // connect to database
    await prisma.$connect();
    console.log("✅ Database connected");

    const app = express();

    // middleware
    app.use(cors());
    app.use(express.json());

    // routes
    app.get("/icons", (_, res) => res.status(200).json(defaults.userIcons));
    app.use("/user", userRouter);
    app.use("/team", teamRouter);

    // server start
    startServer(app, defaults.port);
};

main().catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
});
