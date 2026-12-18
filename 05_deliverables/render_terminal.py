#!/usr/bin/env python3
"""Render a text file as a terminal-style PNG 'screenshot'."""
import sys
from PIL import Image, ImageDraw, ImageFont

def render(txt_path, png_path, title="Terminal", width=1500):
    lines = open(txt_path, encoding="utf-8", errors="ignore").read().replace("\t","    ").splitlines()
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/consola.ttf", 19)
        bold = ImageFont.truetype("C:/Windows/Fonts/consolab.ttf", 19)
        tfont = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 20)
    except Exception:
        font = bold = tfont = ImageFont.load_default()
    lh = 26
    pad = 20
    top_bar = 46
    height = top_bar + pad*2 + lh*len(lines) + 10
    img = Image.new("RGB", (width, height), (13, 17, 23))
    d = ImageDraw.Draw(img)
    # title bar
    d.rectangle([0,0,width,top_bar], fill=(32,37,46))
    for i,c in enumerate([(255,95,86),(255,189,46),(39,201,63)]):
        d.ellipse([18+i*26,15,34+i*26,31], fill=c)
    d.text((width//2-120, 12), title, font=tfont, fill=(180,190,200))
    y = top_bar + pad
    def color_for(ln):
        s=ln.strip()
        if s.startswith("[F-") or "HARDCODED" in ln or "PLAINTEXT" in ln or "SQL INJECTION" in ln or "DATA THEFT" in ln:
            return (255,107,107), True
        if s.startswith("[PoC]") or s.startswith("[HOOK]") or s.startswith("[BYPASS]"):
            return (120,220,160), False
        if s.startswith("=====") or s.startswith("####") or s.startswith("==="):
            return (90,170,255), True
        if s.startswith("[*]") or s.startswith("Attack Surface") or "exported" in ln:
            return (240,200,110), False
        if s.startswith("|"):
            return (150,210,235), False
        if s.startswith("#") or s.startswith("//"):
            return (120,130,140), False
        return (205,215,225), False
    for ln in lines:
        col, isb = color_for(ln)
        d.text((pad, y), ln, font=(bold if isb else font), fill=col)
        y += lh
    img.save(png_path)
    print("wrote", png_path, img.size)

if __name__ == "__main__":
    render(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv)>3 else "Terminal",
           int(sys.argv[4]) if len(sys.argv)>4 else 1500)
