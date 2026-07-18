const express = require("express")
const router = express.Router()
const taskcontroller= require("../controllers/task.controller")

router.post("/addtask",taskcontroller.createtask)
router.get("/find",taskcontroller.findtasks)
router.get("/findtaskbyid/:id",taskcontroller.gettaskbyid)
router.put("/updatewhole/:id",taskcontroller.updatetask)
router.patch("/updatepart/:id",taskcontroller.updatepart)
router.delete("/deletetask/:id",taskcontroller.deletetask)

module.exports=router
