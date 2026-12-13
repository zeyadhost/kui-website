# What supports the page

The download is [kui v0.2.1](https://github.com/zeyadhost/kui/releases/tag/v0.2.1), published on 13 December 2026 at commit `e62f82525f503d3599c1b3adb9ee118abde4505a`. The four desktop captures show [v0.2.0](https://github.com/zeyadhost/kui/releases/tag/v0.2.0). Source line references below refer to [kui at 27101fe](https://github.com/zeyadhost/kui/tree/27101feab5efdf88ab66c316008eb10a34997728), checked on 12 December 2026.

## Page copy

Line numbers in the first column refer to [index.html](index.html). The image rows cover the alternative text as well as the captions.

| Lines | Claim | Evidence |
| --- | --- | --- |
| 7–8, 13–14, 21–22, 32, 77, 108 | kui is an experimental x86-64 Rust OS. It boots its own desktop and draws windows a model describes. | `README.md:8–10,25–29`, `kernel/src/main.rs:1–25,119–121,279–298`. The bridge streams model output in `bridge/bridge.py:358–430`. The kernel evaluates it in `kernel/src/os/desktop.rs:379–430`. |
| 15–19, 23–24, 37–38 | The sharing image shows the pixel diamond and kui wordmark on teal. | [Preview](assets/social-preview.png), [source artwork](assets/kui-wordmark-dark.svg) and [render check](scripts/check-social-preview.py). |
| 110–116 | The x86-64 ISO is v0.2.1 and 28.3 MB. | The [release asset](https://github.com/zeyadhost/kui/releases/download/v0.2.1/kui-v0.2.1-x86_64.iso) is 28,315,648 bytes, rounded to one decimal place in MB. Its SHA-256 matches the release notes and [SHA256SUMS](https://github.com/zeyadhost/kui/releases/download/v0.2.1/SHA256SUMS). |
| 118 | Live prompts need a host bridge and an OpenUI Gateway key. | `README.md:23–29` and `bridge/bridge.py:358–395` distinguish live requests from built-in, keyless demos. The plain QEMU command starts no bridge. |
| 120–136 | The Compact desktop shows System, the HELLO pipeline and a CPU-rendered horse in QEMU. | [Desktop](captures/desktop.png) shows the software rasterizer message. `scripts/pack-bin.py:16` maps horse to glmark2. See `userspace/glmark2.c:128–205` and `README.md:144–150`. |
| 139–149 | Start opens in a single column with Run selected after boot. | [Start](captures/start.png), archive README and `DESIGN.md:63–67`. The release capture script recorded the desktop, then pressed the Super key. |
| 152–162 | Graphical Files shows a new projects folder with distinct selection and focus. | [Files](captures/files-selection.png), v0.2.0 release notes under What changed, `DESIGN.md:75–76` and `scripts/check-files.py:86–89`. Local release capture record `build/workbench/capture.py:48–50` runs `files -g` and creates projects. |
| 243 | kui implements its own kernel, shell and window manager for x86-64. | `kernel/src/main.rs:1–25,119–121`, `userspace/sh/main.rs:74–107`, `userspace/sh/launch.rs`, `kernel/src/task/sched/compositor.rs:68–114` and `scripts/compositor.c:26–75`. “From scratch” refers to these components. The ISO also includes third-party programs. |
| 243 | It boots from USB and runs some static Linux binaries. | `README.md:229` and `scripts/check-boot.py:25–64` describe the BIOS and UEFI USB paths. `CHANGELOG.md:26–28`, `scripts/build-iso.sh:31–35,63` and `scripts/linux-text.c:1` document a static Linux filter. The pipeline below exercises it. |
| 244 | The AI layer is thin. A model describes a window in OpenUI Lang. | `README.md:25–29`, `bridge/bridge.py:358–430` and `openui-core/src/parser.rs:587–596`. The host makes the model request and sends the program over COM1. |
| 244 | The kernel reads live values and draws the controls into the framebuffer. | `kernel/src/os/state.rs:941–966` supplies the data. `kernel/src/os/desktop.rs:402–430` passes the framebuffer to `kernel/src/ui/renderer.rs:127–167,257,356,531`. |
| 251–254 | The nine-line heap monitor kept updating after disconnect. The three peaks correspond to horse launches. | [Source](heap.oui.txt), [capture](captures/heap.png) and the experiment below. `kernel/src/os/state.rs:225–233,941–966` samples and exposes the heap history. |
| 262–267 | Save the manifest beside the ISO and check it. | The published v0.2.1 manifest covers the ISO and two capture assets. The command fixes the output language with `LC_ALL=C` and requires the exact line `kui-v0.2.1-x86_64.iso: OK`. A valid capture alone cannot satisfy that check. |
| 270–271 | The QEMU command boots Compact. | The [v0.2.1 test boot](review/terminal-check.png) used the listed QEMU parameters with headless display, networking disabled and a QMP monitor for input and inspection. |
| 272 | Rebooting clears /home in this setup. | The command attaches only an optical image. `README.md:65` specifies RAM storage without a marked home volume. |
| 275–276 | F3 opens Terminal. The pipeline prints HELLO. | `kernel/src/os/mod.rs:1230–1233`, `scripts/pack-bin.py:14–15`, `scripts/linux-text.c:101–112` and the [test output](review/terminal-check.png). |
| 284 | QEMU can use the host GPU through a helper. There is no native GPU driver for rendering on bare metal. | `scripts/run.sh:132–137`, `scripts/check-gpu.py:82–107`, `README.md:142–162` and `CHANGELOG.md:19–20`. The Intel diagnostic code does not submit native rendering commands. |
| 285 | One laptop probe reported “GGTT occupied”. No log was saved. | `README.md:156–168`, [hardware correction](https://github.com/zeyadhost/kui/commit/ccda4b4) and [the observed run](https://github.com/zeyadhost/kui/issues/6#issuecomment-7654588439). An [earlier boot](https://github.com/zeyadhost/kui/issues/6#issuecomment-7654089326) stopped before the GGTT check. Only one occupied result is documented. The project brief supplies the missing-log detail. The available photograph shows the result on screen. |
| 286 | The shell special-cases ls /home. Adding -l runs /bin/ls. | `userspace/sh/main.rs:86–107,142–145` sends a plain directory request to the desktop. The option takes the executable path, as documented in `README.md:37`. |
| 44–45, 292–302 | Demo video status, project links and licences. | The project brief reserves the video slot. Neither the release asset list nor the main tree supplied an MP4. The entry page identifies the project as “kui · Burn The Chat”. `README.md:243–249` covers licensing. See [HEAD results](review/links.txt). |

## Phone pairing

With the [published phone code](pair-crypto.js), the [relay](functions/api/pair/%5B%5Baction%5D%5D.js) sees the code, IP address, public keys, expiry, token, nonce and ciphertext, but it receives neither the plaintext Gateway key nor either X25519 private key. This assumes the phone loads the intended page and the code comes from the user’s own kui screen.

## Capture record

The four homepage images come from v0.2.0, tag commit `bbe4610d7b48b0c36ef234408066475ead4d9587`. The ISO for those captures matched the original release manifest with SHA-256 `e2fa9b374c38f64c298f5504343850921e8c813272a87fb5d629bbe9ab07c988`.

**Start and Files** are byte-for-byte copies of `after/1x/start.png` and `after/1x/files-selection.png` in the [release archive](https://github.com/zeyadhost/kui/releases/download/v0.2.0/kui-v0.2.0-captures.zip). Its README identifies the guest and resolution. The ZIP matched SHA-256 `f80ce107d0a0f7631fdf1433d18d460bb245d9884fdc353328fcd29a5e0c080e`.

**Desktop and Heap** are full-frame QMP screendumps from separate boots of the unchanged ISO in QEMU 11.1.4 with KVM, BIOS optical boot, two vCPUs, 512 MiB and a USB tablet. No writable disk, NIC or host GPU helper was attached. All four PNGs are 1280 × 720. Clocks and heap samples vary with each run.

- For Desktop, open Terminal with F3, run `echo hello | uppercase`, then `horse`. Position the windows with the guest pointer. The terminal records which renderer drew the model.
- For Heap, a local sender supplied [the nine lines](heap.oui.txt) over COM1 using `KUI_SYNCED:1`, `KUI_PONG`, `KUI_BEGIN`, one `OUI:` prefix per line and `KUI_END`. The sender disconnected before the three launches. Each time, Terminal opened, ran `horse` and quit it with Q. The monitor kept sampling between launches. This test used hand-written OpenUI Lang and made no model or Gateway request.

| PNG | SHA-256 |
| --- | --- |
| desktop.png | `5415582626092ef741137ec01de07533288f52afe5800391ac33d580fd6d021b` |
| start.png | `4b6cc3ca3e39684c4f9f43d586381780f4329e96a2dd5c082cfa824bde803301` |
| files-selection.png | `7050bd7f9c2c0f0704b36442011c5706114009180a0363a90886ed361482f96a` |
| heap.png | `c87b053e93323336352ae76a646416f1bc2b83218a1f60c70b6de72b18307cee` |
