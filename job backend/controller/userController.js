//const User =require("../models/userModel")
const User = require("../models/userModel");
const bcrypt=require("bcrypt")
const jwt =require("jsonwebtoken")

const register = async (req, res) => {
    try {
        const {fullname,email,phoneNumber, password, role } = req.body;
         
        if ( !fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
        
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: 'User already exist with this email.',
                success: false,
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
    //      const profilePhoto = req.files["profilePhoto"] 
    //   ? `/uploads/photos/${req.files["profilePhoto"][0].filename}` 
    //   : null;
        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            // profile:{
            //     profilePhoto:profilePhoto,
            // }
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}
const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        };
        
        if (role !== user.role) {
            return res.status(400).json({
                message: "Account doesn't exist with current role.",
                success: false
            })
        };

        const tokenData = {
            userId: user._id
        }
        
        const token = jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });
         console.log('l',token)
        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            //profile: user.profile
        }

        return res.status(200).json({token:token,
            message: "Welcome back",
            user,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

const updateProfile = async (req, res) => {
    try {
        const { phoneNumber,bio,skills } = req.body;
        const profilePhoto = req.files["profilePhoto"] 
      ? `/uploads/photos/${req.files["profilePhoto"][0].filename}` 
      : null;

    const resume = req.files["resume"] 
      ? `/uploads/resumes/${req.files["resume"][0].filename}` 
      : null;
        
        let skillsArray;
        
        const userId = req._id; // middleware authentication
        let user = await User.findById(userId);

        if (!user) {
            return res.status(400).json({
                message: "User not found.",
                success: false
            })
        }
        
        if(phoneNumber)  user.phoneNumber = phoneNumber
        if(bio) user.profile.bio = bio
        if(skills) user.profile.skills = skillsArray
        if(profilePhoto)user.profile.profilePhoto=profilePhoto
        if(resume)user.profile.resume=resume
        await user.save();

        user = {
            _id: user._id,
            
            skills:skillsArray,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }

        return res.status(200).json({
            message:"Profile updated successfully.",
            user,
            success:true
        })
    } catch (error) {
        console.log(error);
    }
}
const userById = async (req, res) => {
    try {
        const userd = req.params.id;
        console.log("ui",userd)
        const userid = await User.findById(userd)
        console.log("ui",userid)
        // .populate({
        //     path:"applications"
        // });
        if (!userid) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
                
            })
        };
        return res.status(200).json({ userid, success: true });
    } catch (error) {
        console.log(error);
    }
}
module.exports={register,login,updateProfile,userById};