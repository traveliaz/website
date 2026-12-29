/* Traveliaz: "Recommended by solo women" badge on hostel cards.
   A place gets it once 3 or more members marked a 4- or 5-star community review of it as recommended for women travelling solo. */
(function () {
  var URL = "https://diyjzsqkmkwagrpmygxk.supabase.co", KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpeWp6c3FrbWt3YWdycG15Z3hrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNTU1NzAsImV4cCI6MjExMzkzMTU3MH0.xDk-yj2FLFUO2_Ieqy_PVpcMoc9IYgNszpvaNlo5LeU", badges = {};
  function apply(root) {
    (root || document).querySelectorAll(".card h3").forEach(function (h) {
      var n = badges[h.textContent.trim().toLowerCase()];
      if (!n || h.parentNode.querySelector(".solo-badge")) return;
      var b = document.createElement("span");
      b.className = "solo-badge";
      b.textContent = "\u2640 Recommended by solo women (" + n + ")";
      b.title = n + " women travelling solo recommended this place in the Traveliaz community";
      b.style.cssText = "display:inline-block;margin-top:6px;padding:2px 10px;border-radius:999px;background:var(--pink-soft,#fde7f0);color:var(--pink,#e8075b);font-size:.76rem;font-weight:800";
      h.insertAdjacentElement("afterend", b);
    });
  }
  function load() {
    fetch(URL + "/rest/v1/rpc/place_badges", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: "{}" })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        (rows || []).forEach(function (r) { badges[String(r.place).trim().toLowerCase()] = r.reviews; });
        if (!rows || !rows.length) return;
        apply();
        var g = document.getElementById("stay-grid");
        if (g && window.MutationObserver) new MutationObserver(function () { apply(g); }).observe(g, { childList: true });
      }).catch(function () {});
  }
  if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 3000 }); else setTimeout(load, 1200);
})();
