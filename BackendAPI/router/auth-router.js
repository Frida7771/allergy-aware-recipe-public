const express = require("express");
const authController = require("../controllers/auth-controller.js");

const router = express.Router();

router.route('/auth/login').post(authController.login);

module.exports = router;
