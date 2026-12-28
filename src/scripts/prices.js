// Prices are set in pesos in src/data/services.ts and shown in dollars on request
import { CONFIG } from "../config";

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
  return money(Number(document.querySelector("#" + id + " .price").getAttribute("data-php")));
}
function showPrices() {
  document.querySelectorAll(".price").forEach(function (el) {
    el.querySelector(".amount").textContent = money(Number(el.getAttribute("data-php")));
  });
  currencyBtn.setAttribute("aria-checked", String(currency === "usd"));
}
currencyBtn.addEventListener("click", function () {
  currency = currency === "php" ? "usd" : "php";
  showPrices();
});
showPrices();
