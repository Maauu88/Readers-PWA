// PROTECCIÓN DE RUTA
if (localStorage.getItem("logged") !== "true") {
  window.location.href = "login.html";
}

// Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
