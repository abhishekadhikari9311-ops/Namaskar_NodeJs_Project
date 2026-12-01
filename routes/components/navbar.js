const express=require("express")
const router=express.Router()

const getNavbar=require("../../controllers/components/navbar")

router.route("/navbar").get(getNavbar)

module.exports=router