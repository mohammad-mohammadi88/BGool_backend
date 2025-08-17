import Joi from "joi";

export const telegramVerifySchema = Joi.object({
    id: Joi.number().required(),
    first_name: Joi.string().required(),
    hash: Joi.string().required(),
}).unknown(true);
