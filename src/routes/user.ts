import express from "express";

import { editUserHandler, getUserHandler } from "../controllers/user.js";

const router = express.Router();

router.get("/", getUserHandler);
router.patch("/", editUserHandler);

export default router;
