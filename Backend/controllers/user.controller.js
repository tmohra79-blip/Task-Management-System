const User=require("../models/user.models")

const createuser=async(req,res,next)=>{
    try{
        const {name,email,password,age,gender}=req.body
        const newuser=new User({name,email,password,age,gender}) 
        await newuser.save()
        res.status(201).json({
            msg:"User created",
            newuser
        })
    }
    catch(err){
        next(err)
    }  
}

const getallusers=async(req,res,next)=>{
    try{
        const users=await User.find().select({password:0})
        res.status(200).json(users)
    }
    catch(err){
        next(err)
    }
}

const getuserbyid=async(req,res,next)=>{
    try{
        const userid=req.params.id
        const myuser = await User.findById(userid).select({password:0})

        if(!myuser)
            return res.status(404).json({msg:"User not found"})

        res.status(200).json(myuser)
    }
    catch(err){
        next(err)
    }
}

const fullyupdateuser=async(req,res,next)=>{
    try{
        const userid=req.params.id
        const {name,email,password,age,gender}=req.body
        const updateuser= await User.findByIdAndUpdate(userid,{name,email,password,age,gender},{new:true,runValidators:true})
        if(!updateuser)
            return res.status(404).json({msg:"User not found"})
        res.status(200).json(updateuser)
    }
    catch(err){
        next(err)
    }
}

const partiallyupdateuser=async(req,res,next)=>{
    try{
        const userid=req.params.id
        const partialupdate=await User.findByIdAndUpdate(
            userid,
            req.body,
            {new:true,runValidators:true}
        ) 
        if(!partialupdate)
            return res.status(404).json({msg:"User not found"})
        res.status(200).json(partialupdate)
    }
    catch(err){
        next(err)
    }
}

const deleteuser=async(req,res,next)=>{
    try{
        const userid=req.params.id
        const removeuser=await User.findByIdAndDelete(userid)
        if(!removeuser)
            return res.status(404).json({msg:"User not found"})
        res.status(200).json({msg:"User deleted"})
    }
    catch(err){
        next(err)
    }
}
module.exports={createuser,getallusers,getuserbyid,fullyupdateuser,partiallyupdateuser,deleteuser}
