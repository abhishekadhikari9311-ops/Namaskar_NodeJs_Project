const jwt=require("jsonwebtoken")
const { db } = require("../model")
async function isAuthenticated (req,res,next) {
   try {
        let token=req.cookies?.jwtToken
    
    if (!token) {
        res.locals.isLoggedIn=false
        return next()
    }
let tokenVerified=jwt.verify(token,process.env.jwt_secret_key)
console.log(tokenVerified,"asd");

let user= await db.user.findByPk(tokenVerified.id)
console.log("user:",user);

req.user=user.id

res.locals.isLoggedIn=true

return next()
   } catch (error) {
          console.log(error, "Authentication error");
    return res.status(500).send("server error")
   }
}

module.exports=isAuthenticated