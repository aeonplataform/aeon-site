/* Diagnóstico AEON: origem da visita e eventos sem dados pessoais. */
(function () {
  var K = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  function origin() {
    var o = {};
    try { o = JSON.parse(sessionStorage.getItem("aeon_origem") || "{}"); } catch (e) {}
    var q = new URLSearchParams(location.search), has = K.some(function (k) { return q.get(k); });
    if (has || !o.landing) {
      o = { landing: location.pathname };
      K.forEach(function (k) { if (q.get(k)) o[k] = q.get(k).slice(0, 200); });
      if (!o.utm_source && q.get("gclid")) { o.utm_source = "google"; o.utm_medium = "cpc"; }
      try { if (document.referrer && document.referrer.indexOf(location.origin) !== 0) o.referrer = new URL(document.referrer).origin; } catch (e) {}
      try { sessionStorage.setItem("aeon_origem", JSON.stringify(o)); } catch (e) {}
    }
    o.page = location.pathname;
    return o;
  }
  var sent = {};
  function event(name, ref) {
    var key = name + (ref ? ref.id : "");
    if (sent[key] && Date.now() - sent[key] < 1500) return;
    sent[key] = Date.now();
    var o = origin(), session;
    try { if (localStorage.getItem("aeon_consentimento") === "todos") session = sessionStorage.getItem("aeon_sessao") || undefined; } catch (e) {}
    var body = JSON.stringify({ name: name, section: "diagnostico", path: location.pathname, session: session,
      origin: { utm_source: o.utm_source, utm_medium: o.utm_medium, utm_campaign: o.utm_campaign, utm_content: o.utm_content, referrer: o.referrer },
      ref_table: ref ? "editorial_diagnostics" : undefined, ref_id: ref ? ref.id : undefined });
    try { if (!navigator.sendBeacon || !navigator.sendBeacon("/api/evento", new Blob([body], { type: "application/json" }))) fetch("/api/evento", { method: "POST", body: body, headers: { "Content-Type": "application/json" }, keepalive: true }); } catch (e) {}
  }
  function start(lead) {
    event("diagnostic_start");
    try { fetch("/api/diagnostico/inicio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lead: lead, origin: origin() }), keepalive: true }); } catch (e) {}
  }
  origin();
  event("page_view");
  window.aeonDiag = { origin: origin, event: event, start: start };
})();
