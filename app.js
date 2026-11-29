const express= require("express")
const app=express()

const {dbConnection,db}=require("./model/index")



const port=4000

const path=require("path")

app.set("view engine","ejs")

app.use(express.static(path.join(__dirname,"public/")))



app.get("/register",(req,res)=>{
    res.render("auth/register")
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
