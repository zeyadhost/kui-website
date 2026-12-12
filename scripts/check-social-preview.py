"""Check the static sharing tags, Discord component embed and preview images."""
from html.parser import HTMLParser
import json
from pathlib import Path
import runpy
from urllib.parse import urljoin, urlsplit

from PIL import Image, ImageChops, ImageColor

FIELD = ImageColor.getrgb("#126864")
INK = ImageColor.getrgb("#F6FCFA")
ROOT = Path(__file__).resolve().parents[1]


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = {}
        self.discord = None
        self.in_discord = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            key = attrs.get("property") or attrs.get("name")
            if key and (key.startswith(("og:", "twitter:")) or key == "theme-color"):
                assert key not in self.tags, f"Duplicate {key}"
                self.tags[key] = attrs["content"]
        elif tag == "link" and attrs.get("rel") in ("canonical", "apple-touch-icon"):
            self.tags[attrs["rel"]] = attrs["href"]
        elif tag == "script" and attrs.get("id") == "discord:component-embed":
            assert self.discord is None, "Duplicate Discord embed"
            assert attrs["type"] == "application/json" and "src" not in attrs
            self.discord = ""
            self.in_discord = True

    def handle_data(self, data):
        if self.in_discord:
            self.discord += data

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_discord = False


def check_discord(raw, tags):
    assert raw, "Missing inline Discord embed in head"
    # Measure the bytes Discord receives, including whitespace and JSON escapes.
    size = len(raw.encode("utf-8"))
    assert size < 3000, size
    payload = json.loads(raw)
    assert set(payload) == {"component"}
    container = payload["component"]
    assert set(container) == {"type", "accent_color", "components"}
    assert container["type"] == 17 and container["accent_color"] == int.from_bytes(bytes(FIELD), "big")
    text, gallery, row = container["components"]
    assert [text["type"], gallery["type"], row["type"]] == [10, 12, 1]
    assert set(text) == {"type", "content"} and set(gallery) == {"type", "items"}
    assert text["content"].startswith(f"# [{tags['og:title']}]({tags['canonical']})\n")
    item, = gallery["items"]
    assert item["media"]["url"] == tags["og:image"]
    assert item["description"] == tags["og:image:alt"]
    assert set(row) == {"type", "components"}
    buttons = row["components"]
    assert [b["label"] for b in buttons] == ["Vote on Burn The Chat", "Source on GitHub"]
    for button in buttons:
        assert set(button) == {"type", "style", "label", "url"}
        assert button["type"] == 2 and button["style"] == 5
        url = urlsplit(button["url"])
        assert url.scheme == "https" and url.hostname
    print(f"Discord component embed  {size} bytes")


def check_head():
    head = Head()
    head.feed((ROOT / "index.html").read_bytes().decode("utf-8").split("</head>", 1)[0])
    head.close()
    tags = head.tags
    url = tags["canonical"]
    assert urlsplit(url).scheme == "https" and urlsplit(url).hostname
    assert tags["og:url"] == url and tags["og:type"] == "website"
    assert tags["og:title"] == tags["og:site_name"] == "kui"
    assert 0 < len(tags["og:description"].strip()) < 120
    assert tags["og:image"] == urljoin(url, "assets/social-preview.png")
    assert tags["og:image:type"] == "image/png" and tags["og:image:alt"].strip()
    assert (tags["og:image:width"], tags["og:image:height"]) == ("1280", "640")
    assert tags["twitter:card"] == "summary_large_image"
    for field in ("title", "description", "image", "image:alt"):
        assert tags["twitter:" + field] == tags["og:" + field], field
    assert ImageColor.getrgb(tags["theme-color"]) == FIELD
    check_discord(head.discord, tags)
    with Image.open(ROOT / tags["apple-touch-icon"].lstrip("/")) as icon:
        assert icon.format == "PNG" and icon.size == (180, 180)


def luminance(color):
    def linear(c):
        return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return sum(w * linear(c / 255) for w, c in zip((.2126, .7152, .0722), color))


def check():
    check_head()
    build = runpy.run_path(str(Path(__file__).with_name("social-preview.py")))
    path = ROOT / "assets/social-preview.png"
    size = path.stat().st_size
    assert size <= 900_000, size
    with Image.open(path) as im:
        assert im.format == "PNG" and im.size == (1280, 640), (im.format, im.size)
        assert im.mode == "RGB" and "transparency" not in im.info and "srgb" in im.info
        bounds = ImageChops.difference(im, Image.new("RGB", im.size, FIELD)).getbbox()
        assert bounds, "Missing wordmark"
        left, top, right, bottom = bounds
        margins = left, top, im.width - right, im.height - bottom
        assert min(margins) >= 64, margins
        assert (right - left, bottom - top) == (640, 257), bounds
        assert abs((left + right) / 2 - im.width / 2) <= 1, bounds
        assert abs((top + bottom) / 2 - im.height / 2) <= 1, bounds
        assert im.getpixel((0, 0)) == FIELD
        assert any(pixel == INK for _, pixel in im.getcolors(im.width * im.height)), "Missing ink"
        contrast = (luminance(INK) + .05) / (luminance(FIELD) + .05)
        assert round(contrast, 2) == 6.34, contrast
        assert not ImageChops.difference(im, build["render"]()).getbbox(), "PNG differs from SVG render"
        print(f"{path.name}  {im.width}x{im.height} RGB sRGB  {size:,} B  "
              f"bounds {bounds}  margins {margins}  contrast {contrast:.2f}:1")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable verification")
    check()
