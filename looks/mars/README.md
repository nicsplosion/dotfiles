# mars

A Mars panorama in slate blue, for a 7680x2160 screen: this machine on the left, the home
network on the right.

![mars, at 7680x2160](../../screenshots/mars/ultrawide.jpg)

![the network map, turning](../../screenshots/mars/network-map.gif)

## Colors

| Border | Text | Accent | Graphs |
|---|---|---|---|
| `#7f9bb3` | `#d8e2ea` | `#d6bd98` | `#35506a` → `#7d9cb6` → `#cfdde8` |

## Panels

7680x2160 at 120 % (`panels-wide/`); there is no smaller layout yet:

| Panel | Shows | Size, px | Font | Settings |
|---|---|---|---|---|
| timi | clock | 1247x437 | 34 pt | Chakra Petch Light, no frame, tint or blur |
| systm cpu | CPU | 905x961 | 13 pt | 3D terrain (`3d-mesh`), detail `full` |
| systm mem | memory | 605x394 | 13 pt | detail `full` |
| systm gpu | GPU | 605x297 | 13 pt | detail `more` |
| systm disk | storage | 605x249 | 13 pt | detail `more` |
| vedr | weather | preset `wide` | 13 pt | |
| omr | now playing | 785x316 | 13 pt | dots, album art in dots |
| verk | to-do list (todo.txt) | 785x322 | 13 pt | |
| systm net | network | 657x394 | 13 pt | detail `more`, upload in the same color |

What differs from the screenshot:

- **network** and **fleet**, the 3D map and the machine board, are prototypes and aren't in
  rammi yet, so their places stay empty.
- **vedr** runs there in a bigger panel, with the five-day forecast. Its own panel has fixed sizes.
- Some names and addresses are changed or hidden.

## Fonts and icons

- Fonts: Noto Sans Mono, [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) Light for the clock (both free)
- Icons: [NeoLine](https://github.com/Morzilla/neoline-icons), recolored to `#d6bd98`

## Credits

- **Wallpaper:** a Mars panorama tagged NASA ([Wallhaven](https://wallhaven.cc/w/q2pgd5)), tinted blue. I don't know the original image; corrections welcome.
