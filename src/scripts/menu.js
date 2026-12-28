// Phone menu, and the quote bar at the bottom of the phone screen
var toggle = document.getElementById("menu-toggle");
var menu = document.getElementById("phone-menu");
var bar = document.getElementById("quote-bar");

function setOpen(open) {
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
}
toggle.addEventListener("click", function () { setOpen(menu.hidden); });
menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
document.addEventListener("click", function (e) { if (!e.target.closest(".site-header")) setOpen(false); });
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !menu.hidden) { setOpen(false); toggle.focus(); }
});

// The bar hides while another main quote button, or the form, is on the screen
var seen = new Set();
var watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
  bar.classList.toggle("is-away", seen.size > 0);
});
document.querySelectorAll("main .js-quote, #send").forEach(function (el) { watcher.observe(el); });
