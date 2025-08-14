const express =require("express");
const isAuthenticated =require("../middleware/mid");
const controller=require('../controller/companyController')

const upload=require("../middleware/multer");

const router = express.Router();

router.post("/register",isAuthenticated,upload.single("logo"),controller.registerCompany);
router.get("/get",isAuthenticated,controller.getCompany);
router.get("/get/:id",isAuthenticated,controller.getCompanyById);
router.put("/update/:id",isAuthenticated,upload.single('logo'),controller.updateCompany);

module.exports=router;
