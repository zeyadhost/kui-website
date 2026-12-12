# kui website

This repository holds the download page and boot guide for [kui](https://github.com/zeyadhost/kui). It is a single static page with no build step. Make changes to the operating system in [zeyadhost/kui](https://github.com/zeyadhost/kui).

## Preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/).

## Deploy

After signing in to Cloudflare, publish the repository root with Wrangler.

```sh
npx wrangler pages deploy . --project-name kernelui --branch main
```

## Shared artwork

The [kui assets directory](https://github.com/zeyadhost/kui/tree/main/assets) is the canonical source for both `kui-wordmark-*.svg` banners and their 2× PNGs. Update them in kui first, then copy all four files unchanged into [assets/](assets/). The header uses the same diamond path in [kui.svg](kui.svg) and live Allo lettering.

[Deployment notes](DEPLOY.md) · [Fonts and licences](FONTS.md) · [Claim audit](CLAIMS.md) · [Page checks](review/REPORT.md)
