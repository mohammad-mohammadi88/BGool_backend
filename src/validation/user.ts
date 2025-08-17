import Joi from "joi";
import defaults from "../config/defaults.js";

export const registerSchema = Joi.object({
    name: Joi.string().required(),
    id: Joi.number().required(),
});

export const updateUserSchema = Joi.object({
    name: Joi.string().optional(),
    icon: Joi.string()
        .valid(...Object.keys(defaults.userIcons))
        .optional()
        .messages({
            "any.only": `icon can only be one of ${Object.keys(
                defaults.userIcons
            ).join(", ")}`,
        }),
    coin: Joi.number().min(1).optional(),
    money: Joi.number().min(1).optional(),
    distinction: Joi.number().min(0).optional(),
});

export const increaseFieldSchema = Joi.object({
    field: Joi.string()
        .valid(...defaults.increaseFields)
        .required()
        .messages({
            "any.only": `increase field can only be one of ${defaults.increaseFields.join(
                ", "
            )}`,
        }),
});
