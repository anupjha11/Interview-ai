const {Router} = require("express");
const authController = require("../controllers/auth.controller")
const authRouter = Router()
const authMiddleware = require("../middlewares/auth.middleware")

/**
 * @route POST - /api/auth/register
 * @description register a new user
 * @access public
 */
authRouter.post("/register",authController.registerUserController)

/**
 * @route POST - /api/auth/login
 * @description login a user
 * @access public
 */
authRouter.post("/login",authController.loginUserController)

/**
 * @route GET - /api/auth/logout
 * @description logout a user and add token to blacklist
 * @access public
 */
authRouter.get("/logout",authController.logoutUserController)

/**
 * @route GET - /api/auth/get-me
 * @description get info of login user
 * @access private
 */
authRouter.get("/get-me",authMiddleware.authUser,authController.getMeUserController)

module.exports = authRouter