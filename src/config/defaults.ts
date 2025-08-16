export default {
    jwtSecret: process.env.JWT_PRIVATE,
    port: Number(process.env.PORT),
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
};
