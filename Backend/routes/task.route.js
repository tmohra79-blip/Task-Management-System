const express = require("express")
const router = express.Router()
const taskcontroller= require("../controllers/task.controller")
const upload = require("../middlewares/upload.middleware")
const { verifyjwt } = require("../middlewares/verifytoken.middleware")

router.use(verifyjwt);

router.post("/addtask",taskcontroller.createtask)
router.get("/find",taskcontroller.findtasks)
router.get("/findtaskbyid/:id",taskcontroller.gettaskbyid)
router.put("/updatewhole/:id",taskcontroller.updatetask)
router.patch("/updatepart/:id",taskcontroller.updatepart)
router.delete("/deletetask/:id",taskcontroller.deletetask)
router.post("/:id/upload",upload.single("file"), taskcontroller.uploadAttachment)

module.exports=router
