import express from "express";
import { me } from "../controller/user.controller.js";
import authMiddleWare from "../middileware/auth.middleware.js";
const router = express.Router();

router.get("/me",authMiddleWare,me);

export default router; 
