# Publish kui on Cloudflare Pages

[The page](index.html) and its assets live at the repository root. No build step or API key is required to view the page. GitHub Releases hosts the ISO and checksum file.

For a local preview, run this command from the repository root and open [the page on port 8000](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

To publish to production, sign in to Wrangler with the intended Cloudflare account and run the following command from the same directory.

```sh
npx wrangler pages deploy . --project-name kernelui --branch main
```

If the domain changes, update the canonical link, `og:url`, `og:image`, `twitter:image` and the Discord heading and gallery URLs together in [index.html](index.html). Keep the [Discord component embed](https://docs.discord.com/developers/link-previews/component-embeds) in the static head alongside its Open Graph fallback.

Run `python3 scripts/check-social-preview.py` with Pillow and Chrome installed to check the sharing tags, raw Discord payload size and structure, touch icon and preview artwork. This local check is optional for deployment. Use the [Embed Debugger](https://discord.com/developers/embeds) to check Discord’s rendering.

## Launch film

Keep the master outside the Pages directory. The native player uses a [poster](media/launch.webp), `preload="none"`, [English captions](media/launch.vtt) and a [transcript with credits](media/film.txt). The player requests video on play. The two H.264 copies put the MP4 index first and keep the original AAC audio.

| Viewport | File | Bytes | Frame rate |
| --- | --- | ---: | ---: |
| Up to 48 rem | [720p](media/kui-v0.4.0-720p.mp4) | 9,768,732 | 30 fps |
| Wider | [1080p](media/kui-v0.4.0-1080p.mp4) | 25,279,993 | 60 fps |

Keep each file under 25 MiB. The Python server above can preview the layout but may ignore byte ranges. Pages also returned a full 200 response for partial requests in the initial preview. [The media Function](functions/media/%5Bfilm%5D.js) handles single ranges so Chromium can seek. Only the two MP4 paths in [the routes file](_routes.json) use it. When replacing a film, version the filenames and update the HTML, routes, local length fallbacks and [range test](scripts/check-film.mjs) together.

Run `node scripts/check-film.mjs` against Wrangler on port 8788, or pass a Pages preview URL as the first argument. Check a forward seek, captions and fullscreen on both sizes before publishing.

## Pairing storage

[The phone page](pair.html) is static at `/pair`. Pages serves the HTML and local scripts with the policy in `_headers`. Keep analytics, third-party JavaScript and request or response body logging off. Serve over HTTPS. The Python server above does not run Functions.

`wrangler.toml` binds separate preview and production stores to the same two names. The Pages project is `kernelui` and its output directory is the repository root. Leave the build command empty.

| Binding | Preview | Production |
| --- | --- | --- |
| Workers KV `KUI_PAIR` | `kernelui-pair-preview` | `kernelui-pair` |
| D1 `KUI_PAIR_STATE` | `kernelui-pair-state-preview` | `kernelui-pair-state` |

The stores and schema are provisioned. To recreate them in another account, create each namespace and database with Wrangler, replace the IDs in the configuration and initialize each database once.

```sh
npx wrangler d1 execute kernelui-pair-state-preview --remote --file=scripts/pair-schema.sql
npx wrangler d1 execute kernelui-pair-state --remote --file=scripts/pair-schema.sql
```

[KV is eventually consistent](https://developers.cloudflare.com/kv/concepts/how-kv-works/). Each code points to an immutable KV version containing `{pub, blob, exp}`. The blob starts as `null`. A conditional D1 write selects one seal and a conditional delete releases the blob once. Cancellation deletes the active version even during a seal. A dropped fetch response cannot be replayed. Start a fresh pairing if delivery is uncertain.

KV expiry backs up deletion. The minimum KV TTL is 60 seconds and the maximum used here is 600. The relay checks the earlier logical deadline on every operation. D1 stores the active version, code, expiry, seal state and a token digest. Publish and lookup prune expired session metadata. Lookup also prunes expired rate counters, which use hashes scoped to a single minute.

## Pairing routes

Only `/api/pair` and its descendants run Functions. All relay responses use `Cache-Control: no-store`. POST bodies are JSON, at most 8192 bytes. Use unpadded base64url for binary fields. Use the eight uppercase Crockford digits without the display dash for the code, including in cryptographic inputs. The relay also accepts the displayed form on input.

| Method and path | Input | Success |
| --- | --- | --- |
| `POST /api/pair/publish` | `{code, pub, exp}` | 200 `{token}`, a random 32-byte token for the guest |
| `GET /api/pair/lookup?code=XXXXXXXX` | Code only | 200 `{pub}` |
| `POST /api/pair/seal` | `{code, eph, nonce, ct}` | 204 |
| `POST /api/pair/fetch` | `{code, token}` | 204 while waiting, then 200 `{eph, nonce, ct}` once |
| `POST /api/pair/cancel` | `{code, token}` | 204 |

Use a fresh guest X25519 key pair each time. Both public keys are raw 32-byte values. The code encodes the first five bytes of SHA-256 of the raw guest public key, most significant bit first. `exp` is a future Unix timestamp in seconds, at most 600 seconds ahead. The phone verifies the code locally before accepting the key. A code identifies the recipient. Anyone who knows it can attempt the first seal.

The phone derives 32 bytes using HKDF-SHA256 over the X25519 shared secret, with SHA-256 of the eight ASCII code bytes as salt and `kui-openui-key-v1` as the info string. AES-256-GCM uses a random 12-byte nonce and the same ASCII code as AAD. `ct` is the encrypted UTF-8 key (1–4096 plaintext bytes) followed by the 16-byte authentication tag.

Malformed inputs, code mismatches and invalid deadlines return 400. Missing or expired records and wrong tokens return 404. Duplicate publish or seal returns 409 while the record exists. Lookup allows 30 requests per source IP and eight per code per UTC minute, then returns 429. Storage outages return 503.

## Test phone pairing

Use Node 22.12 or newer. From the repository root, create fresh local state for each run so the rate-limit tests do not affect the next run.

```sh
state=$(mktemp -d)
npx wrangler d1 execute KUI_PAIR_STATE --local --persist-to "$state" --file=scripts/pair-schema.sql
npx wrangler pages dev . --ip 127.0.0.1 --port 8788 --persist-to "$state" --log-level error
```

In another terminal, run `node scripts/check-pair.mjs`. It uses the fixed [RFC 7748](https://www.rfc-editor.org/rfc/rfc7748#section-6.1) keys, display code `6069-S5G3` and a synthetic message. The test checks exact ciphertext, independent guest decryption, expiry, rate limits and racing requests. Never paste a real key into a test or preview.

## Private lab logs

Set `KUI_LOG_TOKEN` as an encrypted Pages secret on the intended environment and redeploy. Use a different random value for each environment, 32–64 characters from `A-Z a-z 0-9 _ -`. Keep it in a password manager. Use the same value at the hidden lab prompt. The secret allows both reading and posting. The function returns 503 if the binding or secret is missing. Never put a token in the URL or enable request header or body logging.

Both methods use `Authorization: Bearer <token>` on `https://kernelui.pages.dev/api/lab-logs`.

- POST takes `Content-Type: text/plain`, a 40-character lowercase Git SHA in `X-Kui-Build` and up to 61,440 bytes of redacted printable ASCII with LF newlines. A 201 response contains `{timestamp, build}`. The timestamp is server UTC in ISO 8601 format.
- GET takes an optional `?limit=N` from 1 through 20, default 1. It returns a newest-first JSON array of `{timestamp, build, log}`. Empty storage returns `[]`. Entries written during the same millisecond have no guaranteed relative order.

The function uses the existing environment-specific `KUI_PAIR` KV binding with a separate `lab:boot:v1:` prefix and a 24-hour TTL. Reads can lag behind writes across locations. Logs may include a private DHCP address and hardware details. The client removes Wi-Fi identifiers and secrets before transmission. The server rejects obvious leaks and malformed requests with 400, oversized bodies with 413 and unsupported content types with 415. Invalid authentication returns 401.

To read the most recent entry from Bash, supply the token at the hidden prompt. The header goes to curl over stdin.

```bash
( set +x; read -rs -p 'Lab token ' token; printf 'Authorization: Bearer %s\n' "$token" | curl -fsS -H @- 'https://kernelui.pages.dev/api/lab-logs?limit=1' )
```

Run `node --experimental-default-type=module scripts/check-lab-logs.mjs` with Node 22 to exercise the Function with in-memory KV and a fresh test token.
