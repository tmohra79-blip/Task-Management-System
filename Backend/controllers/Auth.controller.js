const User = require("../models/user.models")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const secretkey = process.env.JWT_SECRET || "Jahmz";

const register = async(req,res,next)=>{
    try{
        const{name,email,password} = req.body
        const existinguser = await User.findOne({email});
        if (existinguser){
            return res.status(400).json({
                msg : "User already exists"
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = new User({ name, email, password: hashedPassword })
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
        const {email,password} = req.body;

        const user = await User.findOne({email});

        if (!user) {
            return res.status(400).json({ 
                msg: "Invalid account or not registered" 
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ 
                msg: "Invalid Password" 
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name
            },
            secretkey,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            msg: "Login Done Successfully!",
            token: token,
            userId: user._id
        });

    }catch(err){
        next(err);
    }
}
module.exports={register,login}
