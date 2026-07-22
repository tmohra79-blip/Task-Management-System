const jwt = require("jsonwebtoken")
const secretkey = "Jahmz"

const verifyjwt = (req,res,next)=>{
    const token = req.headers.authorization
    if(!token) return res.status(401).json("Token not found please register or login")
        try{
            const payload = jwt.verify(token,secretkey)
            req.user = payload
            next()

    }catch(err){
        return res.status(401).json({ msg: "Invalid or expired token" })
    }
}
module.exports = {verifyjwt}
