"use client";

import { useCallback, useEffect, useState } from "react";
import type { BenchAccount, BenchReport } from "@/lib/ig-status";

// 배경 관리·현황과 같은 관리자 비밀번호 저장 키
const PW_KEY = "cartaviva.adminPassword";
const ACTIONS_URL = "https://github.com/Kevin-KIM98/cartaviva/actions/workflows/ig-benchmark.yml";
const FORMAT_LABEL: Record<string, string> = { single: "단일", carousel: "캐러셀", reel: "릴스", video: "영상" };

type Resp = { accounts: string[]; report: BenchReport | null; editable: boolean; error?: string; needPassword?: boolean };

function readPw(): string {
  try {
    return localStorage.getItem(PW_KEY) ?? "";
  } catch {
    return "";
  }
}

const pct = (x: number | null | undefined, n = 1) => (x == null ? "-" : `${(x * 100).toFixed(n)}%`);
const num = (x: number | null | undefined) => (x == null ? "-" : x.toLocaleString("ko-KR"));
/** 멕시코시티 시각 → 한국 시각(+15시간) */
const kstOf = (mx: number) => (mx + 15) % 24;

function formatMix(f: Record<string, number> | undefined): string {
  if (!f) return "-";
  const total = Object.values(f).reduce((a, b) => a + b, 0) || 1;
  return Object.entries(f)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${FORMAT_LABEL[k] ?? k} ${Math.round((v / total) * 100)}%`)
    .join(" · ");
}

function AccountRow({ a }: { a: BenchAccount }) {
  if (a.error) {
    return (
      <li className="py-2">
        <b>@{a.username}</b>
        <span className="block text-sm text-red-600 dark:text-red-400">{a.error}</span>
      </li>
    );
  }
  return (
    <li className="flex flex-col gap-1 py-2">
      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
        <a href={`https://www.instagram.com/${a.username}/`} target="_blank" rel="noreferrer" className="font-bold underline">
          @{a.username}
        </a>
        <span className="text-sm">
          팔로워 {num(a.followers)} · 반응률 <b>{pct(a.engagement, 2)}</b>
        </span>
      </span>
      <span className="muted text-sm">
        주 {a.postsPerWeek ?? "-"}회 · {formatMix(a.formats)} · 캡션 {a.avgCaptionLen}자 · 해시태그 {a.avgHashtags}개 · 평균 좋아요{" "}
        {num(a.avgLikes)} · 댓글 {num(a.avgComments)}
      </span>
      {a.topHashtags?.length ? <span className="muted text-xs">{a.topHashtags.join(" ")}</span> : null}
      {a.top?.length ? (
        <span className="flex flex-wrap gap-x-3 text-xs">
          {a.top.map((t, i) => (
            <a key={t.permalink} href={t.permalink} target="_blank" rel="noreferrer" className="underline">
              상위 {i + 1} ({FORMAT_LABEL[t.format] ?? t.format}, ♥ {num(t.likes)})
            </a>
          ))}
        </span>
      ) : null}
    </li>
  );
}

/** SPEC 5.12 인기 계정 벤치마크: 패턴만 비교(문구·이미지는 가져오지 않음) */
export function BenchmarkPanel() {
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [data, setData] = useState<Resp | null>(null);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (password: string) => {
    setBusy(true);
    try {
      const res = await fetch("/api/benchmark", { cache: "no-store", headers: password ? { "x-admin-password": password } : {} });
      const json = (await res.json()) as Resp;
      setData(json);
      setNote(json.error ?? "");
    } catch {
      setNote("불러오지 못했어요.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => setPw(readPw()), []);
  useEffect(() => {
    if (open) load(readPw());
  }, [open, load]);

  async function save(accounts: string[]) {
    setBusy(true);
    try {
      const res = await fetch("/api/benchmark", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-password": pw },
        body: JSON.stringify({ accounts }),
      });
      const json = (await res.json()) as { accounts?: string[]; error?: string };
      if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`);
      try {
        localStorage.setItem(PW_KEY, pw);
      } catch {
        // 저장 못 해도 동작
      }
      setData((d) => (d ? { ...d, accounts: json.accounts ?? accounts } : d));
      setNote("저장했어요. 다음 월요일 06:47 수집부터 반영돼요(Actions에서 바로 실행할 수도 있어요).");
    } catch (err) {
      setNote(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  function add() {
    const names = draft
      .split(/[\s,]+/)
      .map((s) => s.trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/.*$/, "").toLowerCase())
      .filter(Boolean);
    if (!names.length || !data) return;
    setDraft("");
    save([...new Set([...data.accounts, ...names])]);
  }

  const r = data?.report;
  const s = r?.summary;

  return (
    <details className="card" open={open} onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary>인기 계정 벤치마크{r ? ` · ${r.week}` : ""}</summary>

      <div className="mt-3 flex flex-col gap-3">
        <p className="rounded-lg bg-black/5 p-3 text-sm dark:bg-white/10">
          인기 스페인어 문구 계정의 <b>패턴</b>(형식·빈도·시각·캡션 길이·해시태그·반응률)만 매주 월요일에 비교해요. 문구·이미지는
          가져오지 않아요. 프로페셔널(비즈니스·크리에이터) 공개 계정만 조회돼요.
        </p>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold">비교할 계정 ({data?.accounts.length ?? 0}/15)</h3>
          {data?.accounts.length ? (
            <ul className="flex flex-wrap gap-2">
              {data.accounts.map((a) => (
                <li key={a} className="flex items-center gap-1 rounded-full border border-[var(--line)] py-1 pl-3 pr-1 text-sm">
                  @{a}
                  <button
                    type="button"
                    disabled={busy || !pw}
                    onClick={() => save(data.accounts.filter((x) => x !== a))}
                    className="h-6 w-6 rounded-full text-xs disabled:opacity-30"
                    aria-label={`@${a} 빼기`}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted text-sm">아직 계정이 없어요. 인스타에서 자주 보이는 스페인어 문구 계정을 추가해 주세요.</p>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder="@계정 또는 인스타 주소 (쉼표로 여러 개)"
              className="min-w-0 flex-1 rounded-lg border border-black/15 bg-transparent p-2 text-base dark:border-white/20"
            />
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="관리자 비밀번호"
              autoComplete="current-password"
              className="rounded-lg border border-black/15 bg-transparent p-2 text-base sm:w-40 dark:border-white/20"
            />
            <button
              type="button"
              onClick={add}
              disabled={busy || !draft.trim() || !pw}
              className="h-10 rounded-full bg-foreground px-4 text-sm font-semibold text-background disabled:opacity-40"
            >
              추가
            </button>
          </div>
          {note ? <p className="text-sm">{note}</p> : null}
        </div>

        {r ? (
          <>
            {s ? (
              <section className="flex flex-col gap-1 rounded-xl border border-[var(--line)] bg-[var(--background)] p-3">
                <h3 className="font-bold">
                  전체 요약 <span className="muted text-sm font-normal">({s.accounts}개 계정 · 수집 {r.updatedAt})</span>
                </h3>
                <p>
                  형식 비율: {formatMix(Object.fromEntries(Object.entries(s.formatShare).map(([k, v]) => [k, v * 100])))}
                </p>
                <p>
                  형식별 반응률:{" "}
                  {Object.entries(s.engagementByFormat)
                    .map(([k, v]) => `${FORMAT_LABEL[k] ?? k} ${pct(v, 2)}`)
                    .join(" · ")}
                </p>
                <p>
                  반응 좋은 시각(멕시코시티 → 한국):{" "}
                  {s.bestHoursMx.length
                    ? s.bestHoursMx.map((h) => `${h.hour}시 → ${kstOf(h.hour)}시 (${pct(h.engagement, 2)})`).join(" · ")
                    : "-"}
                </p>
                <p className="muted text-sm">
                  해시태그 중앙값 {s.medianHashtags ?? "-"}개 · 캡션 길이 중앙값 {s.medianCaptionLen ?? "-"}자
                </p>
              </section>
            ) : null}
            <ul className="flex flex-col divide-y divide-[var(--line)]">
              {r.accounts.map((a) => (
                <AccountRow key={a.username} a={a} />
              ))}
            </ul>
          </>
        ) : (
          <p className="muted text-sm">아직 수집 결과가 없어요. 인스타 토큰을 넣고 계정을 추가하면 월요일마다 쌓여요.</p>
        )}

        <a href={ACTIONS_URL} target="_blank" rel="noreferrer" className="text-sm underline">
          지금 수집하기: GitHub Actions → IG benchmark → Run workflow
        </a>
      </div>
    </details>
  );
}
