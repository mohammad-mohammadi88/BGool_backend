import type { MyRequestHandler } from "../types/requestHandler.js";
import { tournamentStore, userStore } from "../db/index.js";
import { defaults, tournamentInfo } from "../config/index.js";
import type { Tournament } from "../db/tournament.js";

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
    const tournamentEntryPrice =
        tournamentInfo.spacingMoney[tournamentName].entryPrice;
    if (req.user.money < tournamentEntryPrice)
        return res
            .status(400)
            .send(
                "This tournament is more expensive than your money. Please charge your wallet!"
            );

    const prevTournament = await tournamentStore.getTournament(tournamentName);
    if (typeof prevTournament === "string")
        return res.status(500).send(prevTournament);

    if (prevTournament[0].players.length === 0)
        await tournamentStore.startTournament(tournamentName);

    if (prevTournament[0].players.includes(id))
        return res.status(400).send("You are already in tournament");

    const tournament = await tournamentStore.addToTournament(
        tournamentName,
        id
    );
    if (typeof tournament === "string") return res.status(500).send(tournament);

    const tournament1 = await userStore.editUser(id, {
        tournamentId: defaults.tournaments[tournamentName],
        money: { decrement: tournamentEntryPrice },
    });
    if (typeof tournament1 === "string")
        return res.status(500).send(tournament1);

    const increment = await userStore.incrementCount(id, "tournamentCount");
    if (typeof increment === "string") return res.status(500).send(increment);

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
