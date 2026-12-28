// Per-service links, such as /#video-editing, and quote buttons
import { services } from "../data/services";

var select = document.getElementById("service-select");
function applyHash() {
  var h = location.hash.replace("#", "");
  var service = services.find(function (s) { return s.id === h; });
  if (service) select.value = service.name;
}
window.addEventListener("hashchange", applyHash);
applyHash();

document.querySelectorAll(".js-service").forEach(function (a) {
  a.addEventListener("click", function () { select.value = a.getAttribute("data-service"); });
});
