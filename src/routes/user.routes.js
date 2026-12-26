import express from "express";
import { allUser, changePassController, me } from "../controller/user.controller.js";
import authMiddleWare from "../middileware/auth.middleware.js";
const router = express.Router();

router.get("/me",authMiddleWare,me);

router.get("/",authMiddleWare,allUser);

router.post("/changePass",authMiddleWare,changePassController);

export default router; 
