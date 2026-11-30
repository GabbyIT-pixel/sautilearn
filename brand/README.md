# SautiLearn brand

![Cover](png/feature-graphic-1024x500.png)

**The mark:** a speech bubble (*sauti* means "voice") holding four bars that rise from left to right. They are a voice wave and the learner's climb from A1 to C2. A rising sun behind the bubble stands for hope and a new start. The colours echo Rwanda's flag (sky blue, sun yellow, green) on SautiLearn's teal.

## Files

| File | Use |
|---|---|
| `icon.svg`, `png/icon-512.png` | Main app icon; Google Play and F-Droid listing icon (512 × 512) |
| `png/feature-graphic-1024x500.png` | Google Play feature graphic (store cover) |
| `logo-horizontal.svg` / `-dark.svg` | Logo with name, for light or dark backgrounds (posters, website, slides) |
| `png/android/mipmap-*/` | Android launcher icons for every screen density: square, round, adaptive foreground/background and monochrome (Android 13+ themed icons) |
| `png/icon-192.png`, `png/apple-touch-icon.png`, `png/favicon-32.png` | Web app and browser icons |

## Rules

- Keep space around the icon equal to at least a quarter of its width.
- Don't stretch, recolour, rotate or add effects to the mark.
- On photos, use the full icon (with its teal tile), never the bubble alone.

## Change the design

All files come from `make_brand.py`, so they always match. Edit it, then run:

```
python3 brand/make_brand.py
CHROME=/path/to/chrome python3 brand/render_png.py   # needs: pip install playwright fonttools
```

The wordmark uses Poppins Bold (SIL Open Font License), converted to outlines.
