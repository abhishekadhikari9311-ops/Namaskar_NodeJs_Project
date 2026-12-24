
const { db } = require("../../model/index")

const getQuestion=async(req,res)=>{
res.render("questions/question")
}

const askQuestion=async(req,res)=>{

try {
    const userId=req.user
    const {question}=req.body

    console.log(req.file,"req:---");

    const pathName=req.file.filename
    // console.log(pathName,"path");
    

    if (!question) {
     return   res.status(400).json({
            msg:"please write the proper question...?"
        })
    }

await db.question.create({
    questionName:question,
    questionImage:pathName,
    userId
})

res.redirect("/")
} catch (error) {
    console.log(error,"error in asking question:---->");
    
}
  
}

const getAllQuestion=async(req,res)=>{
const questions=await db.question.findAll({
    include:[{
       model:db.user,

    }]
})
// console.log(questions,"hi");
  
res.render("questions/home",{questions})
}

const getSingleQuestion=async(req,res)=>{
const quesId=req.params.id

const question=await db.question.findByPk(quesId)

    res.render("questions/single-question",{question})
}

module.exports={
    askQuestion,getAllQuestion,getQuestion,getSingleQuestion
}