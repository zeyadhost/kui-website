# What supports the page

The [v0.3.0 release](https://github.com/zeyadhost/kui/releases/tag/v0.3.0) was published on 17 December 2026. Source references use [tag commit 0458a84](https://github.com/zeyadhost/kui/tree/0458a84d7607339b0a8a29289797608f362244d7). The screenshots below all show the published ISO.

## Page copy

Line numbers in the first column refer to [index.html](index.html). Image rows cover both captions and alternative text.

| Lines | Claim | Evidence |
| --- | --- | --- |
| 7–8, 13–14, 21–22, 32, 77, 108 | kui is an experimental x86-64 Rust OS. It boots its own desktop and draws windows a model describes. | `README.md:9–15,100–107`, `kernel/src/main.rs:145–181,336–362`, `kernel/src/os/desktop.rs:455–497`. |
| 15–19, 23–24, 37–38 | The sharing image shows the pixel diamond and kui wordmark on teal. | [Preview](assets/social-preview.png), [source artwork](assets/kui-wordmark-dark.svg) and [render check](scripts/check-social-preview.py). |
| 110–116 | The x86-64 ISO is v0.3.0 and 29.7 MB. | The [release ISO](https://github.com/zeyadhost/kui/releases/download/v0.3.0/kui-v0.3.0-x86_64.iso) is 29,720,576 bytes, or 29.7 MB to one decimal place. See the verified digests below. |
| 118 | OpenUI Gateway needs a network connection. Start → Gateway setup opens pairing with a phone. | `README.md:100–111`, `CHANGELOG.md:15`, `kernel/src/os/launcher.rs:245–256` and `userspace/gateway.c:210–253`. The guest needs IPv4, DNS, an accurate UTC clock and RDRAND. The eight-character code expires after five minutes. |
| 120–136 | The Compact desktop shows System, the HELLO pipeline and a CPU-rendered horse in QEMU. | [Desktop](captures/desktop.png) shows the software rasterizer message. `scripts/pack-bin.py:16` maps horse to glmark2. See `userspace/glmark2.c:128–205` and `README.md:296–306`. |
| 139–149 | The Start menu opens with Run selected and Gateway setup above About kui. | [Start](captures/start.png) from the release archive, `scripts/release-assets.py:31–45` and `kernel/src/os/launcher.rs:245–256`. |
| 152–162 | Graphical Files shows the projects folder with selection and keyboard focus. | [Files](captures/files-selection.png), `DESIGN.md:75–76` and `scripts/check-files.py:79–89`. |
| 243 | kui implements its own kernel, shell and window manager for x86-64. | `kernel/src/main.rs:145–181`, `userspace/sh/main.rs:74–107`, `kernel/src/task/sched/compositor.rs:68–114,139–188` and `scripts/compositor.c:26–75`. The ISO also contains third-party programs. |
| 243 | It boots from USB and runs some static Linux binaries. | `README.md:494`, `scripts/check-boot.py:25–64`, `CHANGELOG.md:113–116`, `scripts/build-iso.sh:55–59,93` and `scripts/linux-text.c:1`. The pipeline in the guide exercises one of those binaries. |
| 244 | A paired guest can use Run or the Terminal command `gateway ask` for a prompt. | `README.md:102–111`, `kernel/src/os/mod.rs:833–846,915–923` and `userspace/gateway.c:340–357,389–408`. The guest can contact Gateway directly over HTTPS. Unpaired guests have local demos and an optional serial bridge. |
| 244 | The AI layer is thin. The model describes a window in OpenUI Lang. The kernel supplies live data and draws the controls into the framebuffer. | `openui-core/src/parser.rs:601–609`, `kernel/src/os/state.rs:986–1011`, `kernel/src/os/desktop.rs:455–497` and `kernel/src/ui/renderer.rs:129–169,237,259,358,403`. |
| 251–254 | The nine-line monitor kept updating after the serial sender disconnected. Three launches of horse produced three peaks. | [Source](heap.oui.txt), [capture](captures/heap.png) and the experiment below. `kernel/src/os/state.rs:266–275,986–1011` records and exposes heap history. |
| 262–267 | Save SHA256SUMS beside the ISO and require the ISO’s own success line. | The [published manifest](https://github.com/zeyadhost/kui/releases/download/v0.3.0/SHA256SUMS) lists the ISO, PNG and ZIP. `LC_ALL=C` fixes the output language and `grep -Fx` requires exactly `kui-v0.3.0-x86_64.iso: OK`. A valid capture alone cannot satisfy the check. |
| 270–271 | The command boots Compact with two CPUs and 512 MiB. | `README.md:13,104,348`, `scripts/check-boot.py:34–37` and `kernel/src/task/sched.rs:939–950`. QEMU 11.1.4 reported RDRAND on `max` and no RDRAND on `qemu64`. The [test boot](review/terminal-check.png) used TCG, headless display, QMP, serial output and no NIC. |
| 272 | Rebooting clears home and the paired key in this setup. | The command attaches only the ISO. `README.md:109,219` describes the vault and RAM-only home without a tagged persistent volume. |
| 275–276 | F3 opens Terminal. The pipeline prints HELLO. | `kernel/src/os/mod.rs:1493–1496`, `scripts/pack-bin.py:10–15`, `scripts/linux-text.c:101–112` and the [test output](review/terminal-check.png). |
| 277 | Terminal includes `monid` for tool calls. It uses its own key and can spend credit. | `README.md:15,127–137`, `CHANGELOG.md:21` and `scripts/pack-bin.py:9`. No paid calls were made for this review. |
| 136, 285 | The optional QEMU helper uses the host GPU. Bare-metal rendering runs on the CPU. | `README.md:296–312`, `scripts/run.sh:133–137` and `scripts/check-gpu.py:98–122`. |
| 285 | The Intel GPU probe on a Latitude 5450 reported “GGTT busy”. | `README.md:310–328`, `CHANGELOG.md:71` and the [hardware photograph](https://github.com/zeyadhost/kui/blob/v0.3.0/assets/probe/meteor-lake-7d45-hardware.png) document the scan of the root GuC slot at `a3a7937`. It stopped before writing. The earlier “GGTT occupied” observation had no saved log. |
| 286 | The Intel 8260 requires a separate experimental build. A real desktop Gateway reply on the Latitude remains unverified. | `README.md:15,437–445,530`, `CHANGELOG.md:9–11,36` and [the lab record](https://github.com/zeyadhost/kui/blob/v0.3.0/docs/evidence/2026-12-16-wifi-online-latitude.md). The laptop uploaded a boot log. The saved record ends at DHCP. The laptop displayed the HTTP 201 acknowledgement. |
| 287 | The shell special-cases `ls /home`. `ls -l` runs `/bin/ls`. | `userspace/sh/main.rs:86–107,142–145` and `README.md:189–191`. |
| 44–45, 293–303 | Demo video status, project links and licences. | The project brief reserves the video slot. The release and tagged tree supply no demo MP4. `README.md:526–534` covers licensing. See [HEAD results](review/links.txt). |

## Phone pairing

The eight boxes in [pair.html](pair.html) collect the two groups shown by kui. [pair.js](pair.js) joins their values and calls [parseCode](pair-protocol.js) before lookup. The phone verifies the returned guest public key before showing the grouped code and asking for a Gateway key. See `README.md:104–109` and [the synthetic pairing test](scripts/check-pair.mjs).

With the [published phone code](pair-crypto.js), the [relay](functions/api/pair/%5B%5Baction%5D%5D.js) sees the code, IP address, public keys, expiry, token, nonce and ciphertext, but it receives neither the plaintext Gateway key nor either X25519 private key. This assumes the phone loads the intended page and the code comes from the user’s own kui screen.

## Release and capture record

The downloaded files matched the SHA-256 values in the [release notes](https://github.com/zeyadhost/kui/releases/tag/v0.3.0). The manifest also verified all three assets it lists.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| kui-v0.3.0-x86_64.iso | 29,720,576 | `91304be9a783fc77f1db32ec68bc0334264b7aa6d9aaac5dc6562dae20814572` |
| SHA256SUMS | 267 | `5cccbc88a7d095f2b1034ce20c9e6e481110d886b9b20209145b93ae096b7647` |
| kui-v0.3.0-captures.zip | 141,792 | `03299371ef696a3a811f80515b9f3566eb48e800e73ac763311b46d52f518748` |
| kui-v0.3.0-desktop.png | 50,025 | `29f0cc9f058f1ac32ebee1bdb529fae0ba588e6c371b463b5a023caace422cc1` |

**Start** is a byte-for-byte copy of `start.png` in the [release archive](https://github.com/zeyadhost/kui/releases/download/v0.3.0/kui-v0.3.0-captures.zip). Its build record identifies the tag commit and ISO digest. The archive’s desktop image shows the fresh boot.

**Desktop, Files and Heap** are native QMP screenshots from separate boots of that ISO in QEMU 11.1.4 with KVM, BIOS optical boot, two vCPUs, 512 MiB and a USB tablet. No writable disk, NIC or host GPU helper was attached. All four homepage frames are 1280 × 720.

- For Desktop, open Terminal with F3, run `echo hello | uppercase`, then `horse`. Arrange System, Terminal and the horse window with the guest pointer.
- For Files, run `files -g` in Terminal, choose New dir, enter `projects` and press Enter.
- For Heap, send [the nine lines](heap.oui.txt) over COM1 using `KUI_SYNCED:1`, `KUI_PONG`, `KUI_BEGIN`, one `OUI:` prefix per line and `KUI_END`. Disconnect the sender. Launch `horse` in Terminal three times, quitting with Q between launches. The local program continued sampling without a model or Gateway request. The query fallback supplies a list for Sparkline and numbers for Progress, as required by `openui-core/src/contracts.rs:35,41`. See also `openui-core/src/tools.rs:375–410`.

| Homepage PNG | SHA-256 |
| --- | --- |
| desktop.png | `c606353c64775610e66042a3fd65eda2943075679674e927beca26c68ec4c6bf` |
| start.png | `e4042fd232a4efc340fd587468f795c69c0b27b8cfbbc549fe6a9e28ddc849a7` |
| files-selection.png | `5c05d3862bc663506b7173e8d1f22a869f6f2261852508cb8422e1f7910fede0` |
| heap.png | `884d0763d2e7af06bb344c76cad5991430e1e7e1ac42025c5a1e612e81ff993b` |
