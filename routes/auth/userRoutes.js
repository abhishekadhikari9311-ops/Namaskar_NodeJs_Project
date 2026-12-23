const express=require("express")
const { getRegister, postRegister, getLogin, postLogin, getNavbar } = require("../../controllers/auth/userController")
const isAuthenticated = require("../../middlewares/isAuthenticated")
const router=express.Router()

router.route("/register").get(getRegister).post(postRegister)

router.route("/login").get(getLogin).post(isAuthenticated,postLogin)



module.exports=router