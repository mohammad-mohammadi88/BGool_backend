import prisma from "../db/prisma.js";
import defaults from "./defaults.js";

type Tournament = keyof typeof defaults.tournaments;
export interface TournamentPrice {
    entryPrice: string;
    firstSpacePrice: string;
    secondSpacePrice: string;
    thirdSpacePrice: string;
}

const spacingMoney = {} as Record<
    Tournament,
    Record<keyof TournamentPrice, number>
>;
await prisma.tournament
    .findMany({
        select: {
            entryPrice: true,
            firstSpacePrice: true,
            secondSpacePrice: true,
            thirdSpacePrice: true,
            time: true,
        },
    })
    .then((res) => {
        res.map((r) => {
            spacingMoney[r.time as Tournament] = {
                entryPrice: r.entryPrice,
                firstSpacePrice: r.firstSpacePrice,
                secondSpacePrice: r.secondSpacePrice,
                thirdSpacePrice: r.thirdSpacePrice,
            };
        });
    });

export default {
    spacingMoney,
};
