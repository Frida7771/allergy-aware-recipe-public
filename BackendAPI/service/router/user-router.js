import express from "express";
import * as userController from "../controllers/user-controller.js";

const router = express.Router();

router.route('/').post(userController.createUser);
router.route('/:_id').get(userController.getUser);
router.route('/:_id').put(userController.updateUser);
router.route('/:_id').delete(userController.deleteUser);
export default router;