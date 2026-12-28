# kui website

This repository holds the launch film, download page and boot guide for [kui](https://github.com/zeyadhost/kui). The download guide and the [phone pairing page](pair.html) are static HTML with no build step. Cloudflare Pages Functions handle the pairing relay and video seeking. Make changes to the operating system in [zeyadhost/kui](https://github.com/zeyadhost/kui).

## Preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/).

The Python server only previews static files. Use [Wrangler with local storage](DEPLOY.md#test-phone-pairing) for the pairing flow.

## Deploy

Check the [pairing bindings and schema](DEPLOY.md#pairing-storage) before publishing the repository root with Wrangler.

```sh
npx wrangler pages deploy . --project-name kernelui --branch main
```

## Shared artwork

The [kui assets directory](https://github.com/zeyadhost/kui/tree/main/assets) is the canonical source for both `kui-wordmark-*.svg` banners and their 2× PNGs. Update them in kui first, then copy all four files unchanged into [assets/](assets/). The header uses the same diamond path in [kui.svg](kui.svg) and live Allo lettering.

[Deployment notes](DEPLOY.md) · [Fonts and licences](FONTS.md) · [Claim audit](CLAIMS.md) · [Page checks](review/REPORT.md)

See [private lab logs](DEPLOY.md#private-lab-logs) for the authenticated upload and JSON feed.
