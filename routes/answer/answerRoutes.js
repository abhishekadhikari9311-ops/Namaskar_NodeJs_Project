const express=require("express")
const { getAnswer, postAnswer, postEditAnswer, getEditAnswer, getAllAnswers, createAnswer, deleteAnswer } = require("../../controllers/answers/answerController")
const isAuthenticated = require("../../middlewares/isAuthenticated")
const router=express.Router()

router.route("/answer/:id").get(isAuthenticated,getAnswer)
router.route("/answers").post(isAuthenticated,postAnswer)
router.route("/editanswers/:id").get(isAuthenticated,getEditAnswer)
router.route("/editanswers/:id").post(isAuthenticated,postEditAnswer)
router.route("/answersAll").get(isAuthenticated,getAllAnswers)
router.route("/createAnswer").get(isAuthenticated,createAnswer)

// delete

router.route("/answers/delete/:id").post(isAuthenticated,deleteAnswer)

module.exports=router