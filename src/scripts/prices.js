// Prices are set in pesos in src/data/services.ts and shown in dollars on request
import { CONFIG } from "../config";
import { services } from "../data/services";

var currency = "php";
var currencyBtn = document.getElementById("currency");
function dollars(n) { // cents only for small amounts
  return n < 10 ? n.toFixed(2) : Math.round(n).toLocaleString("en-US");
}
function money(pesos) {
  return currency === "php"
    ? "\u20b1" + pesos.toLocaleString("en-US")
    : "$" + dollars(pesos / CONFIG.pesosPerDollar);
}
export function priceOf(id) {
  return money(services.find(function (s) { return s.id === id; }).pesos);
}
function showPrices() {
  document.querySelectorAll(".price[data-php]").forEach(function (el) {
    el.querySelector(".amount").textContent = money(Number(el.getAttribute("data-php")));
  });
  currencyBtn.setAttribute("aria-checked", String(currency === "usd"));
}
// Only the home page has the switch. The chat uses priceOf() on every page.
if (currencyBtn) {
  currencyBtn.addEventListener("click", function () {
    currency = currency === "php" ? "usd" : "php";
    showPrices();
  });
  showPrices();
}
