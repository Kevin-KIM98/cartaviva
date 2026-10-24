"use client";

import { useCallback, useEffect, useState } from "react";
import type { IgStatus } from "@/lib/ig-status";

// 배경 관리와 같은 관리자 비밀번호 저장 키 (SPEC 5.8)
const PW_KEY = "cartaviva.adminPassword";
const STALE_MS = 2 * 3600_000;
const ACTIONS_URL = "https://github.com/Kevin-KIM98/cartaviva/actions";

type Resp = { available: true; status: IgStatus } | { available: false; reason: string; needPassword?: boolean };

function readPw(): string {
  try {
    return localStorage.getItem(PW_KEY) ?? "";
  } catch {
    return "";
  }
}

function writePw(pw: string) {
  try {
    localStorage.setItem(PW_KEY, pw);
  } catch {
    // 저장 못 해도 이번 화면에서는 쓸 수 있다
  }
}

/** "YYYY-MM-DD HH:mm"(KST) → ms */
function kstMs(s: string): number {
  return Date.parse(`${s.replace(" ", "T")}:00+09:00`);
}

function pct(x: number | null | undefined): string {
  return x == null ? "-" : `${(x * 100).toFixed(1)}%`;
}

function Check({ ok, label, hint }: { ok: boolean; label: string; hint?: string }) {
  return (
    <li className="flex items-start gap-2">
      <span className={ok ? "text-green-600" : "text-red-500"}>{ok ? "✓" : "✗"}</span>
      <span>
        {label}
        {!ok && hint ? <span className="block text-xs opacity-60">{hint}</span> : null}
      </span>
    </li>
  );
}

function runMark(r: IgStatus["runs"][number]): string {
  if (r.status !== "completed") return "⏳";
  if (r.conclusion === "success") return "✓";
  if (r.conclusion === "skipped" || r.conclusion === "cancelled") return "–";
  return "✗";
}

/** SPEC 5.8 자동 게시 현황: Actions가 Blob에 남긴 상태 파일을 보여 준다 */
export function StatusPanel() {
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [data, setData] = useState<Resp | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (password: string, refresh = false) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/status${refresh ? "?refresh=1" : ""}`, {
        cache: "no-store",
        headers: password ? { "x-admin-password": password } : {},
      });
      const json = (await res.json()) as Resp;
      setData(json);
      if (res.ok && password) writePw(password);
    } catch {
      setData({ available: false, reason: "네트워크 오류로 불러오지 못했어요." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => setPw(readPw()), []);

  // 펼쳤을 때, 그리고 앱으로 돌아올 때마다 다시 읽는다
  useEffect(() => {
    if (!open) return;
    load(pw);
    const onVisible = () => {
      if (document.visibilityState === "visible") load(pw);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
    // pw 입력 중에는 다시 읽지 않는다(확인 버튼으로)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, load]);

  const s = data?.available ? data.status : null;
  const stale = s ? Date.now() - kstMs(s.updatedAt) > STALE_MS : false;
  const failedRuns = s?.runs.filter((r) => r.conclusion === "failure").length ?? 0;
  const errors = s?.queue.filter((q) => q.error).length ?? 0;
  const badge = !s ? "" : stale || failedRuns || errors ? " · ⚠️ 확인 필요" : " · 정상";

  return (
    <details
      className="rounded-xl border border-black/10 p-3 dark:border-white/15"
      onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
    >
      <summary className="cursor-pointer font-semibold">자동 게시 현황{badge}</summary>

      <div className="mt-3 flex flex-col gap-4 text-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs opacity-60">
            {s ? `마지막 갱신 ${s.updatedAt} (${s.source.workflow})` : loading ? "불러오는 중…" : ""}
          </span>
          <button
            type="button"
            onClick={() => load(pw, true)}
            disabled={loading}
            className="h-8 rounded-full border border-black/15 px-3 text-xs disabled:opacity-40 dark:border-white/20"
          >
            {loading ? "…" : "새로고침"}
          </button>
        </div>

        {data && !data.available ? (
          <div className="flex flex-col gap-2">
            <p className="rounded-lg bg-black/5 p-2 text-xs dark:bg-white/10">{data.reason}</p>
            {data.needPassword ? (
              <div className="flex gap-2">
                <input
                  type="password"
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  placeholder="관리자 비밀번호"
                  autoComplete="current-password"
                  className="flex-1 rounded-lg border border-black/15 bg-transparent p-2 text-base dark:border-white/20"
                />
                <button
                  type="button"
                  onClick={() => load(pw, true)}
                  className="rounded-full bg-foreground px-4 text-sm font-semibold text-background"
                >
                  확인
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {s ? (
          <>
            {stale ? (
              <p className="rounded-lg bg-amber-500/15 p-2 text-xs">
                2시간 넘게 갱신이 없어요. 매시 정각 실행이 멈췄을 수 있으니 GitHub Actions를 확인해 주세요.
              </p>
            ) : null}

            <section className="flex flex-col gap-1">
              <h3 className="font-semibold">설정</h3>
              <ul className="flex flex-col gap-1">
                <Check ok={s.setup.igToken} label="인스타 토큰 (IG_ACCESS_TOKEN·IG_USER_ID)" hint="GitHub Secrets에 두 값을 넣어 주세요" />
                <Check ok={s.setup.blob} label="Blob 토큰 (BLOB_READ_WRITE_TOKEN)" />
                <Check ok={Boolean(s.setup.appUrl)} label={`앱 주소 (CARTAVIVA_URL) ${s.setup.appUrl}`} />
                <Check ok={s.setup.gemini} label="Gemini 키 (배경 자동 생성, 선택)" hint="지금은 Flow 수동 업로드라 없어도 돼요" />
              </ul>
            </section>

            <section className="flex flex-col gap-1">
              <h3 className="font-semibold">계정</h3>
              {s.account && "username" in s.account ? (
                <p>
                  @{s.account.username} · 게시물 {s.account.mediaCount}개 · 24시간 게시 {s.published24h}/{s.dailyLimit}
                </p>
              ) : s.account && "error" in s.account ? (
                <p className="text-red-500">계정 조회 오류: {s.account.error}</p>
              ) : (
                <p className="opacity-60">토큰 등록 전 · 24시간 게시 {s.published24h}/{s.dailyLimit}</p>
              )}
            </section>

            <section className="flex flex-col gap-1">
              <h3 className="font-semibold">대기열 ({s.queue.length})</h3>
              {s.queue.length ? (
                <ul className="flex flex-col gap-1">
                  {s.queue.map((q) => (
                    <li key={q.id} className={q.error ? "text-red-500" : ""}>
                      {q.id} · {q.kind || "-"} · {q.postAfter || "시각 없음"} 이후
                      {q.error ? <span className="block text-xs">실패: {q.error}</span> : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="opacity-60">게시 대기 중인 항목이 없어요.</p>
              )}
            </section>

            <section className="flex flex-col gap-1">
              <h3 className="font-semibold">최근 게시</h3>
              {s.posts.length ? (
                <ul className="flex flex-col gap-2">
                  {s.posts.map((p) => (
                    <li key={p.id} className="flex flex-col">
                      <span>
                        {p.status === "발행완료" ? "✓" : "…"} {p.id} · {p.kind}
                        {p.url ? (
                          <>
                            {" · "}
                            <a href={p.url} target="_blank" rel="noreferrer" className="underline">
                              인스타에서 보기
                            </a>
                          </>
                        ) : null}
                      </span>
                      <span className="text-xs opacity-60">
                        {p.publishedAt ? `게시 ${p.publishedAt}` : `예정 ${p.postAfter}`} · {p.firstLine}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="opacity-60">아직 기획된 게시물이 없어요.</p>
              )}
            </section>

            {s.metrics ? (
              <section className="flex flex-col gap-1">
                <h3 className="font-semibold">이번 달 성과 ({s.metrics.month})</h3>
                <p>
                  조회 {s.metrics.views ?? "-"} / 기준 {s.metrics.target || "미기록"} → {pct(s.metrics.progress)} · 보너스{" "}
                  {s.metrics.bonusStatus}
                </p>
                <p className="text-xs opacity-70">
                  평균 저장률 {pct(s.metrics.saveRate)} · 공유율 {pct(s.metrics.shareRate)} · 게시물 {s.metrics.posts}개 · 수집{" "}
                  {s.metrics.updated}
                </p>
              </section>
            ) : null}

            <section className="flex flex-col gap-1">
              <h3 className="font-semibold">최근 실행</h3>
              <ul className="flex flex-col gap-1 text-xs">
                {s.runs.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noreferrer" className={r.conclusion === "failure" ? "text-red-500" : ""}>
                      {runMark(r)} {r.at} · {r.name} · {r.event === "schedule" ? "예약" : r.event === "workflow_dispatch" ? "수동" : r.event}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {s.log.length ? (
              <section className="flex flex-col gap-1">
                <h3 className="font-semibold">게시 기록</h3>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/5 p-2 text-[11px] dark:bg-white/10">
                  {s.log.join("\n")}
                </pre>
              </section>
            ) : null}

            <p className="text-xs opacity-60">
              문구 {s.phrases.total}개(미사용 {s.phrases.unused}) · 자동 배경 기록 {s.backgrounds.autoSlots}칸 ·{" "}
              <a href={ACTIONS_URL} target="_blank" rel="noreferrer" className="underline">
                GitHub Actions 열기
              </a>
            </p>
          </>
        ) : null}
      </div>
    </details>
  );
}
