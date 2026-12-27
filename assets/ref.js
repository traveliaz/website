/* Traveliaz partner tracking: remembers ?ref=CODE for 30 days (last click wins), counts the visit,
   tags partner booking links with the code, and reports leads. */
(function () {
  "use strict";
  var SB_URL = "https://diyjzsqkmkwagrpmygxk.supabase.co", SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpeWp6c3FrbWt3YWdycG15Z3hrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNTU1NzAsImV4cCI6MjExMzkzMTU3MH0.xDk-yj2FLFUO2_Ieqy_PVpcMoc9IYgNszpvaNlo5LeU", KEY = "tz_ref", DAYS = 30;
  var ok = !/^__/.test(SB_URL);
  function rpc(fn, body) {
    if (!ok) return;
    try {
      fetch(SB_URL + "/rest/v1/rpc/" + fn, { method: "POST", keepalive: true,
        headers: { "Content-Type": "application/json", apikey: SB_KEY, Authorization: "Bearer " + SB_KEY },
        body: JSON.stringify(body) }).catch(function () {});
    } catch (e) {}
  }
  function read() {
    try { var r = JSON.parse(localStorage.getItem(KEY) || "null"); if (r && Date.now() - r.t < DAYS * 864e5) return r.c; } catch (e) {}
    return null;
  }
  var q = null;
  try { q = new URLSearchParams(location.search).get("ref"); } catch (e) {}
  if (q && /^[a-z0-9][a-z0-9-]{2,23}$/i.test(q)) {
    q = q.toLowerCase();
    try { localStorage.setItem(KEY, JSON.stringify({ c: q, t: Date.now() })); } catch (e) {}
    var once = "tz_ref_seen_" + q;
    var seen = false; try { seen = sessionStorage.getItem(once); sessionStorage.setItem(once, "1"); } catch (e) {}
    if (!seen) {
      var host = ""; try { host = document.referrer ? new URL(document.referrer).hostname : ""; } catch (e) {}
      rpc("track_click", { p_code: q, p_path: location.pathname, p_ref: host });
    }
    // Keep the address bar clean so the code isn't copied around by accident
    try { var u = new URL(location.href); u.searchParams.delete("ref"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {}
  }
  var code = read();
  window.tzRef = {
    code: function () { return read(); },
    lead: function (kind, detail, value) { var c = read(); if (c) rpc("record_referral", { p_code: c, p_kind: kind, p_detail: detail || {}, p_value: value == null ? null : value }); }
  };
  // Tag Travelpayouts links with the partner code (shows up as the sub ID in Travelpayouts reports) and count the click.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest('a[rel~="sponsored"]'); var c = read();
    if (!a || !c) return;
    try {
      var u = new URL(a.href);
      if (/(^|\.)tp\.media$|\.tpo\.lu$|tpk\.lu$/.test(u.hostname)) { u.searchParams.set("sub_id", "ref_" + c); a.href = u.toString(); }
      var dest = u.hostname; if (u.hostname === "tp.media" && u.searchParams.get("u")) dest = new URL(u.searchParams.get("u")).hostname;
      window.tzRef.lead("partner_click", { partner: dest.replace(/^www\./, ""), page: location.pathname });
    } catch (e) {}
  }, true);
})();
