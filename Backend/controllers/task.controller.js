const Task=require("../models/task.model")

const createtask = async (req,res,next)=>{
    try{
        if (req.body.status) req.body.status = req.body.status.toLowerCase()
        const {category,title,description,priority,status,deadline,attachement}=req.body
        const userid = req.user.id
        const newtask = new Task({category,title,description, priority,status,deadline,attachement,userid})
        await newtask.save()
        res.status(201).json({msg:"Task created successfully!",newtask})
    }
    catch(err){
    next(err)
    }
}

const findtasks = async (req,res,next)=>{
    try{
        const {title,status}=req.query
        const filter ={userid: req.user.id}
        if(title) filter.title={$regex:title,$options:'i'}
        if (status) filter.status = status.toLowerCase()
        const task= await Task.find(filter).populate("userid")
        res.status(200).json(task)
    }
    catch(err){
        next(err)
    }
}

const gettaskbyid = async (req,res,next)=>{
    try {
    const taskid=req.params.id
    const task= await Task.findById(taskid)
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.status(200).json(task)
    }
    catch (err){
        next(err)
    }
}

const updatetask = async (req,res,next)=>{
    try{
        if (req.body.status) req.body.status = req.body.status.toLowerCase()
        const taskid=req.params.id
        const {category,title,description,priority,status,deadline,attachement,userid}=req.body
        const updated = await Task.findByIdAndUpdate(taskid,
            {category,title,description,priority,status,deadline,attachement,userid},
            {new:true}
        )
        if (!updated) return res.status(404).json({ msg: "Task not found or unauthorized"})
        res.status(200).json({msg:"Task updated successfuly",updated})
    }
    catch(err){
        next(err)
    }
}

const updatepart = async (req,res,next)=>{
    try{
        if (req.body.status) req.body.status = req.body.status.toLowerCase()
        const taskid=req.params.id
        const mytask=await Task.findById(taskid)
        if (!mytask) return res.status(404).json({ msg: "Task not found" })
        for(let key in req.body){
            mytask[key]=req.body[key]
        }
        await mytask.save()
        res.status(200).json({msg:"task updated successfuly",mytask})
    }
    catch(err){
        next(err)
    }
}

const deletetask = async (req,res,next)=>{
    try{
    const taskid=req.params.id
    const deleted = await Task.findByIdAndDelete(taskid)
    if (!deleted) return res.status(404).json({ msg: "Task not found or unauthorized" })
    res.status(200).json({msg:"Task deleted successfully "})
    }
    catch(err){
        next(err)
    }
}
const uploadAttachment = async(req,res,next)=>{
    const taskid = req.params.id
    try{
        const tasking = req.params.id
        if(!req.file){
            return res.status(400).json({msg:"No file uploaded"})
        }
        const filePath = req.file.path
        const updatedTask = await Task.findByIdAndUpdate(
            taskid,
            {attachement:filePath},
            {new:true}
        )
        if (!updatedTask){
            return res.status(404).json({msg:"Task not found"})
        }
        res.status(200).json({msg:"Attachment uploaded successfully",task:updatedTask})
    }
    catch(err){
        next(err)
    }
}
module.exports={createtask,findtasks,gettaskbyid,updatepart,updatetask,deletetask,uploadAttachment}
