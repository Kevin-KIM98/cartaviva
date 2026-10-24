#!/usr/bin/env python3
"""PNG → JPEG(품질 92) 변환 (AUTOMATION.md 작업 1). 인스타그램은 JPEG만 받는다.

  python3 tools/to_jpeg.py out/<post-id>     # 01.png … → 01.jpg …, png 는 지운다(--keep 이면 남김)

GitHub Actions 전용(Pillow). 앱 빌드와 무관해 CLAUDE.md 네이티브 금지 규칙의 예외.
"""
import sys
from pathlib import Path

from PIL import Image

BG = (14, 11, 22)  # #0e0b16 — 둥근 모서리(투명)를 앱 배경색으로 채운다


def convert(src: Path) -> Path:
    im = Image.open(src)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        flat = Image.new("RGB", im.size, BG)
        flat.paste(im, mask=im.split()[-1])
        im = flat
    else:
        im = im.convert("RGB")
    dst = src.with_suffix(".jpg")
    im.save(dst, "JPEG", quality=92, optimize=True, progressive=True)
    return dst


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        sys.exit("사용법: to_jpeg.py <폴더> [--keep]")
    pngs = sorted(Path(args[0]).glob("[0-9][0-9].png"))
    if not pngs:
        sys.exit(f"PNG 없음: {args[0]}")
    for p in pngs:
        dst = convert(p)
        w, h = Image.open(dst).size
        print(f"  {p.name} → {dst.name} {w}×{h}")
        if "--keep" not in sys.argv:
            p.unlink()


if __name__ == "__main__":
    main()
