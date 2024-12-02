import express from "express";
import * as authController from "../controllers/auth-controller.js";

const router = express.Router();

router.post('/login',authController.checkUser);
router.post('/', authController.googleLoginVerify);

export default router;
