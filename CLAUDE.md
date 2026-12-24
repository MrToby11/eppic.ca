# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Website for the **Eppic SMP**, a private, whitelisted Minecraft server for the owner (Toby), their cousins and their friends. Many players are children. The original brief is in `instructions.txt`, which is listed in `.gitignore`.

## Hard constraints

- **Static only:** plain HTML, CSS and a little vanilla JavaScript. No frameworks, no build step, no npm or other package manager.
- **Everything served lives in `site/`.** The site is hosted on the owner's homelab behind Caddy, which is already configured along with DNS. Only the site code is in scope, not server config.
- **Links:** use relative links between pages, and write URLs without `.html` (`href="join"`; home is `href="./"`). Caddy resolves the extension.
- **Read-only site:** no forms, logins or anything else that accepts user input. `mailto:` links are fine.
- **Public repo:** never commit tokens, internal IPs, admin info or other secrets. On the players page, show first names only.
- **No git actions:** the owner handles all git operations. Don't commit, push or branch. Keeping `.gitignore` up to date is fine.
- **Mobile-first:** most visitors use phones.

## Structure

- `site/*.html`: Home (`index`), `join`, `map`, `rules` and `players`.
- **The shared header is copied by hand into every page, on purpose.** Any change to the header or nav must be made in all 5 files. Only the `aria-current="page"` link differs between them. The footer is also duplicated, except `map.html` has no footer.
- `css/style.css`: the one stylesheet. Colours are CSS variables in `:root` (grass, dirt and stone) over a subtle checkerboard background. Keep the Minecraft feel to the colours only: the owner rejected pixel fonts and blocky, bevelled Minecraft-style buttons as "too minecrafty". Use system fonts and normal, rounded web buttons and cards.
- `js/status.js`: live status from `https://api.mcsrvstat.us/3/play.eppic.ca`. It is loaded **only on the home page** and fills the `#server-status` card, showing online/offline, the player count, who is playing and the version. On timeout or error it shows "Status unavailable".
- `js/players.js`: the `PLAYERS` array at the top (`username` and first `name` only) is the whitelist shown as a table on the players page. The page doesn't show whether someone plays Java or Bedrock. Heads come from `mc-heads.net/avatar/<username>`. Bedrock names (starting with `.`), and any head that fails to load, get a CSS fallback block with their initial.
- There is no tab icon or logo, on purpose. Each page has `<link rel="icon" href="data:,">` so browsers don't request `/favicon.ico`, and the header shows just the text "Eppic SMP".
- The owner edits page wording directly and writes in the first person ("contact me (Toby)"). Keep their wording when making other changes.
- `js/copy.js`: copy-to-clipboard buttons (`data-copy`). The buttons start `hidden` and are only shown when the clipboard API is available.
- `map.html` puts `https://map.eppic.ca` (BlueMap) in a full-height iframe. This only works while map.eppic.ca doesn't send `X-Frame-Options` or a CSP `frame-ancestors` header.

## Server facts used in the content

- Address: `play.eppic.ca`, with Bedrock on port 19132.
- Java Fabric server with Geyser and Floodgate. Bedrock names get a `.` prefix and spaces become `_`.
- Mostly vanilla, with no land claims. The Ledger mod logs block and chest changes so griefing can be rolled back.
- Version: the latest release, currently 26.4.1. **When the version changes, update it in both `join.html` and `rules.html`.**
- Whitelist requests and contact: `eppicsmp@gmail.com`.
- The mods and datapacks list is in the "Server info" card in `rules.html`.

## Development

There is no build or test tooling. To preview locally, run `python3 -m http.server -d site` and open the `page.html` files directly. The basic local server doesn't resolve URLs without `.html` the way Caddy does, so clicking nav links locally will 404.
