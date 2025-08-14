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

document.addEventListener("DOMContentLoaded", async function () {
  try{
  
  const jobId = localStorage.getItem('selectedApplicantId');

  if (!jobId) {
    alert("Job ID not found!");
    return;
  }
  const token=localStorage.getItem('token')
        
        const response = await axios.get(`http://localhost:8000/application/${jobId}/applicants`,{headers:{Authorization:token}});

        const tableBody = document.getElementById("applicantsTableBody");
      const count = document.getElementById("count");
      const applicants=response.data.josA
      const applicantsA=response.data.applicantsCount
      //console.log("yu",applicants)
      
      count.textContent = (`${applicantsA}`);

      if ( applicantsA=== 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#777;">No applicants yet.</td></tr>`;
        return;
      }

      applicants.forEach((applicantE,index)=>{
        const row = document.createElement("tr");
        const applicantionId = applicantE._id;
        //console.log(applicantId)
        row.innerHTML = `
          <td>${applicantE.applicant.fullname}</td>
          <td>${applicantE.applicant.email}</td>
          <td>${applicantE.applicant.phoneNumber}</td>
          <td><a href="${applicantE.resumeUrl}" target="_blank">Download resume.pdf</a></td>
          
          <td class="action-cell">
          <div class="dropdown-wrapper">
      <span class="dots">⋮</span>
      <div class="dropdown-menu hidden">
      <button onclick="updateStatus('${applicantE._id}', 'accepted')">Approve</button>
              <button onclick="updateStatus('${applicantE._id}', 'rejected')">Reject</button>
        
      </div>
    </div>
      </td>
        `;

        tableBody.appendChild(row);
        
        row.querySelector(".dots").addEventListener("click", (e) => {
  const dropdown = row.querySelector(".dropdown-menu");
  dropdown.classList.toggle("hidden");
    })
   
})
      
    
        
  }
  catch(err){
    console.log(err)
  }
  
});

async function updateStatus(applicationId, status) {
    try {
      const token=localStorage.getItem('token')
      await axios.post(
        `http://localhost:8000/application/status/${applicationId}/update`,
        { status },
        { headers: { Authorization: token } }
      );
      alert(`Status updated to ${status}`);
      
    } catch (error) {
      console.error("Error updating status:", error);
    }
  }