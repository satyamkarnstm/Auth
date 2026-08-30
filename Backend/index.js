const bodyparser=require("body-parser")
const cors=require('cors')
require('dotenv').config()
require("./db")
const AuthRouters=require("./Routers/AuthRouter")

const express = require("express")
const app=express()

const PORT= process.env.PORT||8080

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
})

app.get('/',(req,res)=>{
    res.send("server is running")
})

app.use(bodyparser.json())
app.use(cors())
app.use('/auth',AuthRouters)