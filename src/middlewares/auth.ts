import type { MyRequestHandler } from "../types/requestHandler.js";
import type { TelegramData } from "../types/globals.js";
import { formatUser, jwt } from "../utils/index.js";
import { userStore } from "../db/index.js";

const auth: MyRequestHandler = async (req, res, next) => {
    const token = req.header("varify-token");
    if (!token)
        return res.status(401).send("Access denied. No token provided.");
    if (typeof token !== "string")
        return res.status(400).send("please send a real token");

    const payload = jwt.verify<TelegramData>(token);
    if (payload === false)
        return res.status(401).send("Access denied. Invalid token!");

    const result = await userStore.getUserWithId(payload.id);
    if (!result)
        return res.status(404).send(`There is no user with id #${payload.id}`);
    if (typeof result === "string") return res.status(500).send(result);

    req.user = formatUser(result);
    next();
};

export default auth;
