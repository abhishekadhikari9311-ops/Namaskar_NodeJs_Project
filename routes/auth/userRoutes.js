const express=require("express")
const { getRegister, postRegister, getLogin, postLogin,  getLogout, postLogout, getForgotPassword, postForgotPassword, otpVerify, postOtpVerify, getResetPassword, postResetPassword } = require("../../controllers/auth/userController")
const isAuthenticated = require("../../middlewares/isAuthenticated")
const router=express.Router()

router.route("/register").get(getRegister).post(postRegister)

router.route("/login").get(getLogin).post(postLogin)

router.route("/logout").get(isAuthenticated,getLogout).post(isAuthenticated,postLogout)

// forgot password

router.route("/forgot-password").get(getForgotPassword).post(postForgotPassword)

router.route("/otpVerify").get(otpVerify)
router.route("/otpVerify").post(postOtpVerify)

router.route("/reset-password").get(getResetPassword).post(postResetPassword)

module.exports=router