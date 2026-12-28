// Links that open the quote form with a service already selected
import { services } from "../data/services";

var select = document.getElementById("service-select");
function applyHash() {
  var h = location.hash.replace("#", "");
  var service = services.find(function (s) { return s.id === h; });
  if (service) select.value = service.name;
}
window.addEventListener("hashchange", applyHash);
applyHash();

// Quote links from the Projects pages, such as /?service=photo-editing&project=Shirt%20crease%20cleanup#send
var query = new URLSearchParams(location.search);
var asked = services.find(function (s) { return s.id === query.get("service"); });
if (asked) {
  select.value = asked.name;
  var details = document.querySelector("#drop-form [name=details]");
  var project = (query.get("project") || "").slice(0, 80);
  if (project && !details.value) details.value = 'I want something like "' + project + '".\n';
  history.replaceState(null, "", location.pathname + location.hash);
}

document.querySelectorAll(".js-service").forEach(function (a) {
  a.addEventListener("click", function () { select.value = a.getAttribute("data-service"); });
});
