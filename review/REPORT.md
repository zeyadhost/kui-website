# kui website review

12 December 2026 · [Open the site](../index.html) · [Desktop, 1440 px](kui-1440.png) · [Phone, 390 px](kui-390.png)

The [repository root](../) contains the static page, [deployment notes](../DEPLOY.md), [font comparison](../FONTS.md) and [claim audit](../CLAIMS.md). This report covers the 19 files that made up the original static page. The checks did not deploy to Pages.

## Title and motion

[Desktop overlay](overlay-1440.png) · [Phone overlay](overlay-390.png) · [Interaction and compositor checks](motion-checks.txt)

The document, Open Graph and Twitter titles each read `kui`. The other metadata matches the previous version. The desktop gallery uses a 180 ms crossfade and moving underline. All four images expand in place and return to their original slot over 260 ms. Both effects use `cubic-bezier(0.3, 0, 0.2, 1)` with no delay. Chromium reported accelerated transform and opacity layers for the gallery, expanded image, close button and scrim. The blur radius stays fixed.

- All 32 open and close cycles passed across four captures, two viewport sizes, two scrollbar modes and two motion preferences. Click, Enter and Space opened the viewer. Clicking the backdrop, the image or the X closed it. Escape and keyboard activation of the X also worked.
- Focus moved to the X and returned to the exact trigger. Wheel, Page Down and simulated touch input left the page in place. Scrolling resumed after dismissal.
- The image box, tab bounds and next section stayed still at 15 widths, including when captions wrapped. The observer counted zero layout shifts, even including entries associated with recent input.
- Reduced motion produced zero animations. Enabling it during an animation finished the change immediately. With blur support disabled in the test, the fallback drew the ink colour at 90% opacity.

## What readers see

The download comes first, with the live prompt requirement directly below it. The first capture shows the command readers will run in step three. The next example pairs the actual nine-line program with the heap trace it drew after the sender disconnected.

The single 48 rem column uses the Compact palette from the [kui source tree](https://github.com/zeyadhost/kui/tree/27101feab5efdf88ab66c316008eb10a34997728), in `DESIGN.md:4–25` and `kernel/src/gfx/controls.rs:68–85`. The paper is a lighter tint of the surface. Only the ISO action uses the accent. The mark follows the 32 px KuiLogo mask in `assets/icons/carbon/fitted.txt:415–447`. The GitHub link uses the [Simple Icons mark](https://cdn.simpleicons.org/github/172F33) stored locally. The project licence, both font licences and Carbon notices ship with the site.

The one open media slot is the demo. A 1280 × 720 MP4 showing a prompt, the incoming OpenUI Lang and the resulting window updating would match the four native frames. There is no placeholder player or dead link.

## Hallmark 2.0.0

The custom Long Document layout puts the release above the framebuffer. Its five parts are the release and desktop, the OpenUI example, the numbered boot instructions, the limits and the footer. Two fresh-context reviews each requested three fixes. The first shortened the lead, kept the horse visible on shorter screens and made full-size viewing discoverable on phones. The second added the same full-size cue to Heap, placed F3 explicitly inside kui and named the graphics and shell limits. All six were resolved. No waivers.

The final [sloplint output](sloplint.txt) follows. The render pass ran on a byte-for-byte copy of the site so the temporary diagnostics stayed outside the live preview.

```text
render tier: 5 screenshots in .hallmark/shots (1280x800, 1440x900, 1920x1080 folds; 1440 and 375 full pages)
sloplint: clean. 0 FAIL, 0 REFLEX, 0 WARN across 5 file(s).
```

## Copy and claims

I reviewed every sentence with Humanizer 4.0.0’s 26 patterns, including the captions, caveats and status messages. The copy gives the command and its output, names the host dependency and gives a concrete example of the shell’s special handling. It makes no speed or hardware compatibility promises.

The [audit](../CLAIMS.md) maps each claim to the code, release or recorded observation. The owner’s brief supplies two details that source code cannot establish independently, the lack of a saved laptop log and the planned video. The heap test used hand-written OpenUI Lang. No live Gateway request was needed.

## Web Design Guidelines 1.1.0

The review used the bundled guidelines at `434b7f9`. The [browser log](browser-checks.txt) records the measurements. Chromium 160.0.8195.19 ran at 15 widths from 320 through 1920 CSS px. I also checked the first screen in Firefox 161.0.1 at 390 × 844. These are browser checks on a desktop host. They do not cover a physical phone or a screen reader.

| Location | Review result |
| --- | --- |
| `index.html:24–47` | Skip link comes first. Tab then reaches GitHub, the download, the bridge link and the selected capture tab. |
| `index.html:91–162` | Left and Right wrap the tab selection. Home and End select the endpoints. Focus follows selection. The URL restores the active panel on reload. |
| `index.html:170–223` | Tab proceeds through the two visible full-size images, monitor source, checksum, three copy buttons and four footer links. All 16 stops were reached in order. |
| `base.css:19,73` | A visible 2 px focus outline appeared at every stop. No animation ran with reduced motion enabled. There is no scroll animation or autoplay. |
| `site.css:41,70,206,268,317` | The smallest standalone target measured 44 × 48 px. The copy buttons and viewer X measured 48 × 48 px. Inline text links are underlined. |
| `index.html:13–21,58–87,176` | All images reserve their dimensions. The first desktop image has high fetch priority. The two WOFF2 subsets arrive together in the local stylesheet and start decoding in the head. No third-party requests occurred during page load. |
| `copy.js:1–23` | All three clipboard results matched the commands byte for byte. Denying clipboard access selected the text and announced manual copying. With JavaScript off, all four figures and all three commands remain readable. |
| `index.html:167,184,203` | Kept sentence case for the guide headings to match the project’s documentation and the Humanizer review. This is a deliberate exception to the guideline’s title-case preference. |

Cumulative layout shift measured **0** at every width, including a 500 ms delay on the font stylesheet at 390 and 1440. No horizontal overflow or undersized standalone target was detected. At both screenshot sizes, axe-core 4.14.1 reported 42 passing checks, zero violations and zero incomplete checks across WCAG A/AA and best-practice rules.

## Contrast

Ratios use the WCAG sRGB relative luminance formula, rounded to two decimals. The table covers the page’s text, controls and focus states. The screenshots retain the original framebuffer pixels. Each has descriptive alternative text and expands to fit the viewport. The light rules are decorative dividers.

| Use | Foreground | Background | Ratio |
| --- | --- | --- | ---: |
| Headings, prose, navigation on hover, selected tab | #172F33 | #F7FAF9 | 13.41:1 |
| Commands, focused skip link and viewer X | #172F33 | #EDF3F2 | 12.55:1 |
| F3 key, hovered tabs, copy icons and viewer X on hover | #172F33 | #DFE9E8 | 11.38:1 |
| Selected text | #172F33 | #B9E4DB | 10.18:1 |
| Captions, release details, notes, links, step numbers, inactive tabs | #475F62 | #F7FAF9 | 6.49:1 |
| Copy icon | #475F62 | #EDF3F2 | 6.07:1 |
| Download | #F6FCFA | #006C65 | 6.07:1 |
| Download on hover | #F6FCFA | #254B50 | 9.19:1 |
| Download while pressed | #F6FCFA | #172F33 | 13.56:1 |
| Clipboard status | #F7FAF9 | #172F33 | 13.41:1 |
| Focus on paper | #254B50 | #F7FAF9 | 9.09:1 |
| Focus on surface | #254B50 | #EDF3F2 | 8.50:1 |
| Focus on chrome | #254B50 | #DFE9E8 | 7.71:1 |
| kui mark | #126864 | #F7FAF9 | 6.27:1 |

## Release and links

- `make check` passed in the shared working tree, including 94 Rust tests and 15 Python tests. The public ISO matched its SHA-256 and printed [HELLO in QEMU](terminal-check.png).
- [All 21 distinct links and assets](links.txt) returned HTTP 200 with `curl -I -L`. The ISO and checksum each followed one redirect. I also checked the skip target, the two rendered GitHub heading IDs and the buildathon page title. Local paths were checked on port 8000. The quick tunnel returned HTTP 200 and matching bytes for the HTML and all 13 supporting files.
- The future canonical hostname appears once in the HTML. A separate HEAD attempt failed at DNS resolution before deployment. No clickable link points there.
