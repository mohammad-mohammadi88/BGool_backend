import { telegramVerify, validation } from "../middlewares/index.js";
import type { MyRequestHandler } from "../types/requestHandler.js";
import { telegramVerifySchema } from "../validation/auth.js";
import type { TelegramData } from "../types/globals.js";
import type { AddUserData } from "../types/user.js";
import { userStore } from "../db/index.js";
import jwt from "../utils/jwt.js";

// verify user
const verifyUserCTRL: MyRequestHandler<
    null,
    { token: string },
    TelegramData
> = async (req, res) => {
    const userId = Number(req.body.id);

    // check existence
    const existingUser = await userStore.getUserWithId(userId);
    if (typeof existingUser === "string")
        return res.status(500).send(existingUser);

    // send existing user token
    if (existingUser)
        return res.status(200).json({ token: jwt.generate(existingUser) });

    // generate new user
    const newUser: AddUserData = {
        id: userId,
        name: req.body.first_name,
    };

    const user = await userStore.addUser(newUser);
    if (typeof user === "string") return res.status(500).send(user);

    // send new user token
    res.status(201).json({ token: jwt.generate(user) });
};
export const verifyUserHandler: any[] = [
    validation(telegramVerifySchema),
    // telegramVerify,
    verifyUserCTRL,
];
