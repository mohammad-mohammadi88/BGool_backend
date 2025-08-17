import crypto from "crypto";

import type { TelegramData } from "../types/globals.js";
import defaults from "../config/defaults.js";

type Keys = keyof TelegramData;

export default (data: TelegramData): boolean => {
    const hash = data.hash;
    const secret = crypto
        .createHash("sha256")
        .update(defaults.botToken)
        .digest();

    const checkString = Object.keys(data)
        .filter((k) => k !== "hash")
        .sort()
        .map((key) => `${key}=${data[key as Keys]}`)
        .join("\n");

    const hmac = crypto
        .createHmac("sha256", secret)
        .update(checkString)
        .digest("hex");

    return hash === hmac;
};
