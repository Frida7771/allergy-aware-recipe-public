import express from "express";
import * as authController from "../controllers/auth-controller.js";

const router = express.Router();

router.post('/auth/login', authController.login);

router.get('/auth/logout', authController.loginRequired, (req, res, next) => {
  req.logout();
});
router.put('/auth/reset-password', authController.loginRequired, (req, res, next) => {
    
});

export default router;
