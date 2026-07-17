const Task=require("../models/task.model")

const createtask = async (req,res,next)=>{
    try{
        const {category,title,description,status,deadline,attachement,userid}=req.body
        const newtask = new Task({category,title,description,status,deadline,attachement,userid})
        await newtask.save()
        res.status(201).json({msg:"Task created",newtask})

    }
    catch(err){
        next(err)

    }
}

const getalltasksofuser = async(req,res,next)=>{
    try{
        const tasks= await Task.find().populate("userid")
        res.status(200).json(tasks)

    }
    catch(err){
        next(err)

    }
}

const gettaskbyid = async (req,res,next)=>{
    try {
    const taskid=req.params.id
    const task= await Task.findById(taskid)
    res.status(200).json(task)
    }
    catch (err){
        next(err)
    }
}

const updatetask = async (req,res,next)=>{
    try{
        const taskid=req.params.id
        const {category,title,description,status,deadline,attachement,userid}=req.body
        const updated = await Task.findByIdAndUpdate(taskid,
            {category,title,description,status,deadline,attachement,userid},
            {new:true}
        )
        res.status(200).json({msg:"Task updated successfuly",updated})

    }
    catch(err){
        next(err)
    }
}

const updatepart = async (req,res,next)=>{
    try{
        const taskid=req.params.id
        const mytask=await Task.findById(taskid)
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
    await Task.findByIdAndDelete(taskid)
    res.status(200).json({msg:"Task deleted successfully "})
    }
    catch(err){
        next(err)
    }

}

const gettasksbystatus = async (req,res,next)=>{
    try{
        const {title,status}=req.query
        const filter ={}
        if(title) filter.title=title
        if(status) filter.status=status
        const task= await Task.find(filter)
        res.status(200).json(task)

    }
    catch(err){
        next(err)
    }
}
module.exports={createtask,getalltasksofuser,gettaskbyid,gettasksbystatus,updatepart,updatetask,deletetask}