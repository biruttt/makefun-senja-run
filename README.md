# Senja Run — Sunset Ring Flight

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/biruttt/makefun-senja-run/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/biruttt/makefun-senja-run/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

Built for the make.fun bounty [Make the best flight game](https://make.fun/bounty/best-flight-game-20261219-1200).

The sun is going down over the patchwork fields, and you have one little
propeller plane, a tank of daylight, and a trail of glowing rings to thread.
**Senja Run** ("senja" is Indonesian for dusk) is a chase-view arcade flight
game: bank over a winding river and quilted farmland, slip through golden
rings to buy yourself more light, dodge the snow-capped peaks, and grease a
touch-and-go landing on the lamp-lit runway for a big bonus before dark.

## How to play

- **Goal:** score as much as you can before your daylight fuel runs out.
- **Rings:** fly through the glowing rings for **+250** points (a dead-centre
  "perfect" threading pays **+400**) and **+4 seconds** of daylight each.
- **Peaks:** snow-capped mountains rise out of the fields — climb over them or
  steer around them. Clipping one ends the flight.
- **Runway:** every so often a lit runway appears ahead. Come in low, centred
  and not too fast to touch down for **+1000** points and **+18 seconds**,
  then climb away and keep going.
- **Ground:** touching the fields anywhere else ends the flight, as does
  letting the daylight timer reach zero.

## Controls

| Input | Action |
| --- | --- |
| `←` / `→` or `A` / `D` | Bank left / right |
| `↑` / `↓` | Climb / dive |
| Mouse | Steer (move to bank and pitch) |
| `W` / `S` or `Shift` / `Ctrl` | Throttle up / down |
| `P` | Pause / resume |
| `R` or `Enter` | Start / restart |
| `M` | Mute / unmute sound |
| Click | Start (also enables sound) |

## Features

- Chase-view plane with a spinning propeller, sunset-lit wings, glass canopy
  and blinking navigation lights (red port, green starboard, white tail).
- A living sunset scene: gradient sky, low sun with halo, layered clouds,
  early stars, drifting birds, three ridges of mountains, patchwork fields
  scrolling in perspective, a winding river catching the light, trees and
  farmhouses with lit windows.
- A proper instrument HUD: altitude, airspeed and heading readouts, a
  scrolling compass strip, an attitude indicator that rolls with the plane,
  a throttle bar, and a daylight-fuel gauge that turns red when time is short.
- Original synthesized sound via WebAudio oscillators — engine hum that
  follows the throttle, a chime for every ring, and a thud if you crash.
  Sound starts after your first interaction, as browsers require.
- Title screen with instructions, pause, and a game-over debrief with your
  score, rings threaded and landings.
- Deterministic demo scenes for screenshots: open
  `game/index.html?shot=cover` (also `ring`, `runway`, `hud`) to see composed
  auto-flight scenes with no input needed.
- Zero dependencies and zero network requests: one static HTML file with
  inline CSS and JavaScript, drawn entirely with Canvas 2D.

## Run the game

Open `game/index.html` in a desktop browser, or serve the folder statically:

```sh
cd game
python3 -m http.server 8000
# then visit http://localhost:8000/
```

## Run the entry program

`main.ts` (Node 22+, standard library only) copies `game/` and
`screenshots/` into the output directory and writes `dossier.json` there
using the vendored `vendor/makefun-game.ts` helper:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

If `MAKEFUN_OUTPUT_DIR` is not set, output goes to `/output`.

## Layout

- `game/index.html` — the complete game (markup, styles, logic, art, sound).
- `screenshots/` — 1280×720 captures of the game itself, including the demo
  scenes described above.
- `main.ts` — the make.fun entry program that assembles the dossier.
- `vendor/makefun-game.ts` — vendored make.fun game-kit helper (unmodified).
- `repo_about.json` — repository description, homepage and topics.
- `LICENSE` — MIT.

## License

MIT — see [LICENSE](LICENSE).
