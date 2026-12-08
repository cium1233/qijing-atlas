# -*- coding: utf-8 -*-
# 批量压缩 src/assets/species 下物种配图：卡面 card 限宽 640，详情 hero 限宽 1000，JPEG q78。
# 用法：python scripts/compress-images.py
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src", "assets", "species")

LIMIT = {"card": 640, "hero": 1000}
QUALITY = 78

def compress_file(path, role):
    im = Image.open(path)
    im = im.convert("RGB") if im.mode in ("RGBA", "P", "LA") else im
    w, h = im.size
    limit = LIMIT[role]
    if w > limit:
        im = im.resize((limit, round(h * limit / w)), Image.LANCZOS)
    out = os.path.splitext(path)[0] + ".jpg"
    im.save(out, "JPEG", quality=QUALITY, optimize=True)
    # 若原文件不是 jpg，删除旧格式
    if os.path.abspath(path) != os.path.abspath(out) and os.path.exists(path):
        os.remove(path)

def main():
    count = 0
    for dirpath, _, files in os.walk(SRC):
        for f in files:
            if f.startswith("card."):
                compress_file(os.path.join(dirpath, f), "card"); count += 1
            elif f.startswith("hero."):
                compress_file(os.path.join(dirpath, f), "hero"); count += 1
    print("compressed", count, "images")

if __name__ == "__main__":
    main()
