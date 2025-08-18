import type { MyRequestHandler } from "../types/requestHandler.js";
import handleTournament from "../utils/handleTournament.js";
import type { Tournament } from "../db/tournament.js";
import { tournamentStore } from "../db/index.js";

const tournamentChecker: MyRequestHandler = async (_, __, next) => {
    try {
        const ended = await tournamentStore.findEndedTournaments();
        if (typeof ended !== "string")
            for (const t of ended) {
                const tournament = t.time as Tournament;
                await handleTournament(tournament);
            }

        next();
    } catch (err) {
        console.error("Error checking tournaments:", err);
        next();
    }
};

export default tournamentChecker;
