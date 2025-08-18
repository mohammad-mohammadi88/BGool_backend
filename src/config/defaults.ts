const increaseFields = [
    "tournamentCount",
    "firstSpaceCount",
    "secondSpaceCount",
    "thirdSpaceCount",
] as const;

const tournaments = {
    "3-day": 0,
    "7-day": 1,
    "14-day": 2,
};

const defaults = {
    jwtSecret: process.env.JWT_PRIVATE!,
    port: Number(process.env.PORT ?? 1000),
    userIcons: {
        football:
            "https://png.pngtree.com/png-clipart/20190705/original/pngtree-vector-football-icon-png-image_4184065.jpg",
        user: "https://png.pngtree.com/png-clipart/20240107/original/pngtree-user-icon-in-hand-drawn-style-vector-png-image_14047064.png",
    },
    increaseFields,
    botToken: process.env.BOT_TOKEN!,
    tournaments,
};
export default defaults;
