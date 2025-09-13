const express = require("express")
const app = express()
const PORT = 4000
const db = require("./db")


app.use(express.json())

const logrequest = (req,res,next)=>{
    console.log(`[${new Date().toLocaleString()}] request made at ${req.path}`);
    next()
}
app.use(logrequest)

app.get("/",(req,res)=>{
    res.send("<h1>welcome to my app</h1>")
})

const DataRoute = require("./routes/dataRoute")
app.use("/data",DataRoute)

app.listen(PORT,()=>{
    console.log(`server is started at ${PORT}`);
    
})