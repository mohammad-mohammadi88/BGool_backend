import { tournamentSchema } from "../validation/tournament.js";
import type { MyRequestHandler } from "../types/requestHandler.js";
import { tournamentStore, userStore } from "../db/index.js";
import validation from "../middlewares/validation.js";
import type { Tournament } from "../db/tournament.js";
import defaults from "../config/defaults.js";

interface RequestBody {
    tournament: Tournament;
}
// add to tournament
export const addToTournamentHandler: MyRequestHandler<
    null,
    any,
    RequestBody
> = async (req, res) => {
    const id = req.user.id;
    const tournamentName: Tournament = req.body.tournament;
    const tournament = await tournamentStore.addToTournament(
        tournamentName,
        id
    );
    if (typeof tournament === "string") return res.status(500).send(tournament);

    const tournament1 = await userStore.editUser(id, {
        tournamentId: defaults.tournaments[tournamentName],
    });
    if (typeof tournament1 === "string")
        return res.status(500).send(tournament1);

    res.status(201).send(`you are now on ${tournamentName} tournament`);
};

// get tournament
export const getTournamentHandler: MyRequestHandler<
    null,
    any,
    RequestBody
> = async (req, res) => {
    const tournamentName = req.body.tournament;
    const tournament = await tournamentStore.getTournament(tournamentName);
    if (typeof tournament === "string") return res.status(500).send(tournament);
    res.status(200).json(tournament);
};
