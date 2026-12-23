const jwt=require("jsonwebtoken")
const { db } = require("../model")
async function isAuthenticated (req,res,next) {
   try {
     let token=req.cookies.jwtToken
    // console.log(token,"token received");
    
    if (!token) {
        return res.status(400).send("token not found please choose another!!!")
    }
let tokenVerified=jwt.verify(token,process.env.jwt_secret_key)
// console.log(tokenVerified,"token verified");
let user= await db.user.findByPk(tokenVerified.id)
req.user=user.id

next()
   } catch (error) {
    return res.status(500).send("server error")
   }
}

module.exports=isAuthenticated