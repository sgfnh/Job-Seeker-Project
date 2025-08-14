const modal = document.getElementById("companyModal");
const cancelBtn = document.getElementById("cancelBtn");
const form = document.getElementById("companyForm");
const setupModal = document.getElementById("setupModal");
const setupForm = document.getElementById("setupForm");
const tbody = document.getElementById("companyTableBody");
const row=document.createElement('tr')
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
    document.getElementById("loginBtn").classList.add("hidden");
    document.getElementById("signupBtn").classList.add("hidden");
    document.getElementById("profileMenu").classList.remove("hidden");
  }
});


document.getElementById("newCompanyBtn").addEventListener("click", () => {
  modal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  form.reset();
});

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("companyName").value;
document.getElementById("setupCompanyName").value=name;
  
console.log(name)
  
  modal.classList.add("hidden");
  setupModal.classList.remove("hidden");
  form.reset();
});
document.getElementById("backBtn").addEventListener("click", () => {
  setupModal.classList.add("hidden");
  modal.classList.remove("hidden");
});
setupForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const name=document.getElementById("setupCompanyName").value;
  const description=document.getElementById("setupDescription").value;
  const website=document.getElementById("setupWebsite").value;
  const location=document.getElementById("setupLocation").value;
  const logo=document.getElementById("setupLogo").files[0];
  console.log(logo)
  const data={
    name:name,
    description:description,
    website:website,
    location:location,
    logo:logo,
    date:new Date().toISOString().split("T")[0]
  }
  //const companyId=localStorage.getItem('companyId')
  try {
    const companyId=localStorage.getItem('companyId')
    const token=localStorage.getItem('token')
    if(companyId){
      const editCompany={
    name:document.getElementById("setupCompanyName").value,
    description:document.getElementById("setupDescription").value,
    website:document.getElementById("setupWebsite").value,
    location:document.getElementById("setupLocation").value,
    logo:document.getElementById("setupLogo").files[0]

  }
     await axios.put(`http://localhost:8000/company/update/${companyId}`,editCompany,{headers:{Authorization:token}})
     localStorage.removeItem('companyId')
     setupModal.classList.add("hidden");
     row.innerHTML = `
      <td><img src=${editCompany.logo} width="30"/></td>
     <td>${editCompany.name}</td>
    <td>${new Date().toISOString().split("T")[0]}</td>
      <td class="action-cell">
    <div class="dropdown-wrapper">
      <span class="dots">⋯</span>
      <div class="dropdown-menu hidden">
        <button class="edit-btn">Edit</button>
      </div>
    </div>
  </td>`
     
    }else{
     const res=axios.post('http://localhost:8000/company/register',data,{headers:{Authorization:token,"Content-Type": "multipart/form-data"}})
     getCompany(data)

    alert("Company details uploaded!");
    setupModal.classList.add("hidden");
    }
    
  } catch (err) {
    console.error(err);
    alert("Upload failed.");
  }
});

function showJob(){
  window.location.href = '/login/login.html';
}
document.addEventListener('DOMContentLoaded',async()=>{

    try{
      const token=localStorage.getItem('token')
  const Jobu=await axios.get('http://localhost:8000/company/get',{ headers: { Authorization: token } })
  Jobu.data.companies.forEach((getcompany) => {
    getCompany(getcompany)
});
    }
    catch(err){
      console.log(err)
    }
  })
//const row = document.createElement("tr");
async function getCompany(getcompany){
  try{
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="http://localhost:8000${getcompany.logo}" width="30"/></td>
     <td>${getcompany.name}</td>
    <td>${new Date().toISOString().split("T")[0]}</td>
      <td class="action-cell">
    <div class="dropdown-wrapper">
      <span class="dots">⋯</span>
      <div class="dropdown-menu hidden">
        <button class="edit-btn">Edit</button>
      </div>
    </div>
  </td>
    `;
    //jobsTableBody.appendChild(row)
    tbody.appendChild(row);
    row.querySelector(".dots").addEventListener("click", (e) => {
  const dropdown = row.querySelector(".dropdown-menu");
  dropdown.classList.toggle("hidden");
    })
    document.addEventListener("click", function (event) {
  const isDropdown = event.target.closest(".dropdown-wrapper");
  if (!isDropdown) {
    document.querySelectorAll(".dropdown-menu").forEach(menu => menu.classList.add("hidden"));
  }
})
row.querySelector(".edit-btn").addEventListener("click", async() => {
  
  setupModal.classList.remove("hidden")
  document.getElementById("setupCompanyName").value = getcompany.name;
  document.getElementById("setupDescription").value = getcompany.description;
  document.getElementById("setupWebsite").value = getcompany.website;
  document.getElementById("setupLocation").value = getcompany.location;
  document.getElementById("setupLogo").file = getcompany.logo;
  
  const companyI=getcompany._id
  localStorage.setItem("companyId",companyI)
  console.log("op",companyI)
  
  })
  }
  catch(err){
    console.log(err)
  }
}
document.getElementById("filterInput").addEventListener("input", function () {
    const val = this.value.toLowerCase();
    [...tbody.children].forEach(row => {
      const name = row.children[1].innerText.toLowerCase();
      row.style.display = name.includes(val) ? "" : "none";
    });
  });
