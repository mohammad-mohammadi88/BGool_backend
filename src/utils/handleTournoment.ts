import { tournamentStore, userStore } from "../db/index.js";
import type { IncrementCountParams } from "../types/user.js";
import type { Tournament } from "../db/tournament.js";
import tournamentInfo, {
    type TournamentPrice,
} from "../config/tournamentInfo.js";

const handleTournament = async (tournament: Tournament) => {
    const winners = await userStore.getTournametWinners(tournament);
    if (typeof winners === "string") return;
    if (winners.length === 0) return;

    const handleWinners = async () => {
        winners.forEach(async (winner, index) => {
            if (index > 2) return;
            const id = winner.id;
            const space: IncrementCountParams =
                index === 0
                    ? "firstSpaceCount"
                    : index === 1
                    ? "secondSpaceCount"
                    : "thirdSpaceCount";

            const price: keyof TournamentPrice =
                index === 0
                    ? "firstSpacePrice"
                    : index === 1
                    ? "secondSpacePrice"
                    : "thirdSpacePrice";
            await userStore.incrementCount(id, space);
            await userStore.editUser(id, {
                money: {
                    increment: tournamentInfo.spacingMoney[tournament][price],
                },
            });
        });
    };

    await handleWinners();
    await tournamentStore.addWinners(
        tournament,
        winners.map(({ id }) => ({
            id,
        }))
    );
    await tournamentStore.resetTournament(tournament);
    await userStore.resetTournamentId(tournament);
    await userStore.resetDistinctions(tournament);
};

export default handleTournament;
