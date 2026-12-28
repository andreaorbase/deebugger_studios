var toastEl = document.getElementById("toast");
var toastTimer;
// type: "busy", "ok" or "err" makes it larger, for form messages. ms: how long it shows, 0 keeps it until the next message.
export function toast(text, type = "", ms = 2600) {
  toastEl.className = "toast show " + type;
  toastEl.textContent = text;
  clearTimeout(toastTimer);
  if (ms) toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, ms);
}
