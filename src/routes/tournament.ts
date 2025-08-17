import express from "express";
import {
    addToTournamentHandler,
    getTournamentHandler,
} from "../controllers/tournament.js";

const router = express.Router();

router.get("/", getTournamentHandler);
router.post("/", addToTournamentHandler);

export default router;
