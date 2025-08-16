import type { Prisma } from "../db/prisma.js";

export type AddTeamData = Prisma.XOR<
    Prisma.TeamCreateInput,
    Prisma.TeamUncheckedCreateInput
>;

export type UpdateTeamData = Prisma.XOR<
    Prisma.TeamUpdateInput,
    Prisma.TeamUncheckedUpdateInput
>;

export interface UpdateTeamBody {
    tactic?: string;
    players?: number[];
}
