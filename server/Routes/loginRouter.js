import express from "express";

import { protect } from "../middleware/auth.js";

import {
    login,
    session
} from "../Controllers/AuthController.js";

const loginRouter = express.Router();

// Login does NOT require authentication
loginRouter.post("/login", login);

// Session requires authentication
loginRouter.get("/session", protect, session);

export default loginRouter;