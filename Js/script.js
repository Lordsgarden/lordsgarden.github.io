// ===== LORDSGARDEN site script =====

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ----- Mobile menu -----
var menuBtn = document.getElementById("menu-btn");
var nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "Close" : "Menu";
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      menuBtn.textContent = "Menu";
    });
  });
}

// ----- Highlight the menu link for the current page -----
var current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach(function (link) {
  if (link.getAttribute("href") === current) {
    link.setAttribute("aria-current", "page");
  }
});

// ----- Footer year: 2026 now, then 2026–2027 and so on -----
var year = document.getElementById("year");
if (year) {
  var now = new Date().getFullYear();
  year.textContent = now > 2026 ? "2026–" + now : "2026";
}

// ----- Scroll reveal: fade elements up as they come into view -----
var revealItems = document.querySelectorAll(
  ".section h2, .section .lead, .card, .steps li, .more, .cta .wrap > *, .photo, .panel, .work, .trust div"
);

if ("IntersectionObserver" in window && !reduceMotion) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        el.classList.add("show");
        observer.unobserve(el);
        // Clear the stagger delay afterwards so hover effects feel instant
        setTimeout(function () { el.style.transitionDelay = ""; }, 1000);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) {
    item.classList.add("reveal");
    var parent = item.parentElement;
    if (item.classList.contains("card") || item.classList.contains("work") || parent.classList.contains("steps")) {
      var position = Array.prototype.indexOf.call(parent.children, item);
      item.style.transitionDelay = (position % 4) * 0.1 + "s";
    }
    observer.observe(item);
  });
}

// ----- Ticker: copy the list once so it scrolls in a seamless loop -----
var track = document.getElementById("ticker-track");
if (track) {
  track.innerHTML += track.innerHTML;
}

// ----- Rotating headline word -----
var swap = document.getElementById("swap");
if (swap && !reduceMotion) {
  var words = ["software", "SaaS products", "websites", "mobile apps", "full-stack apps"];
  var w = 0;
  setInterval(function () {
    swap.classList.add("out");
    setTimeout(function () {
      w = (w + 1) % words.length;
      swap.textContent = words[w];
      swap.classList.remove("out");
    }, 300);
  }, 2400);
}

// ----- Spotlight that follows the mouse over the hero -----
var hero = document.getElementById("hero");
if (hero && !reduceMotion) {
  hero.addEventListener("mousemove", function (e) {
    var box = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", e.clientX - box.left + "px");
    hero.style.setProperty("--my", e.clientY - box.top + "px");
  });
}

// ----- Scroll progress bar -----
var progress = document.getElementById("progress");
if (progress) {
  window.addEventListener("scroll", function () {
    var scrolled = document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progress.style.width = (height > 0 ? (scrolled / height) * 100 : 0) + "%";
  });
}