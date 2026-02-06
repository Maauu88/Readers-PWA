// Si ya está logueado, no mostrar login
if (localStorage.getItem("logged") === "true") {
  window.location.href = "index.html";
}

function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user && pass) {
    localStorage.setItem("logged", "true");
    window.location.href = "index.html";
  } else {
    alert("Completa todos los campos");
  }
}
