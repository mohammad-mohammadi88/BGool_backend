import "express";
import { NextFunction, Request, Response } from "express";
import { FormatedUser } from "./user.js";

declare module "express-serve-static-core" {
    interface Request {
        user: FormatedUser;
    }
}
export type MyRequestHandler<
    Params = any,
    ResBody = any,
    ReqBody = any,
    ReqQuery = any,
    Locals extends Record<string, any> = Record<string, any>
> = (
    req: Request<Params, string | ResBody, ReqBody, ReqQuery, Locals>,
    res: Response<string | ResBody>,
    next: NextFunction
) => any;
