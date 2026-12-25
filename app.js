const express= require("express")

const userRoutes=require("./routes/auth/userRoutes")

const questionRoutes=require("./routes/questions/questionRoutes")

const answerRoutes=require("./routes/answer/answerRoutes")

const app=express()

const getNavbar=require("./routes/components/navbar")

const cookieParser=require("cookie-parser")

const flash=require("connect-flash")

const socketio=require("socket.io")

const {dbConnection, db}=require("./model/index")

app.use(express.urlencoded({extended:true})) // ssr

app.use(express.json()) //csr

const port=4000

const path=require("path")
const isAuthenticated = require("./middlewares/isAuthenticated")
const session = require("express-session")
const { log } = require("console")

app.set("view engine","ejs")

app.use(cookieParser())

app.use(express.static(path.join(__dirname,"public/")))

app.use(express.static(path.join(__dirname,"/uploads/")))

app.use(isAuthenticated)

app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false,
}))

app.use(flash())

app.use("",questionRoutes)

app.use("",userRoutes)

app.use("",getNavbar)

app.use("",answerRoutes)

const startServer=async()=>{
    try {
        await dbConnection()
let server=app.listen(port,()=>{
    console.log("server is running at " + port);
})
const io=socketio(server,{
    cors:{
        origin:"*"
    }
})

io.on("connection",(socket)=>{
    console.log("connection:--",socket.id);
    socket.on("like",async(id)=>{
        // console.log(id,"id");
        const answers=await db.answer.findByPk(id)
 answers.likes += 1
 await answers.save()
   socket.emit("likeUpdate",answers.likes)
        })
})
    } catch (error) {
        console.error("Server could not start:", error)
    }    
}
 startServer()



