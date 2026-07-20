const Task = require("../models/task.models")

const checkowner = async(req,res,next)=>{
    const task = await Task.findById(req.params.id)
    if(!task){
        return res.status(404).json("Task not found")
    }
    if(task.userid.toString() !== req.user.id){
        return res.status(403).json("You are not the owner")
    }
    next()
}
module.exports = {checkowner}