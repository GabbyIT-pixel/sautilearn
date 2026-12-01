#!/usr/bin/env python3
"""Renders brand/*.svg to the PNG sizes Android, Google Play, F-Droid and the web need.

Needs: pip install playwright && playwright install chromium   (or set CHROME=/path/to/chrome)
"""
import os
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "png")

# (svg, output name, width, height, transparent background)
JOBS = [
    ("icon.svg", "icon-512.png", 512, 512, True),          # Google Play / F-Droid listing icon
    ("icon.svg", "icon-192.png", 192, 192, True),          # web app (Hub "Add to home screen")
    ("icon.svg", "apple-touch-icon.png", 180, 180, True),
    ("icon.svg", "favicon-32.png", 32, 32, True),
    ("feature-graphic.svg", "feature-graphic-1024x500.png", 1024, 500, False),
    ("logo-horizontal.svg", "logo-horizontal.png", 0, 240, True),
    ("logo-horizontal-dark.svg", "logo-horizontal-dark.png", 0, 240, True),
]
# Android launcher icons (legacy round + square) per screen density
for dens, px in [("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)]:
    JOBS.append(("icon.svg", f"android/mipmap-{dens}/ic_launcher.png", px, px, True))
    JOBS.append(("icon-round.svg", f"android/mipmap-{dens}/ic_launcher_round.png", px, px, True))
    fg = px * 108 // 48
    JOBS.append(("adaptive-foreground.svg", f"android/mipmap-{dens}/ic_launcher_foreground.png", fg, fg, True))
    JOBS.append(("adaptive-background.svg", f"android/mipmap-{dens}/ic_launcher_background.png", fg, fg, False))
    JOBS.append(("monochrome.svg", f"android/mipmap-{dens}/ic_launcher_monochrome.png", fg, fg, True))


def main():
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get("CHROME") or None)
        p = b.new_page()
        for svg, name, w, h, transparent in JOBS:
            src = open(os.path.join(HERE, svg)).read()
            vb = [float(v) for v in src.split('viewBox="')[1].split('"')[0].split()]
            if not w:
                w = round(h * vb[2] / vb[3])
            p.set_viewport_size({"width": w, "height": h})
            p.set_content(f'<html><body style="margin:0;background:transparent">'
                          f'<div style="width:{w}px;height:{h}px">{src.replace("<svg ", f"<svg width=\"{w}\" height=\"{h}\" ", 1)}</div></body></html>')
            path = os.path.join(OUT, name)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            p.screenshot(path=path, omit_background=transparent, clip={"x": 0, "y": 0, "width": w, "height": h})
        b.close()
    print("rendered", len(JOBS), "PNGs into", OUT)


if __name__ == "__main__":
    main()
