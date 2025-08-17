import type { MyRequestHandler } from "../types/requestHandler.js";
import verifyTelegramData from "../utils/verifyTelegramData.js";
import type { TelegramData } from "../types/globals.js";

const telegramVerify: MyRequestHandler<null, any, TelegramData> = (
    req,
    res,
    next
) =>
    !verifyTelegramData(req.body)
        ? res.status(401).send("Invalid data")
        : next();

export default telegramVerify;
