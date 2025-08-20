const {addSchool, getSchool} = require("../Controllers/schoolControllers");
const router = require("express").Router()


router.post("/addSchool",addSchool);



router.get("/listSchools",getSchool);

module.exports=router;