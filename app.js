const express= require("express")
const app=express()

const {dbConnection,db}=require("./model/index")

app.use(express.urlencoded({extended:true})) // ssr

app.use(express.json()) //csr

const port=4000

const path=require("path")
const User = require("./model/userModel")
const sequelize = require("./config/dbConfig")

app.set("view engine","ejs")

app.use(express.static(path.join(__dirname,"public/")))

app.get("/register",(req,res)=>{
    res.render("auth/register")
})

app.post("/register",async(req,res)=>{
    // console.log(req.body);
    const {username,email,password}=req.body

    const userData=await db.user.create({
        userName:username,email,password
    })

    res.json({msg:"registeration successful...",
        data:userData
    })
})

app.get("/login",(req,res)=>{
    res.render("auth/login")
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
