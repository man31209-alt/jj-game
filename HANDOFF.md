# JJ: Web Jumper — handoff notes

Newest first. Each release adds a short section here.

## How this repo is updated (since v8, 4 Dec 2026)
Until v7 Matthew dragged the files onto the GitHub upload page by hand. From v8 on a Claude Code cloud session has this
repository attached and pushes straight to `main`; GitHub Pages redeploys in about a minute. See `CLAUDE.md`.
v8 was built in a desktop session on Matthew's PC and never uploaded; the cloud session rebuilt it by replaying that
session's 34 recorded edits and 10 text replacements onto v7 (every one matched exactly once) and played it before pushing.

## v9 (jj-v9), 2026-12-04

Played v8 with bots first (findings in the session notes): the boss was unbeatable without the small WEB SHOT button, holding SWING could freeze JJ in mid-air, a do-nothing player lost 2-4 hearts per level, and the title was a paragraph of text. v9 builds all ten ideas Matthew picked, plus: kittens became squishy dumplings, coins became chocolate chips and cookies (generic sandwich cookie, no brand names).
- Controls: no on-screen buttons. Tap = jump; a second tap in the air = web swing that lets go by itself (`startSwing`, `P.swing.t`, one per jump via `airSwing`; keys.swing / S still work). Web shots auto-fire at anything ahead or at the boss (shootCd 0.42).
- Easy mode is the default (`jj_easy` defaults to true). In easy, running out of hearts calls `revive()`: back to the halfway flag (`cpB`, `cpX`, `cpReached`), hearts refilled, bubble, no screen. At the boss it just refills and keeps fighting. Falls give a bubble, no heart. Normal mode keeps the old game over, minus the halved score.
- Treats: tokens have `kind` 'chip' (1) or 'cookie' (3), `treatSnd` climbs a scale; level clear drops cookie crumbs. Costs: hoodies 30/100/200/350, extras Cap 0, Cape 60, Bunny 140, Crown 280. Save key is still `jj_coins`.
- Dumplings: `kittens`/`saved` names kept in code; `drawDumpling` (7 colours in `DCOL`, colour fixed per level slot), saved ones follow JJ (`team`, `trail`). Squishy friends room (`#room`, `drawRoom`) shows all 21; tap to squish.
- Title: big PLAY (continues from `unlocked`, or Endless once the family is saved), picture tiles for all levels and Endless (no padlocks), hero preview, stats as icons. Options is a small gear that needs a press-and-hold (`holdBtn`); pause and mute also hold. Dress up: locked items show a progress bar and can be tried on for 2.5 s.
- HUD: level number, progress bar with JJ's head (boss health bar during the fight), 3 dumpling slots, cookie total. Hints are drawn pictures (`hintIcon`), no words. Level banner is just the number. End screens are icons plus numbers. Endless: sparkle every 100 m.
- Bot results after the change (10 runs per level, easy): every bot from "does nothing" to "mashes JUMP" clears all 7 levels including the boss, losing 0-0.3 hearts; normal mode: all clear, a do-nothing bot loses 0.5-4 hearts per level. Hold-SWING bot no longer freezes.
- Not checked on a real phone: the dumpling emoji (U+1F95F) in the HUD and tiles, touch feel of the press-and-hold buttons, and the microphone laugh.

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

