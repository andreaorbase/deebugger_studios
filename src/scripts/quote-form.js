import { CONFIG } from "../config";
import { toast } from "./toast.js";

var form = document.getElementById("drop-form");
var sending = false;

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (sending) return;
  var email = form.elements.email;
  var details = form.elements.details;
  var bad = null; // the first field that needs a fix
  [email, details].forEach(function (el) {
    var ok = el.value.trim() !== "" && el.checkValidity();
    el.classList.toggle("is-invalid", !ok);
    el.setAttribute("aria-invalid", String(!ok));
    if (!ok && !bad) bad = el;
  });
  if (bad) {
    bad.focus();
    toast("Please add your email and what you want done.", "err", 6000);
    return;
  }
  if (!CONFIG.formEndpoint) {
    toast("Thanks! Online sending is not switched on yet, so please DM us for now.", "err", 6000);
    return;
  }
  toast("Sending...", "busy", 0);
  sending = true;
  fetch(CONFIG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      form.reset();
      toast("Got it! We will email you a quote soon.", "ok", 6000);
    })
    .catch(function () {
      toast("Something went wrong. Please try again or DM us.", "err", 6000);
    })
    .finally(function () { sending = false; });
});
