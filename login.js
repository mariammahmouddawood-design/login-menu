function isStrongPassword(password) {
  let letters = password.replace(/[^a-zA-Z]/g, "").length;
  let numbers = password.replace(/[^0-9]/g, "").length;
  let symbols = password.replace(/[a-zA-Z0-9]/g, "").length;

  
  return password.length >= 6 && letters >= 3 && numbers >= 3 && symbols >= 1;
}

function checkInputs() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let loginBtn = document.getElementById("loginBtn");
  let msg = document.getElementById("msg");

  if (!email || !password) {
    loginBtn.disabled = true;
    msg.style.color = "red";
    msg.textContent = "Please fill all fields";
    return;
  }

  if (!isStrongPassword(password)) {
    loginBtn.disabled = true;
    msg.style.color = "red";
    msg.textContent = "Password is not strong enough";
    return;
  }

  msg.textContent = "";
  loginBtn.disabled = false;
}

function login() {
  window.location.href = "index.html";
}

function resetForm() {
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("loginBtn").disabled = true;

  let msg = document.getElementById("msg");
  msg.style.color = "red";
  msg.textContent = "Form reset, please write again";
}


function togglePassword() {
  let passwordInput = document.getElementById("password");
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
}
