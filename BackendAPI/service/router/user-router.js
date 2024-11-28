import express from "express";
import * as userController from "../controllers/user-controller.js";
import * as authController from "../controllers/auth-controller.js";

const router = express.Router();

router.post('/', userController.createUser);
router.get('/:id', userController.getUser);
router.put('/:id',userController.updateUser);
router.delete('/:id', userController.deleteUser);
export default router;