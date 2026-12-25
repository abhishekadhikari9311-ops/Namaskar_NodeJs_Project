const  {db}= require("../../model/index")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const { sendEmail } = require("../../service/sendEmail")

const getRegister=(req,res)=>{
  const error=  req.flash("error")
    res.render("auth/register",{error})
}

const postRegister=async(req,res)=>{
    try {
        const {username,email,password}=req.body

        if(!username||!email||!password){
            return res.status(400).json({
                msg:"all fields are required compulsarily..."
            })
        }

       let userExisted=await db.user.findOne({
        where:{
            email
        }
       })

       if(userExisted){
        res.status(400).json({
            msg:"email already registered please choose another...."
        })
       }

    const hashPassword=await bcrypt.hash(password,10)

    const userData=await db.user.create({
        userName:username,email,password:hashPassword
    })

    req.flash("success","registered successfully!!!")

    res.redirect("/login")
    
    } catch (error) {
        // console.log(error,"error occured in server:---->")
        req.flash("error","something went wrong!!")
        res.redirect("/register")
    }
    
}

const getLogin=(req,res)=>{
  const success =  req.flash("success")
    res.render("auth/login",{success})
}

const postLogin=async(req,res)=>{
    try {
        const {email,password}=req.body

    let userExisted=await db.user.findOne({
        where:{
            email
        }
    })
    // console.log(userExisted);
    

        if(!userExisted){
return res.status(400).json({
    msg:"email not registered yet....please try another one...."
})
    }

    

const passwordMatched= await bcrypt.compare(password,userExisted.password)

if(!passwordMatched){
    return res.status(400).json({
        msg:"password didn't matched...please try the correct one..."
    })
}

const token=jwt.sign({id:userExisted.id},process.env.jwt_secret_key,{
    expiresIn:"30d"
})

res.cookie("jwtToken",token)

    res.redirect("/")
    } catch (error) {
        // console.log(error,"err in logged in:---->");
        
    }

    
    
}

const getLogout=async (req,res) => {

      res.render("auth/logout")
}

const postLogout= (req,res) => {
    
    res.clearCookie("jwtToken")
    res.redirect("/login")
}

const getForgotPassword=async(req,res)=>{
res.render("auth/forgot-password")
}

const postForgotPassword=async(req,res)=>{
const {email}=req.body
// console.log(email);
if(!email){
    return res.status(400).send("email not found!!!")
}

const [userExists]=await db.user.findAll({
   where:{
    email
   }
})
// console.log(userExists,"user   exists");

const otp = Math.floor(100000 + Math.random() * 900000);

 userExists.otp = await bcrypt.hash(otp.toString(),10)

 userExists.otp_Expires_At = new Date(Date.now() + 5*60*1000 )

await userExists.save()

req.session.resetUserId=userExists.id

const mailOptions= {
    from:process.env.EMAIL_USER,
    to:userExists.email,
    text:otp.toString(),
subject:"otp generate!!!"
}
 sendEmail(mailOptions)

 res.redirect("/otpVerify")
}

const otpVerify=async (req,res) => {
   
    res.render("auth/otpVerify")
}

const postOtpVerify =async (req,res) => {
    
    const {otp}=req.body
    if(!otp){
        return res.send("otp not found at all!!")
    }

    const userId=req.session.resetUserId
 
    const user=await db.user.findByPk(userId)

  if (user.otp_Expires_At < new Date()) {
    return res.send("otp has expired!!!")
  }

  const isOtpValid= await bcrypt.hash(String(otp),user.otp)

   if (!isOtpValid) {
            return res.status(400).send("Invalid OTP!");
        }

        req.session.otpVerified=true

        user.otp=null
        user.otp_Expires_At=null

        await user.save()

res.redirect("/reset-password")
}

const getResetPassword=async (req,res) => {
    res.render("auth/reset-password")
}

const postResetPassword=async (req,res) => {
    const {newPassword,confirmPassword}=req.body
    if(!newPassword||!confirmPassword){
        return res.send("they must be compulsary entered!!")
    }
    if(newPassword!==confirmPassword){
        return res.send("passwords must match properly!!!")
    }
    const otpVerified=req.session.otpVerified
    if(!otpVerified){
        return res.render("otp not verified yet")
    }
    const userId=req.session.resetUserId

    const user=await db.user.findByPk(userId)

    user.password=await bcrypt.hash(newPassword,10)

   await user.save()

return res.render("auth/login")

}

module.exports={
    getRegister,postRegister,getLogin,postLogin,getLogout,postLogout,getForgotPassword,postForgotPassword,otpVerify,postOtpVerify,getResetPassword,postResetPassword
}