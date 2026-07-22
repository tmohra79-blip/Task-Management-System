const { Timestamp } = require("mongodb")
const mongoose = require("mongoose")
const userschema = new mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId},
    name:{type : String,required:[true,"Must have a name"],minlength:[3,"Must be at least 3 characters"]},
    email:{type : String,required:[true, "Must have an email"],
    unique:[true, "This email already exist"]},
    password:{type : String,required:[true,"Must have pasword"]},
    age:{type : Number , required : false},
    gender: {type: String, enum: ["male", "female"], required: false}
},
    {
        versionKey: false
    },
{Timestamp:true})
module.exports= mongoose.model("Users",userschema)
