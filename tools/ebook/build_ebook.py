#!/usr/bin/env python3
"""전자책 원고(docs/ebooks/*.md) → 디자인된 PDF.

  python3 tools/ebook/build_ebook.py            판매용(스페인어+영어) + 검토용(한국어 포함) 4개
  python3 tools/ebook/build_ebook.py --only diario

- 원고의 "## 2. 원고" 아래만 책에 넣는다. 한국어(검토용) 블록은 판매용에서 뺀다
- 2번 렌더: 1차로 쪽 번호를 찾아 목차를 채우고, 2차 결과를 다시 확인한다
- 글꼴은 Google Fonts 에서 tools/ebook/.fonts 로 받아 둔다(.gitignore)
- 출력: docs/ebooks/pdf/
"""
import html
import json
import re
import subprocess
import sys
from pathlib import Path

import pdfplumber
from pypdf import PdfReader, PdfWriter

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
FONTS = HERE / ".fonts"
OUT = ROOT / "docs/ebooks/pdf"
BUILD = HERE / ".build"
W, H = "6in", "9in"

FONT_CSS_URL = (
    "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400"
    "&family=Inter:ital,wght@0,400;0,600;1,400&family=Noto+Serif:ital,wght@0,400;0,700;1,400"
    "&family=Noto+Serif+KR:wght@400;700&display=swap"
)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

BOOKS = {
    "diario": {
        "src": "docs/ebooks/30-dias-para-volver-a-ti.md",
        "name": "30-dias-para-volver-a-ti",
        "footer": "30 DÍAS PARA VOLVER A TI · CARTAVIVA",
        "kind": "diary",
        "dividers": ("Para llevar contigo",),
        "page_starts": ("Carta de la mitad", "Tu punto de llegada", "Las cinco que se quedan", "El método en una página", "Hoja de 30 casillas para el refri", "Bonus 1 · Inicio rápido: 7 días",
                        "Bonus 2 · 12 frases para imprimir", "Bonus 3 · Carta para ti, dentro de un año"),
        "bg": "#F6EFE6", "ink": "#2B2A33", "accent": "#D9735B", "line": "#E3D6C8",
        "head": "'Playfair Display'", "body": "'Inter'",
        "cover": {
            "kicker": "Frases que suenan",
            "title": "30 días<br>para volver a ti",
            "sub": "El diario de 30 frases de CARTAVIVA",
            "sub_en": "CARTAVIVA's 30-phrase journal",
            "promise": "Una frase al día. Un pequeño paso.<br>En 30 días, vuelves a ti.",
            "motif": "bar",
        },
    },
    "tienda": {
        "src": "docs/ebooks/la-tienda-de-las-frases-perdidas.md",
        "name": "la-tienda-de-las-frases-perdidas",
        "footer": "LA TIENDA DE LAS FRASES PERDIDAS · CARTAVIVA",
        "kind": "story",
        "page_starts": ("Doce frases para recortar", "Tu sobre"),
        "bg": "#F1E7D6", "ink": "#2F4A3E", "accent": "#B08D57", "line": "#DCCDB3",
        "head": "'Playfair Display'", "body": "'Noto Serif'",
        "cover": {
            "kicker": "Frases que suenan",
            "title": "La tienda<br>de las frases<br>perdidas",
            "sub": "Doce historias de CARTAVIVA",
            "sub_en": "Twelve stories by CARTAVIVA",
            "promise": "En un callejón de la Ciudad de México hay una tienda<br>que vende las palabras que nunca dijiste.",
            "motif": "drawers",
        },
    },
}

HANGUL = re.compile("[가-힣]")


# ---------- 글꼴 ----------
def ensure_fonts():
    css_path = FONTS / "fonts.css"
    if css_path.exists():
        return css_path
    FONTS.mkdir(parents=True, exist_ok=True)
    css = subprocess.run(["curl", "-sSf", "-A", UA, FONT_CSS_URL], capture_output=True, text=True, check=True).stdout
    urls = sorted(set(re.findall(r"url\((https://[^)]+)\)", css)))
    for i, u in enumerate(urls):
        name = f"f{i:03d}.woff2"
        subprocess.run(["curl", "-sSf", "-o", str(FONTS / name), u], check=True)
        css = css.replace(u, name)
    css_path.write_text(css, encoding="utf-8")
    return css_path


# ---------- 원고 정리 ----------
def manuscript_lines(book, review):
    lines = (ROOT / book["src"]).read_text(encoding="utf-8").split("\n")
    start = next(i for i, l in enumerate(lines) if l.startswith("## 2. 원고")) + 1
    out, i = [], start
    while i < len(lines):
        l = lines[i]
        # 한국어 번역 절(소설): 한글 없는 다음 제목 전까지
        if l.startswith("#### 한국어 번역"):
            j = i + 1
            while j < len(lines) and not (lines[j].startswith("#") and not HANGUL.search(lines[j])):
                j += 1
            if review:
                out.append("::ko-start")
                out.extend(lines[i + 1 : j])
                out.append("::ko-end")
            i = j
            continue
        # 한국어 인용 블록(다이어리·뒷부분)
        if l.startswith("> **한국어") or l.startswith("> 한국어"):
            j = i
            while j < len(lines) and lines[j].startswith(">"):
                j += 1
            if review:
                out.append("::ko-start")
                out.extend(x[1:].lstrip() for x in lines[i:j])
                out.append("::ko-end")
            i = j
            continue
        if re.match(r"^\*\((PDF|주:).*\)\*$", l.strip()):
            i += 1
            continue
        if re.match(r"^## (Semana \d|Final del libro)", l):
            i += 1
            continue
        l = re.sub(r"\s*\*\(PDF[^)]*\)\*", "", l)
        out.append(l)
        i += 1
    return out


# ---------- 인라인 ----------
def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'"([^"\n]+?)"', "\u201c\\1\u201d", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", s)
    s = re.sub(r"`([^`]+)`", r"\1", s)
    s = s.replace("▢", '<span class="box"></span>')

    def blank(m):
        n = len(m.group(0))
        return f'<span class="blank" style="width:{min(n, 60) * 0.42:.1f}em"></span>'

    s = re.sub(r"_{3,}", blank, s)
    return s


def cards_html(pairs):
    """오려 쓰는 문구 카드: 한 쪽에 4장(2×2), 점선 틀."""
    out = []
    for k in range(0, len(pairs), 4):
        cards = "".join(
            f'<div class="card"><div class="es">{inline(es)}</div><div class="en">{inline(en)}</div><div class="h">@cartaviva_frases</div></div>'
            for es, en in pairs[k : k + 4]
        )
        out.append(f'<div class="cards{" pb" if k else ""}">{cards}</div>')
    return "".join(out)


def table_html(rows, review):
    cells = [[c.strip() for c in r.strip().strip("|").split("|")] for r in rows]
    head, body = cells[0], [r for r in cells[2:]]
    if head[0] == "Cajón" and not review:
        return cards_html([(r[1], r[2]) for r in body])
    drop = [k for k, h in enumerate(head) if HANGUL.search(h)] if not review else []
    keep = [k for k in range(len(head)) if k not in drop]
    th = "".join(f"<th>{inline(head[k])}</th>" for k in keep)
    trs = "".join("<tr>" + "".join(f"<td>{inline(r[k]) if k < len(r) else ''}</td>" for k in keep) + "</tr>" for r in body)
    boxes = sum(c.count("▢") for r in body for c in r)
    cls = ' class="grid"' if boxes >= 8 else ""
    return f"<table{cls}><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table>"


# ---------- 블록 ----------
def body_html(book, review):
    lines = manuscript_lines(book, review)
    story = book["kind"] == "story"
    parts, i, first = [], 0, True
    in_ko = False
    after_div = False   # 구분 쪽 다음 제목은 같은 쪽에
    sobre_open = False  # 소설 장 끝 카드 묶음이 열려 있음
    chap_open = False   # 소설 장 <section> 이 열려 있음

    def nxt_nonblank(k):
        while k < len(lines) and not lines[k].strip():
            k += 1
        return lines[k] if k < len(lines) else ""

    while i < len(lines):
        l = lines[i]
        s = l.strip()
        if not s:
            i += 1
            continue
        if s == "::ko-start":
            parts.append('<div class="ko">')
            in_ko = True
            i += 1
            continue
        if s == "::ko-end":
            parts.append("</div>")
            in_ko = False
            i += 1
            continue
        if s == "---":
            if story and not in_ko and not nxt_nonblank(i + 1).startswith("#"):
                parts.append('<div class="scene">· · ·</div>')
            i += 1
            continue
        if s.startswith("|"):
            j = i
            while j < len(lines) and lines[j].strip().startswith("|"):
                j += 1
            parts.append(table_html(lines[i:j], review))
            i = j
            continue
        if s.startswith(">"):
            j = i
            q = []
            while j < len(lines) and lines[j].startswith(">"):
                q.append(lines[j][1:].strip())
                j += 1
            if q and q[0].startswith("### "):
                en = " ".join(x for x in q[1:] if x)
                parts.append(f'<div class="phrase"><div class="es">{inline(q[0][4:])}</div><div class="en">{inline(en)}</div></div>')
                if sobre_open:
                    parts.append("</div>")
                    sobre_open = False
            else:
                parts.append("<blockquote>" + "<br>".join(inline(x) for x in q if x) + "</blockquote>")
            i = j
            continue
        if in_ko and s.startswith("#"):
            parts.append(f"<p><strong>{inline(s.lstrip('#').strip())}</strong></p>")
            i += 1
            continue
        if s.startswith("#"):
            level = len(s) - len(s.lstrip("#"))
            text = s.lstrip("#").strip()
            plain = re.sub(r"^Divisor · ", "", text)
            is_div = text.startswith("Divisor") or text in book.get("dividers", ())
            # 새 쪽: 첫 절, 날짜(Día N), 장(Cajón N), page_starts 에 적은 절. 구분 쪽 바로 뒤 절은 같은 쪽에 이어 붙인다
            wants = first or re.match(r"Día \d+$", text) or re.match(r"Cajón \d+ · ", text) or plain in book.get("page_starts", ()) or is_div
            pb = " pb" if (wants and not first and not after_div) else ""
            first = False
            after_div = False
            if is_div:
                if chap_open:
                    parts.append("</section>")
                    chap_open = False
                parts.append(f'<div class="part{pb}"><div class="k">{inline(plain)}</div></div>')
                after_div = True
            elif not story:
                if level == 2 and re.match(r"Día \d+$", text):
                    parts.append(f'<div class="daystart{pb}"></div>')
                elif level == 2:
                    parts.append(f'<h2 class="sec{pb}">{inline(text)}</h2>')
                else:
                    parts.append(f"<h3>{inline(text)}</h3>")
            else:
                m = re.match(r"Cajón (\d+) · (.+)", text)
                if level == 3 and m:
                    if chap_open:
                        parts.append("</section>")
                    parts.append(f'<section class="chapsec" data-n="{m.group(1)}"><div class="chap{pb}"><div class="k">Cajón {m.group(1)}</div><h2>{inline(m.group(2))}</h2></div>')
                    chap_open = True
                elif level == 4 and text.startswith("El sobre del cajón"):
                    # 장 끝 카드: 새 쪽으로 넘기지 않고 본문 뒤에 붙인다
                    parts.append(f'<div class="sobre"><div class="sobre-k">{inline(text)}</div>')
                    sobre_open = True
                elif level == 3:
                    if chap_open:
                        parts.append("</section>")
                        chap_open = False
                    parts.append(f'<h2 class="sec{pb}">{inline(plain)}</h2>')
                else:
                    parts.append(f"<h3>{inline(text)}</h3>")
            i += 1
            continue
        m = re.match(r"^\*\*Día (\d+) de 30\*\*", s)
        if m:
            n = int(m.group(1))
            bar = "".join(f'<i class="{"on" if k < n else ""}"></i>' for k in range(30))
            parts.append(f'<div class="dayhead"><span>Día {n} de 30</span><div class="bar">{bar}</div></div>')
            i += 1
            continue
        if re.match(r"^\*\*Semana \d · .+\*\*$", s):
            parts.append(f'<div class="kicker">{inline(s[2:-2])}</div>')
            i += 1
            continue
        if re.match(r"^(\d+\.|-) ", s) and not re.search(r"\s\d+\.\s", s[3:]):
            j = i
            items = []
            while j < len(lines) and re.match(r"^(\d+\.|-) ", lines[j].strip()):
                items.append(re.sub(r"^(\d+\.|-) ", "", lines[j].strip()))
                j += 1
            if not review and all(" · *" in x for x in items) and len(items) >= 8:
                parts.append(cards_html([tuple(x.split(" · ", 1)) for x in items]))
                i = j
                continue
            tag = "ol" if s[0].isdigit() else "ul"
            parts.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>")
            i = j
            continue
        # 문단: 빈 줄까지
        j = i
        para = []
        while j < len(lines) and lines[j].strip() and not re.match(r"^(#|>|\||---|::)", lines[j].strip()):
            para.append(lines[j].strip())
            j += 1
        cls = ' class="notebook"' if story and re.match(r"^\*Clientes? |^\*Clientas? ", para[0]) else ""
        if after_div and len(para) == 1 and para[0].startswith("*"):
            cls = ' class="tagline"'
        if story and len(para) == 1 and para[0] == "*Frases que suenan.*":
            cls = ' class="sign"'
        parts.append(f"<p{cls}>" + "<br>".join(inline(x) for x in para) + "</p>")
        i = j
    if chap_open:
        parts.append("</section>")
    return "\n".join(parts)


# ---------- 목차 ----------
def toc_entries(book):
    lines = (ROOT / book["src"]).read_text(encoding="utf-8").split("\n")
    start = next(i for i, l in enumerate(lines) if l.startswith("## 2. 원고"))
    ents = []
    weeks = {1: "Semana 1 · Soltar", 8: "Semana 2 · Cuidarte", 16: "Semana 3 · Atreverte", 23: "Semana 4 · Quedarte contigo"}
    for l in lines[start + 1 :]:
        if HANGUL.search(l):
            continue
        if book["kind"] == "diary":
            m = re.match(r"^## Día (\d+)$", l)
            if m and int(m.group(1)) in weeks:
                ents.append((weeks[int(m.group(1))], f"Día {m.group(1)} de 30"))
            elif l.startswith("## ") and not m:
                t = l[3:].strip()
                if not t.startswith("Semana"):
                    ents.append((t, t))
        else:
            m = re.match(r"^### Cajón (\d+) · (.+)", l)
            if m:
                ents.append((f"{m.group(1)}. {m.group(2)}", m.group(2)))
            elif l.startswith("### "):
                t = re.sub(r"^Divisor · ", "", l[4:].strip())
                ents.append((t, t))
    return ents


def toc_html(ents, pages):
    rows = "".join(
        f'<div class="toc-row"><span>{inline(lbl)}</span><span class="dots"></span><span>{pages.get(lbl, "00")}</span></div>'
        for lbl, _ in ents
    )
    return f'<h2 class="sec">Índice</h2><div class="toc">{rows}</div>'


# ---------- HTML ----------
def chapter_fs_css(book):
    """장별 본문 글자 크기 덮어쓰기(빈 쪽 튜닝 결과)"""
    return " ".join(f'.chapsec[data-n="{n}"] p {{ font-size:{fs}pt; }}' for n, fs in book.get("chapter_fs", {}).items())


def css(book, fonts_css):
    return f"""
@import url("{fonts_css.as_uri()}");
:root {{ --bg:{book['bg']}; --ink:{book['ink']}; --accent:{book['accent']}; --line:{book['line']}; }}
html {{ background: transparent; }}
body {{ margin:0; color:var(--ink); font-family:{book['body']}, serif; font-size:9.6pt; line-height:1.5;
  -webkit-print-color-adjust:exact; print-color-adjust:exact; hyphens:auto; }}
.pb {{ break-before:page; }}
h2, h3, .chap, .phrase .es, .sobre-k, .divider {{ font-family:{book['head']}, serif; }}
h2.sec {{ font-size:19pt; font-weight:700; margin:4mm 0 4mm; line-height:1.15; color:var(--ink); }}
h2.sec::after {{ content:""; display:block; width:14mm; height:1.2pt; background:var(--accent); margin-top:3mm; }}
h3 {{ font-size:12.5pt; margin:4mm 0 1.5mm; color:var(--accent); font-weight:700; }}
p {{ margin:0 0 2.6mm; }}
em {{ font-style:italic; }}
strong {{ font-weight:600; }}
blockquote {{ margin:3mm 0; padding:2mm 4mm; border-left:1.5pt solid var(--accent); font-style:italic; }}
ol, ul {{ margin:0 0 3mm; padding-left:5mm; }} li {{ margin-bottom:1.2mm; }}
table {{ width:100%; border-collapse:collapse; margin:2mm 0 3.5mm; font-size:8.6pt; break-inside:avoid; }}
th {{ text-align:left; font-weight:600; border-bottom:0.9pt solid var(--accent); padding:1.6mm 1.8mm; white-space:nowrap; }}
td {{ border-bottom:0.5pt solid var(--line); padding:1.5mm 1.8mm; vertical-align:top; }}
table.grid td {{ white-space:nowrap; padding:1.4mm 0.8mm; font-size:7.6pt; }} table.grid td:first-child {{ white-space:normal; }}
.box {{ display:inline-block; width:3.2mm; height:3.2mm; border:0.8pt solid var(--ink); border-radius:0.6mm; vertical-align:-0.6mm; margin-right:1mm; }}
.blank {{ display:inline-block; max-width:100%; height:0.9em; border-bottom:0.6pt solid #9a948c; vertical-align:-0.2em; }}
/* 다이어리 */
.diary p, .diary li {{ font-size:9.4pt; line-height:1.45; }}
.daystart {{ height:0; }}
.dayhead {{ display:flex; align-items:center; gap:3mm; font-size:7.5pt; letter-spacing:1.4px; text-transform:uppercase; color:var(--accent); font-weight:600; }}
.dayhead span {{ white-space:nowrap; }}
.bar {{ display:flex; gap:0.6mm; flex:1; min-width:0; }} .bar i {{ flex:1 1 0; min-width:0; height:1.6mm; border:0.5pt solid var(--accent); border-radius:0.4mm; }} .bar i.on {{ background:var(--accent); }}
.kicker {{ font-size:7.5pt; letter-spacing:1.4px; text-transform:uppercase; margin:1.5mm 0 4mm; color:#7b756f; }}
.phrase {{ margin:2mm 0 4mm; }}
.phrase .es {{ font-size:16.5pt; line-height:1.22; font-weight:700; }}
.phrase .en {{ font-size:9pt; font-style:italic; margin-top:1.8mm; color:#6f6a64; }}
/* 소설 */
.chap {{ padding-top:14mm; margin-bottom:7mm; }}
.chap .k {{ font-size:8pt; letter-spacing:3px; text-transform:uppercase; color:var(--accent); }}
.chap h2 {{ font-size:21pt; line-height:1.15; margin:2mm 0 0; }}
.chap h2::after {{ content:""; display:block; width:14mm; height:1.2pt; background:var(--accent); margin-top:4mm; }}
.story p {{ text-align:justify; text-indent:0; font-size:{book.get('story_fs', '9.8pt')}; line-height:{book.get('story_lh', '1.5')}; }}
{chapter_fs_css(book)}
.scene {{ text-align:center; color:var(--accent); letter-spacing:4px; margin:4mm 0; }}
.notebook {{ font-family:'Inter', sans-serif; font-size:8.6pt !important; background:rgba(176,141,87,.10); border-left:1.5pt solid var(--accent); padding:2.5mm 3.5mm; text-align:left !important; margin-top:5mm; }}
.sobre {{ break-inside:avoid; margin:8mm 6mm 0; }}
.sobre-k {{ text-align:center; font-size:7.5pt; letter-spacing:3px; text-transform:uppercase; color:var(--accent); }}
.sobre .phrase {{ margin:3mm 0 0; padding:9mm 7mm; border:0.8pt solid var(--accent); outline:0.5pt solid var(--accent); outline-offset:1.2mm; text-align:center; }}
.sobre .phrase .es {{ font-size:15pt; }}
.part {{ margin:0 0 5mm; }}
.part .k {{ font-family:{book['head']}, serif; font-style:italic; font-size:11pt; color:var(--accent); }}
.part .k::after {{ content:""; display:block; width:100%; height:0.5pt; background:var(--line); margin-top:2mm; }}
.tagline {{ font-style:italic; color:#6f6a64; margin-bottom:5mm; }}
p {{ orphans:3; widows:3; }}
h2, h3, .dayhead, .kicker, .chap {{ break-after:avoid; }}
.daystart {{ break-after:avoid; }}
.sign {{ font-style:italic; text-align:center !important; margin-top:6mm; }}
.cards {{ display:grid; grid-template-columns:1fr 1fr; gap:4mm; margin-top:4mm; }}
.card {{ box-sizing:border-box; height:76mm; border:0.8pt dashed var(--accent); padding:6mm 5mm; display:flex; flex-direction:column; justify-content:center; text-align:center; break-inside:avoid; }}
.card .es {{ font-family:{book['head']}, serif; font-weight:700; font-size:12pt; line-height:1.25; }}
.card .en {{ font-size:8pt; font-style:italic; color:#6f6a64; margin-top:2.5mm; }}
.card .h {{ font-size:6pt; letter-spacing:1.2px; text-transform:uppercase; color:var(--accent); margin-top:5mm; }}
/* 목차 */
.toc-row {{ display:flex; gap:2mm; font-size:9pt; margin-bottom:1.6mm; }}
.toc-row .dots {{ flex:1; border-bottom:0.5pt dotted #a39c93; margin-bottom:1.1mm; }}
/* 한국어 검토 */
.ko {{ break-inside:avoid; font-family:'Noto Serif KR', serif; font-size:8.3pt; line-height:1.6; color:#55504a; background:rgba(0,0,0,.035); padding:3mm 3.5mm; margin:4mm 0; }}
.ko p {{ text-align:left !important; font-size:8.3pt !important; margin-bottom:1.5mm; }}
.ko::before {{ content:"한국어 · 검토용"; display:block; font-size:6.5pt; letter-spacing:1px; color:var(--accent); margin-bottom:1.5mm; }}
"""


def cover_html(book, fonts_css):
    c = book["cover"]
    if c["motif"] == "bar":
        motif = '<div class="cbar">' + "".join("<i></i>" for _ in range(30)) + "</div>"
    else:
        motif = '<div class="drawers">' + "".join(f"<i><b></b></i>" for _ in range(12)) + "</div>"
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{css(book, fonts_css)}
html, body {{ background:var(--bg) !important; }}
body {{ width:{W}; height:{H}; position:relative; overflow:hidden; }}
.cv {{ position:absolute; inset:10mm; border:0.8pt solid var(--accent); outline:0.5pt solid var(--accent); outline-offset:-2.5mm; padding:16mm 12mm; display:flex; flex-direction:column; }}
.ck {{ font-family:{book['head']}; font-style:italic; font-size:11pt; color:var(--accent); }}
.ct {{ font-family:{book['head']}; font-weight:700; font-size:34pt; line-height:1.05; margin:8mm 0 6mm; }}
.cs {{ font-size:10pt; }} .cse {{ font-size:8.5pt; font-style:italic; color:#7b756f; margin-top:1mm; }}
.cp {{ margin-top:auto; font-family:{book['head']}; font-size:12.5pt; line-height:1.35; }}
.ch {{ margin-top:7mm; font-size:7.5pt; letter-spacing:2px; text-transform:uppercase; color:var(--accent); }}
.cbar {{ display:flex; gap:1mm; margin:4mm 0; }} .cbar i {{ flex:1; height:3mm; border:0.6pt solid var(--accent); border-radius:0.6mm; }}
.cbar i:nth-child(-n+9) {{ background:var(--accent); }}
.drawers {{ display:grid; grid-template-columns:repeat(4,1fr); gap:1.6mm; margin:4mm 0; width:62%; }}
.drawers i {{ height:8mm; border:0.6pt solid var(--accent); position:relative; }}
.drawers b {{ position:absolute; left:50%; top:50%; width:3mm; height:1mm; margin:-0.5mm 0 0 -1.5mm; border:0.6pt solid var(--accent); border-radius:1mm; }}
</style></head><body><div class="cv">
<div class="ck">{c['kicker']}</div><div class="ct">{c['title']}</div>
<div class="cs">{c['sub']}</div><div class="cse">{c['sub_en']}</div>{motif}
<div class="cp">{c['promise']}</div><div class="ch">@cartaviva_frases</div></div></body></html>"""


def page_html(book, fonts_css, body, toc):
    cls = "story" if book["kind"] == "story" else "diary"
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{css(book, fonts_css)}</style></head>
<body class="{cls}">{toc}<div class="pb"></div>{body}</body></html>"""


def render(html_text, out_pdf, footer):
    BUILD.mkdir(exist_ok=True)
    src = BUILD / (out_pdf.stem + ".html")
    src.write_text(html_text, encoding="utf-8")
    subprocess.run(["node", str(HERE / "print.mjs"), str(src), str(out_pdf), footer, W, H], check=True, cwd=ROOT)


def background_html(book):
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
html, body {{ margin:0; background:{book['bg']}; width:{W}; height:{H}; overflow:hidden; }}
.f {{ position:absolute; inset:7mm; border:0.6pt solid {book['accent']}; opacity:.75; }}
</style></head><body><div class="f"></div></body></html>"""


def with_background(body_pdf, bg_pdf, cover_pdf):
    """본문 쪽마다 배경(바탕색·테두리)을 아래에 깔고 표지를 앞에 붙인다.
    본문 쪽에 배경을 아래로 합쳐야 글꼴이 쪽마다 복사되지 않는다."""
    bg = PdfReader(bg_pdf).pages[0]
    w = PdfWriter(clone_from=body_pdf)
    for p in w.pages:
        p.merge_page(bg, over=False)
    w.insert_page(PdfReader(cover_pdf).pages[0], 0)
    w.compress_identical_objects(remove_identicals=True, remove_unreferenced=True)
    return w


def norm(t):
    return " ".join(t.replace("\u201c", '"').replace("\u201d", '"').split()).casefold()


def page_lines(pdf):
    with pdfplumber.open(pdf) as doc:
        return [[" ".join(l.split()) for l in (pg.extract_text() or "").split("\n") if l.strip()] for pg in doc.pages]


def find_pages(pdf, ents):
    """목차 항목이 제목 줄로 처음 나오는 쪽(목차 쪽 제외). 절이 쪽 중간에서 시작해도 찾는다."""
    pages = page_lines(pdf)
    found = {}
    for lbl, marker in ents:
        mk = norm(marker)
        for k, lines in enumerate(pages[1:], start=1):
            # 제목이 두 줄로 꺾여도 찾도록 줄 시작 → 쪽 전체 순으로 본다
            if any(norm(l).startswith(mk) for l in lines) or mk in norm(" ".join(lines)):
                found[lbl] = k + 1
                break
    return found, pages


def build(key, review):
    book = BOOKS[key]
    fonts_css = ensure_fonts()
    OUT.mkdir(parents=True, exist_ok=True)
    suffix = "-revision-ko" if review else ""
    ents = toc_entries(book)
    tmp = BUILD / f"{book['name']}{suffix}-pass1.pdf"
    BUILD.mkdir(exist_ok=True)
    body = body_html(book, review)
    render(page_html(book, fonts_css, body, toc_html(ents, {})), tmp, book["footer"])
    pages, tops = find_pages(tmp, ents)
    # 소설: 장 끝 카드만 혼자 남은 쪽이 있으면 그 장의 본문 글자를 0.2pt 씩 줄여 앞 쪽에 들어가게 한다(최대 4번)
    if book["kind"] == "story" and not review:
        for _ in range(4):
            orphans = [int(m.group(1)) for lines in tops[1:] if lines and (m := re.match(r"el sobre del cajón (\d+)", lines[0].casefold())) and len(" ".join(lines)) < 300]
            if not orphans:
                break
            fs = book.setdefault("chapter_fs", {})
            for n in orphans:
                fs[str(n)] = round(fs.get(str(n), 9.8) - 0.2, 1)
            body = body_html(book, review)
            render(page_html(book, fonts_css, body, toc_html(ents, {})), tmp, book["footer"])
            pages, tops = find_pages(tmp, ents)
        if book.get("chapter_fs"):
            print(json.dumps({"chapter_fs": book["chapter_fs"]}, ensure_ascii=False))
    body_pdf = BUILD / f"{book['name']}{suffix}-body.pdf"
    render(page_html(book, fonts_css, body, toc_html(ents, pages)), body_pdf, book["footer"])
    pages2, tops = find_pages(body_pdf, ents)
    cover_pdf = BUILD / f"{book['name']}-cover.pdf"
    render(cover_html(book, fonts_css), cover_pdf, "-")

    bg_pdf = BUILD / f"{book['name']}-bg.pdf"
    render(background_html(book), bg_pdf, "-")

    w = with_background(body_pdf, bg_pdf, cover_pdf)
    w.add_metadata({"/Title": re.sub("<br>", " ", book["cover"]["title"]), "/Author": "CARTAVIVA"})
    final = OUT / f"{book['name']}{suffix}.pdf"
    with open(final, "wb") as fh:
        w.write(fh)

    report = {
        "pdf": str(final.relative_to(ROOT)),
        "pages": len(PdfReader(final).pages),
        "toc_missing": [l for l, _ in ents if l not in pages2],
        "toc_moved": [l for l in pages if pages.get(l) != pages2.get(l)],
    }
    # 쪽 채움 검사: 글자 수가 적은 쪽(표지·카드 쪽 제외)과, 다이어리는 하루가 1쪽을 넘는지
    short = []
    for k, lines in enumerate(tops[1:], start=1):
        text = " ".join(lines)
        if len(text) < 300 and "@cartaviva_frases" not in text.casefold():
            short.append({"page": k + 2, "chars": len(text), "head": (lines[0] if lines else "")[:40]})
    report["short_pages"] = short
    if book["kind"] == "diary" and not review:
        starts = {}
        for k, lines in enumerate(tops):
            for l in lines:
                m = re.match(r"día (\d+) de 30$", l.casefold())
                if m and int(m.group(1)) not in starts:
                    starts[int(m.group(1))] = k
        report["days_found"] = len(starts)
        report["days_over_one_page"] = [d for d in range(1, 30) if d != 15 and d in starts and d + 1 in starts and starts[d + 1] - starts[d] != 1]
    print(json.dumps(report, ensure_ascii=False))
    return report


if __name__ == "__main__":
    only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
    for key in BOOKS:
        if only and key != only:
            continue
        for review in (False, True):
            build(key, review)
