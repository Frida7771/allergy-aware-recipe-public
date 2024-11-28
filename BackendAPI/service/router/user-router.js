import express from "express";
import * as userController from "../controllers/user-controller.js";
import * as authController from "../controllers/auth-controller.js";

const router = express.Router();

router.post('/', userController.createUser);
router.get('/:id',authController.isLogin, userController.getUser);
router.put('/:id',authController.isLogin, userController.updateUser);
router.delete('/:id',authController.isLogin, userController.deleteUser);
export default router;