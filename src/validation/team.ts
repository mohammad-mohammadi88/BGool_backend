import Joi from "joi";

export const updateTeamSchema = Joi.object({
    tactic: Joi.string().optional(),
    players: Joi.array().items(Joi.number()).optional(),
});
