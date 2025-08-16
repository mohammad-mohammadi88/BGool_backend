import type { FormatedUser, IconType } from "../types/user.js";
import defaults from "../config/defaults.js";
import type { User } from "../db/prisma.js";

export default ({ icon: name, ...user }: User): FormatedUser => ({
    ...user,
    icon: {
        name,
        url: defaults.userIcons[name as IconType],
    },
});
