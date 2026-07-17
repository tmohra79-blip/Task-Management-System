const mongoose = require("mongoose")
const { type } = require("node:os")
mongoose.connect("mongodb://127.0.0.1:27017/TaskManager")
.then(()=>{console.log("connect DB")})
.catch((err)=>console.log(err))

const taskschema=new mongoose.Schema(
    {
        id:{type:mongoose.Schema.Types.ObjectId},
        category:{type:String},
        title:{type:String,required:[true,"Task must have a title"]},
        description:{type:String ,required:[true,"You must define your task"]},
        status:{type:String,required:[true,"Define the state of your task"]},
        startingdate:{type:Date,default:Date.now},
        deadline:{type:Date},
        attachement:{type:String},
        userid:{type:mongoose.Schema.Types.ObjectId,ref:"Users",required:[true,"Task must be of user"]}

    },
    {
    timestamps:true 
    }

)
module.exports=mongoose.model("Tasks",taskschema)