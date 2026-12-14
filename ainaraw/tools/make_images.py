"""Generates the on-brand placeholder illustrations in ../images.

These are temporary art-directed placeholders (top-down "flat-lay" style in the
AINARAW palette). Replace them with real photographs: put a .jpg/.webp in
images/ and point the product's `image` field in data/menu.js at it.

Run:  python3 tools/make_images.py
"""
import math
import os
import random

OUT = os.path.join(os.path.dirname(__file__), "..", "images")
GREEN, GOLD, IVORY, BEIGE, ESPRESSO = "#183C32", "#C5A46D", "#F8F5EF", "#E8DDCC", "#302A26"

DEFS = f"""
<defs>
  <radialGradient id="bg" cx="50%" cy="45%" r="75%">
    <stop offset="0" stop-color="{IVORY}"/><stop offset="1" stop-color="{BEIGE}"/>
  </radialGradient>
  <radialGradient id="bgDark" cx="50%" cy="45%" r="80%">
    <stop offset="0" stop-color="#21503f"/><stop offset="1" stop-color="#0f2820"/>
  </radialGradient>
  <filter id="sh" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="10" dy="16" stdDeviation="14" flood-color="#302A26" flood-opacity=".28"/>
  </filter>
  <filter id="shs" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="4" dy="6" stdDeviation="5" flood-color="#302A26" flood-opacity=".3"/>
  </filter>
  <radialGradient id="coffee" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="#8a5a36"/><stop offset=".7" stop-color="#5a3620"/><stop offset="1" stop-color="#3b2416"/>
  </radialGradient>
  <radialGradient id="crema" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#f4e6cc"/><stop offset="1" stop-color="#e2c9a0"/>
  </radialGradient>
  <radialGradient id="porcelain" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece6dc"/>
  </radialGradient>
  <radialGradient id="tea" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="#d8913a"/><stop offset="1" stop-color="#8f4f17"/>
  </radialGradient>
  <radialGradient id="glass" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset="1" stop-color="#dfe9e4" stop-opacity=".45"/>
  </radialGradient>
  <radialGradient id="lemon" cx="45%" cy="40%" r="70%">
    <stop offset="0" stop-color="#f7ecae"/><stop offset="1" stop-color="#e2c95b"/>
  </radialGradient>
  <radialGradient id="pastry" cx="45%" cy="35%" r="75%">
    <stop offset="0" stop-color="#f0bd6a"/><stop offset=".6" stop-color="#c98637"/><stop offset="1" stop-color="#8f5520"/>
  </radialGradient>
  <linearGradient id="goldG" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#e3c995"/><stop offset=".5" stop-color="{GOLD}"/><stop offset="1" stop-color="#9c7c45"/>
  </linearGradient>
  <radialGradient id="sig" cx="45%" cy="40%" r="65%">
    <stop offset="0" stop-color="#e9c98a"/><stop offset=".55" stop-color="#b9813f"/><stop offset="1" stop-color="#6e3d1c"/>
  </radialGradient>
</defs>"""


def svg(w, h, body, dark=False):
    bg = "url(#bgDark)" if dark else "url(#bg)"
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'{DEFS}<rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>')


def bean(x, y, r=1.0, rot=0):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({r})" filter="url(#shs)">'
            f'<ellipse rx="17" ry="12" fill="#4a2c1a"/>'
            f'<path d="M-14 0 C -5 -5, 5 5, 14 0" stroke="#2a170c" stroke-width="2.6" fill="none"/></g>')


def leaf(x, y, s=1.0, rot=0, c="#4f8a5b"):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            f'<path d="M0 0 C 18 -22, 52 -22, 70 0 C 52 22, 18 22, 0 0Z" fill="{c}"/>'
            f'<path d="M4 0 L 64 0" stroke="#2f5e3a" stroke-width="2"/></g>')


def lemon_slice(x, y, r=46):
    segs = "".join(
        f'<path d="M0 0 L {r*0.82*math.cos(math.radians(a)):.1f} {r*0.82*math.sin(math.radians(a)):.1f} '
        f'A {r*0.82} {r*0.82} 0 0 1 {r*0.82*math.cos(math.radians(a+40)):.1f} {r*0.82*math.sin(math.radians(a+40)):.1f}Z" '
        f'fill="#f3df7c" stroke="#fbf3cf" stroke-width="3"/>' for a in range(0, 360, 45))
    return (f'<g transform="translate({x} {y})" filter="url(#shs)"><circle r="{r}" fill="#e7c63b"/>'
            f'<circle r="{r*0.9}" fill="#fbf3cf"/>{segs}</g>')


def saucer(cx, cy, r):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#porcelain)" filter="url(#sh)"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r-10}" fill="none" stroke="{GOLD}" stroke-width="2.5" opacity=".8"/>')


def latte_art(cx, cy, s=1.0):
    return (f'<g transform="translate({cx} {cy}) scale({s})">'
            f'<path d="M0 62 C -70 10, -62 -52, -18 -50 C -4 -49, 0 -36, 0 -30 C 0 -36, 4 -49, 18 -50 C 62 -52, 70 10, 0 62Z" fill="url(#crema)"/>'
            f'<path d="M0 46 C -40 12, -38 -26, -12 -28 C -4 -28, 0 -20, 0 -16 C 0 -20, 4 -28, 12 -28 C 38 -26, 40 12, 0 46Z" fill="#7a4d2e" opacity=".55"/>'
            f'<path d="M0 32 C -20 10, -18 -10, -6 -10 C -2 -10, 0 -6, 0 -4 C 0 -6, 2 -10, 6 -10 C 18 -10, 20 10, 0 32Z" fill="url(#crema)"/>'
            f'<path d="M0 66 L 0 -40" stroke="#f4e6cc" stroke-width="3"/></g>')


def coffee():
    b = saucer(380, 300, 200)
    b += f'<rect x="505" y="272" width="120" height="56" rx="28" fill="url(#porcelain)" filter="url(#shs)"/>'
    b += f'<circle cx="380" cy="300" r="140" fill="url(#porcelain)" filter="url(#shs)"/>'
    b += f'<circle cx="380" cy="300" r="140" fill="none" stroke="{GOLD}" stroke-width="3"/>'
    b += f'<circle cx="380" cy="300" r="118" fill="url(#coffee)"/>'
    b += latte_art(380, 296, 1.25)
    b += (f'<g transform="translate(140 470) rotate(-35)" filter="url(#shs)"><ellipse rx="26" ry="18" fill="url(#goldG)"/>'
          f'<rect x="22" y="-5" width="120" height="10" rx="5" fill="url(#goldG)"/></g>')
    for x, y, rot in [(650, 110, 20), (700, 160, -30), (90, 120, 50), (130, 170, -10), (690, 500, 70), (620, 540, 10)]:
        b += bean(x, y, 1.1, rot)
    return svg(800, 600, b)


def tea():
    b = saucer(400, 300, 195)
    b += f'<rect x="525" y="274" width="110" height="52" rx="26" fill="url(#porcelain)" filter="url(#shs)"/>'
    b += f'<circle cx="400" cy="300" r="138" fill="url(#porcelain)" filter="url(#shs)"/>'
    b += f'<circle cx="400" cy="300" r="138" fill="none" stroke="{GOLD}" stroke-width="3"/>'
    b += f'<circle cx="400" cy="300" r="117" fill="url(#tea)"/>'
    b += f'<ellipse cx="360" cy="262" rx="46" ry="20" fill="#fff" opacity=".18" transform="rotate(-30 360 262)"/>'
    b += lemon_slice(430, 320, 40)
    b += leaf(110, 110, 1.0, 30) + leaf(140, 140, .8, -20) + leaf(640, 470, 1.0, 200)
    for i in range(14):
        random.seed(i * 7)
        x, y = 80 + random.random() * 120, 430 + random.random() * 120
        b += f'<path d="M{x:.0f} {y:.0f} q 8 -6 16 0" stroke="#3d2a17" stroke-width="5" stroke-linecap="round" fill="none"/>'
    return svg(800, 600, b)


def ice(x, y, s, rot):
    return (f'<rect x="{x - s/2}" y="{y - s/2}" width="{s}" height="{s}" rx="{s*0.22}" fill="#ffffff" opacity=".55" '
            f'stroke="#ffffff" stroke-width="2" transform="rotate({rot} {x} {y})"/>')


def cold():
    b = f'<circle cx="400" cy="300" r="170" fill="url(#glass)" filter="url(#sh)" stroke="#ffffff" stroke-width="6"/>'
    b += f'<circle cx="400" cy="300" r="150" fill="#6b4329"/>'
    b += f'<path d="M260 300 C 300 220, 380 250, 400 300 S 500 380, 540 300 C 520 400, 330 430, 260 300Z" fill="#e8d3b0" opacity=".9"/>'
    for x, y, s, r in [(340, 230, 70, 15), (460, 250, 64, -20), (380, 370, 66, 35), (470, 360, 54, 8), (320, 320, 50, -30)]:
        b += ice(x, y, s, r)
    b += f'<rect x="420" y="70" width="18" height="260" rx="9" fill="{GREEN}" transform="rotate(35 429 200)" filter="url(#shs)"/>'
    for x, y, rot in [(120, 110, 20), (160, 160, -30), (660, 480, 70), (700, 430, 10)]:
        b += bean(x, y, 1.1, rot)
    return svg(800, 600, b)


def lemonade():
    b = f'<circle cx="400" cy="300" r="170" fill="url(#glass)" filter="url(#sh)" stroke="#ffffff" stroke-width="6"/>'
    b += f'<circle cx="400" cy="300" r="150" fill="#f1e49a" opacity=".9"/>'
    b += lemon_slice(350, 260, 54) + lemon_slice(450, 350, 46)
    for x, y, s, r in [(460, 230, 62, 15), (330, 370, 58, -20)]:
        b += ice(x, y, s, r)
    b += leaf(380, 300, .9, -40) + leaf(400, 310, .7, 60)
    b += f'<rect x="420" y="60" width="16" height="270" rx="8" fill="url(#goldG)" transform="rotate(-30 428 200)" filter="url(#shs)"/>'
    b += lemon_slice(110, 470, 50) + leaf(640, 110, 1.1, 30) + leaf(680, 150, .8, -10)
    return svg(800, 600, b)


def dessert():
    b = saucer(390, 300, 210)
    b += (f'<g filter="url(#sh)"><path d="M270 400 L 400 150 L 540 400 Z" fill="#f2e2c4"/>'
          f'<path d="M270 400 L 540 400 L 548 420 L 262 420 Z" fill="#b88550"/>'
          f'<path d="M300 380 L 400 190 L 510 380 Z" fill="#f8efdc"/></g>')
    for x, y in [(400, 300), (370, 350), (440, 345)]:
        b += f'<circle cx="{x}" cy="{y}" r="16" fill="#8e1f2c" filter="url(#shs)"/><circle cx="{x-5}" cy="{y-5}" r="4" fill="#fff" opacity=".5"/>'
    b += leaf(395, 255, .45, -70)
    b += (f'<g transform="translate(630 420) rotate(-60)" filter="url(#shs)"><rect x="-6" y="-10" width="12" height="190" rx="6" fill="url(#goldG)"/>'
          f'<path d="M-18 -10 L -18 -70 M -6 -10 L -6 -70 M 6 -10 L 6 -70 M 18 -10 L 18 -70" stroke="url(#goldG)" stroke-width="6" stroke-linecap="round"/>'
          f'<rect x="-22" y="-16" width="44" height="14" rx="7" fill="url(#goldG)"/></g>')
    b += f'<path d="M150 120 q 20 -30 40 0 t 40 0" stroke="{GOLD}" stroke-width="3" fill="none" opacity=".7"/>'
    return svg(800, 600, b)


def croissant_shape(cx, cy, s=1.0, rot=0):
    parts = ""
    segs = [(-150, 30, 46, 34, -40), (-95, -10, 62, 46, -22), (-25, -30, 74, 56, 0),
            (45, -10, 62, 46, 22), (100, 30, 46, 34, 40)]
    for x, y, rx, ry, r in segs:
        parts += (f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="url(#pastry)" transform="rotate({r} {x} {y})" '
                  f'stroke="#8f5520" stroke-width="2"/>')
        parts += f'<path d="M{x-rx*0.5} {y-ry*0.3} q {rx*0.5} {-ry*0.4} {rx} 0" stroke="#f6d08f" stroke-width="4" fill="none" opacity=".6" transform="rotate({r} {x} {y})"/>'
    return f'<g transform="translate({cx} {cy}) rotate({rot}) scale({s})" filter="url(#sh)">{parts}</g>'


def croissants():
    b = f'<rect x="120" y="90" width="560" height="420" rx="40" fill="#b78b5c" filter="url(#sh)"/>'
    b += f'<rect x="135" y="105" width="530" height="390" rx="30" fill="none" stroke="#a07447" stroke-width="3"/>'
    b += croissant_shape(400, 230, 1.1, -6) + croissant_shape(420, 390, .95, 8)
    b += f'<circle cx="680" cy="90" r="40" fill="url(#porcelain)" filter="url(#shs)"/><circle cx="680" cy="90" r="30" fill="#d79a2b"/>'
    return svg(800, 600, b)


def breakfast():
    b = saucer(400, 300, 220)
    b += (f'<g filter="url(#shs)"><path d="M300 200 C 260 180, 250 250, 290 280 C 260 320, 320 370, 360 330 C 400 360, 450 300, 420 260 C 450 210, 360 170, 300 200Z" fill="#fffdf6"/>'
          f'<circle cx="345" cy="265" r="34" fill="#f2a71b"/><circle cx="335" cy="255" r="9" fill="#ffe08a"/></g>')
    b += (f'<g transform="translate(470 300) rotate(15)" filter="url(#shs)"><rect x="-70" y="-60" width="140" height="120" rx="22" fill="#c58c48"/>'
          f'<rect x="-60" y="-50" width="120" height="100" rx="16" fill="#e5b874"/>'
          f'<path d="M-50 -30 q 30 -20 100 0 M -50 0 q 40 -20 100 0 M -50 30 q 40 -20 100 0" stroke="#7fa64a" stroke-width="22" stroke-linecap="round" fill="none"/></g>')
    for x, y in [(330, 410), (370, 425), (300, 380)]:
        b += f'<circle cx="{x}" cy="{y}" r="20" fill="#c9352c" filter="url(#shs)"/><circle cx="{x-6}" cy="{y-6}" r="5" fill="#fff" opacity=".45"/>'
    b += leaf(470, 400, .7, 20) + leaf(500, 410, .6, -20) + leaf(250, 280, .55, 160)
    return svg(800, 600, b)


def signature():
    b = f'<circle cx="400" cy="300" r="175" fill="url(#glass)" filter="url(#sh)" stroke="{GOLD}" stroke-width="5"/>'
    b += f'<circle cx="400" cy="300" r="152" fill="url(#sig)"/>'
    b += f'<circle cx="400" cy="300" r="152" fill="none" stroke="#f4e6cc" stroke-width="10" opacity=".55"/>'
    b += f'<path d="M330 260 C 380 200, 470 230, 450 300 C 430 360, 360 340, 380 300" stroke="#e98d2b" stroke-width="16" fill="none" stroke-linecap="round" filter="url(#shs)"/>'
    star = "".join(f'<ellipse cx="0" cy="-22" rx="9" ry="22" fill="#5b3017" transform="rotate({a})"/>' for a in range(0, 360, 45))
    b += f'<g transform="translate(440 360)" filter="url(#shs)">{star}<circle r="7" fill="#c98637"/></g>'
    b += f'<g transform="translate(140 130)" filter="url(#shs)">{star}<circle r="7" fill="#c98637"/></g>'
    b += f'<g transform="translate(660 470) scale(.8)" filter="url(#shs)">{star}<circle r="7" fill="#c98637"/></g>'
    b += (f'<g transform="translate(650 120) rotate(30)" filter="url(#shs)"><rect x="-90" y="-7" width="180" height="14" rx="7" fill="#8a5a33"/>'
          f'<rect x="-80" y="-12" width="160" height="6" rx="3" fill="#6b4329"/></g>')
    return svg(800, 600, b)


def hero():
    b = ""
    b += f'<circle cx="1150" cy="520" r="330" fill="url(#porcelain)" filter="url(#sh)"/>'
    b += f'<circle cx="1150" cy="520" r="318" fill="none" stroke="{GOLD}" stroke-width="3"/>'
    b += f'<rect x="1380" y="480" width="190" height="80" rx="40" fill="url(#porcelain)" filter="url(#shs)"/>'
    b += f'<circle cx="1150" cy="520" r="230" fill="url(#porcelain)" filter="url(#shs)"/>'
    b += f'<circle cx="1150" cy="520" r="230" fill="none" stroke="{GOLD}" stroke-width="4"/>'
    b += f'<circle cx="1150" cy="520" r="196" fill="url(#coffee)"/>'
    b += latte_art(1150, 514, 2.1)
    random.seed(4)
    for _ in range(34):
        x, y = random.random() * 1600, random.random() * 1000
        if math.hypot(x - 1150, y - 520) < 380 or (x < 820 and 250 < y < 760):
            continue
        b += bean(x, y, 1.4, random.random() * 360)
    b += leaf(1450, 150, 1.4, 30) + leaf(1490, 190, 1.1, -20)
    b += (f'<g transform="translate(860 860) rotate(-25)" filter="url(#shs)"><ellipse rx="40" ry="28" fill="url(#goldG)"/>'
          f'<rect x="34" y="-7" width="190" height="14" rx="7" fill="url(#goldG)"/></g>')
    return svg(1600, 1000, b, dark=True)


def main():
    os.makedirs(OUT, exist_ok=True)
    files = {"coffee": coffee, "tea": tea, "cold": cold, "lemonade": lemonade, "dessert": dessert,
             "croissant": croissants, "breakfast": breakfast, "signature": signature, "hero": hero}
    for name, fn in files.items():
        with open(os.path.join(OUT, f"{name}.svg"), "w", encoding="utf-8") as f:
            f.write(fn())
    print("wrote", len(files), "images to", os.path.abspath(OUT))


if __name__ == "__main__":
    main()
