const express = require("express");
const userController = require("../controllers/user-controller.js");

const router = express.Router();

// router.route('/users').post(userController.createUser);
router.route('/users/:userId').get(userController.getUser);
// router.route('/users/:userId').put(userController.updateUser);
// router.route('/users/:userId').delete(userController.deleteUser);

module.exports = router;
