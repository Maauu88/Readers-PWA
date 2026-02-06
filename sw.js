self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("readers-cache").then((cache) => {
      return cache.addAll([
        "login.html",
        "index.html",
        "css/styles.css",
        "js/login.js",
        "js/app.js",
      ]);
    }),
  );
});
