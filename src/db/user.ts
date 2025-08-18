import errorHandler from "../utils/errorHandler.js";
import prisma from "./prisma.js";
import type {
    AddUserData,
    EditUserData,
    IncrementCountParams,
} from "../types/user.js";
import { Tournament } from "./tournament.js";
import defaults from "../config/defaults.js";

class UserDB {
    getUserWithId = async (id: number) =>
        await errorHandler(
            () =>
                prisma.user.findUnique({
                    where: {
                        id,
                    },
                }),
            "getting user"
        );

    incrementCount = async (id: number, parament: IncrementCountParams) =>
        await errorHandler(
            () =>
                prisma.user.update({
                    where: { id },
                    data: {
                        [parament]: {
                            increment: 1,
                        },
                    },
                }),
            `increasing ${parament}`
        );

    addUser = async (data: AddUserData) =>
        await errorHandler(() => prisma.user.create({ data }), "creating user");

    editUser = async (
        id: number,
        data: EditUserData,
        action: string = "updating user"
    ) =>
        await errorHandler(
            () =>
                prisma.user.update({
                    where: { id },
                    data,
                }),
            action
        );

    resetDistinctions = async (tournament: Tournament) =>
        await errorHandler(
            () =>
                prisma.user.updateMany({
                    data: {
                        distinction: 0,
                    },
                    where: {
                        tournamentId: defaults.tournaments[tournament],
                    },
                }),
            "reseting distinctions"
        );

    getTournametWinners = async (tournament: Tournament) =>
        await errorHandler(
            () =>
                prisma.user.findMany({
                    where: { tournamentId: defaults.tournaments[tournament] },
                    orderBy: { distinction: "desc" },
                    take: 5,
                }),
            "getting winners"
        );

    resetTournamentId = async (tournament: Tournament) =>
        await errorHandler(
            () =>
                prisma.user.updateMany({
                    data: {
                        tournamentId: null,
                    },
                    where: {
                        tournamentId: defaults.tournaments[tournament],
                    },
                }),
            "reseting tournament ids"
        );
}
export default new UserDB();
