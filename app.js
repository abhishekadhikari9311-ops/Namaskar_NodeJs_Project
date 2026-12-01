const express= require("express")
const jwt=require("jsonwebtoken")

const app=express()

const bcrypt=require("bcrypt")

const {dbConnection}=require("./model/index")

app.use(express.urlencoded({extended:true})) // ssr

app.use(express.json()) //csr

const port=4000

const path=require("path")
const { getRegister, postRegister, getLogin, postLogin, getNavbar } = require("./controllers/auth/userController")

app.set("view engine","ejs")

app.use(express.static(path.join(__dirname,"public/")))

app.get("/register",getRegister)

app.post("/register",postRegister)

app.get("/login",getLogin)

app.post("/login",postLogin)

app.get("/navbar",getNavbar)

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