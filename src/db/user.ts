import errorHandler from "../utils/errorHandler.js";
import prisma from "./prisma.js";
import type {
    AddUserData,
    EditUserData,
    IncrementCountParams,
} from "../types/user.js";

class UserDB {
    getUserWithId = async (id: number) =>
        await errorHandler(
            () =>
                prisma.user.findUnique({
                    where: {
                        id,
                    },
                }),
            "getting user"
        );

    incrementCount = async (id: number, parament: IncrementCountParams) =>
        await errorHandler(
            () =>
                prisma.user.update({
                    where: { id },
                    data: {
                        [parament]: {
                            increment: 1,
                        },
                    },
                }),
            `increasing ${parament}`
        );

    addUser = async (data: AddUserData) =>
        await errorHandler(() => prisma.user.create({ data }), "creating user");

    editUser = async (
        id: number,
        data: EditUserData,
        action: string = "updating user"
    ) =>
        await errorHandler(
            () =>
                prisma.user.update({
                    where: { id },
                    data,
                }),
            action
        );
}
export default new UserDB();
