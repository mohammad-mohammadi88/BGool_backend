import type { MyRequestHandler } from "../types/requestHandler.js";
import { auth, validation } from "../middlewares/index.js";
import formatUser from "../utils/formatUser.js";
import { userStore } from "../db/index.js";
import {
    increaseFieldSchema,
    registerSchema,
    updateUserSchema,
} from "../validation/user.js";
import type {
    AddUserData,
    FormatedUser,
    IncrementCountParams,
    RegisterUserBody,
    UpdateUserBody,
} from "../types/user.js";

// register user
const registerUserCTRL: MyRequestHandler<
    null,
    FormatedUser,
    RegisterUserBody
> = async (req, res) => {
    const userId = Number(req.body.id);
    if (isNaN(userId))
        return res.status(400).send("Please send a number as userId");

    const existingUser = await userStore.getUserWithId(userId);
    if (existingUser) return res.status(409).send("This user already exists");

    const newUser: AddUserData = {
        id: userId,
        name: req.body.name,
    };

    const user = await userStore.addUser(newUser);
    if (typeof user === "string") return res.status(500).send(user);
    res.status(201).json(formatUser(user));
};
export const registerUserHandler: any[] = [
    validation(registerSchema),
    registerUserCTRL,
];

// get User Info
const getUserCTRL: MyRequestHandler = (req, res) =>
    res.status(200).json(req.user);
export const getUserHandler: any[] = [auth, getUserCTRL];

// edit User Info
const editUserCTRL: MyRequestHandler<
    null,
    FormatedUser,
    UpdateUserBody
> = async (req, res) => {
    const id = req.user.id;
    if (!req.body || Object.keys(req.body).length === 0)
        return res.status(400).send("please send fields to update");
    const user = await userStore.editUser(id, req.body);
    if (typeof user === "string") return res.status(500).send(user);
    res.status(200).json(formatUser(user));
};
export const editUserHandler: any[] = [
    auth,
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
    auth,
    validation(increaseFieldSchema),
    increaseFieldsCTRL,
];
