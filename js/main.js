function showRegister() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  loginForm.classList.add("fade-out");
  setTimeout(() => {
    loginForm.classList.add("d-none");
    registerForm.classList.remove("d-none");
    registerForm.classList.add("fade-in");
    loginForm.classList.remove("fade-out");
  }, 400);
}

function showLogin() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  registerForm.classList.add("fade-out");
  setTimeout(() => {
    registerForm.classList.add("d-none");
    loginForm.classList.remove("d-none");
    loginForm.classList.add("fade-in");
    registerForm.classList.remove("fade-out");
  }, 400);
}

// Register new user
function register(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let pass = document.getElementById("password").value.trim();
  let confirm = document.getElementById("confirm").value.trim();
  let error = document.getElementById("regError");
  error.innerText = "";

  if (!name || !email || !pass || !confirm) {
    error.innerText = "All fields are required!";
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    error.innerText = "Invalid email format!";
    return;
  }
  if (pass !== confirm) {
    error.innerText = "Passwords do not match!";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.some(u => u.email === email)) {
    error.innerText = "Email already exists!";
    return;
  }

  users.push({ name, email, pass });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! You can now login.");
  showLogin();
}

//  Login
function login(e) {
  e.preventDefault();
  let email = document.getElementById("loginEmail").value.trim();
  let pass = document.getElementById("loginPass").value.trim();
  let error = document.getElementById("loginError");
  error.innerText = "";

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email && u.pass === pass);

  if (!user) {
    error.innerText = "Invalid email or password!";
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(user));
  showHome();
}

//  Show Home Section
function showHome() {
  document.getElementById("loginForm").classList.add("d-none");
  document.getElementById("registerForm").classList.add("d-none");
  const home = document.getElementById("homeSection");
  home.classList.remove("d-none");
  home.classList.add("fade-in");

  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  document.getElementById("welcomeUser").innerText = `Welcome, ${user.name}!`;
}

//  Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  document.getElementById("homeSection").classList.add("d-none");
  showLogin();
}
