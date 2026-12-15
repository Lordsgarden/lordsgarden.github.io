// Mobile menu: opens and closes the navigation on small screens
var menuBtn = document.getElementById("menu-btn");
var nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Highlight the menu link for the page you are on
var current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach(function (link) {
  if (link.getAttribute("href") === current) {
    link.setAttribute("aria-current", "page");
  }
});

// Footer year
// Footer year: shows 2026 now, then 2026–2027, 2026–2028 and so on
var year = document.getElementById("year");
if (year) {
  var now = new Date().getFullYear();
  year.textContent = now > 2026 ? "2026–" + now : "2026";
}