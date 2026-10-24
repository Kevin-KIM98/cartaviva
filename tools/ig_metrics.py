#!/usr/bin/env python3
"""CARTAVIVA 게시 성과 수집 (docs/AUTOMATION.md 작업 4)

명령
  collect [--dry-run]   최근 30일 게시물 지표 + 이번 달 계정 조회 합계 → data/metrics/YYYY-MM.json
  summary [--month YYYY-MM]   주간 리포트용 표(마크다운): 상위·하위, 태그·형식·시각별 저장·공유율, 보너스 진행률

핵심 지표는 좋아요가 아니라 조회 대비 저장·공유 비율. sponsored 게시물은 합계에서 뺀다.
권한: instagram_manage_insights 포함 토큰. 비밀은 IG_ACCESS_TOKEN·IG_USER_ID(Secrets 또는 tools/.ig_env).
"""
import argparse, json, sys
from collections import defaultdict
from datetime import datetime, timedelta
from pathlib import Path

from ig_publish import ApiError, CFG, FMT, ROOT, TZ, api, env, items, now

METRICS_DIR = ROOT / "data/metrics"
BONUS = ROOT / "data/bonus.json"
POST_METRICS = ["views", "reach", "saved", "shares", "likes", "comments"]
DAYS = 30


def month_file(month):
    return METRICS_DIR / f"{month}.json"


def load(month):
    f = month_file(month)
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else {"month": month, "posts": {}, "account": {}}


def media_insights(mid, tok):
    """지원하지 않는 지표가 섞이면 전체가 실패하므로, 실패 시 하나씩 다시"""
    out = {}
    try:
        data = api("GET", f"{mid}/insights", tok, metric=",".join(POST_METRICS)).get("data", [])
        for d in data:
            out[d["name"]] = (d.get("values") or [{}])[0].get("value", 0)
        return out
    except ApiError:
        pass
    for m in POST_METRICS:
        try:
            d = api("GET", f"{mid}/insights", tok, metric=m).get("data", [])
            out[m] = (d[0].get("values") or [{}])[0].get("value", 0) if d else 0
        except ApiError:
            out[m] = None
    return out


def account_total(uid, tok, metric, since, until):
    try:
        r = api("GET", f"{uid}/insights", tok, metric=metric, period="day", metric_type="total_value",
                since=int(since.timestamp()), until=int(until.timestamp()))
        d = r.get("data") or [{}]
        return (d[0].get("total_value") or {}).get("value")
    except ApiError as ex:
        print(f"  ! 계정 {metric} 조회 실패: {ex}")
        return None


def rate(n, views):
    return round(n / views, 4) if n is not None and views else None


def collect(dry):
    tok, uid = env(required=not dry)
    at = now()
    month = at.strftime("%Y-%m")
    if not tok:
        print(f"dry-run: 토큰 없음 — data/metrics/{month}.json 에 쓸 형식만 확인")
        return
    ledger = {x.get("media_id"): x for x in items() if x.get("media_id")}
    since = at - timedelta(days=DAYS)
    media, after = [], None
    while True:
        p = dict(fields="id,timestamp,permalink,media_type,media_product_type", limit=50)
        if after:
            p["after"] = after
        r = api("GET", f"{uid}/media", tok, **p)
        batch = r.get("data", [])
        media += batch
        after = (r.get("paging") or {}).get("cursors", {}).get("after")
        # 최신순이므로 30일보다 오래된 게시물이 나오면 멈춤
        if not batch or not after or datetime.fromisoformat(batch[-1]["timestamp"].replace("+0000", "+00:00")) < since:
            break

    doc = load(month)
    today = at.strftime("%Y-%m-%d")
    for m in media:
        posted = datetime.fromisoformat(m["timestamp"].replace("+0000", "+00:00")).astimezone(TZ)
        if posted < since:
            continue
        ins = media_insights(m["id"], tok)
        led = ledger.get(m["id"], {})
        views = ins.get("views")
        row = doc["posts"].get(m["id"], {})
        row.update({
            "id": led.get("id"),
            "permalink": m.get("permalink"),
            "posted": posted.strftime(FMT),
            "kind": led.get("kind") or ("carousel" if m.get("media_type") == "CAROUSEL_ALBUM" else "single"),
            "tag": led.get("tag"),
            "style": led.get("style"),
            "sponsored": bool(led.get("sponsored")),
            **ins,
            "save_rate": rate(ins.get("saved"), views),
            "share_rate": rate(ins.get("shares"), views),
        })
        row.setdefault("history", {})[today] = views
        doc["posts"][m["id"]] = row

    first = at.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    doc["account"] = {
        "views_mtd": account_total(uid, tok, "views", first, at),
        "reach_mtd": account_total(uid, tok, "reach", first, at),
    }
    # 이번 달 게시물 조회 합계(협찬 제외) — 계정 합계를 못 받을 때의 대안
    doc["posts_views_mtd"] = sum((r.get("views") or 0) for r in doc["posts"].values()
                                 if r.get("posted", "").startswith(month) and not r.get("sponsored"))
    doc["bonus"] = progress(doc)
    doc["updated"] = at.strftime(FMT)
    METRICS_DIR.mkdir(parents=True, exist_ok=True)
    month_file(month).write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"data/metrics/{month}.json · 게시물 {len(doc['posts'])}개 · 이번 달 조회 {doc['account']['views_mtd']} · 보너스 {doc['bonus']}")


def progress(doc):
    b = json.loads(BONUS.read_text(encoding="utf-8")) if BONUS.exists() else {}
    target = b.get("monthly_views_target") or 0
    views = doc.get("account", {}).get("views_mtd")
    if views is None:
        views = doc.get("posts_views_mtd", 0)
    return {"target": target, "views": views, "progress": round(views / target, 4) if target else None,
            "status": b.get("status", "unknown")}


def avg(xs):
    xs = [x for x in xs if x is not None]
    return round(sum(xs) / len(xs), 4) if xs else None


def pct(x):
    return "-" if x is None else f"{x * 100:.2f}%"


def summary(month):
    doc = load(month)
    rows = [r for r in doc["posts"].values() if not r.get("sponsored")]
    if not rows:
        print(f"data/metrics/{month}.json 에 게시물 지표가 없습니다"); return
    key = lambda r: ((r.get("save_rate") or 0) + (r.get("share_rate") or 0))
    ranked = sorted(rows, key=key, reverse=True)
    print(f"## 데이터 ({month}, 갱신 {doc.get('updated', '-')})\n")
    print("| 게시물 | 형식 | 태그 | 시각 | 조회 | 저장률 | 공유율 |\n|---|---|---|---|---|---|---|")
    for r in ranked:
        print(f"| [{r.get('id') or r.get('permalink')}]({r.get('permalink')}) | {r.get('kind')} | {r.get('tag') or '-'} | {r.get('posted')} "
              f"| {r.get('views') or 0} | {pct(r.get('save_rate'))} | {pct(r.get('share_rate'))} |")
    for label, f in (("태그", lambda r: r.get("tag") or "-"), ("형식", lambda r: r.get("kind")),
                     ("게시 시각(KST)", lambda r: (r.get("posted") or "")[11:13] + "시")):
        g = defaultdict(list)
        for r in rows:
            g[f(r)].append(r)
        print(f"\n### {label}별\n\n| {label} | 게시물 | 평균 조회 | 평균 저장률 | 평균 공유율 |\n|---|---|---|---|---|")
        for k, rs in sorted(g.items()):
            print(f"| {k} | {len(rs)} | {avg([r.get('views') for r in rs]) or 0:.0f} | {pct(avg([r.get('save_rate') for r in rs]))} | {pct(avg([r.get('share_rate') for r in rs]))} |")
    b = doc.get("bonus") or progress(doc)
    print(f"\n### 보너스 기준 대비\n\n- 이번 달 조회 {b.get('views')} / 기준 {b.get('target') or '미기록'} → {pct(b.get('progress'))} · 상태 {b.get('status')}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="c", required=True)
    c = sp.add_parser("collect"); c.add_argument("--dry-run", action="store_true")
    s = sp.add_parser("summary"); s.add_argument("--month", default=now().strftime("%Y-%m"))
    a = ap.parse_args()
    try:
        collect(a.dry_run) if a.c == "collect" else summary(a.month)
    except ApiError as ex:
        sys.exit(str(ex))
