const express= require("express")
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
    // console.log(req.body);
    const {username,email,password}=req.body

    const hashPassword=await bcrypt.hash(password,10)

    const userData=await db.user.create({
        userName:username,email,password:hashPassword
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
