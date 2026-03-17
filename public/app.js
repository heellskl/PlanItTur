// ===== REGISTER =====
function register() {
  let firstname = document.getElementById("firstname").value;
  let lastname = document.getElementById("lastname").value;
  let age = document.getElementById("age").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  const msg = document.getElementById("regMessage");
  const loginBtn = document.getElementById("loginBtn");

  if (!firstname || !lastname || !age || !email || !password) {
    msg.style.color = "yellow";
    msg.textContent = "Please fill all fields.";
    return;
  }

  if (!email.endsWith("@gmail.com")) {
    msg.style.color = "yellow";
    msg.textContent = "Email must be Gmail.";
    return;
  }

  const passRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
  if (!passRegex.test(password)) {
    msg.style.color = "yellow";
    msg.textContent = "Password must contain letters + numbers and be at least 8 characters.";
    return;
  }

  if (password !== confirm) {
    msg.style.color = "yellow";
    msg.textContent = "Passwords do not match.";
    return;
  }

  fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstname, lastname, age, email, pass: password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      msg.style.color = "lightgreen";
      msg.textContent = "Registration successful!";
      loginBtn.style.display = "block";
    } else {
      msg.style.color = "yellow";
      msg.textContent = data.message;
    }
  })
  .catch(err => {
    msg.style.color = "red";
    msg.textContent = "Server error. Try again.";
    console.error(err);
  });
}

function goToLogin() {
  window.location.href = "login.html";
}

// ===== LOGIN =====
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("message");

  if (!email || !password) {
    msg.style.color = "yellow";
    msg.textContent = "Fill all fields";
    return;
  }

  fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      // Сохраняем пользователя в localStorage
      localStorage.setItem("currentUser", data.user.firstname + " " + data.user.lastname);

      // Переход на главную страницу
      window.location.href = data.redirect;
    } else {
      msg.style.color = "yellow";
      msg.textContent = data.message;
    }
  })
  .catch(err => {
    msg.style.color = "red";
    msg.textContent = "Server error. Try again.";
    console.error(err);
  });
}

// ===== PROFILE & LOGOUT =====
window.onload = () => {
  let name = localStorage.getItem("currentUser");
  if (name) {
    let el = document.getElementById("profileName");
    if (el) el.textContent = name;
  }
};

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
