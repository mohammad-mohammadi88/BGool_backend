import type { MyRequestHandler } from "../types/requestHandler.js";
import { userStore } from "../db/index.js";
import formatUser from "../utils/formatUser.js";

const auth: MyRequestHandler = async (req, res, next) => {
    let userId: string | number | undefined = req.header("userId");
    if (!userId)
        return res.status(401).send("Access denied. No userId provided.");

    userId = Number(userId);
    if (isNaN(userId))
        return res.status(400).send("Please send a number as userid");

    const result = await userStore.getUserWithId(userId);
    if (!result)
        return res.status(404).send(`There is no user with id #${userId}`);
    if (typeof result === "string") return res.status(500).send(result);
    req.user = formatUser(result);
    next();
};

export default auth;
