// Whitelisted players. To add someone, add one line to PLAYERS.
//   username: exactly as it appears in-game. Bedrock (Floodgate) players
//             have a "." in front and spaces become "_", e.g. ".Cool_Gamer".
//   name:     the real-life name to show. This site is public, so first names only.
var PLAYERS = [
  { username: "MrToby11", name: "Toby" },
  { username: "_I_Eat_Dirt_", name: "James" },
  { username: ".Blackwidow66695", name: "Susanna" },
  { username: "Spira1K", name: "Khol" },
  { username: "LokifunZYR", name: "" },
];

(function () {
  "use strict";

  var tbody = document.getElementById("player-list");
  if (!tbody) return;

  function fallbackHead(player) {
    var el = document.createElement("span");
    el.className = "player-head fallback";
    el.setAttribute("aria-hidden", "true");
    el.textContent = (player.name || player.username.replace(/^\./, "") || "?").charAt(0).toUpperCase();
    return el;
  }

  function head(player) {
    // mc-heads.net looks Java skins up by username. Bedrock (Floodgate) names
    // start with "." and aren't available there, so they get the fallback block.
    if (player.username.charAt(0) === ".") return fallbackHead(player);
    var img = document.createElement("img");
    img.className = "player-head";
    img.src = "https://mc-heads.net/avatar/" + encodeURIComponent(player.username) + "/64";
    img.alt = "";
    img.width = 40;
    img.height = 40;
    img.loading = "lazy";
    img.addEventListener("error", function () {
      img.replaceWith(fallbackHead(player));
    });
    return img;
  }

  PLAYERS.forEach(function (player) {
    var tr = document.createElement("tr");

    var userCell = document.createElement("td");
    var wrap = document.createElement("span");
    wrap.className = "player-user";
    var userText = document.createElement("span");
    userText.textContent = player.username;
    wrap.appendChild(head(player));
    wrap.appendChild(userText);
    userCell.appendChild(wrap);

    var nameCell = document.createElement("td");
    nameCell.textContent = player.name;

    tr.appendChild(userCell);
    tr.appendChild(nameCell);
    tbody.appendChild(tr);
  });

  var count = document.getElementById("player-count");
  if (count) {
    count.textContent = PLAYERS.length + (PLAYERS.length === 1 ? " player" : " players") + " on the whitelist.";
  }
})();
