#!/usr/bin/env python3
"""Builds every SautiLearn icon and logo file from one design, so they always match.

The mark: a speech bubble (Sauti = "voice") holding four rising bars, which are
both a voice wave and the climb from A1 to C2, with a rising sun behind it for
hope. Colours echo Rwanda's flag (sky blue, sun yellow, green) on the app's teal.

    python3 brand/make_brand.py      # writes SVGs into brand/
    python3 brand/render_png.py      # turns them into PNGs (needs Chrome + Playwright)

The wordmark is drawn from Poppins Bold (SIL Open Font License), turned into
outlines so it looks the same everywhere without the font installed.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"

TEAL_L, TEAL, DEEP = "#16B3A3", "#0F766E", "#0A4A63"
BLUE, AQUA, GREEN, SUN, SUN_D = "#00A1DE", "#12A99B", "#2DB563", "#FAD201", "#F5A800"
BARS = [BLUE, AQUA, GREEN, SUN_D]


def defs(uid):
    return f"""<defs>
  <linearGradient id="bg{uid}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="{TEAL_L}"/><stop offset=".55" stop-color="{TEAL}"/><stop offset="1" stop-color="{DEEP}"/>
  </linearGradient>
  <radialGradient id="glow{uid}" cx=".22" cy=".12" r=".75">
    <stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sun{uid}" cx=".4" cy=".35" r=".7">
    <stop offset="0" stop-color="#FFF1A6"/><stop offset=".5" stop-color="{SUN}"/><stop offset="1" stop-color="{SUN_D}"/>
  </radialGradient>
  <filter id="sh{uid}" x="-20%" y="-20%" width="140%" height="150%">
    <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#032B33" flood-opacity=".32"/>
  </filter>
</defs>"""


def sun(uid, mono=False):
    cx, cy, r = 374, 146, 54
    rays = []
    for i in range(9):
        a = -100 + i * 27          # fan of rays above and to the right of the bubble
        import math
        x1, y1 = cx + (r + 16) * math.cos(math.radians(a)), cy + (r + 16) * math.sin(math.radians(a))
        x2, y2 = cx + (r + 38) * math.cos(math.radians(a)), cy + (r + 38) * math.sin(math.radians(a))
        rays.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')
    fill = "#fff" if mono else f"url(#sun{uid})"
    stroke = "#fff" if mono else SUN
    return (f'<g stroke="{stroke}" stroke-width="13" stroke-linecap="round" opacity="{1 if mono else .95}">{"".join(rays)}</g>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"/>')


BUBBLE = ("M164 158 H340 A72 72 0 0 1 412 230 V312 A72 72 0 0 1 340 384 H214 "
          "L134 436 Q124 442 127 430 L146 374 A72 72 0 0 1 92 312 V230 A72 72 0 0 1 164 158 Z")


def bars(mono=False):
    # centred on the bubble like a voice wave, rising left to right like the levels
    out, w, gap, mid = [], 36, 22, 271
    heights = [40, 76, 112, 148]
    x0 = 252 - (4 * w + 3 * gap) / 2
    for i, h in enumerate(heights):
        x = x0 + i * (w + gap)
        col = "#000" if mono else BARS[i]
        out.append(f'<rect x="{x:.0f}" y="{mid - h / 2:.0f}" width="{w}" height="{h}" rx="18" fill="{col}"/>')
    return "".join(out)


def mark(uid, mono=False):
    """Sun + bubble + bars, drawn on a 512 grid."""
    bubble_fill = "#fff"
    if mono:   # one colour, bars cut out of the bubble (Android themed icons)
        return (sun(uid, True) +
                f'<mask id="m{uid}"><path d="{BUBBLE}" fill="#fff"/>{bars(True)}</mask>'
                f'<rect width="512" height="512" fill="#fff" mask="url(#m{uid})"/>')
    return sun(uid) + f'<path d="{BUBBLE}" fill="{bubble_fill}" filter="url(#sh{uid})"/>' + bars()


def icon(uid="i", radius=116):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{defs(uid)}'
            f'<rect width="512" height="512" rx="{radius}" fill="url(#bg{uid})"/>'
            f'<rect width="512" height="512" rx="{radius}" fill="url(#glow{uid})"/>'
            f'{mark(uid)}</svg>')


def adaptive_foreground():
    # Android adaptive icons: 108dp canvas, only the middle 66dp is always visible.
    s = 0.62
    t = 256 * (1 - s)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{defs("f")}'
            f'<g transform="translate({t:.1f} {t + 6:.1f}) scale({s})">{mark("f")}</g></svg>')


def adaptive_background():
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{defs("b")}'
            f'<rect width="512" height="512" fill="url(#bgb)"/><rect width="512" height="512" fill="url(#glowb)"/></svg>')


def monochrome():
    s = 0.62
    t = 256 * (1 - s)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">'
            f'<g transform="translate({t:.1f} {t + 6:.1f}) scale({s})">{mark("m", True)}</g></svg>')


# ------------------------------------------------------------- wordmark as outlines
def text_path(text, size, x, y, letter_space=0):
    from fontTools.ttLib import TTFont
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    f = TTFont(FONT)
    gs, cmap, hmtx = f.getGlyphSet(), f.getBestCmap(), f["hmtx"]
    scale = size / f["head"].unitsPerEm
    pen = SVGPathPen(gs)
    cx = x
    for ch in text:
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (scale, 0, 0, -scale, cx, y))
        gs[g].draw(tp)
        cx += hmtx[g][0] * scale + letter_space
    return pen.getCommands(), cx - x - letter_space


def wordmark(dark_text="#0B3B47", accent=TEAL, size=120):
    """SautiLearn in two tones: "Sauti" (voice) and "Learn"."""
    p1, w1 = text_path("Sauti", size, 0, 0, -1)
    p2, w2 = text_path("Learn", size, w1 + size * 0.02, 0, -1)
    return p1, p2, w1 + size * 0.02 + w2, dark_text, accent


def lockup(theme="light"):
    dark = theme == "dark"
    p1, p2, w, _, _ = wordmark(size=120)
    c1 = "#FFFFFF" if dark else "#0B3B47"
    c2 = SUN if dark else TEAL
    W = 512 + 48 + w + 20
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} 512">'
            f'<g transform="scale(1)">{icon("l")[icon("l").find(">") + 1:-6]}</g>'
            f'<g transform="translate(560 300)"><path d="{p1}" fill="{c1}"/><path d="{p2}" fill="{c2}"/></g>'
            f'<g transform="translate(564 380)"><path d="{text_path("English for every voice", 40, 0, 0)[0]}" fill="{c1}" opacity=".7"/></g>'
            f'</svg>')


def feature_graphic():
    """Google Play feature graphic / cover: 1024 x 500."""
    p1, p2, w, _, _ = wordmark(size=100)
    tag, tw = text_path("Learn English. Speak with confidence.", 29, 0, 0)
    rw, rww = text_path("Iga Icyongereza. Vuga wigirira icyizere.", 23, 0, 0)
    chips = ""
    x = 0
    for i, lv in enumerate(["A1", "A2", "B1", "B2", "C1", "C2"]):
        lp, lw = text_path(lv, 22, 0, 0)
        op = .55 + i * .09
        chips += (f'<g transform="translate({x} {-i * 6})"><rect width="62" height="40" rx="20" fill="#fff" fill-opacity="{op * .28:.2f}"/>'
                  f'<path transform="translate({31 - lw / 2:.1f} 28)" d="{lp}" fill="#fff" fill-opacity="{op:.2f}"/></g>')
        x += 72
    waves = "".join(f'<path d="M {700 + i * 62} 60 Q {770 + i * 62} 250 {700 + i * 62} 440" fill="none" stroke="#fff" '
                    f'stroke-opacity="{.10 - i * .02:.2f}" stroke-width="16" stroke-linecap="round"/>' for i in range(4))
    ic = icon("g")
    inner = ic[ic.find(">") + 1:-6]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 500">{defs("c")}'
            f'<rect width="1024" height="500" fill="url(#bgc)"/>'
            f'<circle cx="960" cy="20" r="300" fill="#fff" fill-opacity=".05"/><circle cx="960" cy="20" r="190" fill="#fff" fill-opacity=".05"/>'
            f'{waves}'
            f'<g transform="translate(64 110) scale(.55)" filter="url(#shc)">{inner}</g>'
            f'<g transform="translate(372 200)"><path d="{p1}" fill="#fff"/><path d="{p2}" fill="{SUN}"/></g>'
            f'<g transform="translate(376 256)"><path d="{tag}" fill="#fff"/></g>'
            f'<g transform="translate(376 296)"><path d="{rw}" fill="#fff" fill-opacity=".75"/></g>'
            f'<g transform="translate(376 372)">{chips}</g>'
            f'</svg>')


def main():
    files = {
        "icon.svg": icon(),
        "icon-round.svg": icon("r", radius=256),
        "adaptive-foreground.svg": adaptive_foreground(),
        "adaptive-background.svg": adaptive_background(),
        "monochrome.svg": monochrome(),
        "logo-horizontal.svg": lockup("light"),
        "logo-horizontal-dark.svg": lockup("dark"),
        "feature-graphic.svg": feature_graphic(),
    }
    for name, svg in files.items():
        with open(os.path.join(HERE, name), "w") as f:
            f.write(svg)
    print("wrote", ", ".join(files))


if __name__ == "__main__":
    main()
