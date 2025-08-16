import express from "express";
import {
    createTeamHandler,
    getTeamHandler,
    updateTeamHandler,
} from "../controllers/team.js";

const router = express.Router();

router.get("/", getTeamHandler);
router.post("/", createTeamHandler);
router.patch("/", updateTeamHandler);

export default router;
