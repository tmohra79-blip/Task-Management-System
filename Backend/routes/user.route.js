const express = require("express");
const router = express.Router();
const usercontroller = require("../controllers/user.controller");

router.post("/createuser", usercontroller.createuser)
router.get("/findallusers", usercontroller.getallusers)
router.get("/findbyid/:id", usercontroller.getuserbyid)
router.put("/updateall/:id", usercontroller.fullyupdateuser)
router.patch("/updatepart/:id", usercontroller.partiallyupdateuser)
router.delete("/deleteuser/:id", usercontroller.deleteuser)


module.exports = router;

