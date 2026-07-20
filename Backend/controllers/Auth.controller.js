const User = require("../models/user.models")
const jwt = require("jsonwebtoken")
const secretkey = "Jahmz"

const register = async(req,res,next)=>{
    try{
        const{name,email,password} = req.body
        const existinguser = await User.findOne({email});
        if (existinguser){
            return res.status(400).json({
                msg : "User already exists"
            })
        }
        const user = new User({name,email,password})
        await user.save()
        const token = jwt.sign(
            {id : user._id , name :user.name}
            ,secretkey
            ,{expiresIn :"1d"})
            res.status(201).json({msg:"You Registerd Successfully!",newuser:user,token:token})
    }catch(err){
        next(err)
    }
}

const login = async(req,res,next)=>{
    try{
        const {email,password} = req.body
        const user = await User.findOne({email})
        if(!user){
            res.status(400).json("invalid account or not register")
        }
        const token = jwt.sign(
            {id : user._id , name :user.name}
            ,secretkey
            ,{expiresIn : "1d"})
            res.status(200).json({msg :"Login Done Successfully!",token:token})

    }catch(err){
        next(err)
    }
}
module.exports={register,login}