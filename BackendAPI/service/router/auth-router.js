import express from "express";
import * as userController from "../controllers/user-controller.js";

const router = express.Router();

router.post('/login', userController.checkUser);


// router.get('/auth/logout', authController.loginRequired, (req, res, next) => {
//   req.logout();
// });
// router.put('/auth/reset-password', authController.loginRequired, (req, res, next) => {
    
// });

export default router;
