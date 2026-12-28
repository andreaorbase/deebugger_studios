// Before / after sliders
document.querySelectorAll(".ba-frame").forEach(function (fig) {
  var range = fig.querySelector(".ba-range");
  function set() { fig.style.setProperty("--pos", range.value + "%"); }
  range.addEventListener("input", set);
  set();
});
