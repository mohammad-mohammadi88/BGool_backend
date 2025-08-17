import { increaseFieldSchema, updateUserSchema } from "../validation/user.js";
import type { MyRequestHandler } from "../types/requestHandler.js";
import { validation } from "../middlewares/index.js";
import formatUser from "../utils/formatUser.js";
import { userStore } from "../db/index.js";
import type {
    FormatedUser,
    IncrementCountParams,
    UpdateUserBody,
} from "../types/user.js";
import { updateDistinctionSchema } from "../validation/tournament.js";

// get User Info
export const getUserHandler: MyRequestHandler = (req, res) =>
    res.status(200).json(req.user);

// edit User Info
const editUserCTRL: MyRequestHandler<
    null,
    FormatedUser,
    UpdateUserBody
> = async (req, res) => {
    const id = req.user.id;
    if (!req.body || Object.keys(req.body).length === 0)
        return res.status(400).send("please send fields to update");
    if (req.body.money && req.body?.money < 0)
        return res
            .status(400)
            .send("you cannot update money to an negative value");
    const user = await userStore.editUser(id, req.body);
    if (typeof user === "string") return res.status(500).send(user);
    res.status(200).json(formatUser(user));
};
export const editUserHandler: any[] = [
    validation(updateUserSchema),
    editUserCTRL,
];

// increase counts
const increaseFieldsCTRL: MyRequestHandler<
    null,
    FormatedUser,
    { field: IncrementCountParams }
> = async (req, res) => {
    const field = req.body.field;
    const id = req.user.id;
    const user = await userStore.incrementCount(id, field);
    if (typeof user === "string") return res.status(500).send(user);
    res.status(200).json(formatUser(user));
};
export const increaseFieldsHandler: any[] = [
    validation(increaseFieldSchema),
    increaseFieldsCTRL,
];

// update tournament desination
const updateDistinctionCTRL: MyRequestHandler = async (req, res) => {
    const id = req.user.id;
    const distinction = Number(req.body.distinction);
    const user = await userStore.editUser(id, { distinction });
    if (typeof user === "string") return res.status(500).send(user);
    res.status(200).json(user);
};
export const updateDistinctionHandler: any[] = [
    validation(updateDistinctionSchema),
    updateDistinctionCTRL,
];
