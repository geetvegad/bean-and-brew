// "Open now" sign: open every day 8:00 to 21:00 (local time)
(function () {
  var badge = document.getElementById("open-now");
  if (!badge) return;
  var hour = new Date().getHours();
  var isOpen = hour >= 8 && hour < 21;
  badge.textContent = isOpen ? "Open now" : "Closed. Opens at 8:00 AM";
  badge.classList.add(isOpen ? "is-open" : "is-closed");
})();

// Mobile menu toggle
(function () {
  document.documentElement.classList.add("js");
  var btn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  });
})();
