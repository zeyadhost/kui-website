# kui website review

28 December 2026 · [Homepage](../index.html) · [Deployment](../DEPLOY.md) · [Typography](../FONTS.md) · [Claim audit](../CLAIMS.md)

## Download and desktop

The [v0.4.0 release](https://github.com/zeyadhost/kui/releases/tag/v0.4.0) still supplies the 50.5 MB ISO. I fetched the ISO and SHA256SUMS, verified their digests and ran the exact checksum pipeline. The [release boot](terminal-check.png) shows F3 and the guide’s HELLO result in QEMU with 512 MiB and two virtual CPUs. The [development captures](../CLAIMS.md#development-captures) came from a separate boot. All five are native 1280 × 720 QMP screenshots. The social artwork contains the logo alone.

[Link checks](links.txt) cover the site, sharing metadata, film credits, documentation and release attachments. The [browser results](browser-checks.txt) include local Wrangler and the automatic branch preview at 42967ba. The preview used the same player, page, media and Functions as the documentation update. No production publish was requested.

## Film

Both copies decoded end to end. They preserve the original 16:9 framing, 46-second timeline and AAC bytes. The player made zero MP4 requests before play. The poster weighs 221,766 bytes. A single headless test per viewport measured time from initiating playback to the playing event on the preview. These are observations on this connection, not mobile network benchmarks.

| Browser | 390 × 844, 720p30 | 1440 × 900, 1080p60 |
| --- | ---: | ---: |
| Chromium 158 (Brave) | 773 ms | 1,192 ms |
| Firefox 161 | 948 ms | 947 ms |

The initial static preview returned 200 for a partial request. Chromium played but could not seek. The [range test](../scripts/check-film.mjs) now passes locally and on Pages for both MP4s. Five partial requests per file returned 206 and the right bytes. An out-of-bounds request returned 416. Both full downloads matched the checked-in files. Both browsers sought to 31.8 seconds, displayed the active English cue and entered and exited fullscreen at both sizes.

## Screenshots

Firefox at 1×, with the default dark theme and after selecting light. These are desktop browser viewports, including phone widths.

| Width | Dark | Light | Files viewer |
| --- | --- | --- | --- |
| 1440 px | [Full page](firefox-dark-1440.png) | [Full page](kui-1440.png) | [1440 × 900](overlay-1440.png) |
| 390 px | [Full page](firefox-dark-390.png) | [Full page](kui-390.png) | [390 × 844](overlay-390.png) |

## Visual and keyboard review

The starting point was the teal workbench page at 9bdd282. The column, type, tokens and motion settings stay in place.

| Area | Original intent | What needed attention | Result |
| --- | --- | --- | --- |
| Header | Keep the download easy to find | The film needs room near the top | The button and version stay above the player at both widths. |
| Player | Fit the existing column | A fixed video size would overflow phones | The poster and video share a 16:9 box, 350 or 768 px wide. |
| Gallery | Keep tabs and expand controls separate | Files adds a fourth label | Tabs stay 48 px tall. At 320 px, expand moves to the caption. |
| Captions | Identify the pictured build | New Compact differs from the ISO | The gallery introduction and graph caption identify development screens. |
| Boot guide | Put requirements at the relevant step | Rebooting loses session data | The warning follows the QEMU command. Four copy values match their sources. |
| Pairing | Keep the two-step flow | Some messages used encryption jargon | The code boxes and key handling stay intact. The copy explains what to do next. |

Both engines passed the layout sweep at 14 widths from 320 to 1920 px. All five images opened, closed and returned focus. The tabbed images kept the same bounds. Chromium also checked Arrow keys, Home, End, the Files deep link, reduced motion, scroll lock, scrim dismissal, clipboard denial and no-script image links. Axe passed 42 checks with zero violations or incomplete results in each theme at 390 and 1440 px on the homepage. The [original animation checks](motion-checks.txt) are historical.

## Copy and automated checks

- I reviewed the headline, instructions, captions, transcript and phone messages with antislop-copywriting and Humanizer’s 26 patterns. The feature lists gave way to concrete tasks, including sorting programs by size and watching the heap change. The guide keeps the storage warning and online pairing step. [Rendered Sloplint](sloplint.txt) passed on both pages with no failures, reflex findings or warnings.
- Local Wrangler passed [pairing checks](../scripts/check-pair.mjs) with fixed vectors, including expiry, races and rate limits. Both browsers filled the [eight boxes](pair-390.png). The [verified-code reference](pair-verified-390.png) is from the original pairing review. No real credential was used.
- Lab log tests, the social image check and `make check` on the isolated release tag passed. No physical phone, USB hardware, live provider or printer was tested.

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
