const express=require("express")
const router= express.Router()
const usercontroller=require("../controllers/user.controller")


router.post("/createuser",usercontroller.createuser)
router.get("/findallusers",usercontroller.getallusers)
router.get("/findbyid",usercontroller.getuserbyid)
router.put("/updateall",usercontroller.fullyupdateuser)
router.patch("/updatepart",usercontroller.partiallyupdateuser)
router.delete("/deleteuser",usercontroller.deleteuser)

module.exports=router