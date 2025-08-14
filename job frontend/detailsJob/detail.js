document.addEventListener("DOMContentLoaded", async () => {
      const jobId = localStorage.getItem("selectedJobId");

      if (!jobId) {
        document.getElementById("jobDetails").innerText = "Job ID not found.";
        return;
      }

      try {
        const token=localStorage.getItem('token')
        // Call your backend API to get job by ID (update URL as per your backend)
        const response = await axios.get(`http://localhost:8000/Job/get/${jobId}`,{headers:{Authorization:token}});
        const job = response.data.job;
        console.log(job)

        document.getElementById("jobTitle").innerText = job.title;
        document.getElementById("jobMeta").innerText = `${job.location} · ${job.jobType} · ₹${job.salary}`;

        document.getElementById("jobDetails").innerHTML = `
          <div class="job-section"><strong>Role:</strong> ${job.title}</div>
          <div class="job-section"><strong>Location:</strong> ${job.location}</div>
          <div class="job-section"><strong>Description:</strong> ${job.description}</div>
          <div class="job-section"><strong>Experience:</strong> ${job.experienceLevel}</div>
          <div class="job-section"><strong>Salary:</strong> ₹${job.salary}</div>
          
          <div class="job-section" id="position"><strong>Total Applicants:</strong> ${job.position}</div>
          <div class="job-section"><strong>Posted Date:</strong> ${job.date}</div>
        `;

        
        const applyBtn=document.getElementById('applyNowBtn')
    applyBtn.addEventListener('click',async ()=>{
      try{
        const token=localStorage.getItem('token')
        const response=await axios.get(`http://localhost:8000/application/apply/${jobId}`,{headers:{Authorization:token}})
        
          alert(`${response.data.message}`)
          applyBtn.textContent="applied"
          applyBtn.disabled=true;
          applyBtn.style.backgroundColor = "gray";
        applyBtn.style.cursor = "not-allowed";
          //localStorage.removeItem('selectedJobId')
      }
      catch(err){
        console.log(err)
      }
    })

    

      } catch (error) {
        document.getElementById("jobDetails").innerText = "Failed to load job details.";
        console.error(error);
      }
    });
    
    document.addEventListener('DOMContentLoaded',async ()=>{
     try{
      const applyBtn=document.getElementById('applyNowBtn')
      //const position=document.getElementById('position')
      const token=localStorage.getItem('token')
      const jobId = localStorage.getItem("selectedJobId");
      const response=await axios.get(`http://localhost:8000/application/${jobId}/check`,{headers:{Authorization:token}})
      if(response.data.alreadyApplied){

        applyBtn.textContent="applied"
      applyBtn.disabled=true;
      applyBtn.style.backgroundColor = "gray";
        applyBtn.style.cursor = "not-allowed";
      
      }
      

     }
     catch(err){
      console.log(err)
     }
    })