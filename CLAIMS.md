# What supports the page

The download and film cover [v0.4.0](https://github.com/zeyadhost/kui/releases/tag/v0.4.0), published on 20 December 2026. Release source references use [70b47c0](https://github.com/zeyadhost/kui/tree/70b47c050fda41d507102bd8477abeee181773cf). The gallery and memory example show a later Compact development build.

## Page copy

| [Homepage](index.html) lines | Claim | Evidence |
| --- | --- | --- |
| 7–14, 21–22, 32, 108 | kui is an experimental x86-64 Rust OS. It draws windows in response to prompts. | Release `README.md:9–13,185–196`, `kernel/src/main.rs:150–186`, `userspace/gateway.c:416–438`, `kernel/src/ui/renderer.rs:139–179`. Online requests go to OpenUI Gateway. |
| 15–19, 23–24, 37–38 | The sharing image shows the diamond and wordmark on teal. | [Artwork](assets/social-preview.png) and [render check](scripts/check-social-preview.py). There is no desktop image in this asset. |
| 110–118 | 50.5 MB x86-64 ISO, USB or QEMU boot and offline examples. | The [ISO](https://github.com/zeyadhost/kui/releases/download/v0.4.0/kui-v0.4.0-x86_64.iso) contains 50,542,592 bytes. See `README.md:11–13,38–46,809`, `scripts/check-boot.py:25–64` and the optical boot below. |
| 120–132 | 46-second launch film with English captions. | [Transcript and credits](media/film.txt), [captions](media/launch.vtt), playback and stream measurements below. The 3D interlude illustrates Plasma. The printer sequence does not establish which machine sent the job. |
| 136–156 | Development Compact shows System processes with Plasma drawing two waves. The ISO uses the lighter desktop. | [Desktop](captures/desktop.png), [release boot](review/terminal-check.png), release `DESIGN.md:1–8` and development `DESIGN.md:1–27`. |
| 161–169 | Start → Examples → Plasma opens the wave controls. | [Start](captures/start.png), release `README.md:40–45` and `bridge/examples/plasma.oui`. Approve the module to start the traces. |
| 174–182 | Files sorts programs by size. | [Files](captures/files.png) shows `/bin` in Details view, largest first. Development `README.md:414–418` documents sorting. |
| 187–195 | Terminal shows the pipeline result, memory, disk and uptime. | [Terminal](captures/terminal.png) shows the output of `echo hello \| uppercase`, `free`, `df` and `uptime` in the guest. |
| 275–286 | Hardware plots kernel memory. The two peaks correspond to two launches of `horse`. | [Graph](captures/heap.png) and [development source](heap.oui.txt), lines 2 and 7. Release `README.md:38` and `bridge/examples/inspector.oui:1–9` confirm the same menu path and graph. The window title and activity text differ. |
| 291–304 | Check the ISO before booting Compact. Files and keys do not persist with this command. | [Manifest](https://github.com/zeyadhost/kui/releases/download/v0.4.0/SHA256SUMS) includes three files. The pipeline requires the ISO’s exact success line. Release `README.md:13,189–196` covers default boot and storage. The guide attaches no home volume. |
| 307–311 | F3 opens Terminal. The pipeline prints HELLO. Pair a key by phone for online prompts. | [Release test](review/terminal-check.png), `README.md:185–196,326–330`. The Gateway needs IPv4, DNS, a correct UTC clock and RDRAND. |
| 44–45, 104–105, 317–320 | Source, buildathon entry, release notes and licences. | Release `README.md:841–849` and [link checks](review/links.txt). |

## Phone pairing

The eight boxes in [pair.html](pair.html) collect the two groups shown by kui. [pair.js](pair.js) joins their values and calls [parseCode](pair-protocol.js) before lookup. The phone verifies the returned guest public key before showing the grouped code and asking for a Gateway key. See `README.md:185–196` and [the synthetic pairing test](scripts/check-pair.mjs).

With the [published phone code](pair-crypto.js), the [relay](functions/api/pair/%5B%5Baction%5D%5D.js) sees the code, IP address, public keys, expiry, token, nonce and ciphertext, but it receives neither the plaintext Gateway key nor either X25519 private key. This assumes the phone loads the intended page and the code comes from the user’s own kui screen.

## Release and capture record

The original release review verified all four downloads. This refresh fetched the ISO and manifest again and checked the ISO against its published entry. The release PNG and ZIP below identify the older artwork for comparison.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| kui-v0.4.0-x86_64.iso | 50,542,592 | `0379ed3287eba84ed040140dfcb404c86b56a7bbea56cab8f67d2439fbe9f65d` |
| SHA256SUMS | 267 | `d27f0d9bf3bc1d790faf99f89691566707e190f24f698f40f5e5775c33198750` |
| kui-v0.4.0-captures.zip | 144,237 | `92b1bbeedc4ff7644f7ce1dd075a82242a5e0a31b81c2ba8147a5c6454126522` |
| kui-v0.4.0-desktop.png | 51,242 | `c1268a8e19246f3b04b4960289c2733d3c69bfb051beca611c272e623d1d13fc` |

The [release notes](https://github.com/zeyadhost/kui/releases/tag/v0.4.0) report an intermittent [QEMU/KVM UEFI USB firmware timeout](https://github.com/zeyadhost/kui/issues/17) before kui starts. Attaching the ISO as a virtual CD/DVD or using TCG for USB worked in the release tests. The site command uses `-cdrom`. This review tested optical boot only.

## Development captures

The local `xbox360-xenon` checkout was at `abc624b7c2607cfec2a2e498cd49d3c5b5d21cf3`. The captures use its existing x86-64 PC image, identified by SHA-256 `7ffa9b1378a6c9e2c354ddd956173e5aa3d80710aeb042c82dcb691de4ea02f3`. The image predates the latest checkout changes. Neither the ISO nor the pictures make a claim about Xbox support.

Both boots used QEMU/KVM with two virtual CPUs, 512 MiB, BIOS optical boot, a temporary widget state disk, USB tablet and no NIC. The development run opened Plasma after approval, selected the compositor in System, opened Start → Examples, sorted `/bin` with Files and ran the Terminal commands above. For Hardware, start and quit `horse` twice while the graph samples memory. QMP saved the 1280 × 720 framebuffers directly. See [artwork and font notices](captures/NOTICE) and the development checkout’s `README.md:872–882`.

| Homepage PNG | SHA-256 |
| --- | --- |
| desktop.png | `3f4600746be316f2022fa9f7ca4e9abf0cca72bd49d3da12b960f437b056bc35` |
| files.png | `a182b5a209dd7d90883b97f5fb92ac3876e39132a582711dae4eea89bc9c8b1f` |
| heap.png | `b1d8d48a2e168c105007d316df4b4e1c47d26a6c10436e66304ce9ca17a22c8a` |
| start.png | `2d6807c3861c49442b1d9e985970bac4416a80710f7ae7a0abb8cf10922cc8e7` |
| terminal.png | `bfa00c7720c3d3df10ebe9acded65f63106a8ef8bb72be55c1657f31da139ae6` |

## Film

The supplied master `kui-v0.4.0-launch.mp4` has SHA-256 `bf04d02b8c2cb02c1a1a57a8dc8c007d9cc179f7371c5ccc0c9adaf41edd7007`. Both web copies keep the full 46 seconds, 16:9 frame and AAC stream. FFmpeg’s packet hash for the audio in all three is `d2e512c6e9299482f36a77275ae2c2eb6e0b8ffb5c03a086f8ece8baba5deb86`. The [poster](media/launch.webp) comes from 19.68 seconds. See [delivery settings](DEPLOY.md#launch-film) and [browser results](review/browser-checks.txt).
