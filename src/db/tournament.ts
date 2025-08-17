import defaults from "../config/defaults.js";
import errorHandler from "../utils/errorHandler.js";
import prisma, { User } from "./prisma.js";

const tournaments = defaults.tournaments;
export type Tournament = keyof typeof tournaments;
class TournamentDB {
    tournaments: Record<Tournament, number> = tournaments;

    addToTournament = async (tournament: Tournament, userId: number) =>
        await errorHandler(
            () =>
                prisma.tournament.update({
                    where: { id: tournaments[tournament] },
                    data: {
                        players: { push: userId },
                    },
                }),
            "adding new player"
        );

    resetTournament = async (tournament: Tournament) =>
        await errorHandler(
            () =>
                prisma.tournament.update({
                    where: { id: tournaments[tournament] },
                    data: {
                        players: [],
                    },
                }),
            "reseting tournament"
        );

    addWinners = async (tournament: Tournament, winners: User[]) =>
        await errorHandler(
            () =>
                prisma.tournament.update({
                    where: { id: tournaments[tournament] },
                    data: {
                        winners: {
                            createMany: {
                                data: winners,
                            },
                        },
                    },
                }),
            "setting winners"
        );

    getWinners = async (tournament: Tournament) =>
        await errorHandler(
            () =>
                prisma.tournament.findMany({
                    where: { id: tournaments[tournament] },
                    take: 5,
                    select: {
                        winners: true,
                    },
                }),
            "getting winners"
        );
    getTournament = async (tournament: Tournament) =>
        await errorHandler(
            () =>
                prisma.tournament.findMany({
                    where: { id: tournaments[tournament] },
                }),
            "getting tournament"
        );
}

export default new TournamentDB();
