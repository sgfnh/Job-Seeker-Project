const express=require('express')
const router=express.Router()
const contro=require('../controller/userController')

const upload = require("../middleware/multer");
const isAuthenticated =require("../middleware/mid");

router.post('/register',contro.register)
router.post('/login',contro.login)

router.post("/profile/update",isAuthenticated,upload.fields([
    { name: "profilePhoto", maxCount: 1 },
    { name: "resume", maxCount: 1 }
  ]),contro.updateProfile);
router.get('/userId/:id',isAuthenticated,contro.userById)
module.exports=router;;
