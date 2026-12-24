// Live server status for the home page, via the public mcsrvstat.us API.
// Expects an element with id="server-status" containing
// [data-status-text] and [data-status-detail] children.
(function () {
  "use strict";

  var ADDRESS = "play.eppic.ca";
  var API_URL = "https://api.mcsrvstat.us/3/" + ADDRESS;
  var TIMEOUT_MS = 8000;
  var REFRESH_MS = 120000; // mcsrvstat caches results for about a minute anyway

  var card = document.getElementById("server-status");
  if (!card) return;
  var textEl = card.querySelector("[data-status-text]");
  var detailEl = card.querySelector("[data-status-detail]");

  function show(state, text, detail) {
    card.setAttribute("data-state", state);
    textEl.textContent = text;
    detailEl.textContent = detail || "";
  }

  function check() {
    var controller = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, TIMEOUT_MS);

    fetch(API_URL, controller ? { signal: controller.signal } : {})
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.online) {
          show("offline", "Offline", "The server might be restarting or updating. Check back soon.");
          return;
        }
        var players = data.players || {};
        var count = typeof players.online === "number" ? players.online : 0;
        var text = "Online, " + count + (count === 1 ? " player" : " players");

        var details = [];
        if (Array.isArray(players.list) && players.list.length) {
          details.push("Playing now: " + players.list.map(function (p) { return p.name; }).join(", "));
        }
        if (data.version) details.push("Version: " + data.version);
        show("online", text, details.join(" · "));
      })
      .catch(function () {
        show("unknown", "Status unavailable", "Couldn't check the server right now. Try refreshing in a minute.");
      })
      .then(function () { clearTimeout(timer); });
  }

  check();
  setInterval(function () {
    if (!document.hidden) check();
  }, REFRESH_MS);
})();
