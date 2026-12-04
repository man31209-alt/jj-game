# JJ: Web Jumper — notes for Claude Code

Matthew's phone platformer for his kids (JJ and AJ). Plain HTML/JS in one file, no framework, no build step.
Live at https://man31209-alt.github.io/jj-game/ (GitHub Pages serves this repo's `main` branch root).

## Layout
- `index.html` — the whole game: screens, CSS, code, and all art drawn in code (no image files).
- `sw.js` — service worker for offline play. **Bump the cache name (`jj-vNN`) on every release** or phones keep the old version.
- `manifest.webmanifest`, `icon.svg` — home-screen install.
- `README.md` — what players see on GitHub: controls, levels, features. Keep it in step with the game.
- `HANDOFF.md` — what was built in each version and why. Add a section per release.
- `dev/tests/play.js` — Playwright autopilot (see below).

## Release
1. Edit `index.html`.
2. Test: `python3 -m http.server 8770` from the repo root, then `node dev/tests/play.js OUTDIR` (expects `errs 0`; a random tapper should clear the ordinary levels nearly every time).
3. Bump `jj-vNN` in `sw.js`, update `README.md` and `HANDOFF.md`.
4. Commit and push to `main`. Check the Pages deploy finished:
   `curl -s "https://api.github.com/repos/man31209-alt/jj-game/actions/runs?per_page=1"` (the run's `head_sha` must match and conclude `success`).
5. Tell Matthew what changed, with screenshots; he likes a phone notification when an update is live.
Matthew should not have to upload files through the GitHub website any more.

## Code map (`index.html`)
- v9 changes: no on-screen buttons (tap = jump, tap in air = swing, auto web shots), easy mode default, kittens are squishy dumplings (`kittens`/`saved`/`team`, `drawDumpling`), coins are chips/cookies (`jj_coins`).
- `LEVELS` (7 levels) plus endless mode (level index 7). `LV` is the per-level copy adjusted for easy mode; `themeAt(x)` picks the look in endless.
- `update(dt)` / `draw()` game loop; `startLevel(i)`; `msg()`/`hideMsg()` overlays; `$('id')` element helper.
- Hero: `drawHero`/`drawJJ`, `hero` (`JJ` or `AJ`), `captive()` is whoever is in the cage, `drawKid`.
- Boss: `boss` object (`hp`, `angry` at half health: warn "JUMP!" then stomp), `drawPooMonster`, `bossName()`.
- Saved on the phone in `localStorage`: `jj_coins`, `jj_rainbow`, `jj_hero`, `jj_extra`, `jj_easy`, `jj_endless`, `jj_bossname`, `jj_laugh` (recorded laugh, a data URL), plus best score and stars.
- Test hooks: `window.__jj` (`start(i)`, `step(n)`, `jump()`, `shoot()`, `state`, `hearts`, `P`, `boss`, `cage`, ...). `step` runs the game without waiting for real time.

## Things to keep
- It is for small children: big buttons, a tap a moment early or late still counts, friendly words, nothing scary. Easy mode must stay easy.
- All code and art are original and drawn in code. No characters, names or art from existing games or films.
- Phone first, landscape. Check any new screen at about 812x375.
- The microphone recording (boss laugh) has not been tried on a real phone yet.
