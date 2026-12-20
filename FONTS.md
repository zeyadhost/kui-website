# Type for kui

[Allo](https://allo.joshpuckett.me/) sets both the name and the instructions. The square dot on the **i** and the curve of the **u** sit well beside the stepped desktop mark. Optical sizing keeps the strokes open at 18 px. In the comparison below, Geist makes a wider wordmark, Instrument Sans starts heavier, Manrope gives the **k** a sharper joint and Plex Light leaves more air between letters.

JetBrains Mono is the terminal face in [kui’s design guide](https://github.com/zeyadhost/kui/blob/70b47c050fda41d507102bd8477abeee181773cf/DESIGN.md#L25). Its dotted zero and distinct pipe help when reading the ISO filename and copying the shell example. Geist Mono’s slashed zero competes with the slashes in paths.

| Use | Face and weight | CSS size |
| --- | --- | --- |
| Name, opening sentence, section headings | Allo 320 | 60–82, 30–44, 30–40 px |
| Prose, captions and labels | Allo 400 | 18 px prose, 15–16 px secondary text |
| Download, selected tab and F3 | Allo 560 | 16–18 px |
| Commands and inline code | JetBrains Mono 400 | 15–16 px blocks, 0.9 em inline |
| Pairing code boxes | JetBrains Mono 400 | 20–24 px |

The two SIL OFL subsets live in [type.css](fonts/type.css). FontTools trimmed [Allo 1.2.4](https://allo.joshpuckett.me/downloads/Allo-1.2.4.zip) to weights 320–560, fixed roundness at 30 and kept optical sizes 9–32 on auto. JetBrains Mono comes from `@fontsource-variable/jetbrains-mono` 5.3.1. The WOFF2 files weigh 67,524 and 5,220 bytes before base64 encoding. The browser gets both in one high-priority local stylesheet. Both licence files travel with the stylesheet. Keep the [Allo OFL](fonts/allo-OFL.txt) and [JetBrains Mono OFL](fonts/jetbrains-mono-OFL.txt) with any redistributed copies.

The [pairing stylesheet](fonts/pair.css) loads the identical WOFF2 bytes from this origin as files, so its content security policy can exclude data URLs. The download page still uses the embedded subsets.

## Finalists at 1×

Open [the original PNG](review/type-1x.png) at 100% for one device pixel per CSS pixel. Chromium rendered the same strings in each face.

![Allo, Geist, Instrument Sans, Manrope and IBM Plex Sans at display and reading sizes, followed by Geist Mono and JetBrains Mono on the same two commands.](review/type-1x.png)
