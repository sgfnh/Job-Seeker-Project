document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  //const formData = new FormData(this);
  const email = document.getElementById('email').value
  const password = document.getElementById("password").value;
  const role = document.querySelector('input[name="userType"]:checked').value;

  try {
    const response = await axios.post("http://localhost:8000/user/login", {
      email,
      password,
      role
    });
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem('userEmail', email);
    localStorage.setItem('role',role)
    localStorage.setItem('token', response.data.token);
    localStorage.setItem("userId",response.data.user._id)
    console.log("Login Success:", response.data);
    alert("Login successful!");
    if(role==="recruiter"){
      window.location.href="/createCompany/uio.html";
    }else{

    // Redirect if needed:
    window.location.href = "/dashboard/dashboard.html";}
  } catch (error) {
    console.error("Login Failed:", error.response ? error.response.data : error.message);
    alert("Invalid credentials. Please try again.");
  }
});
