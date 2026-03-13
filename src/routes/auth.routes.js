const express = require("express");
const authController = require("../controller/auth.controller");

const authrouter = express.Router();

/**
 * @route POST api/auth/register
 * @discription register new user
 * @access public
 */

authrouter.post("/register", authController.registerUserController);

/**
 * @route POST api/auth/Login
 * @discription login user with email and password
 * @access public
 */

authrouter.post("/login", authController.loginUserController);

/**
 * @route GET api/auth/logout
 * @discription Clear token from user cookie and add the token in blacklist
 * @access public
 */

authrouter.get("/logout", authController.logoutUserController);

module.exports = authrouter;
