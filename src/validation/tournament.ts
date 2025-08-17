import Joi from "joi";
import defaults from "../config/defaults.js";

export const tournamentSchema = Joi.object({
    tournament: Joi.string()
        .required()
        .valid(...Object.keys(defaults.tournaments))
        .messages({
            "any.only": `tournament field can only be one of ${Object.keys(
                defaults.tournaments
            ).join(", ")}`,
        }),
});
export const updateDistinctionSchema = Joi.object({
    distinction: Joi.number().required(),
});
