# JJ: Web Jumper — handoff notes

Newest first. Each release adds a short section here.

## How this repo is updated (since v8, 4 Dec 2026)
Until v7 Matthew dragged the files onto the GitHub upload page by hand. From v8 on a Claude Code cloud session has this
repository attached and pushes straight to `main`; GitHub Pages redeploys in about a minute. See `CLAUDE.md`.
v8 was built in a desktop session on Matthew's PC and never uploaded; the cloud session rebuilt it by replaying that
session's 34 recorded edits and 10 text replacements onto v7 (every one matched exactly once) and played it before pushing.

## v8 (jj-v8), 2026-12-04

v7 live 3084588. v8 staged: index.html, sw.js (CACHE jj-v8), README.md. Matthew asked for ideas 1,2,3,5,6,7.

- Menu split: title (levels + ENDLESS button), Dress up screen (#dress: hero, hoodie, extras, live preview canvas),
  Options screen (#opts: easy mode, boss name input, laugh record/play/delete).
- LV = per-level copy of LEVELS[i] (or ENDLESS), adjusted for easy mode; update/draw use LV, draw uses themeAt(x) in endless.
- Easy (jj_easy): speed x0.85, gaps x0.72, falls cost no hearts, boss hp 7, slower stomps.
- Hero (jj_hero): AJ after rainbow (boss beaten); drawHero(x,y,o) replaces body of drawJJ; captive() swaps cage kid (drawKid).
- Extras (jj_extra): Cape 120, Cap 250, Bunny ears 400, Crown 650 (coin totals, like hoodies).
- Boss phase 2 at half hp: angry (red, steam), every 4.5 s warn ("JUMP!") -> dive -> STOMP (hurts if on ground) + 2 poos.
- Endless (level index 7, ENDLESS_I): genEndless() streams buildings, prunes behind each second, speed 185 -> 240,
  theme changes every 5000 units; game over shows metres, best in jj_endless.
- Boss name (jj_bossname, max 14, HTML-escaped in messages); laugh (jj_laugh data URL via MediaRecorder, 2.5 s), played
  on flyby (time 2.3 s), boss arrival and angry; falls back to toot. Mic recording untested here (no mic in the pane).
- keydown ignored inside INPUT; global canvas CSS made #preview fixed-position, overridden.
Balance (10 random-tap runs): L1 10, L4 10, L6 10, L7 9; boss 10/12; easy L7 10/10; endless random tapper 1.4-6 km.

