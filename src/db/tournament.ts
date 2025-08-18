import { errorHandler, toDay } from "../utils/index.js";
import defaults from "../config/defaults.js";
import prisma from "./prisma.js";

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
                        // @ts-ignore
                        endTime: null,
                    },
                }),
            "reseting tournament"
        );

    addWinners = async (tournament: Tournament, winners: { id: number }[]) =>
        await errorHandler(
            () =>
                prisma.tournament.update({
                    where: { id: tournaments[tournament] },
                    data: {
                        winners: {
                            connect: winners,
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

    startTournament = async (tournament: Tournament) =>
        await errorHandler(
            () =>
                prisma.tournament.update({
                    where: { id: defaults.tournaments[tournament] },
                    data: {
                        endTime: new Date(
                            Date.now() + toDay(Number(tournament.split("-")[0]))
                        ),
                    },
                }),
            "starting tournament"
        );

    findEndedTournaments = async () =>
        await errorHandler(
            () =>
                prisma.tournament.findMany({
                    where: {
                        // @ts-ignore
                        endTime: { not: null, lte: new Date() },
                    },
                }),
            "finding ended tournaments"
        );
}

export default new TournamentDB();
