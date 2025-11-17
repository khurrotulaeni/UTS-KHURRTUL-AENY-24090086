// LOGIN PAGE
const loginForm = document.getElementById("loginForm");

function showAlert(message) {
  alert(message); 
}

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    showAlert("Email dan Password harus diisi!");
    return;
  }

  if (password !== "24090086") {
    showAlert("Password salah!");
    return;
  }

  showAlert("Login berhasil!");
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
});
