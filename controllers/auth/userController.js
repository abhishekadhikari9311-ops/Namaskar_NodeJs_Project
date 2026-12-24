const  {db}= require("../../model/index")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const getRegister=(req,res)=>{
    res.render("auth/register")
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

    res.json({msg:"registeration successful...",
        data:userData
    })
    } catch (error) {
        console.log(error,"error occured in server:---->")
    }
    
}

const getLogin=(req,res)=>{
    res.render("auth/login")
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
        console.log(error,"err in logged in:---->");
        
    }

    
    
}

const getLogout=async (req,res) => {

      res.render("auth/logout")
}

const postLogout= (req,res) => {
    
    res.clearCookie("jwtToken")
    res.redirect("/login")
}

module.exports={
    getRegister,postRegister,getLogin,postLogin,getLogout,postLogout
}