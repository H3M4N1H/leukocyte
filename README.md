# Leukocyte

![A white blood cell fighting germs in the Lungs](docs/play.png)

An arcade shooter for the browser and the terminal, written in [Blood](https://github.com/anomalyco/blood) (0.0.30, pre-alpha).
You are a white blood cell. Kill germs before they slip past you and infect the body.

```sh
export PATH="$HOME/.blood/bin:$PATH"
blood run --release              # play
blood test                       # simulation, painting, input and balance tests
blood build -o leukocyte         # make the binary
```

For the browser, `web/build.sh` makes `web/index.html`: one file with the same game compiled to
WebAssembly, ready for any web host.

Needs a truecolor terminal of at least 60x18.

| Input | Action |
|---|---|
| Arrows, WASD, HJKL or mouse | Move (the gun fires itself) |
| Space or click | Shockwave, when O₂ is full |
| P or Esc | Pause |
| Enter | Choose, continue or retry |
| Q | Leave the run, or quit from the menu |

- **Campaign:** 8 levels on a map, from Fingertip to Brain. Winning opens the next and earns 1 to 3 stars.

![The campaign map](docs/map.png)

- **Endless:** waves until you drop, with a superbug every third wave.
- **Customise:** 4 classes, 8 body colours, 8 shot colours, 4 shapes.
- **Items:** antibody (better gun), shield (absorbs a hit), vitamin (health), rapid fire, fever (slows germs), oxygen (fills the shockwave).

Progress is kept in `~/.local/share/leukocyte/save`.

- `levels.blood`: levels, classes and colours
- `app.blood`: menus, input and the save format
- `game.blood`: the simulation, with no I/O
- `render.blood`: pixel drawing, two pixels per cell
- `web.blood`, `web/`: the browser version
- `main.blood`: the terminal loop and save file
