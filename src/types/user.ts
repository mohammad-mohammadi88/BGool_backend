import defaults from "../config/defaults.js";
import type { Prisma, User } from "../db/prisma.js";

export type IncrementCountParams = (typeof defaults.increaseFields)[number];

export type IconType = keyof typeof defaults.userIcons;

export interface AddUserData {
    name: string;
    id: number;
}
export type EditUserData = Prisma.XOR<
    Prisma.UserUpdateInput,
    Prisma.UserUncheckedUpdateInput
>;

export interface RegisterUserBody {
    name: string;
    id: number;
}

export interface UpdateUserBody {
    name?: string;
    coin?: number;
    icon?: IconType;
    money?: number;
    distinction?: number;
}

export type FormatedUser = Omit<User, "icon"> & {
    icon: {
        name: string;
        url: string;
    };
};
