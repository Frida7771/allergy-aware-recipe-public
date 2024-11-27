import express from "express";
import * as userController from "../controllers/user-controller.js";

const router = express.Router();

router.route('/').post(userController.createUser);
router.route('/:id').get(userController.getUser);
router.route('/:id').put(userController.updateUser);
router.route('/:id').delete(userController.deleteUser);
export default router;