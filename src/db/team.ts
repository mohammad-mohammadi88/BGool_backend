import type { AddTeamData, UpdateTeamData } from "../types/team.js";
import errorHandler from "../utils/errorHandler.js";
import prisma from "./prisma.js";

class TeamDB {
    addTeam = async (data: AddTeamData) =>
        await errorHandler(
            () => prisma.team.create({ data }),
            "creating new team"
        );

    editTeam = async (userId: number, data: UpdateTeamData) =>
        await errorHandler(
            () => prisma.team.update({ where: { userId }, data }),
            "updating team"
        );

    getTeam = async (userId: number) =>
        await errorHandler(
            () => prisma.team.findUnique({ where: { userId } }),
            "getting team"
        );
}

export default new TeamDB();
