const jwt=require("jsonwebtoken")
const { db } = require("../model")
async function isAuthenticated (req,res,next) {
   try {
        let token=req.cookies?.jwtToken
    
    if (!token) {
        return res.status(400).send("token not found please choose another!!!")
    }
let tokenVerified=jwt.verify(token,process.env.jwt_secret_key)

let user= await db.user.findByPk(tokenVerified.id)
req.user=user.id

return next()
   } catch (error) {
          console.log(error, "Authentication error");
    return res.status(500).send("server error")
   }
}

module.exports=isAuthenticated