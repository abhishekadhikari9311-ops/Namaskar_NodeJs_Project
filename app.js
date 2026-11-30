const express= require("express")
const jwt=require("jsonwebtoken")

const app=express()

const bcrypt=require("bcrypt")

const {dbConnection,db}=require("./model/index")

app.use(express.urlencoded({extended:true})) // ssr

app.use(express.json()) //csr

const port=4000

const path=require("path")

app.set("view engine","ejs")

app.use(express.static(path.join(__dirname,"public/")))

app.get("/register",(req,res)=>{
    res.render("auth/register")
})

app.post("/register",async(req,res)=>{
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
    
})

app.get("/login",(req,res)=>{
    res.render("auth/login")
})

app.post("/login",async(req,res)=>{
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

    

const passwordMatched= bcrypt.compare(password,userExisted.password)

if(!passwordMatched){
    return res.status(400).json({
        msg:"password didn't matched...please try the correct one..."
    })
}

const token=jwt.sign({id:userExisted.id},process.env.jwt_secret_key,{
    expiresIn:"30d"
})

res.cookie("jwtToken",token)

    res.status(200).json({
        msg:"logged in successfully...........",
        token:token
    })
    } catch (error) {
        console.log(error,"err in logged in:---->");
        
    }

    
    
})

app.get("/navbar",(req,res)=>{
    res.render("components/navbar")
})

const startServer=async()=>{
    try {
        await dbConnection()
app.listen(port,()=>{
    console.log("server is running at " + port);
})
    } catch (error) {
        console.error("Server could not start:", error)
    }
    
}
startServer()