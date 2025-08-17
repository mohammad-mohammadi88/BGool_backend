import jwt from "jsonwebtoken";

import defaults from "../config/defaults.js";

const secret = defaults.jwtSecret;

const generate = (data: any): string =>
    jwt.sign(data, secret, { expiresIn: "2d" });

const verify = <T>(token: string): T | false => {
    try {
        return jwt.verify(token, secret) as T;
    } catch (err) {
        return false;
    }
};

export default {
    generate,
    verify,
};
