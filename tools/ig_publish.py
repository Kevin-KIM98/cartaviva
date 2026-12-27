#!/usr/bin/env python3
"""CARTAVIVA 인스타 게시 (docs/AUTOMATION.md 작업 3)
instagram-graph-publish 스킬 부록 A 기반. 바뀐 점: 공개 URL = Vercel Blob(scripts/ig/blob.mjs),
is_ai_generated 자동(캐러셀은 부모만), post_after(KST)·24시간 2건 한도, 콜라보 미지원.

명령
  check                     토큰·계정·24시간 게시 쿼터 확인
  due                       지금 게시할 대기열 id 목록(post_after 지남, 미게시, 오류 파일 없음)
  post <id> [--yes]         out/<id>/urls.json·meta.json → 컨테이너 → 게시 → 대장·문구 status 기록
                            24시간 한도에 걸리면 post_after 를 한도가 풀리는 시각(+5분)으로 미루고 exit 3
  공통: --dry-run           API 를 부르지 않고 보낼 내용만 출력(토큰 없이 실행 가능). 대장도 바꾸지 않음

비밀: 환경변수 IG_ACCESS_TOKEN·IG_USER_ID 또는 tools/.ig_env(.gitignore). 저장소·채팅에 쓰지 않는다.
"""
import argparse, csv, io, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CFG = json.loads((HERE / "ig_config.json").read_text(encoding="utf-8"))
LEDGER = ROOT / CFG["ledger"]
PHRASES = ROOT / CFG["phrases"]
QUEUE = ROOT / CFG["queue_dir"]
OUT = ROOT / CFG["out_dir"]
API = "https://graph.facebook.com/" + CFG.get("api_version", "v26.0")
DONE = CFG.get("done_status", "발행완료")
LIMIT = int(CFG.get("daily_limit", 2))
TZ = ZoneInfo(CFG.get("timezone", "Asia/Seoul"))
FMT = "%Y-%m-%d %H:%M"
EXIT_DEFERRED = 3
EXIT_RETRY_LATER = 4          # 2207006 이 재시도에도 계속되면 몇 시간 뒤로 미룸(SPEC 5.7)
RETRY_LATER_HOURS = 2
RETRY_LATER_MAX = 2           # 미루기는 항목당 최대 2번, 그다음은 오류 파일
RETRY_TAG = "2207006로 미룸"


def now():
    return datetime.now(TZ)


def parse_kst(s):
    return datetime.strptime(s.strip(), FMT).replace(tzinfo=TZ)


def env(required=True):
    e = {}
    f = HERE / ".ig_env"
    if f.exists():
        for ln in f.read_text(encoding="utf-8").splitlines():
            if "=" in ln and not ln.strip().startswith("#"):
                k, v = ln.split("=", 1); e[k.strip()] = v.strip()
    tok = os.environ.get("IG_ACCESS_TOKEN") or e.get("IG_ACCESS_TOKEN")
    uid = os.environ.get("IG_USER_ID") or e.get("IG_USER_ID")
    if (not tok or not uid) and required:
        sys.exit("IG_ACCESS_TOKEN / IG_USER_ID 가 없습니다(환경변수 또는 tools/.ig_env). --dry-run 으로 시험할 수 있어요.")
    return tok, uid


class ApiError(Exception):
    pass


def api(method, path, tok, **p):
    p["access_token"] = tok
    q = urllib.parse.urlencode(p)
    url = f"{API}/{path}" + (f"?{q}" if method == "GET" else "")
    req = urllib.request.Request(url, data=None if method == "GET" else q.encode(), method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as ex:
        raise ApiError(f"API 오류 {ex.code} {path}: {ex.read().decode(errors='replace')}")


# ---------- 대장 ----------

def items():
    return json.loads(LEDGER.read_text(encoding="utf-8"))


def save(xs):
    LEDGER.write_text(json.dumps(xs, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def find(xs, pid):
    for x in xs:
        if x.get("id") == pid:
            return x
    sys.exit(f"대장에 id '{pid}' 가 없습니다: {LEDGER}")


def mark_phrases_used(ids):
    """data/phrases.csv 의 status 를 used 로 (scripts/ig/lib.mjs 와 같은 형식: 필요한 칸만 따옴표, \\n)"""
    text = PHRASES.read_text(encoding="utf-8")
    rows = list(csv.reader(io.StringIO(text)))
    if not rows:
        return
    head = [h.strip().lower() for h in rows[0]]
    if "status" not in head or "id" not in head:
        return
    si, ii = head.index("status"), head.index("id")
    for r in rows[1:]:
        if len(r) > si and r[ii].strip() in ids:
            r[si] = "used"
    buf = io.StringIO()
    csv.writer(buf, lineterminator="\n").writerows(rows)
    PHRASES.write_text(buf.getvalue(), encoding="utf-8")


# src/lib/caption.ts AI_LABEL 과 같은 문구. 직접 찍은 사진 배경이면 이 줄을 뺀다 (SPEC 5.10)
AI_LABEL_TEXTS = ("Imagen generada con IA", "Image generated with AI", "AIで生成された画像", "AI로 생성된 이미지")


def caption(it, ai=True):
    cap = (it.get("caption") or "").strip()
    if not ai:
        cap = "\n".join(ln for ln in cap.split("\n") if not any(t in ln for t in AI_LABEL_TEXTS))
        while "\n\n\n" in cap:
            cap = cap.replace("\n\n\n", "\n\n")
        cap = cap.strip()
    if not cap:
        sys.exit(f"[{it['id']}] caption 이 비어 있습니다(scripts/ig/caption.mjs 로 채우기)")
    tags, seen = [], set()
    for t in CFG.get("fixed_tags", []) + (it.get("hashtags") or "").split():
        if t.startswith("#") and t.lower() not in seen:
            seen.add(t.lower()); tags.append(t)
    mx = CFG.get("max_tags", 5)
    if len(tags) > mx:
        print(f"  ! 해시태그 {len(tags)}개 → {mx}개로 자름: {' '.join(tags[mx:])} 제외"); tags = tags[:mx]
    suf = CFG.get("caption_suffix", "")
    if suf and suf not in cap:
        cap += "\n\n" + suf
    return (cap + ("\n\n" + " ".join(tags) if tags else "")).strip()


# ---------- 한도 ----------

def published_last_24h(xs, at):
    n = 0
    for x in xs:
        p = x.get("published_at")
        if x.get("status") == DONE and p:
            try:
                if at - parse_kst(p) < timedelta(hours=24):
                    n += 1
            except ValueError:
                pass
    return n


def limit_clears_at(xs, at):
    """24시간 안 게시가 한도 아래로 내려가는 시각(+5분). 대장 기록으로 못 구하면 None"""
    ts = []
    for x in xs:
        p = x.get("published_at")
        if x.get("status") == DONE and p:
            try:
                t = parse_kst(p)
            except ValueError:
                continue
            if at - t < timedelta(hours=24):
                ts.append(t)
    if len(ts) < LIMIT:
        return None   # API 쿼터만 한도 = 게시 시각을 모름
    ts.sort()
    return ts[len(ts) - LIMIT] + timedelta(hours=24, minutes=5)


def api_quota(tok, uid):
    try:
        d = api("GET", f"{uid}/content_publishing_limit", tok, fields="quota_usage,config").get("data") or [{}]
        return int(d[0].get("quota_usage") or 0)
    except ApiError as ex:
        print(f"  ! 쿼터 조회 실패(대장 기록만 사용): {ex}")
        return 0


# ---------- 명령 ----------

def check(dry):
    tok, uid = env(required=not dry)
    if not tok:
        print("dry-run: 토큰 없음 — 계정·쿼터 확인 생략")
        print(f"대장 24시간 게시 {published_last_24h(items(), now())}/{LIMIT}")
        return
    print(json.dumps(api("GET", uid, tok, fields="id,username,media_count"), ensure_ascii=False))
    print("24h 쿼터:", json.dumps(api("GET", f"{uid}/content_publishing_limit", tok, fields="quota_usage,config").get("data"), ensure_ascii=False))
    print(f"대장 24시간 게시 {published_last_24h(items(), now())}/{LIMIT}")


def due():
    """대기열 파일이 있고, 대장에서 미게시이고, post_after 가 지났고, 오류 파일이 없는 id (post_after 순)"""
    xs = {x.get("id"): x for x in items()}
    out = []
    for q in sorted(QUEUE.glob("*.json")):
        pid = q.stem
        if pid == "check":
            continue
        it = xs.get(pid)
        if not it:
            print(f"  ! 대기열 {pid}: 대장에 없음", file=sys.stderr); continue
        if (QUEUE / f"{pid}.error.txt").exists():
            print(f"  ! 대기열 {pid}: 오류 파일 있음 — 원인 해결 후 {pid}.error.txt 삭제", file=sys.stderr); continue
        if it.get("status") == DONE:
            out.append((it.get("post_after", ""), pid)); continue   # post 가 대기열만 정리
        try:
            if parse_kst(it.get("post_after", "")) > now():
                continue
        except ValueError:
            print(f"  ! 대기열 {pid}: post_after 형식 오류(YYYY-MM-DD HH:mm)", file=sys.stderr); continue
        out.append((it.get("post_after", ""), pid))
    for _, pid in sorted(out):
        print(pid)


def ready(cid, tok):
    for _ in range(60):
        r = api("GET", cid, tok, fields="status_code,status")
        if r.get("status_code") == "FINISHED": return
        if r.get("status_code") in ("ERROR", "EXPIRED"): sys.exit(f"컨테이너 처리 실패: {r}")
        time.sleep(5)
    sys.exit("컨테이너 처리 시간 초과(5분)")


def create(tok, uid, ai, **p):
    """is_ai_generated 를 붙여 컨테이너 생성. API 가 그 필드를 거절하면 빼고 다시(앱에서 수동 레이블)"""
    if ai is None:
        return api("POST", f"{uid}/media", tok, **p), True
    try:
        return api("POST", f"{uid}/media", tok, is_ai_generated="true" if ai else "false", **p), True
    except ApiError as ex:
        if "is_ai_generated" not in str(ex):
            raise
        print(f"  ! is_ai_generated 거절 → 빼고 다시 생성. 앱에서 AI 레이블을 직접 켜 주세요: {ex}")
        return api("POST", f"{uid}/media", tok, **p), False


def published_anyway(tok, uid, cid, cap, started, tries=6, wait=10):
    """media_publish 오류 뒤 실제 게시 여부: 컨테이너가 PUBLISHED 거나, 최근 게시물에 같은 캡션·시작 이후 시각이 있으면 그 media id"""
    head = cap.strip()[:60]
    for _ in range(tries):
        time.sleep(wait)
        try:
            published = api("GET", cid, tok, fields="status_code").get("status_code") == "PUBLISHED"
            for m in api("GET", f"{uid}/media", tok, fields="id,caption,timestamp", limit="5").get("data") or []:
                ts = datetime.strptime(m.get("timestamp", ""), "%Y-%m-%dT%H:%M:%S%z")
                if ts >= started - timedelta(minutes=2) and (m.get("caption") or "").strip().startswith(head):
                    return m["id"]
            if published:
                print("  ! 컨테이너는 PUBLISHED 인데 최근 게시물에서 아직 못 찾음 — 다시 확인")
        except (ApiError, ValueError) as ex:
            print(f"  ! 게시 여부 확인 중 오류(다시 시도): {ex}")
    return None


def post(pid, yes, dry):
    tok, uid = env(required=not dry)
    dry = dry or not tok
    xs = items(); it = find(xs, pid)
    if it.get("status") == DONE:
        print(f"이미 게시됨(건너뜀): {it.get('url')}")
        (QUEUE / f"{pid}.json").unlink(missing_ok=True)
        return
    if it.get("collab") or it.get("collaborators"):
        sys.exit("콜라보 게시는 지원하지 않습니다(AUTOMATION.md 작업 5)")

    # 24시간 한도: 대장 기록과 API 쿼터 중 큰 값
    at = now()
    used = published_last_24h(xs, at)
    if not dry:
        used = max(used, api_quota(tok, uid))
    if used >= LIMIT:
        base = it.get("post_after") or at.strftime(FMT)
        # 한도가 풀리는 시각으로 미룬다(다음 예약 실행이 집어 감). 시각을 모르면 다음 날 같은 시각
        nxt = limit_clears_at(xs, at)
        if nxt is None or nxt <= at:
            nxt = parse_kst(base) + timedelta(days=1)
            while nxt <= at:
                nxt += timedelta(days=1)
        print(f"24시간 한도 {used}/{LIMIT} → post_after {base} → {nxt.strftime(FMT)} 로 미룸")
        if not dry:
            it["post_after"] = nxt.strftime(FMT)
            it["memo"] = (it.get("memo", "") + f" / {at.strftime(FMT)} 한도로 미룸").strip(" /")
            save(xs)
        sys.exit(EXIT_DEFERRED)

    d = OUT / pid
    try:
        us = json.loads((d / "urls.json").read_text(encoding="utf-8"))
        meta = json.loads((d / "meta.json").read_text(encoding="utf-8"))
    except FileNotFoundError:
        sys.exit(f"out/{pid}/urls.json·meta.json 없음 — render.mjs → to_jpeg.py → blob.mjs stage 먼저")
    if not us or len(us) > 10:
        sys.exit(f"카드 수 오류: {len(us)}")
    ai = bool(meta.get("ai_generated"))
    cap = caption(it, ai)
    kind = "carousel" if len(us) > 1 else "image"
    print(f"종류 {kind} · 카드 {len(us)}장 · 배경 {meta.get('bg')} · is_ai_generated={str(ai).lower()}\n--- 캡션 ---\n{cap}\n-----------")
    if dry:
        print("dry-run: 게시하지 않음"); return
    if not yes and input("게시할까요? (yes/no) ").strip().lower() != "yes":   # --yes 는 승인(머지)된 게시에만
        sys.exit("취소")

    def build():
        if kind == "image":
            return create(tok, uid, ai, image_url=us[0], caption=cap)
        ch = []
        for u in us:   # AI 레이블은 부모 컨테이너에만
            cc = api("POST", f"{uid}/media", tok, is_carousel_item="true", image_url=u)
            ready(cc["id"], tok); ch.append(cc["id"])
        return create(tok, uid, ai, media_type="CAROUSEL", children=",".join(ch), caption=cap)

    for attempt in (1, 2):
        c, labeled = build()
        ready(c["id"], tok)
        started = datetime.now(timezone.utc)
        try:
            mid = api("POST", f"{uid}/media_publish", tok, creation_id=c["id"])["id"]
            break
        except ApiError as ex:
            # 2026-11-19~22: 403(2207051)을 돌려줬지만 실제로는 게시된 일이 있었다 → 실패로 적기 전에 실제 게시 여부 확인
            mid = published_anyway(tok, uid, c["id"], cap, started)
            if mid:
                print(f"  ! media_publish 오류였지만 실제로 게시됨(media {mid}) → 발행완료로 기록: {ex}")
                break
            # 2026-12-19·22: 400(2207006, 미디어를 찾을 수 없음) → 컨테이너를 새로 만들어 한 번만 다시(SPEC 5.7)
            if attempt == 1 and "2207006" in str(ex):
                print(f"  ! 컨테이너를 찾을 수 없음(2207006) → 30초 뒤 새 컨테이너로 한 번 더: {ex}")
                time.sleep(30)
                continue
            # 2026-12-19·22·27: 11:42 실행에서 두 번 다 2207006, 몇 시간 뒤 재실행은 성공 → 오류 파일 대신 미룸(SPEC 5.7)
            if "2207006" in str(ex):
                xs = items(); it = find(xs, pid)
                n = (it.get("memo") or "").count(RETRY_TAG)
                if n < RETRY_LATER_MAX:
                    at = now(); nxt = at + timedelta(hours=RETRY_LATER_HOURS)
                    it["post_after"] = nxt.strftime(FMT)
                    it["memo"] = (it.get("memo", "") + f" / {at.strftime(FMT)} {RETRY_TAG}").strip(" /")
                    save(xs)
                    print(f"  ! 2207006 이 계속됨(게시 안 됨) → {nxt.strftime(FMT)} 이후 다시({n + 1}/{RETRY_LATER_MAX}): {ex}")
                    sys.exit(EXIT_RETRY_LATER)
            raise
    link = api("GET", mid, tok, fields="permalink").get("permalink", "")

    xs = items(); it = find(xs, pid)
    it.update(status=DONE, url=link, media_id=mid, published_at=now().strftime(FMT),
              bg_used=meta.get("bg", ""), ai_generated=ai)
    if ai and not labeled:
        it["memo"] = (it.get("memo", "") + " / AI 레이블 수동 필요").strip(" /")
    save(xs)
    mark_phrases_used(set(it.get("phrase_ids") or []))
    (QUEUE / f"{pid}.json").unlink(missing_ok=True)
    print(f"게시 완료: {link}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="c", required=True)
    c = sp.add_parser("check"); c.add_argument("--dry-run", action="store_true")
    sp.add_parser("due")
    p = sp.add_parser("post"); p.add_argument("id"); p.add_argument("--yes", action="store_true"); p.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    try:
        {"check": lambda: check(a.dry_run), "due": due, "post": lambda: post(a.id, a.yes, a.dry_run)}[a.c]()
    except ApiError as ex:
        sys.exit(str(ex))
