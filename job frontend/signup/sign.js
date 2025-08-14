document.getElementById("signupForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = document.getElementById("signupForm");
  
    const fullname=document.getElementById("name").value
    const email=document.getElementById("email").value
    const phoneNumber=document.getElementById("phone").value
    const password=document.getElementById("password").value
   
    const role = document.querySelector('input[name="userType"]:checked').value;
    
  const userDetails={
    fullname:fullname,
    email:email,
    phoneNumber:phoneNumber,
    password:password,
    role:role
  }
  console.log(userDetails)
  try {
    const response = await axios.post("http://localhost:8000/user/register", userDetails,) 
      
    console.log("Success:", response.data);
    alert("Signup successful!");
  } catch (error) {
    console.error("Error:", error.response ? error.response.data : error.message);
    alert("Signup failed. Please try again.");
  }
});