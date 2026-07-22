const express=require("express")
const server=express()
const cors = require('cors');

const mongoose=require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/TaskManager")
.then(()=>{console.log("connect DB")})
.catch((err)=>console.log(err))

const {errhandler}=require("../middlewares/err.handler.middleware")

server.use(express.json())
server.use(cors({
    origin: 'http://localhost:4200'
}));

const taskroute=require("./routes/task.route")

const userroute=require("./routes/user.route")

server.use("/tasks",taskroute)

server.use("/users",userroute)

server.use('/uploads',express.static('uploads'))

server.listen(3000,"127.0.0.1",()=>{
    console.log("server listen")
})
