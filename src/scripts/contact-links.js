// Quote button and message links
import { CONFIG } from "../config";
import { toast } from "./toast.js";

if (CONFIG.quoteUrl) {
  document.querySelectorAll(".js-quote").forEach(function (a) {
    a.href = CONFIG.quoteUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });
}
var DM_NAMES = { reddit: "Reddit", messenger: "Messenger", instagram: "Instagram", discord: "Discord" };
document.querySelectorAll(".js-dm").forEach(function (a) {
  var url = CONFIG[a.getAttribute("data-dm")];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", function () {
      toast(DM_NAMES[a.getAttribute("data-dm")] + " link coming soon. Use the quick form for now.");
    });
  }
});
