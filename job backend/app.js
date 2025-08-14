const express=require('express')
const cookieParser=require('cookie-parser')
const cors=require("cors")
const dotenv=require('dotenv')
const path=require('path')

dotenv.config()


const userRoute=require("./routes/userRoutes");
const companyRoute=require("./routes/companyRoute");
const jobRoute=require("./routes/jobRoute");
const applicationRoute=require("./routes/applicationRoute");

const app=express()
app.use("/uploads/photos", express.static(path.join(__dirname, "uploads/photos")));
app.use("/uploads/resumes", express.static(path.join(__dirname, "uploads/resumes")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
const connectDB=require("./utils/db")
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use(cors())

app.use("/user", userRoute);
app.use("/company", companyRoute);
app.use("/Job", jobRoute);
app.use("/application", applicationRoute);

const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    connectDB()
    console.log("server is running")
})