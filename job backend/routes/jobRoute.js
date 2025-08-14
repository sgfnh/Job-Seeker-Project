const express =require("express");
const isAuthenticated =require("../middleware/mid");
const controller=require("../controller/jobController");

const router = express.Router();

router.post("/postJob",isAuthenticated, controller.postJob);
router.get("/getJob",isAuthenticated, controller.getAllJobs);
router.get("/get/:id",isAuthenticated, controller.getJobById);
router.put("/updateJob/:id",isAuthenticated,controller.updateJob);
module.exports=router;
