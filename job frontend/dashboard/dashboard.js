function showLogin() {
  
  window.location.href = '/login/login.html';
}
function showSignup() {
  
  window.location.href = '/signup/sign.html';
}
document.addEventListener("DOMContentLoaded", function () {
  
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role=localStorage.getItem('role')

  if (isLoggedIn === "true" && role==="student") {
    document.getElementById("loginBtn").classList.add("hidden");
    document.getElementById("signupBtn").classList.add("hidden");
    document.getElementById("profileMenu").classList.remove("hidden");
  }
});
document.addEventListener("DOMContentLoaded", function () {
  
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role=localStorage.getItem('role')

  if (isLoggedIn === "true" && role==="recruiter") {
    window.location.href="/createCompany/recu.html"
  }
});



function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("role")
  localStorage.removeItem('userId')
  alert("Logged out successfully!");
  window.location.href = "/dashboard/dashboard.html";
}
function toggleDropdown() {
  const dropdown = document.getElementById("dropdownMenu");
  dropdown.classList.toggle("hidden");
}


let jobs=[]
const input=document.getElementById('searchJob')

function filterJobs(query) {
  return jobs.filter((job) =>
    job.title.toLowerCase().includes(query.toLowerCase())
  );
}
const filtered = filterJobs(input.value);

//displayJobs(filtered);

const resultsContainer = document.getElementById("results-container");

async function fetchJobs() {
    try {
      const token=localStorage.getItem('token')
      const response = await axios.get('http://localhost:8000/Job/getJob',{headers:{Authorization:token}});
      jobs = response.data.jobs;

      displayJobs(filtered);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
      resultsContainer.innerHTML = "<p style='color: red;'>Failed to load jobs.</p>";
    }
  }
function displayJobs(filtered) {
  const noResults = document.getElementById("no-results");

  const resultCount = document.getElementById("result-count");
  resultsContainer.innerHTML = "";
    if (filtered.length === 0) {
      noResults.style.display = "block";}


else{
  resultCount.textContent = filtered.length;
  
   noResults.style.display = "none";
  filtered.forEach((jobfilter)=>{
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
        <span>${jobfilter.experience}</span>
        <span>${jobfilter.type}</span>
        <span>${jobfilter.salary}</span>
      </div>
      <div class="job-buttons">
        <button class="details-btn">Details</button>
        <button class="save-btn">Save for Later</button>
      </div>
    `;

    resultsContainer.appendChild(card)
    
  });
  
}

}

input.addEventListener("input", () => {
    const query = input.value.toLowerCase();
    const filtered = jobs.filter((job) =>
      job.title.toLowerCase().includes(query)
    );
    document.getElementById("searchMenu").classList.remove("hidden");
    displayJobs(filtered);
  })
  
  fetchJobs()

  document.addEventListener("DOMContentLoaded", () => {
    const email = localStorage.getItem("userEmail"); 
    document.getElementById("profile-email").innerText = email;// Assuming user ID is stored after login
    
    
});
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