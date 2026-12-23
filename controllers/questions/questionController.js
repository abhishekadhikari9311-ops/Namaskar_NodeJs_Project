const { db } = require("../../model/index")

const getQuestion=async(req,res)=>{
res.render("questions/question")
}

const askQuestion=async(req,res)=>{

try {
    const {question}=req.body

    console.log(req.file,"req:---");

    const pathName=req.file.filename
    // console.log(pathName,"path");
    

    if (!question) {
        res.status(400).json({
            msg:"please write the proper question...?"
        })
    }

await db.question.create({
    questionName:question,
    questionImage:pathName
})

res.redirect("/")
} catch (error) {
    console.log(error,"error in asking question:---->");
    
}
  
}

const getAllQuestion=async(req,res)=>{
const questions=await db.question.findAll()
console.log(questions,"hi");

  

res.render("questions/home",{questions})

}

module.exports={
    askQuestion,getAllQuestion,getQuestion
}