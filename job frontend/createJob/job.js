function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
  alert("Logged out successfully!");
  window.location.href = "/dashboard/dashboard.html";
}

function toggleDropdown() {
  
  const dropdown = document.getElementById("dropdownMenu");
  dropdown.classList.toggle("hidden");
}
document.addEventListener("DOMContentLoaded", function () {
  
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role=localStorage.getItem('role')

  if (isLoggedIn === "true" && role==="recruiter") {
    
    document.getElementById("profileMenu").classList.remove("hidden");
    
  
    
  }
});




const jobModal = document.getElementById("jobModal");
const jobForm = document.getElementById("jobForm");
const jobBackBtn = document.getElementById("jobBackBtn");
const jobsTableBody = document.getElementById("jobsTableBody");
const row=document.createElement('tr')
async function populateCompanyDropdownFromAPI() {
  const companySelect = document.getElementById("jobCompanySelect");
  companySelect.innerHTML = '<option value="">-- Select Company --</option>';

  try {
    const token = localStorage.getItem("token"); 

    const response = await axios.get("http://localhost:8000/company/get", {
      headers: {
        Authorization:token
      }
    });

    const company = response.data;

    company.companies.forEach(company => {
      const option = document.createElement("option");
  
      option.textContent = company.name;
      companySelect.appendChild(option);
    });

  } catch (error) {
    console.error("Error fetching companies:", error);
    alert("Failed to load company list. Please try again.");
  }
}


document.getElementById("newJobBtn").addEventListener("click", () => {
    populateCompanyDropdownFromAPI();
  jobModal.classList.remove("hidden");
});

jobBackBtn.addEventListener("click", () => {
  jobModal.classList.add("hidden");
  jobForm.reset();
});

//const row = document.createElement("tr");
jobForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const jobData = {
    title: document.getElementById("jobTitle").value,
    description: document.getElementById("jobDescription").value,
    requirements: document.getElementById("jobRequirements").value,
    salary: document.getElementById("jobSalary").value,
    location: document.getElementById("jobLocation").value,
    jobType: document.getElementById("jobType").value,
    experienceLevel: document.getElementById("jobExperience").value,
    position: document.getElementById("jobPositions").value,
    company: document.getElementById("jobCompanySelect").value,
    date: new Date().toISOString().split("T")[0]
  };

  
  try{
    const token=localStorage.getItem('token')
    const jobId=localStorage.getItem('jobId')
    
    if(jobId){
      const editJob={
    title:document.getElementById("jobTitle").value,
    description:document.getElementById("jobDescription").value,
    requirements:document.getElementById("jobRequirements").value,
    salary:document.getElementById("jobSalary").value,
    location:document.getElementById("jobLocation").value,
    jobType:document.getElementById("jobType").value,
    experienceLevel:document.getElementById("jobExperience").value,
    position:document.getElementById("jobPositions").value,
    company:document.getElementById("jobCompanySelect").value

  }
     await axios.put(`http://localhost:8000/Job/updateJob/${jobId}`,editJob,{headers:{Authorization:token}})
     localStorage.removeItem('jobId')
     jobModal.classList.add("hidden");
     
     row.innerHTML = `
      <td>${editJob.company}</td>
      <td>${editJob.jobType}</td>
      <td>${editJob.date}</td>
      <td class="action-cell">
    <div class="dropdown-wrapper">
      <span class="dots">⋯</span>
      <div class="dropdown-menu hidden">
        <button class="edit-btn">Edit</button>
      </div>
    </div>
  </td>
    `;
    alert("updated")
    console.log(editJob.jobType)
    //jobsTableBody.appendChild(row)
    console.log(row)
}else{
 const res=axios.post('http://localhost:8000/Job/postJob',jobData,{headers:{Authorization:token}})
     getJob(jobData)
     alert("job posted")
  
  jobModal.classList.add("hidden");
  jobForm.reset();
  

}
  
  
  }
  catch(err){
    console.log(err)
  }

  
});

document.addEventListener('DOMContentLoaded',async()=>{

    try{
      const token=localStorage.getItem('token')
  const Jobu=await axios.get('http://localhost:8000/Job/getJob',{ headers: { Authorization: token } })
  Jobu.data.jobs.forEach((jobData) => {
    getJob(jobData)
});
    }
    catch(err){
      console.log(err)
    }
  })
async function getJob(jobData){

  try{
  
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${jobData.company}</td>
      <td>${jobData.jobType}</td>
      <td>${jobData.date}</td>
      <td class="action-cell">
    <div class="dropdown-wrapper">
      <span class="dots">⋯</span>
      <div class="dropdown-menu hidden">
        <button class="edit-btn">Edit</button>
        <button class="applicant-btn">Applicant</button>
      </div>
    </div>
  </td>
    `;
    jobsTableBody.appendChild(row)
    row.querySelector(".dots").addEventListener("click", (e) => {
  const dropdown = row.querySelector(".dropdown-menu");
  dropdown.classList.toggle("hidden");
});


document.addEventListener("click", function (event) {
  const isDropdown = event.target.closest(".dropdown-wrapper");
  if (!isDropdown) {
    document.querySelectorAll(".dropdown-menu").forEach(menu => menu.classList.add("hidden"));
  }
})
row.querySelector(".edit-btn").addEventListener("click", () => {
  jobModal.classList.remove("hidden");
  document.getElementById("jobTitle").value = jobData.title;
  document.getElementById("jobDescription").value = jobData.description;
  document.getElementById("jobRequirements").value = jobData.requirements;
  document.getElementById("jobSalary").value = jobData.salary;
  document.getElementById("jobLocation").value = jobData.location;
  document.getElementById("jobType").value = jobData.jobType;
  document.getElementById("jobExperience").value = jobData.experienceLevel;
  document.getElementById("jobPositions").value = jobData.position;
  document.getElementById("jobCompanySelect").value = jobData.company;
  const Job=jobData._id
  localStorage.setItem("jobId",Job)
  console.log("op",Job)
  populateCompanyDropdownFromAPI();

  
});
document.querySelectorAll('.applicant-btn').forEach((btn, index) => {
  btn.addEventListener('click', async() => {
      const token=localStorage.getItem('token')
  const Jobu=await axios.get('http://localhost:8000/Job/getJob',{ headers: { Authorization: token } })
    const jobId = Jobu.data.jobs[index]._id;
    localStorage.setItem('selectedApplicantId', jobId);
    window.location.href = '/applicants/applicants.html';
  });
});

  
  document.getElementById("filterInput").addEventListener("input", function () {
    const val = this.value.toLowerCase();
    [...jobsTableBody.children].forEach(row => {
      const name = row.children[1].innerText.toLowerCase();
      row.style.display = name.includes(val) ? "" : "none";
    });
  });
}catch(err){
  console.log(err)
}
}


