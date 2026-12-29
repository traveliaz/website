/* Traveliaz currency switch.
   Prices are stored in USD (data-usd), in euros as listed on Hostelworld (data-eur) or in Egyptian pounds (data-egp).
   A value can be a range such as "150-300". Reference rates: 54 EGP per USD, 58 EGP per EUR (Central Bank of Egypt, December 2026).
   Pages can use window.tzCur to format their own prices and to re-render when the visitor switches. */
(function () {
  var USD_EGP = 54, EUR_EGP = 58, KEY = "tz-cur", subs = [];
  var cur = "USD";
  try { cur = localStorage.getItem(KEY) === "EGP" ? "EGP" : "USD"; } catch (e) {}
  function round2(v) { return Math.round(v * 100) / 100; }
  function fmtUsd(v) { v = v >= 20 ? Math.round(v) : round2(v); return "$" + (v % 1 ? v.toFixed(2) : String(v)); }
  function fmtEgp(v) { return "EGP " + Math.round(v).toLocaleString("en-US"); }
  function toEgp(v, unit) { return unit === "egp" ? v : unit === "eur" ? v * EUR_EGP : v * USD_EGP; }
  function fmt(v, unit) {
    var egp = toEgp(v, unit);
    return cur === "EGP" ? fmtEgp(egp) : fmtUsd(unit === "usd" ? v : egp / USD_EGP);
  }
  function fmtRange(raw, unit) {
    var parts = String(raw).split("-").map(parseFloat).filter(function (n) { return !isNaN(n); });
    if (parts.length === 2) {
      if (cur === "EGP") return "EGP " + Math.round(toEgp(parts[0], unit)).toLocaleString("en-US") + "–" + Math.round(toEgp(parts[1], unit)).toLocaleString("en-US");
      return fmt(parts[0], unit) + "–" + fmt(parts[1], unit).replace("$", "");
    }
    return fmt(parts[0], unit);
  }
  function render() {
    ["usd", "eur", "egp"].forEach(function (unit) {
      document.querySelectorAll("[data-" + unit + "]").forEach(function (el) { el.textContent = fmtRange(el.getAttribute("data-" + unit), unit); });
    });
    var u = document.getElementById("cur-usd"), g = document.getElementById("cur-egp");
    if (u) u.setAttribute("aria-pressed", cur === "USD");
    if (g) g.setAttribute("aria-pressed", cur === "EGP");
    subs.forEach(function (fn) { try { fn(cur); } catch (e) {} });
  }
  window.tzCur = {
    get: function () { return cur; },
    fmt: fmt,
    range: fmtRange,
    onChange: function (fn) { subs.push(fn); },
    refresh: render,
    rates: { USD_EGP: USD_EGP, EUR_EGP: EUR_EGP }
  };
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("#cur-usd, #cur-egp");
    if (!b) return;
    cur = b.id === "cur-egp" ? "EGP" : "USD";
    try { localStorage.setItem(KEY, cur); } catch (e) {}
    render();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
