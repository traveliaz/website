/* Cookie consent. Analytics and Travelpayouts scripts wait for "Accept all"; Google tags follow Consent Mode. */
(function () {
  "use strict";
  var KEY = "tz_consent";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(v) {
    var g = v === "all" ? "granted" : "denied";
    if (typeof window.gtag === "function") window.gtag("consent", "update", { ad_storage: g, ad_user_data: g, ad_personalization: g, analytics_storage: g });
    if (v === "all" && typeof window.tzLoadTP === "function") window.tzLoadTP();
    try { (window.dataLayer = window.dataLayer || []).push({ event: "consent_" + (v === "all" ? "granted" : "denied") }); } catch (e) {}
  }
  var css = ".tzc{position:fixed;z-index:80;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));max-width:560px;margin:0 auto;background:var(--surface,#fff);color:var(--ink,#1F1422);border:1px solid var(--line,#ECE5E9);border-radius:18px;box-shadow:0 24px 60px -20px rgba(31,20,34,.45);padding:18px;font:15px/1.5 var(--body,system-ui,sans-serif)}" +
    ".tzc h2{font:700 1.05rem var(--head,system-ui,sans-serif);margin:0 0 6px}.tzc p{margin:0;color:var(--muted,#6B6170);font-size:.9rem}.tzc a{color:var(--pink,#E8075B)}" +
    ".tzc .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.tzc button{font:700 .92rem var(--body,system-ui,sans-serif);border-radius:12px;padding:11px 16px;cursor:pointer;border:1.5px solid var(--line,#ECE5E9);background:transparent;color:inherit;flex:1 1 auto}" +
    ".tzc button.yes{background:var(--pink,#E8075B);border-color:var(--pink,#E8075B);color:#fff}" +
    ".link-btn{background:none;border:0;padding:0;color:var(--pink,#E8075B);font:inherit;text-decoration:underline;cursor:pointer}";
  function show() {
    if (document.getElementById("tzc")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("section"); d.className = "tzc"; d.id = "tzc"; d.setAttribute("role", "dialog"); d.setAttribute("aria-labelledby", "tzc-t");
    d.innerHTML = '<h2 id="tzc-t">Cookies on Traveliaz</h2><p>We use necessary cookies to run the site. With your OK we also use analytics and partner cookies to see what helps travelers and to get credit when you book with our partners. <a href="/privacy/">Privacy policy</a></p><div class="row"><button type="button" class="no">Only necessary</button><button type="button" class="yes">Accept all</button></div>';
    document.body.appendChild(d);
    d.querySelector(".yes").addEventListener("click", function () { set("all"); apply("all"); d.remove(); });
    d.querySelector(".no").addEventListener("click", function () { set("necessary"); apply("necessary"); d.remove(); });
  }
  function init() {
    var v = get();
    if (!v) show(); else if (v === "all" && typeof window.tzLoadTP === "function") window.tzLoadTP();
    document.addEventListener("click", function (ev) { if (ev.target.closest && ev.target.closest("[data-consent-open]")) { ev.preventDefault(); show(); } });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
