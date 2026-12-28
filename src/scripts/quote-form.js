import { CONFIG } from "../config";

var form = document.getElementById("drop-form");
var status = document.getElementById("form-status");
var drop = document.getElementById("drop");
var fileInput = document.getElementById("file-input");
var fileNames = document.getElementById("file-names");

function showFiles() {
  var n = fileInput.files.length;
  fileNames.textContent = n === 0 ? "Drop files here or click to upload"
    : n === 1 ? fileInput.files[0].name
    : n + " files selected";
}
fileInput.addEventListener("change", showFiles);
["dragenter", "dragover"].forEach(function (ev) {
  drop.addEventListener(ev, function () { drop.classList.add("is-over"); });
});
["dragleave", "drop"].forEach(function (ev) {
  drop.addEventListener(ev, function () { drop.classList.remove("is-over"); });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var email = form.elements.email;
  var details = form.elements.details;
  var bad = false;
  [email, details].forEach(function (el) {
    var ok = el.value.trim() !== "" && el.checkValidity();
    el.classList.toggle("is-invalid", !ok);
    if (!ok) bad = true;
  });
  status.className = "form-status";
  if (bad) {
    status.textContent = "Please add your email and what you want done.";
    status.classList.add("err");
    return;
  }
  if (!CONFIG.formEndpoint) {
    status.textContent = "Thanks! Online sending is not switched on yet, so please DM us your files for now.";
    status.classList.add("err");
    return;
  }
  status.textContent = "Sending...";
  fetch(CONFIG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      form.reset();
      showFiles();
      status.textContent = "Got it! We will email you a quote soon.";
      status.classList.add("ok");
    })
    .catch(function () {
      status.textContent = "Something went wrong. Please try again or DM us.";
      status.classList.add("err");
    });
});
