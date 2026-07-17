const express = require("express")
const router = express.Router()
const taskcontroller= require("../controllers/task.controller")

router.post("/addtask",taskcontroller.createtask)
router.get("/findtasks",taskcontroller.getalltasksofuser)
router.get("/findtaskbyid",taskcontroller.gettaskbyid)
router.get("/findbystatus",taskcontroller.gettasksbystatus)
router.put("/updatewhole",taskcontroller.updatetask)
router.patch("/updatepart",taskcontroller.updatetask)
router.delete("/deletetask",taskcontroller.deletetask)

module.exports=router
