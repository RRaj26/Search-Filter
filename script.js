const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");
const error = document.getElementById("error");

toggleBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "H";
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "S  ";
  }
});


function validateForm(e) {
  e.preventDefault(); // stop page reload

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const email = document.getElementById("email").value;
  const error = document.getElementById("error");
  error.style.display = "block";

  if (username === "") {
    error.className = "error";
    error.textContent = "Username is Required";
  } else if (!email.includes("@")) {
    error.className = "error";
    error.textContent = "Email is Required";
  } else if (password.length < 6) {
    error.className = "error";
    error.textContent = "Password must be at least 6 characters long";
  } else {
    error.className = "success";
    error.textContent = "Form Submitted Successfully";
  }
}
