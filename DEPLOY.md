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

When the demo MP4 is ready, replace the status line in the footer with a player and captions. Until then the page makes no video request.
