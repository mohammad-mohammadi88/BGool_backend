import express from "express";

import {
    editUserHandler,
    getUserHandler,
    increaseFieldsHandler,
} from "../controllers/user.js";

const router = express.Router();

router.get("/", getUserHandler);
router.patch("/edit", editUserHandler);
router.patch("/increment", increaseFieldsHandler);

export default router;
