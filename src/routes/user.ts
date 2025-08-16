import express from "express";

import {
    editUserHandler,
    getUserHandler,
    increaseFieldsHandler,
    registerUserHandler,
} from "../controllers/user.js";

const router = express.Router();

router.post("/register", registerUserHandler);
router.get("/", getUserHandler);
router.patch("/edit", editUserHandler);
router.patch("/increment", increaseFieldsHandler);

export default router;
