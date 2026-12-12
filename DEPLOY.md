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

The canonical URL in the head of [index.html](index.html) is the only place to change the hostname. All local paths are relative. After the first deployment, check that the canonical URL opens and that a reload with `?view=files` selects Files.

When the demo MP4 is ready, replace the status line in the footer with a player and captions. Until then the page makes no video request.
