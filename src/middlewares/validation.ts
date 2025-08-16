import type { Schema } from "joi";

import type { MyRequestHandler } from "../types/requestHandler.js";

const validation =
    (schema: Schema): MyRequestHandler =>
    (req, res, next) => {
        const result = schema.validate(req.body ?? {});
        if (result.error)
            return res.status(400).send({
                error: result?.error?.details?.map((e: any) => e.message),
            });

        next();
    };
export default validation;
