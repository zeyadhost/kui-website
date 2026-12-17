# kui website review

17 December 2026 · [Open the site](../index.html) · [Deployment notes](../DEPLOY.md) · [Font comparison](../FONTS.md) · [Claim audit](../CLAIMS.md)

## Phone pairing

[Eight boxes at 390 px](pair-390.png) · [Verified test code](pair-verified-390.png)

Typing `52556236` gave `5255-6236`. The dash stays between the two groups, and input stops after eight characters. Chromium 158 checked 320, 360, 390, 430, 768 and 1440 px. The boxes stayed on one line, 52 px high and 29.5–48.5 px wide. Each has a position label within the Pairing code fieldset. Firefox 161 also passed typing, correction and a simulated paste at 390 and 1440 px.

- Keyboard tests covered advance, Backspace on an empty box, arrows, Home, End and correction. Clipboard tests covered lowercase, whitespace, dashes, partial paste, full replacement from a middle box and extra characters. Empty, short and invalid codes showed the existing error without a lookup.
- With local Wrangler and the [fixed test guest](../scripts/check-pair.mjs), step two showed `6069-S5G3` and focused the password field. Change code cleared the form. The test guest fetched the encrypted synthetic message once and decrypted it. The phone cleared both fields. axe-core passed 40 checks on each step with no violations or incomplete results.
- The pairing and lab log suites passed. The relay test included expiry, rate limits, mismatched codes, wrong tokens, concurrent operations and cancellation. No real key, Gateway request or physical Wi-Fi connection was used.

The 12 December theme and motion measurements below remain the baseline. The full-page screenshots and the release checks use v0.3.0.

## Dark default and theme button

| Firefox at 1× | Light | Dark |
| --- | --- | --- |
| 1440 × 900 viewport | [Full page](kui-1440.png) | [Full page](firefox-dark-1440.png) |
| 390 × 844 viewport | [Full page](kui-390.png) | [Full page](firefox-dark-390.png) |

The site starts dark, regardless of the system preference. The pixel icon before GitHub shows the other theme. The button’s accessible name stays “Dark mode” and its pressed state tracks whether dark mode is on. Tab reaches it immediately after the skip link. A 2 px ring follows keyboard focus. The target measured 44 × 44 CSS px, centred on the GitHub icon at both widths.

- In Firefox 161.0.1, I forced the system preference with `layout.css.prefers-color-scheme.content-override`. The dark screenshots show a first visit with the browser set to light (`1`). The light screenshots show a saved choice after a reload with the browser set to dark (`0`). Both local fonts loaded. The full pages measure 1440 × 3231 and 390 × 2925 pixels.
- Click, Enter, Space and simulated touch all switched themes. The choice survived a reload in either direction. Changing the system setting had no effect. When storage was blocked or full, the button still worked for the current visit. With JavaScript off, the button stays hidden and the page stays dark.
- The head script reads `kui-theme` from localStorage before the stylesheets. I disabled Chromium’s cache, delayed all four stylesheets by 450 ms and tested fresh contexts at each width with no saved value, saved dark and saved light. Each ran with the opposite system preference. All six loads had the intended theme before first paint. The first ten rendered frames of each load had the correct background and pressed state.

## Capture tabs and viewer

The tabs have no fill on selection, hover, press or tap. The 2 px underline follows the selection. The hit targets matched [the previous version](https://github.com/zeyadhost/kui-website/commit/06f5a628425c1b9f3ee3b8fa00edc419991e15c7) at both widths in both themes.

| Browser | Desktop | Start menu | Files |
| --- | ---: | ---: | ---: |
| Firefox | 62 × 48 | 83 × 48 | 44 × 48 |
| Chromium | 66 × 48 | 87 × 48 | 44 × 48 |

Chromium recorded zero layout shifts at 15 widths from 320 to 1920 px. Switching themes was instant with either motion preference. Keyboard selection, focus, the Copied message, scroll lock and Escape all passed. The four source PNGs match their original checksums. The rendered desktop pixels inside the frame matched across themes.

The dark viewer dims the page with an 85% teal-black scrim. Chromium also blurred the background. Headless Firefox reported filter support but painted only the dimming layer. Disabling the filter rule in Firefox confirmed that the fallback uses a 95% scrim. The close button has its own opaque surface in both cases.

## Title and motion

[Desktop overlay](overlay-1440.png) · [Phone overlay](overlay-390.png) · [Interaction and compositor checks](motion-checks.txt)

The document, Open Graph and Twitter titles each read `kui`. The browser theme colour stays at desktop teal (`#126864`) in both themes. The desktop gallery uses a 180 ms crossfade and moving underline. All four images expand in place and return to their original slot over 260 ms. Both effects use `cubic-bezier(0.3, 0, 0.2, 1)` with no delay. Chromium reported accelerated transform and opacity layers for the gallery, expanded image, close button and scrim. The blur radius stays fixed.

- All 32 open and close cycles passed across four captures, two viewport sizes, two scrollbar modes and two motion preferences. Click, Enter and Space opened the viewer. Clicking the backdrop, the image or the X closed it. Escape and keyboard activation of the X also worked.
- Focus moved to the X and returned to the exact trigger. Wheel, Page Down and simulated touch input left the page in place. Scrolling resumed after dismissal.
- The image box, tab bounds and next section stayed still at 15 widths, including when captions wrapped. The observer counted zero layout shifts, even including entries associated with recent input.
- Reduced motion produced zero animations. Enabling it during an animation finished the change immediately. With blur support disabled in the test, the light theme drew its fallback at 90% opacity.

## What readers see

The download comes first, with the network requirement and phone pairing link directly below it. The first capture shows the command readers will run in step three. The next example pairs the actual nine-line program with the heap trace it drew after the sender disconnected.

The single 48 rem column uses the Compact palette from the [kui source tree](https://github.com/zeyadhost/kui/tree/0458a84d7607339b0a8a29289797608f362244d7), in `DESIGN.md:4–25` and `kernel/src/gfx/controls.rs:68–85`. The page is lighter than the code surface in light mode and darker in dark mode. Only the ISO action uses the accent. The mark follows the 32 px KuiLogo mask in `assets/icons/carbon/fitted.txt:415–447`. The GitHub link uses the [Simple Icons mark](https://cdn.simpleicons.org/github/172F33) stored locally. The project licence, both font licences and Carbon notices ship with the site.

The one open media slot is the demo. A 1280 × 720 MP4 showing a prompt, the incoming OpenUI Lang and the resulting window updating would match the four native frames. There is no placeholder player or dead link.

## Hallmark 2.0.0

The custom Long Document layout puts the release above the framebuffer. Its five parts are the release and desktop, the OpenUI example, the numbered boot instructions, the limits and the footer. Two fresh-context reviews each requested three fixes. The first shortened the lead, kept the horse visible on shorter screens and made full-size viewing discoverable on phones. The second added the same full-size cue to Heap, placed F3 explicitly inside kui and named the graphics and shell limits. All six were resolved. No waivers.

The [sloplint output](sloplint.txt) covers the homepage and the [pairing page](../pair.html). Hallmark rendered the homepage from a copy of the site and the phone form over local Wrangler so its module scripts and fonts could load.

```text
Homepage
render tier: 5 screenshots in .hallmark/shots (1280x800, 1440x900, 1920x1080 folds; 1440 and 375 full pages)
sloplint: clean. 0 FAIL, 0 REFLEX, 0 WARN across 5 file(s).

Pairing page served by local Wrangler
render tier: 5 screenshots in .hallmark/shots (1280x800, 1440x900, 1920x1080 folds; 1440 and 375 full pages)
sloplint: clean. 0 FAIL, 0 REFLEX, 0 WARN across 4 file(s) and 1 URL(s).
```

## Copy and claims

I reviewed every sentence with Humanizer 4.0.0’s 26 patterns, including the captions, caveats and status messages. The copy gives the command and its output, explains when a network connection is needed and gives a concrete example of the shell’s special handling. It makes no speed or hardware compatibility promises.

The [audit](../CLAIMS.md) maps each claim to the code, release or recorded observation. The owner’s brief supplies two details that source code cannot establish independently, the lack of a saved laptop log and the planned video. The heap test used hand-written OpenUI Lang. No live Gateway request was needed.

## Web Design Guidelines 1.1.0

The original review used the bundled guidelines at `434b7f9`. The [v0.3.0 browser log](browser-checks.txt) records release links, keyboard order, copy controls, theme changes, phone input and the local pairing flow. The [original browser log](https://github.com/zeyadhost/kui-website/blob/726604a2e8f9081b68463c9ff4f2dd91a8c1ef94/review/browser-checks.txt) covers the cold-load, motion and target measurements. These desktop browser checks do not cover a physical phone or screen reader.

| Location | Review result |
| --- | --- |
| `index.html:73–124` | Skip link comes first. Tab then reaches the theme button, GitHub, the download, the phone pairing link and the selected capture tab. |
| `index.html:166–237` | Left and Right wrap the tab selection. Home and End select the endpoints. Focus follows selection. The URL restores the active panel on reload. |
| `index.html:245–303` | Tab proceeds through the two visible full-size images, monitor source, checksum link, Copy link, three command buttons and four footer links. All 18 stops were reached in order. |
| `base.css:19,73` | A visible 2 px focus outline appeared at every stop. No animation ran with reduced motion enabled. There is no scroll animation or autoplay. |
| `site.css:22,56,85,221,260,298,347` | The theme button measured 44 × 44 px and the smallest tab measured 44 × 48 px. Copy link measured 66 × 44 px. The command buttons and viewer X measured 48 × 48 px. Inline text links are underlined. |
| `index.html:62–70,133–162,251` | All images reserve their dimensions. The first desktop image has high fetch priority. The two WOFF2 subsets arrive together in the local stylesheet and start decoding in the head. No third-party requests occurred during page load. |
| `copy.js:1–34` | Copy link copied the GitHub manifest URL. All three command buttons copied the displayed commands byte for byte. Denying clipboard access focused the download link or selected the command for manual copying. With JavaScript off, all four figures and all three commands remain readable. |
| `index.html:242,259,283` | Kept sentence case for the guide headings to match the project’s documentation and the Humanizer review. This is a deliberate exception to the guideline’s title-case preference. |

In the original design review, cumulative layout shift measured **0** at every width, including a 500 ms delay on the font stylesheet at 390 and 1440. No horizontal overflow or undersized standalone target was detected. At both widths, axe-core 4.14.1 passed 42 checks on initial load. After interaction in each theme it passed 43 page checks and 18 in the viewer, with zero violations or incomplete results.

## Contrast

I calculated WCAG relative luminance from the sRGB values in [tokens.css](../tokens.css) and rounded the results to two decimals. Every text pair clears 4.5:1. The lowest is 6.07:1 in light mode and 5.52:1 for selected text in dark mode. The final two rows in each table describe decorative edges that carry no information. No text sits directly on the scrim.

### Light

| Use | Foreground | Background | Ratio |
| --- | --- | --- | ---: |
| Headings, lead, selected or hovered tab and underline | #10272B | #F7FAF9 | 14.84:1 |
| Body, theme icon, GitHub and hovered links | #172F33 | #F7FAF9 | 13.41:1 |
| Commands, hovered theme icon, focused skip link and viewer X | #172F33 | #EDF3F2 | 12.55:1 |
| F3 key, pressed theme icon, hovered or pressed copy button and X | #172F33 | #DFE9E8 | 11.38:1 |
| Selected text | #172F33 | #B9E4DB | 10.18:1 |
| Captions, details, notes, inactive tabs, step numbers, footer and scrollbar | #475F62 | #F7FAF9 | 6.49:1 |
| Copy icon | #475F62 | #EDF3F2 | 6.07:1 |
| Download label and icon | #F6FCFA | #006C65 | 6.07:1 |
| Download on hover | #F6FCFA | #254B50 | 9.19:1 |
| Download while pressed | #F6FCFA | #172F33 | 13.56:1 |
| Copied and manual copy messages | #F7FAF9 | #172F33 | 13.41:1 |
| Focus ring on page | #254B50 | #F7FAF9 | 9.09:1 |
| Focus ring on surface | #254B50 | #EDF3F2 | 8.50:1 |
| Focus ring on chrome | #254B50 | #DFE9E8 | 7.71:1 |
| kui mark | #126864 | #F7FAF9 | 6.27:1 |
| Download fill against page | #006C65 | #F7FAF9 | 6.00:1 |
| Hovered fill against page | #254B50 | #F7FAF9 | 9.09:1 |
| Pressed fill against page | #172F33 | #F7FAF9 | 13.41:1 |
| Decorative dividers | #BACDCC | #F7FAF9 | 1.58:1 |
| Decorative surface against page | #EDF3F2 | #F7FAF9 | 1.07:1 |

### Dark

| Use | Foreground | Background | Ratio |
| --- | --- | --- | ---: |
| Headings, lead, selected or hovered tab and underline | #F1FAF8 | #0F1C1E | 16.40:1 |
| Body, theme icon, GitHub and hovered links | #CADBD9 | #0F1C1E | 12.15:1 |
| Commands, hovered theme icon, focused skip link and viewer X | #CADBD9 | #192B2E | 10.27:1 |
| F3 key, pressed theme icon, hovered or pressed copy button and X | #CADBD9 | #263E41 | 7.93:1 |
| Selected text | #CADBD9 | #295954 | 5.52:1 |
| Captions, details, notes, inactive tabs, step numbers, footer and scrollbar | #9FB9B8 | #0F1C1E | 8.39:1 |
| Pairing characters | #F1FAF8 | #192B2E | 13.86:1 |
| Copy icon and pairing borders | #9FB9B8 | #192B2E | 7.09:1 |
| Download label and icon | #092B2B | #75DBCC | 9.17:1 |
| Download on hover | #092B2B | #9AE9DD | 10.83:1 |
| Download while pressed | #092B2B | #58BFAF | 6.81:1 |
| Copied and manual copy messages | #F1FAF8 | #263E41 | 10.70:1 |
| Focus ring on page | #A0F1E4 | #0F1C1E | 13.44:1 |
| Focus ring on surface | #A0F1E4 | #192B2E | 11.36:1 |
| Focus ring on chrome | #A0F1E4 | #263E41 | 8.77:1 |
| kui mark | #67BFB5 | #0F1C1E | 8.05:1 |
| Download fill against page | #75DBCC | #0F1C1E | 10.59:1 |
| Hovered fill against page | #9AE9DD | #0F1C1E | 12.51:1 |
| Pressed fill against page | #58BFAF | #0F1C1E | 7.87:1 |
| Decorative dividers | #365154 | #0F1C1E | 2.04:1 |
| Decorative surface against page | #192B2E | #0F1C1E | 1.18:1 |

## Release and links

- On 17 December 2026, all four [v0.3.0 downloads](https://github.com/zeyadhost/kui/releases/tag/v0.3.0) matched the [recorded sizes and SHA-256 digests](../CLAIMS.md#release-and-capture-record). The exact copied command passed 12 cases. It accepted the ISO with either, both or neither capture asset present. It rejected missing, renamed and corrupt ISOs, a missing manifest and a manifest without the ISO entry.
- The published ISO booted Compact with 512 MiB and two CPUs on QEMU 11.1.4. The [Terminal capture](terminal-check.png) shows the guide’s HELLO result. The guide uses `-cpu max` to expose RDRAND for Gateway pairing. The boot check ran offline with no writable disk. `make check` passed on tag `0458a84`.
- Headless Chrome 159 checked the version, size, links, commands, image loading and overflow at 15 widths from 320 to 1920 px. At 390 and 1440 px, all 18 focus stops, tab selection, viewer dismissal, theme switching and both clipboard paths passed. axe-core 4.14.1 passed 41 checks with no violations or incomplete results at those widths.
- [The ISO and checksum file](links.txt) each followed one redirect to a GitHub release attachment. Both returned HTTP 200. The release notes returned HTTP 200 directly.
- The canonical and Open Graph URLs point to the [live site](https://kernelui.pages.dev/). Discord, Open Graph and Twitter use the same [1280 × 640 PNG](../assets/social-preview.png). The [180 × 180 touch icon](../apple-touch-icon.png) uses the [favicon path](../kui.svg) in light ink on desktop teal.
