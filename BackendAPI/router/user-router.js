const express = require("express");
const userController = require("../controllers/user-controller.js");

const router = express.Router();

router.route('/post/users').post(userController.createUser);
router.route('/get/users/:userId').get(userController.getUser);
router.route('/put/users/:userId').put(userController.updateUser);
router.route('/delete/users/:userId').delete(userController.deleteUser);

module.exports = router;
