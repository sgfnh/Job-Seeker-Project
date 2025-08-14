const Job=require("../models/jobModel");

const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experienceLevel, position, company,date } = req.body;
        const userId = req.id;
       console.log("k",title,description,requirements, salary, location, jobType, experienceLevel, position, company)
        if (!title || !description || !requirements || !salary || !location || !jobType || !experienceLevel || !position || !company) {
            return res.status(400).json({
                message: "Somethin is missing.",
                success: false
            })
        };
        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(","),
            salary: Number(salary),
            location,
            jobType,
            experienceLevel,
            position,
            company: company,
            date,
            userId: req._id
        });
        return res.status(201).json({
            message: "New job created successfully.",
            job:job,
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}
const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ]
        };
        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({
            jobs:jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        console.log("ui",jobId)
        const job = await Job.findById(jobId)
        console.log("ui",job)
        
        if (!job) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
                
            })
        };
        return res.status(200).json({ job:job, success: true });
    } catch (error) {
        console.log(error);
    }
}

const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path:'company',
            createdAt:-1
        });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
const updateJob = async (req, res) => {
    try {
        const { title,description,requirements,salary,location,jobType,experienceLevel,position,company} = req.body;
 
    
        const updateData = { title,description,requirements,salary,location,jobType,experienceLevel,position,company };

        const job = await Job.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!job) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            messag:" Job information updated.",
            success:true
        })

    } catch (error) {
        console.log(error);
    }
}
module.exports={postJob,getAllJobs,getJobById,getAdminJobs,updateJob}