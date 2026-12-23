# dotfiles

Twelve looks for KDE Plasma on Wayland. Each is one wallpaper, one palette and a set of
terminal panels ([rammi](https://github.com/nicsplosion/rammi)) in the same colors.

<!-- looks -->
| Look | | |
|---|---|---|
| [mars](looks/mars/) | Mars in slate blue, with a homelab side (ultrawide only) | ![mars](screenshots/mars/ultrawide.jpg) |
| [noir](looks/noir/) | Monochrome Blade Runner 2049 | ![noir](screenshots/noir/desktop.jpg) |
| [orbit](looks/orbit/) | Minimal monochrome | ![orbit](screenshots/orbit/desktop.jpg) |
| [street](looks/street/) | Blade Runner 2049, foggy street | ![street](screenshots/street/desktop.jpg) |
| [monolith](looks/monolith/) | Blade Runner 2049 in grey and red | ![monolith](screenshots/monolith/desktop.jpg) |
| [signal](looks/signal/) | Rail yard in grey and red | ![signal](screenshots/signal/desktop.jpg) |
| [tyrell](looks/tyrell/) | Syd Mead in amber | ![tyrell](screenshots/tyrell/desktop.jpg) |
| [dust](looks/dust/) | Blade Runner 2049, black on orange | ![dust](screenshots/dust/desktop.jpg) |
| [paper](looks/paper/) | Light theme on a Blade Runner 2049 spinner | ![paper](screenshots/paper/desktop.jpg) |
| [blueprint](looks/blueprint/) | The Blade Runner spinner as a blueprint | ![blueprint](screenshots/blueprint/desktop.jpg) |
| [caliban](looks/caliban/) | Caliban in teal and orange | ![caliban](screenshots/caliban/desktop.jpg) |
| [atlas](looks/atlas/) | Monochrome with a 3D city map | ![atlas](screenshots/atlas/desktop.jpg) |
<!-- /looks -->

Shot in a virtual machine, with sample data in the panels. `street` shows the machine's own
system info, and `mars` is my real desktop with live data.

## What's here

| Path | What |
|---|---|
| `looks/<name>/` | the look's settings, colors and credits, in its README |
| `looks/<name>/rammi.toml` | its theme, for all panels |
| `looks/<name>/panels/`, `panels-wide/` | each panel's place and settings, for 2880x1920 and 7680x2160 |
| `looks/<name>/Look-<name>.colors` | Plasma color scheme |
| `looks/<name>/kitty.conf` | terminal colors |
| `screenshots/<name>/` | `desktop`, and for some `windows` (apps open) and `ultrawide` |
| `config/plasma/bars.js` | the top bar and the dock; **it removes your own Plasma bars first** |
| `config/kwin/` | blur, rounded corners and outline; KZones layouts |
| `config/ghostty/config` | the everyday terminal |
| `start` | runs a look's panels |

## What it uses

- **OS and desktop:** CachyOS, KDE Plasma 6.8, KWin on Wayland
- **Panels:** [rammi](https://github.com/nicsplosion/rammi), terminal programs in Rust that run on the desktop in kitty (0.40 or later)
- **Window effects:** Better Blur DX, KDE-Rounded-Corners
- **Icons:** [NeoLine](https://github.com/Morzilla/neoline-icons), recolored for each look
- **Fonts:** Noto Sans Mono; [Tektur](https://fonts.google.com/specimen/Tektur) (tyrell) and
  [Turret Road](https://fonts.google.com/specimen/Turret+Road) (dust, monolith) and
  [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) (mars) for the clocks

## Use a look

Install [rammi](https://github.com/nicsplosion/rammi) first.

```sh
./start dust             # its panels
./start dust --colors    # and Plasma's color scheme
./start stop
```

`start` leaves the wallpaper, bars, icons and effects alone. The positions are logical pixels at
120 % scale; on another screen, drag the panels into place, and they save it here.

- `mapview`, the city map in `atlas`, is a prototype and isn't part of rammi. `start` skips it.
- dust, paper and the big views in tyrell and atlas have clear panels. Better Blur DX blurs
  every window of class `kitty`, so leave that class out for those.

## Credits

The wallpapers aren't included, because they aren't mine to share. Each look's README names the
artist and links the source where I know them. The map in `atlas` is © [OpenStreetMap
contributors](https://www.openstreetmap.org/copyright).

## License

[MIT](LICENSE-MIT) for the configs and scripts. The color schemes derive from KDE's Breeze Dark
(LGPL-2.0-or-later). The artwork in the screenshots belongs to its artists.
