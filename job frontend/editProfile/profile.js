document.addEventListener("DOMContentLoaded", function () {
  
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role=localStorage.getItem('role')

  if (isLoggedIn === "true" && role==="student") {
    
    document.getElementById("profileMenu").classList.remove("hidden");
  }
});
document.addEventListener("DOMContentLoaded", function () {
  
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role=localStorage.getItem('role')

  if (isLoggedIn === "true" && role==="recruiter") {
    window.location.href="/createCompany/uio.html"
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
const userEmail = localStorage.getItem("userEmail");
  const role=localStorage.getItem('role')
  
document.addEventListener("DOMContentLoaded",async()=>{
  
    try{
     
       const roleProfile=document.getElementById('role')
       const emailProfile=document.getElementById('email')
       const phoneProfile=document.getElementById('phone')
       const skills=document.getElementById('skills')
       roleProfile.innerText=role
       
       emailProfile.innerText= "📧"+userEmail
        const token=localStorage.getItem('token')
        const response=await axios.get("http://localhost:8000/application/get",{headers:{Authorization:token}})
       
       response.data.application.forEach((appliedJob)=>{
        const row=document.createElement('tr')
        row.innerHTML=`<td>${appliedJob.job.company}</td>
      <td>${appliedJob.job.jobType}</td>
      <td>${appliedJob.status}</td>`
      document.getElementById('jobTable').appendChild(row)
       })
       
    }
    catch(err){
        console.log(err)
    }
})


const modal = document.getElementById("modal");
const editBtn = document.getElementById("editBtn");
const closeModal = document.getElementById("closeModal");

editBtn.addEventListener("click", () => modal.classList.remove("hidden"));

document.getElementById("updateProfileForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data={
  
  "phoneNumber":document.getElementById("number").value,
  "bio":document.getElementById("bio").value,
  "skills":document.getElementById("skills").value,
  "profilePhoto":document.getElementById("profilePhoto").files[0],
  "resume":document.getElementById("resume").files[0]
  }

  

  try {
    const token=localStorage.getItem('token')
    const res = await axios.post("http://localhost:8000/user/profile/update", data,{headers:{Authorization:token,"Content-Type": "multipart/form-data"}});
    alert("Profile updated successfully!");
    
    
    document.getElementById("profile").src = 
        `http://localhost:8000${res.data.user.profile.profilePhoto}`;
     document.getElementById("href").href = 
        `http://localhost:8000${res.data.user.profile.resume}`;
         document.getElementById("phone").textContent = 
        `📞 ${res.data.user.phoneNumber}`
        
        res.data.user.profile.skills.forEach((spane)=>{
          const skills=document.getElementById('skills')
        const span=document.createElement('span')
        span.classList.add('skill');
          span.innerHTML=`${spane}`
          skills.appendChild(span)
        })
      
    modal.classList.add("hidden");
  } catch (err) {
    console.log(err);
    alert("Profile update failed");
  }
});
document.addEventListener('DOMContentLoaded',async()=>{
  //const userId=localStorage.getItem(userId)
  try{
     const userId=localStorage.getItem("userId")
    const token=localStorage.getItem('token')
      const res=await axios.get(`http://localhost:8000/user/userId/${userId}`,{headers:{Authorization:token}})
      document.getElementById("profile-pic").src = 
        `http://localhost:8000${res.data.userid.profile.profilePhoto}`;
      document.getElementById("profile").src = 
        `http://localhost:8000${res.data.userid.profile.profilePhoto}`;
       document.getElementById("href").href = 
        `http://localhost:8000${res.data.userid.profile.resume}`;
        document.getElementById("phone").textContent = 
        `📞 ${res.data.userid.phoneNumber}`
        
        res.data.userid.profile.skills.forEach((spane)=>{
          const skills=document.getElementById('skills')
        const span=document.createElement('span')
        span.classList.add('skill');
          span.innerHTML=`${spane}`
          skills.appendChild(span)
        })
       document.getElementById('nam').textContent=res.data.userid.fullname 
  }
  catch(err){
    console.log(err)
  }
})