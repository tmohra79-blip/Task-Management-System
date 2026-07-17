const { Timestamp } = require("mongodb")
const mongoose = require("mongoose")
const userschema = new mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId},
    name:{type : String,required:[true,"must have name"],minlength:[3,"must atleast 3 chr"]},
    email:{type : String,required:[true, "must have email"],
        unique:[true, "this email already exist"]},
    password:{type : String,required:[true,"must have pasword"]},
    age:{type : Number , required : false},
    gender: {type: String, enum: ["male", "female"], required: false}
},
    {
        versionKey: false
    },
{Timestamp:true})
module.exports= mongoose.model("Users",userschema)
