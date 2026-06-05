import express from "express"
import { userprotect } from "../middleware/user.middleware.js";
import { loginuser, logoutuser, registeruser, userexist, verifyuser } from "../controller/user.controller.js";

const router = express.Router();

router.post("/register", registeruser);
router.post("/login", loginuser);
router.get("/verify/:token",verifyuser);
router.get("/userexist", userprotect, userexist);
router.post("/logout", logoutuser);

export default router;