"""Creates the AINARAW QR code (PNG for print + SVG) for the published menu URL.

Usage:
    pip install qrcode pillow
    python3 tools/make_qr.py https://your-domain.kz/

Output: qr/ainaraw-menu-qr.png (print card) and qr/ainaraw-menu-qr.svg (plain code).
"""
import os
import sys

import qrcode
import qrcode.image.svg
from PIL import Image, ImageDraw, ImageFont

GREEN, GOLD, IVORY = (24, 60, 50), (197, 164, 109), (248, 245, 239)
URL = sys.argv[1] if len(sys.argv) > 1 else "https://faridaerish-sketch.github.io/tarsurma/ainaraw/"
OUT = os.path.join(os.path.dirname(__file__), "..", "qr")
os.makedirs(OUT, exist_ok=True)


def font(size, serif=False):
    names = (["DejaVuSerif.ttf", "LiberationSerif-Regular.ttf"] if serif else ["DejaVuSans-Bold.ttf", "LiberationSans-Bold.ttf"])
    for d in ["/usr/share/fonts/truetype/dejavu", "/usr/share/fonts/truetype/liberation", "/Library/Fonts", "C:/Windows/Fonts"]:
        for n in names:
            p = os.path.join(d, n)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    return ImageFont.load_default()


qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, box_size=22, border=2)
qr.add_data(URL)
qr.make(fit=True)
code = qr.make_image(fill_color=GREEN, back_color=IVORY).convert("RGB")

# Plain SVG
qrcode.make(URL, image_factory=qrcode.image.svg.SvgPathImage,
            error_correction=qrcode.constants.ERROR_CORRECT_H).save(os.path.join(OUT, "ainaraw-menu-qr.svg"))

# Print card
W = code.width + 240
H = code.height + 560
card = Image.new("RGB", (W, H), GREEN)
d = ImageDraw.Draw(card)
d.rounded_rectangle([30, 30, W - 30, H - 30], radius=40, outline=GOLD, width=3)


def center(text, y, f, fill):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill)


center("A I N A R A W", 90, font(96, serif=True), IVORY)
center("C O F F E E   H O U S E", 215, font(30), GOLD)
panel = [100, 290, W - 100, 290 + code.height + 40]
d.rounded_rectangle(panel, radius=30, fill=IVORY)
card.paste(code, (120, 310))
# small monogram in the centre (error correction H tolerates it)
m = 150
cx, cy = 120 + code.width // 2, 310 + code.height // 2
d.rounded_rectangle([cx - m // 2, cy - m // 2, cx + m // 2, cy + m // 2], radius=26, fill=GREEN, outline=GOLD, width=4)
fA = font(96, serif=True)
d.text((cx - d.textlength("A", font=fA) / 2, cy - 62), "A", font=fA, fill=GOLD)
y = panel[3] + 50
center("МӘЗІР  ·  МЕНЮ", y, font(44), IVORY)
center("A LITTLE MOMENT OF HAPPINESS", y + 80, font(26), GOLD)
card.save(os.path.join(OUT, "ainaraw-menu-qr.png"))
print("QR for", URL, "->", os.path.abspath(OUT))
