const express=require("express")
const { getRegister, postRegister, getLogin, postLogin,  getLogout, postLogout } = require("../../controllers/auth/userController")
const isAuthenticated = require("../../middlewares/isAuthenticated")
const router=express.Router()

router.route("/register").get(getRegister).post(postRegister)

router.route("/login").get(getLogin).post(postLogin)

router.route("/logout").get(isAuthenticated,getLogout).post(isAuthenticated,postLogout)

module.exports=router