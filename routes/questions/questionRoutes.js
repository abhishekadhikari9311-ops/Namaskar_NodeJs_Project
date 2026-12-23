const express=require("express")
const { askQuestion, getAllQuestion, getQuestion } = require("../../controllers/questions/questionController")
const upload=require("../../middlewares/multer")
const isAuthenticated = require("../../middlewares/isAuthenticated")

const router=express.Router()


router.route("/question").get(getQuestion)

router.route("/askquestion/").post(isAuthenticated, upload.single("questionImage"),askQuestion)

router.route("/").get(getAllQuestion)


module.exports=router