#!/usr/bin/env python3
"""Ikoner för Försöksbordet: en kolv med en droppe på teal botten. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BG = (42, 111, 127)
PAPER = (251, 247, 239)
GUL = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    cx = S // 2
    # kolvens hals
    d.rounded_rectangle([cx - S * 0.10, S * 0.18, cx + S * 0.10, S * 0.42],
                        radius=int(S * 0.02), fill=PAPER)
    # kolvens kropp (kon)
    d.polygon([(cx - S * 0.10, S * 0.40), (cx + S * 0.10, S * 0.40),
               (cx + S * 0.30, S * 0.74), (cx - S * 0.30, S * 0.74)], fill=PAPER)
    # vätska i botten
    d.polygon([(cx - S * 0.22, S * 0.64), (cx + S * 0.22, S * 0.64),
               (cx + S * 0.30, S * 0.74), (cx - S * 0.30, S * 0.74)], fill=GUL)
    # droppe ovanför halsen
    d.polygon([(cx, S * 0.10), (cx + S * 0.055, S * 0.19),
               (cx, S * 0.245), (cx - S * 0.055, S * 0.19)], fill=GUL)
    if not maskable:
        rq = int(S * 0.055)
        d.ellipse([S * .80 - rq, S * .20 - rq, S * .80 + rq, S * .20 + rq], fill=PAPER)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), BG)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
