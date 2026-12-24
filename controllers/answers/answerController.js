const { db } = require("../../model")

async function createAnswer(req,res) {
    res.render("answer/createAnswer")
}

async function getAnswer(req,res) {
 const quesId=req.params.id

const questions=await db.question.findByPk(quesId)
    res.render("answer/answer",{questions})
}

async function postAnswer(req,res) {
try {
   const {answerText}=req.body
console.log(answerText);


await db.answer.create({
    answerText,
})
res.send("answer created success!") 
} catch (error) {
    console.log("server err occured:---",error);
    
}
   
}

async function getEditAnswer(req,res) {
    const {id}=req.params
const answer=await db.answer.findByPk(id)
if(!answer){
    return res.send("answer not found!")
}
    res.render("answer/answer",{answer})
}

async function postEditAnswer(req,res) {
   const {id}=req.params

    const {answerText}=req.body

    const findAnswer=await db.answer.findByPk(id)

    const updatedAnswer=await db.answer.update({
        answerText
    },
    {
        where:{
            id:findAnswer.id
        }
    }
)
console.log(updatedAnswer);

res.send("updated success!")
}

async function getAllAnswers(req,res) {
    const answers=await db.answer.findAll()
    res.render("answer/getAllAnswers",{answers})
}

async function deleteAnswer(req,res) {
    const {id}=req.params
    const answerFound=await db.answer.findByPk(id)
   const deletedAnswer= await db.answer.destroy({
       where:{
         id:answerFound.id
       }
    })
    console.log(deletedAnswer);
    
res.send("deleted successfully!!!")
}

module.exports={
getAnswer,postAnswer,getEditAnswer,postEditAnswer,getAllAnswers,createAnswer,deleteAnswer
}