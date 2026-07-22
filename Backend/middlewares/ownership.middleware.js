const Task = require("../models/task.model");
const checkowner = async (req,res,next) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ msg: "Task not found" });
        }
        if (task.userid.toString() !== req.user.id) {
            return res.status(403).json({ msg: "You are not the owner of this task" });
        }
        next();
    } catch (err) {
        next(err);
    }
};
module.exports = { checkowner };
