# atlas

Monochrome with a 3D city map.

![atlas, the desktop](../../screenshots/atlas/desktop.jpg)

![atlas, at 7680x2160](../../screenshots/atlas/ultrawide.jpg)

## Colors

| Border | Text | Accent | Graphs |
|---|---|---|---|
| `#c9ccd1` | `#f2f2f2` | `#ffffff` | `#4a4d52` → `#a4a8ae` → `#ffffff` |

## Panels

2880x1920 at 120 %:

| Panel | Shows | Size, px | Font | Settings |
|---|---|---|---|---|
| mapview | 3D city map | 1864x1428 | 12 pt | corners only, no tint or blur, 420 dots across |
| timi | clock | 440x158 | 12 pt | hairline (`thin`) |
| vedr | weather | 440x158 | 12 pt |  |
| systm cpu | CPU | 440x315 | 12 pt | 3D surface (`3d-mesh`), detail `more` |
| systm mem | memory | 440x203 | 12 pt | detail `more` |
| systm net | network | 440x203 | 12 pt | detail `simple`, upload in the same color |
| omr | now playing | 440x158 | 12 pt | dots, no album art |

7680x2160 at 120 % (`panels-wide/`):

| Panel | Shows | Size, px | Font | Settings |
|---|---|---|---|---|
| mapview | 3D city map | 2900x1618 | 14 pt | corners only, no tint or blur, 600 dots across |
| systm cpu | CPU | 514x517 | 14 pt | 3D surface (`3d-mesh`), detail `more` |
| systm mem | memory | 514x362 | 14 pt | detail `full` |
| systm net | network | 514x310 | 14 pt | detail `more`, upload in the same color |
| timi | clock | 514x181 | 14 pt | hairline (`thin`) |
| vedr | weather | 514x181 | 14 pt |  |
| verk | to-do list (todo.txt) | 514x259 | 14 pt |  |
| stok | stocks and crypto | 514x181 | 14 pt |  |
| omr | now playing | 514x233 | 14 pt | dots, no album art |

## Fonts and icons

- Fonts: Noto Sans Mono
- Icons: [NeoLine](https://github.com/Morzilla/neoline-icons), recolored to `#ffffff`

## Credits

- **Wallpaper:** **[ARTIST + SOURCE LINK: not known yet, find before posting]**, darkened and turned to monochrome
- **Map data:** © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL)
