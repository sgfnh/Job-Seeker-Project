document.addEventListener("DOMContentLoaded", function () {
  
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role=localStorage.getItem('role')

  if (isLoggedIn === "true" && role==="student") {
    document.getElementById("loginBtn").classList.add("hidden");
    document.getElementById("signupBtn").classList.add("hidden");
    document.getElementById("profileMenu").classList.remove("hidden");
  }
});
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("role")
  alert("Logged out successfully!");
  window.location.href = "/dashboard/dashboard.html";
}
function toggleDropdown() {
  const dropdown = document.getElementById("dropdownMenu");
  dropdown.classList.toggle("hidden");
}
document.addEventListener("DOMContentLoaded", async function () {
  try{
  
  const token=localStorage.getItem('token')
  const searchJob=await axios.get('http://localhost:8000/Job/getJob',{headers:{Authorization:token}})
  const resultsContainer = document.getElementById("results-container");
  
  searchJob.data.jobs.forEach((jobfilter)=>{
    const card = document.createElement("div");
    card.className = "job-card";

    card.innerHTML = `
      <div class="job-header">
        <img src="${jobfilter.logo}" alt="${jobfilter.company}" />
        <div>
          <div class="company-name">${jobfilter.company}</div>
          <div class="job-title">${jobfilter.title}</div>
        </div>
      </div>
      <div class="job-description">${jobfilter.description}</div>
      <div class="job-tags">
        <span>${jobfilter.experienceLevel}</span>
        <span>${jobfilter.jobType}</span>
        <span>${jobfilter.salary}</span>
      </div>
      <div class="job-buttons">
        <button class="details-btn">Details</button>
        <button class="save-btn">Save for Later</button>
      </div>
    `;

    resultsContainer.appendChild(card);
    
  });
  document.querySelectorAll('.details-btn').forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const jobId = searchJob.data.jobs[index]._id;
    localStorage.setItem('selectedJobId', jobId);
    window.location.href = '/detailsJob/detailj.html';
  });
});
  
}catch(err){
  console.log(err)
}
  })

document.addEventListener('DOMContentLoaded',async()=>{

  try{
     const userId=localStorage.getItem("userId")
    const token=localStorage.getItem('token')
      const res=await axios.get(`http://localhost:8000/user/userId/${userId}`,{headers:{Authorization:token}})
      document.getElementById("profile-pic").src = 
        `http://localhost:8000${res.data.userid.profile.profilePhoto}`;
      
  }
  catch(err){
    console.log(err)
  }
})
