const Company =require("../models/companyModel");

const path=require('path')

const registerCompany = async (req, res) => {
    try {
        const { name,description,website,location,date } = req.body;
        const logo = req.file ? `/uploads/logos/${req.file.filename}` : null;
        console.log("Received file:", req.file); 
  console.log("Body:", req.body); 
      console.log(logo)
        if (!name) {
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }
        let company = await Company.findOne({ name:name});
        
        if (company) {
            return res.status(400).json({
                message: "You can't register same company.",
                success: false
            })
        };
        company = await Company.create({
            name: name,
            description:description,
            website:website,
            location:location,
            logo:logo,
            date:date,
            userId: req._id
        });

        return res.status(201).json({
            message: "Company registered successfully.",
            company,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
const getCompany = async (req, res) => {
    try {
        const userId = req._id;
        const companies = await Company.find({ userId });
        
        if (!companies) {
            return res.status(404).json({
                message: "Companies not found.",
                success: false
            })
        }
        return res.status(200).json({
            companies:companies,
            success:true
        })
        
    } catch (error) {
        console.log(error);
    }
}

const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            company,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
 
         
        const logo = req.file ? `/uploads/logos/${req.file.filename}` : null;
        const updateData = { name, description, website, location, logo };

        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            message:"Company information updated.",
            success:true
        })

    } catch (error) {
        console.log(error);
    }
}
module.exports={registerCompany,getCompany,updateCompany,getCompanyById}