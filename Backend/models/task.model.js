const mongoose = require("mongoose")

const taskschema=new mongoose.Schema(
    {
        id:{type:mongoose.Schema.Types.ObjectId},
        category:{type:String},
        title:{type:String,required:[true,"Task must have a title"],minlength:[4,"Title must be of st least 4 characters"]},
        description:{type:String ,required:[true,"You must define your task"],maxlength:[400,"You exceeded description limit"]},
        priority:{type:String,enum:["Low","Medium","High"],default:"Medium"},
        status:{type: String, enum: ["done", "in progress","to do"], required:[true,"Define the state of your task"]},
        startingdate:{type:Date,default:Date.now},
        deadline:{type:Date},
        attachement:{type:String},
        userid:{type:mongoose.Schema.Types.ObjectId,ref:"Users",required:[true,"Task must belong to a user"]}
    },
    {
    timestamps:true 
    }

)
module.exports=mongoose.model("Tasks",taskschema)
