# kui website review

20 December 2026 · [Homepage](../index.html) · [Deployment notes](../DEPLOY.md) · [Font comparison](../FONTS.md) · [Claim audit](../CLAIMS.md)

## Release checks

- All four [v0.4.0 assets](https://github.com/zeyadhost/kui/releases/tag/v0.4.0) returned 200 and matched the [recorded sizes and SHA-256 digests](../CLAIMS.md#release-and-capture-record). The published manifest verified the ISO, PNG and ZIP.
- The copied checksum command passed all 12 cases. It accepted a valid ISO with either, both or neither of the capture assets. It rejected missing, renamed and corrupt ISOs, a missing manifest and a manifest without the ISO entry.
- QEMU 11.1.4 TCG booted the published ISO with `-cpu max -m 512 -smp 2` and optical boot. F3 opened Terminal. The [test capture](terminal-check.png) shows the guide’s `HELLO` result. The gallery’s [Terminal](../captures/terminal.png) shows the empty prompt from the release archive.
- A separate KVM boot reproduced the [heap trace](../captures/heap.png). All three peaks appeared after the serial sender disconnected. Both guests ran offline. Neither boot exercised the intermittent [UEFI USB firmware timeout](https://github.com/zeyadhost/kui/issues/17). Physical Wi-Fi, a Gateway reply and a printed receipt on the Latitude remain unverified.
- `make check` passed in an isolated checkout of [70b47c0](https://github.com/zeyadhost/kui/tree/70b47c050fda41d507102bd8477abeee181773cf). The [check output](browser-checks.txt) also covers lab log handling, pairing with fixed vectors and the 1280 × 640 social image.
- [HEAD checks](links.txt) followed redirects on both pages, the sharing metadata, static files and linked documentation. The ISO and SHA256SUMS each followed one redirect to the release attachment. The canonical URL still points to [production](https://kernelui.pages.dev/). Its HTTP status alone does not establish which commit is live.

## Screenshots

Firefox 161.0.1 captured the page at 1×. The dark screenshots show a fresh visit with the system set to light. The light screenshots show the saved choice after a reload with the system set to dark.

| Width | Dark | Light | Terminal viewer |
| --- | --- | --- | --- |
| 1440 px | [Full page](firefox-dark-1440.png) | [Full page](kui-1440.png) | [1440 × 900](overlay-1440.png) |
| 390 px | [Full page](firefox-dark-390.png) | [Full page](kui-390.png) | [390 × 844](overlay-390.png) |

## Visual and keyboard review

The reference was the existing teal workbench page at `1c3ea04`. Its 48 rem column, palette, typefaces and motion settings stay in place.

| Area | What to preserve | What changed or needed attention | Result at 390 and 1440 px |
| --- | --- | --- | --- |
| Download | Version, size and architecture beside or below the button | New release size and target | v0.4.0, 50.5 MB and x86-64 stay together. |
| Gallery | Three native frames with the same bounds | Terminal has a longer label than Files | All tabs are 48 px high. The expand control stays clear. |
| Captions | Describe the visible screen and give readers something to try | The old desktop showed a different scene | The first frame shows System, Run and OpenUI. Each command is a suggestion. |
| Heap | Legible source and trace in the viewer | The earlier frame lacked evidence for this ISO | A fresh capture shows all nine lines and three peaks. |
| Guide | Match displayed and copied commands | Firefox collapsed two spaces between balanced code spans | Normal whitespace preserved at least 9 px between adjacent arguments on the same line in both browsers. |
| Limits | Keep hardware caveats visible | The Wi-Fi build and printer need separate qualifications | The limitations stay in the page flow without an extra interaction. |

[Browser results](browser-checks.txt) cover 15 widths from 320 to 1920 px. Chromium checked all four copy targets and their clipboard-denied paths, GET query links for each tab, the no-script gallery and both motion preferences. Arrow keys, Home and End select a capture. The visible image keeps its dimensions. The viewer locks scrolling, closes on Escape, X or backdrop click and returns focus to its trigger. Firefox also passed Start menu → Terminal → viewer → Escape.

The skip link comes first. Tab reaches the theme button, source, download, pairing link, selected tab and visible image before the example, guide and footer. In each theme at 390 and 1440 px, axe-core 4.14.1 passed 41 checks with no violations or incomplete results. The [original compositor tests](motion-checks.txt) are historical evidence for the unchanged motion code.

## Copy and lint

I checked the revised copy against Humanizer’s 26 patterns and the [tagged sources](../CLAIMS.md). The guide keeps optional commands out of the boot sequence. Pulse names both approvals, and the notes flag possible charges for Wat and Monid. The demo video slot remains text only.

[Hallmark Sloplint output](sloplint.txt) covers the homepage and the pairing page. Both passed the rendered checks with zero failures, reflex findings or warnings.

## Phone pairing

The relay checks ran against a fresh local Wrangler database and KV store with fixed test data. They covered code and key mismatch, expiry, one-time fetch, concurrency, cancellation and rate limits. No real key or external Gateway request was used. The pairing UI is unchanged. The [eight boxes](pair-390.png) and [verified test code](pair-verified-390.png) are reference screenshots from 17 December.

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
