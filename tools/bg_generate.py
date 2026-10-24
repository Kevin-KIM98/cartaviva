#!/usr/bin/env python3
"""배경 자동 생성 (SPEC 5.4.1) — Gemini API(Imagen 또는 Gemini 이미지 모델), 칸당 1장

명령
  models                    이 API 키로 쓸 수 있는 이미지 생성·검사 모델 목록
  try <model> [<model> ...]  시험 1장: 모델을 순서대로 시도해 처음 성공한 모델로 1장만 만들고 멈춤
                            (무료 사용량이 없는 모델은 오류로 끝나 비용 0) → out/bg/test.jpg, 검사 결과 출력
  run <plan.json> [--dry-run]
      plan.json(scripts/bg/plan.mjs 출력)의 칸마다 1장 생성 → 글자·사람·워터마크·로고 검사
      → 통과하면 4:5 가운데 크롭 1080×1350 JPEG → out/bg/<id>.jpg, data/bg-auto.json 에 기록
      검사 탈락·오류는 다시 만들지 않는다(그 칸은 다음 주 실행에서 max_attempts 까지만 다시 시도)

비밀: 환경변수 GEMINI_API_KEY (GitHub Secrets). 설정: tools/bg_config.json
"""
import base64, io, json, os, sys, urllib.error, urllib.request
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CFG = json.loads((HERE / "bg_config.json").read_text(encoding="utf-8"))
LOG = ROOT / "data/bg-auto.json"
OUT = ROOT / "out/bg"
API = "https://generativelanguage.googleapis.com/v1beta"
W, H = 1080, 1350

CHECK_PROMPT = (
    "You are checking a background image for an Instagram quote card. Answer strictly in JSON with boolean fields "
    '{"text": ..., "people": ..., "watermark": ..., "logo": ...}: '
    "text = any visible letters, numbers or signage; people = any person, face, hand or body part; "
    "watermark = any watermark or platform mark; logo = any brand logo or symbol."
)


class ApiError(Exception):
    pass


def call(method, path, body=None):
    key = os.environ.get("GEMINI_API_KEY")
    req = urllib.request.Request(
        f"{API}/{path}", method=method,
        data=None if body is None else json.dumps(body).encode(),
        headers={"x-goog-api-key": key, "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as ex:
        raise ApiError(f"API 오류 {ex.code} {path.split('?')[0]}: {ex.read().decode(errors='replace')[:500]}")


def generate(prompt, model=None):
    """칸당 1장. Imagen 은 4:5 가 없어 3:4 로 받아 크롭, Gemini 이미지 모델은 4:5"""
    model = model or CFG["model"]
    if model.startswith("imagen"):
        r = call("POST", f"models/{model}:predict", {
            "instances": [{"prompt": prompt}],
            "parameters": {"sampleCount": 1, "aspectRatio": "3:4", "personGeneration": "dont_allow"},
        })
        preds = r.get("predictions") or []
        data = preds[0].get("bytesBase64Encoded") if preds else None
    else:
        r = call("POST", f"models/{model}:generateContent", {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], "candidateCount": 1, "imageConfig": {"aspectRatio": "4:5"}},
        })
        parts = ((r.get("candidates") or [{}])[0].get("content") or {}).get("parts") or []
        data = next((p["inlineData"]["data"] for p in parts if p.get("inlineData")), None)
    if not data:
        raise ApiError(f"이미지 없음(안전 필터 등): {json.dumps(r)[:300]}")
    return base64.b64decode(data)


def check(jpeg):
    """글자·사람·워터마크·로고가 하나라도 있으면 탈락 사유 목록"""
    r = call("POST", f"models/{CFG['check_model']}:generateContent", {
        "contents": [{"parts": [
            {"inlineData": {"mimeType": "image/jpeg", "data": base64.b64encode(jpeg).decode()}},
            {"text": CHECK_PROMPT},
        ]}],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0},
    })
    parts = ((r.get("candidates") or [{}])[0].get("content") or {}).get("parts") or []
    text = "".join(p.get("text", "") for p in parts)
    try:
        v = json.loads(text)
    except json.JSONDecodeError:
        return [f"검사 응답 해석 실패: {text[:100]}"]
    return [k for k in ("text", "people", "watermark", "logo") if v.get(k) is not False]


def to_card(raw):
    """4:5 가운데 크롭 → 1080×1350 JPEG (SPEC 5.4 배경 형식과 같음)"""
    from PIL import Image
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    w, h = im.size
    if w / h > W / H:
        nw = round(h * W / H); x0 = (w - nw) // 2; im = im.crop((x0, 0, x0 + nw, h))
    else:
        nh = round(w * H / W); y0 = (h - nh) // 2; im = im.crop((0, y0, w, y0 + nh))
    im = im.resize((W, H), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=CFG.get("jpeg_quality", 85), optimize=True, progressive=True)
    return buf.getvalue()


def models():
    r = call("GET", "models?pageSize=200")
    for m in r.get("models", []):
        name = m["name"].split("/")[-1]
        acts = m.get("supportedGenerationMethods", [])
        if "image" in name or "imagen" in name or name == CFG["check_model"]:
            print(f"{name}  {','.join(acts)}")


TEST_PROMPT = "still lake reflecting a lavender twilight sky, minimal, no text, no letters, no people, minimal, 4:5"


def try_models(names):
    """처음 성공한 모델 하나로 1장만. 실패(무료 사용량 없음 등)는 비용 없이 다음 모델로"""
    OUT.mkdir(parents=True, exist_ok=True)
    for name in names:
        try:
            card = to_card(generate(TEST_PROMPT, name))
        except ApiError as ex:
            print(f"  {name}: 실패 — {str(ex)[:300]}")
            continue
        (OUT / "test.jpg").write_bytes(card)
        print(f"  {name}: 생성 성공 {len(card) // 1024}KB → out/bg/test.jpg")
        try:
            bad = check(card)
            print(f"  검사({CFG['check_model']}): {'통과' if not bad else '탈락 ' + ','.join(bad)}")
        except ApiError as ex:
            print(f"  검사({CFG['check_model']}) 실패 — {str(ex)[:300]}")
        print(f"WORKING_MODEL={name}")
        return
    sys.exit("모든 모델 실패 — 이 키로는 무료 이미지 생성이 안 됩니다")


def run(plan_file, dry):
    plan = json.loads(Path(plan_file).read_text(encoding="utf-8"))
    if not plan:
        print("생성할 칸 없음"); return
    if dry or not os.environ.get("GEMINI_API_KEY"):
        for p in plan:
            print(f"dry-run: {p['id']} ← {CFG['model']}: {p['prompt']}")
        return
    log = json.loads(LOG.read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    now = datetime.now(ZoneInfo("Asia/Seoul")).strftime("%Y-%m-%d %H:%M")
    ok = 0
    for p in plan:
        slot = log["slots"].setdefault(p["id"], {"attempts": 0})
        slot.update(attempts=slot.get("attempts", 0) + 1, last=now, model=CFG["model"], prompt=p["prompt"])
        slot.pop("reason", None)
        try:
            card = to_card(generate(p["prompt"]))
            bad = check(card)
            if bad:
                slot.update(status="rejected", reason=",".join(bad))
                print(f"  {p['id']}: 탈락({slot['reason']})")
                continue
            (OUT / f"{p['id']}.jpg").write_bytes(card)
            slot["status"] = "ok"; ok += 1
            print(f"  {p['id']}: 통과 {len(card) // 1024}KB")
        except ApiError as ex:
            slot.update(status="error", reason=str(ex)[:300])
            print(f"  {p['id']}: 오류 {ex}")
        finally:
            LOG.write_text(json.dumps(log, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"생성 {ok}/{len(plan)}장 통과")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    try:
        if args[:1] == ["models"]:
            models()
        elif args[:1] == ["try"] and len(args) > 1:
            try_models(args[1:])
        elif args[:1] == ["run"] and len(args) == 2:
            run(args[1], "--dry-run" in sys.argv)
        else:
            sys.exit(__doc__)
    except ApiError as ex:
        sys.exit(str(ex))
