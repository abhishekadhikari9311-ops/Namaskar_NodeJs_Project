const express= require("express")

const userRoutes=require("./routes/auth/userRoutes")

const app=express()

const getNavbar=require("./routes/components/navbar")

const {dbConnection}=require("./model/index")

app.use(express.urlencoded({extended:true})) // ssr

app.use(express.json()) //csr

const port=4000

const path=require("path")

app.set("view engine","ejs")

app.use(express.static(path.join(__dirname,"public/")))

app.use("",userRoutes)

app.use("",getNavbar)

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