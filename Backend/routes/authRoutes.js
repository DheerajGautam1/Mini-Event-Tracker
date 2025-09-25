import express from "express";
import { getMyProfile, loginUser, logoutUser, registerUser } from "../controller/authController.js";
import { isAuthenticated } from "../midleware/authMidleware.js";


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", isAuthenticated, logoutUser);
router.get("/me", isAuthenticated, getMyProfile);

export default router;