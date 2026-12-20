# What supports the page

GitHub published [kui v0.4.0](https://github.com/zeyadhost/kui/releases/tag/v0.4.0) on 20 December 2026 at 14:43:25 UTC. Kernel paths and line numbers below refer to [70b47c050fda41d507102bd8477abeee181773cf](https://github.com/zeyadhost/kui/tree/70b47c050fda41d507102bd8477abeee181773cf). The first column refers to [index.html](index.html). Captions distinguish the visible screen from commands a reader can try next.

## Page copy

| Lines | Claim | Evidence |
| --- | --- | --- |
| 7–8, 13–14, 21–22, 32, 77, 108 | kui is an experimental x86-64 Rust OS. It boots its own desktop and draws windows a model describes. | `README.md:9–13,185–196`, `kernel/src/main.rs:150–186,343–369`, `kernel/src/os/desktop.rs:479–521`. |
| 15–19, 23–24, 37–38 | The sharing image shows the pixel diamond and kui wordmark on teal. | [Preview](assets/social-preview.png), [source artwork](assets/kui-wordmark-dark.svg) and [render check](scripts/check-social-preview.py). |
| 110–116 | The v0.4.0 x86-64 ISO is 50.5 MB. | The [release ISO](https://github.com/zeyadhost/kui/releases/download/v0.4.0/kui-v0.4.0-x86_64.iso) is 50,542,592 bytes, rounded to one decimal place in decimal MB. See the download record below. |
| 118 | OpenUI Gateway needs internet access. Start → Gateway setup opens phone pairing. | `README.md:185–196`, `kernel/src/os/launcher.rs:246–257`, `userspace/gateway.c:242–290`. The guest needs IPv4, DNS, an accurate UTC clock and RDRAND. The eight-character code expires after five minutes. |
| 120–136 | Compact shows System above Run, with OpenUI idle. The reader can inspect a desk fan with `openui3d`. | [Desktop](captures/desktop.png), `README.md:21` and `CHANGELOG.md:18`. The desk fan is an example to run after boot. |
| 139–149 | Start highlights Run and lists Apps and Gateway setup. Apps includes DOOM shareware. | [Start menu](captures/start.png), `README.md:57–61`, `CHANGELOG.md:19`. The release contains Episode 1. |
| 149 | Run opens offline samples for `/weather`, `/help` and `/issues`. Live requests spend Monid credit. | `README.md:200–204,224–242`, `CHANGELOG.md:23–25`. Saving a separate Monid key requires persistent home. No paid calls were made for this review. |
| 152–162 | Terminal opens on the shell prompt. The ISO includes `seq`, `more`, mg and CPython. SSH is off at boot. | [Terminal](captures/terminal.png), `README.md:20,326–355,457–483,558–563`, `CHANGELOG.md:14–17`. The prompt is empty. The tips are commands to try. Dropbear accepts public keys only. |
| 243 | kui implements its own kernel, shell and window manager. It boots from USB and runs some static Linux binaries. | `kernel/src/main.rs:150–186`, `userspace/sh/main.rs:74–108`, `kernel/src/task/sched/compositor.rs:68–114,139–188`, `scripts/compositor.c:26–75`, `README.md:809`, `scripts/check-boot.py:25–64`, `CHANGELOG.md:158–161`. See the firmware caveat below. |
| 244 | A paired guest accepts prompts in Run and through `gateway ask`. The model supplies OpenUI Lang. The kernel binds the controls to live data and renders them into the framebuffer. | `README.md:9,185–196`, `userspace/gateway.c:416–438`, `openui-core/src/parser.rs:601–609`, `openui-core/src/tools.rs:433–468`, `kernel/src/ui/renderer.rs:139–179,247,269,368,413`. “Thin” describes this division of work. |
| 251–254 | The nine-line monitor shows three peaks, one per launch of `horse`. | [Program](heap.oui.txt), [fresh capture](captures/heap.png) and the experiment below. `kernel/src/os/state.rs:270–279,990–1015` records and exposes history. `scripts/pack-bin.py:16` maps horse to glmark2. |
| 256 | Pulse runs offline. You can approve a module, a task and a rate change from 2 Hz to 10 Hz. | `README.md:17,89–95`, `CHANGELOG.md:9,37,47`. Pulse asks to load a module and schedule its task. Each scheduler or system timer edit needs fresh approval. The rates are targets. |
| 263–268 | Save SHA256SUMS beside the ISO. Require the ISO’s own success line. | The [published manifest](https://github.com/zeyadhost/kui/releases/download/v0.4.0/SHA256SUMS) lists three assets. `LC_ALL=C` fixes the output language and `grep -Fx` requires exactly `kui-v0.4.0-x86_64.iso: OK`. See the [12 test cases](review/browser-checks.txt). |
| 271–273 | Compact boots with 512 MiB and two CPUs. Rebooting clears home and keys with this command. | `README.md:13,189–196`, `kernel/src/task/sched.rs:965–976`. The command attaches only the ISO. There is no tagged volume for persistent home. The [test boot](review/terminal-check.png) used QEMU 11.1.4 TCG, `-cpu max`, headless display, QMP, serial output and no NIC. |
| 276–277 | F3 opens Terminal. The pipeline prints HELLO. | `kernel/src/os/mod.rs:1702–1705`, `scripts/pack-bin.py:10–15`, `scripts/linux-text.c:101–112` and the [actual output](review/terminal-check.png). |
| 278 | Wat’s notebook uses the v0.1.7 presentation. Configured models may charge for replies. | `README.md:19,357–376`, `CHANGELOG.md:13,34`. Without a configured model, Wat shows a labelled sample. A configured request can spend credit. Creating a missing directory and retrying requires approval. |
| 286 | On bare metal the CPU draws the desktop. QEMU can use the host GPU. | `README.md:514–544`, `scripts/run.sh:143–147`, `scripts/check-gpu.py:100–124`. The Latitude’s Intel probe is diagnostic. Native GPU execution remains disabled. |
| 287 | Intel 8260 Wi-Fi requires a separate experimental build. The Latitude 5450 still needs a physical join, a full Gateway reply and a printed receipt. | `README.md:23–25,286–296,636,715`, `CHANGELOG.md:27–29,45`. The standard ISO includes the IPP receipt command. The release tests used a simulated radio, a local relay and a printer fixture or emulator. |
| 288 | The shell handles `ls /home` specially. `ls -l` runs `/bin/ls`. | `userspace/sh/main.rs:86–108,150–153`, `README.md:330`. |
| 289 | `emacs` launches mg. The ISO omits the GNU Emacs GUI. | `CHANGELOG.md:15,20`, `README.md:20–21`. The OpenUI mode for GNU Emacs runs on the host. |
| 44–45, 295–305 | Demo video status, source, release, buildathon entry and licences. | The brief reserves the video slot. The release supplies no demo MP4. `README.md:841–849` covers licensing. See [link checks](review/links.txt). |

## Phone pairing

The eight boxes in [pair.html](pair.html) collect the two groups shown by kui. [pair.js](pair.js) joins their values and calls [parseCode](pair-protocol.js) before lookup. The phone verifies the returned guest public key before showing the grouped code and asking for a Gateway key. See `README.md:185–196` and [the synthetic pairing test](scripts/check-pair.mjs).

With the [published phone code](pair-crypto.js), the [relay](functions/api/pair/%5B%5Baction%5D%5D.js) sees the code, IP address, public keys, expiry, token, nonce and ciphertext, but it receives neither the plaintext Gateway key nor either X25519 private key. This assumes the phone loads the intended page and the code comes from the user’s own kui screen.

## Release and capture record

All four downloads returned HTTP 200 and matched the supplied SHA-256 digests. The manifest checked all three assets it lists.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| kui-v0.4.0-x86_64.iso | 50,542,592 | `0379ed3287eba84ed040140dfcb404c86b56a7bbea56cab8f67d2439fbe9f65d` |
| SHA256SUMS | 267 | `d27f0d9bf3bc1d790faf99f89691566707e190f24f698f40f5e5775c33198750` |
| kui-v0.4.0-captures.zip | 144,237 | `92b1bbeedc4ff7644f7ce1dd075a82242a5e0a31b81c2ba8147a5c6454126522` |
| kui-v0.4.0-desktop.png | 51,242 | `c1268a8e19246f3b04b4960289c2733d3c69bfb051beca611c272e623d1d13fc` |

The [release notes](https://github.com/zeyadhost/kui/releases/tag/v0.4.0) report an intermittent [QEMU/KVM UEFI USB firmware timeout](https://github.com/zeyadhost/kui/issues/17) before kui starts. Attaching the ISO as a virtual CD/DVD or using TCG for USB worked in the release tests. The site command uses `-cdrom`. This review tested optical boot only.

**Desktop, Start menu and Terminal** are byte-for-byte copies from the [capture ZIP](https://github.com/zeyadhost/kui/releases/download/v0.4.0/kui-v0.4.0-captures.zip). Its README records the tag commit, Limine commit and ISO digest. The [standalone desktop PNG](https://github.com/zeyadhost/kui/releases/download/v0.4.0/kui-v0.4.0-desktop.png) matches the one in the ZIP. See `scripts/release-assets.py:30–44` and `scripts/check-viewers.py:22–30,40–51` for the optical QEMU boot with 512 MiB, two vCPUs and no NIC. All four homepage images measure 1280 × 720.

**Heap** is a separate native QMP capture from the same published ISO. The QEMU/KVM guest used BIOS optical boot, two vCPUs, 512 MiB and a USB tablet. It had no writable disk, NIC or GPU helper. Send [the nine lines](heap.oui.txt) over COM1 using `KUI_SYNCED:1`, `KUI_PONG`, `KUI_BEGIN`, one `OUI:` prefix per line and `KUI_END`. Disconnect the sender, then start and quit `horse` three times in Terminal. The graph continued sampling without a model or Gateway. See `kernel/src/os/mod.rs:977–983` and `openui-core/src/contracts.rs:35,41`.

| Homepage PNG | SHA-256 |
| --- | --- |
| desktop.png | `c1268a8e19246f3b04b4960289c2733d3c69bfb051beca611c272e623d1d13fc` |
| start.png | `afe3e514d61f7e4ff52969ce88206a0e652b4366af2ff25d1f7be73cf0f9f9ee` |
| terminal.png | `1821329e937a054b478b8799a43b43a2b572fec7eb18ff1e4c89a3a763c02932` |
| heap.png | `adc62b143b1695117e7605ff4b37f03ba5d5e8351c13a35209b48f3351d02fb6` |
