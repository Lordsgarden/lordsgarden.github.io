// ===== LORDSGARDEN site script =====
(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ----- Mobile menu (listens on the whole page, so it always works) -----
  function setMenu(open) {
    var nav = document.getElementById("nav");
    var btn = document.getElementById("menu-btn");
    if (!nav || !btn) return;
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target || !target.closest) return;

    if (target.closest("#menu-btn")) {
      var nav = document.getElementById("nav");
      setMenu(!(nav && nav.classList.contains("open")));
      return;
    }
    // Close the menu when a link inside it is tapped
    if (target.closest("#nav a")) {
      setMenu(false);
      return;
    }
    // Close the menu when tapping anywhere else
    if (!target.closest(".site-header")) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  function start() {
    // ----- Highlight the link for the current page -----
    var file = location.pathname.split("/").pop();
    if (!file || file === "-") file = "index.html";
    document.querySelectorAll(".nav a").forEach(function (link) {
      if (link.getAttribute("href") === file) {
        link.setAttribute("aria-current", "page");
      }
    });

    // ----- Footer year: 2026 now, then 2026–2027 and so on -----
    var year = document.getElementById("year");
    if (year) {
      var now = new Date().getFullYear();
      year.textContent = now > 2026 ? "2026–" + now : "2026";
    }

    // ----- Scroll reveal -----
    var items = document.querySelectorAll(
      ".section h2, .section .lead, .card, .steps li, .more, .cta .wrap > *, .photo, .panel, .work, .trust div"
    );
    if ("IntersectionObserver" in window && !reduceMotion) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            el.classList.add("show");
            observer.unobserve(el);
            setTimeout(function () { el.style.transitionDelay = ""; }, 1000);
          }
        });
      }, { threshold: 0.15 });

      items.forEach(function (item) {
        item.classList.add("reveal");
        var parent = item.parentElement;
        if (item.classList.contains("card") || item.classList.contains("work") || parent.classList.contains("steps")) {
          var pos = Array.prototype.indexOf.call(parent.children, item);
          item.style.transitionDelay = (pos % 4) * 0.1 + "s";
        }
        observer.observe(item);
      });
    }

    // ----- Ticker: duplicate the list for a seamless loop -----
    var track = document.getElementById("ticker-track");
    if (track) track.innerHTML += track.innerHTML;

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
        var el = document.documentElement;
        var max = el.scrollHeight - el.clientHeight;
        progress.style.width = (max > 0 ? (el.scrollTop / max) * 100 : 0) + "%";
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
// ----- WhatsApp chat button -----
(function () {
  var number = "2347019072963";
  var text = "Hello LORDSGARDEN, I would like to talk about a project.";

  var a = document.createElement("a");
  a.className = "wa-btn";
  a.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", "Chat with LORDSGARDEN on WhatsApp");
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C7 3 3 6.8 3 11.5c0 1.9.7 3.7 1.9 5.1L4 21l4.6-1.3c1 .5 2.2.8 3.4.8 5 0 9-3.8 9-8.5S17 3 12 3z"/></svg><span>WhatsApp</span>';
  document.body.appendChild(a);
})();