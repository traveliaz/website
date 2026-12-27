/* Traveliaz currency switch for city pages.
   Tour prices are stored in USD (data-usd), hostel prices in euros as listed on Hostelworld (data-eur).
   Reference rates: 54 EGP per USD, 58 EGP per EUR (Central Bank of Egypt, December 2026). */
(function () {
  var USD_EGP = 54, EUR_EGP = 58, KEY = "tz-cur";
  var cur = "USD";
  try { cur = localStorage.getItem(KEY) === "EGP" ? "EGP" : "USD"; } catch (e) {}
  function fmtUsd(v) { return "$" + (v % 1 ? v.toFixed(2) : String(v)); }
  function fmtEgp(v) { return "EGP " + Math.round(v).toLocaleString("en-US"); }
  function render() {
    document.querySelectorAll("[data-usd]").forEach(function (el) {
      var v = parseFloat(el.getAttribute("data-usd"));
      el.textContent = cur === "EGP" ? fmtEgp(v * USD_EGP) : fmtUsd(v);
    });
    document.querySelectorAll("[data-eur]").forEach(function (el) {
      var v = parseFloat(el.getAttribute("data-eur"));
      el.textContent = cur === "EGP" ? fmtEgp(v * EUR_EGP) : fmtUsd(Math.round(v * EUR_EGP / USD_EGP * 100) / 100);
    });
    var u = document.getElementById("cur-usd"), g = document.getElementById("cur-egp");
    if (u) u.setAttribute("aria-pressed", cur === "USD");
    if (g) g.setAttribute("aria-pressed", cur === "EGP");
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("#cur-usd, #cur-egp");
    if (!b) return;
    cur = b.id === "cur-egp" ? "EGP" : "USD";
    try { localStorage.setItem(KEY, cur); } catch (e) {}
    render();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
