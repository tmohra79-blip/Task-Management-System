const express=require("express")
const server=express()

const mongoose=require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/TaskManager")
.then(()=>{console.log("connect DB")})
.catch((err)=>console.log(err))
server.use(express.json())
const taskroute=require("./routes/task.route")
server.use("/tasks",taskroute)
server.listen(5000,"127.0.0.1",()=>{
    console.log("server listen")
})
