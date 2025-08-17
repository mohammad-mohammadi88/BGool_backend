export default {
    jwtSecret: process.env.JWT_PRIVATE!,
    port: Number(process.env.PORT ?? 1000),
    userIcons: {
        football:
            "https://png.pngtree.com/png-clipart/20190705/original/pngtree-vector-football-icon-png-image_4184065.jpg",
        user: "https://png.pngtree.com/png-clipart/20240107/original/pngtree-user-icon-in-hand-drawn-style-vector-png-image_14047064.png",
    },
    increaseFields: [
        "tournamentCount",
        "firstSpaceCount",
        "secondSpaceCount",
        "thirdSpaceCount",
    ] as const,
    botToken: process.env.BOT_TOKEN!,
    tournaments: {
        "3day": 0,
        "1week": 1,
        "2week": 2,
    },
};
