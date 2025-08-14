const express =require("express");
const isAuthenticated =require("../middleware/mid");
const controller=require("../controller/applicationController")
const router = express.Router();

router.get("/apply/:id",isAuthenticated, controller.applyJob);
router.get("/get",isAuthenticated, controller.getAppliedJobs);
router.get("/:id/applicants",isAuthenticated, controller.getApplicants);
router.post("/status/:id/update",isAuthenticated, controller.updateStatus);
router.get('/:id/check',isAuthenticated,controller.applyCheck)
 

module.exports=router;
