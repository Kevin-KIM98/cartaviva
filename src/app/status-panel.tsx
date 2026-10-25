"use client";

import { useCallback, useEffect, useState } from "react";
import { ACTIONS_FREE_MINUTES, FREE_SERVICES } from "@/lib/free-plan";
import type { IgStatus } from "@/lib/ig-status";

// 배경 관리와 같은 관리자 비밀번호 저장 키 (SPEC 5.8)
const PW_KEY = "cartaviva.adminPassword";
// 예약 게시 확인은 KST 10·12·15·18·21시 7분(SPEC 5.15·5.21) → 밤사이 13시간 간격이 정상. 14시간 넘으면 경고
const STALE_MS = 14 * 3600_000;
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

function Badge({ tone, children }: { tone: "ok" | "bad" | "wait" | "off"; children: React.ReactNode }) {
  const cls = {
    ok: "bg-green-600/15 text-green-700 dark:text-green-400",
    bad: "bg-red-600/15 text-red-700 dark:text-red-400",
    wait: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    off: "bg-neutral-500/15 muted",
  }[tone];
  return <span className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}>{children}</span>;
}

function Check({ ok, label, detail, hint }: { ok: boolean; label: string; detail?: string; hint?: string }) {
  return (
    <li className="flex items-start justify-between gap-3 py-1.5">
      <span className="min-w-0">
        <span className="font-medium">{label}</span>
        {detail ? <span className="muted block break-all text-xs">{detail}</span> : null}
        {!ok && hint ? <span className="muted block text-xs">{hint}</span> : null}
      </span>
      <Badge tone={ok ? "ok" : "bad"}>{ok ? "등록됨" : "없음"}</Badge>
    </li>
  );
}

function runTone(r: IgStatus["runs"][number]): ["ok" | "bad" | "wait" | "off", string] {
  if (r.status !== "completed") return ["wait", "진행 중"];
  if (r.conclusion === "success") return ["ok", "성공"];
  if (r.conclusion === "skipped" || r.conclusion === "cancelled") return ["off", "건너뜀"];
  return ["bad", "실패"];
}

function Section({ title, children, aside }: { title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-2 rounded-xl border border-[var(--line)] bg-[var(--background)] p-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold">{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** SPEC 5.16 서비스별 무료 사용량: 측정 가능한 값은 상태 파일, 나머지는 운영 규칙 */
function UsageSection({ s }: { s: IgStatus }) {
  const actions = s.usage?.actions ?? null;
  const ratio = actions ? actions.minutes / (actions.limit || ACTIONS_FREE_MINUTES) : null;
  const live: Record<string, { value: string; tone: "ok" | "bad" | "wait" | "off" }> = {
    instagram: s.setup.igToken
      ? { value: `24시간 ${s.published24h}/${s.dailyLimit}건`, tone: s.published24h >= s.dailyLimit ? "wait" : "ok" }
      : { value: "토큰 등록 전", tone: "off" },
    actions: actions
      ? { value: `${actions.minutes}/${actions.limit}분`, tone: ratio! >= 0.8 ? "bad" : ratio! >= 0.5 ? "wait" : "ok" }
      : { value: "다음 실행 후 표시", tone: "off" },
    vercel: { value: "무료", tone: "ok" },
    blob: { value: s.setup.blob ? "무료 한도 안" : "토큰 없음", tone: s.setup.blob ? "ok" : "off" },
    gemini: { value: s.setup.gemini ? "키 있음 · 생성 꺼짐" : "키 없음", tone: "off" },
    higgsfield: { value: "사용 안 함", tone: "off" },
    claude: { value: "매일·매주 1번", tone: "ok" },
  };
  return (
    <Section title="무료 사용량" aside={<Badge tone="ok">추가 비용 0원</Badge>}>
      {actions ? (
        <div className="flex flex-col gap-1">
          <span className="text-sm">
            GitHub Actions {actions.month} 사용 <b>{actions.minutes}분</b>(추정) / 무료 {actions.limit.toLocaleString("ko-KR")}분 · 실행 {actions.runs}번
          </span>
          <div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
            <div
              className={`h-full ${ratio! >= 0.8 ? "bg-red-500" : ratio! >= 0.5 ? "bg-amber-500" : "bg-green-600"}`}
              style={{ width: `${Math.min(100, ratio! * 100)}%` }}
            />
          </div>
        </div>
      ) : null}
      <ul className="flex flex-col divide-y divide-[var(--line)]">
        {FREE_SERVICES.map((svc) => (
          <li key={svc.key} className="flex items-start justify-between gap-3 py-1.5">
            <span className="min-w-0">
              <span className="font-medium">{svc.name}</span> <span className="muted text-xs">{svc.plan}</span>
              <span className="muted block text-xs">{svc.note}</span>
            </span>
            <Badge tone={live[svc.key].tone}>{live[svc.key].value}</Badge>
          </li>
        ))}
      </ul>
      <p className="muted text-xs">
        Vercel·Blob·Claude는 사용량을 앱에서 직접 잴 수 없어 운영 규칙(SPEC 5.15) 기준으로 표시해요. 실제 사용량은 각 서비스 화면에서 확인할 수 있어요.
      </p>
    </Section>
  );
}

/** SPEC 5.8 자동 게시 현황: Actions가 Blob에 남긴 상태 파일을 보여 준다 */
export function StatusPanel({ openOnDesktop = false }: { openOnDesktop?: boolean }) {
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
  // PC 오른쪽 칸에서는 처음부터 펼친다 (SPEC 5.11)
  useEffect(() => {
    if (openOnDesktop && window.matchMedia("(min-width: 1024px)").matches) setOpen(true);
  }, [openOnDesktop]);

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
  // 경고할 실패: main 실행이고, 24시간 안이고, 그 뒤 같은 워크플로가 성공하지 않은 것만
  // (브랜치 시험 실행·이미 해결된 옛 실패는 세지 않음)
  const recentFailures = s
    ? s.runs.filter(
        (r, i) =>
          r.conclusion === "failure" &&
          (r.branch ?? "main") === "main" &&
          Date.now() - kstMs(r.at) < 24 * 3600_000 &&
          !s.runs.slice(0, i).some((x) => x.name === r.name && x.conclusion === "success"),
      )
    : [];
  const errors = s?.queue.filter((q) => q.error).length ?? 0;
  const warn = Boolean(s && (stale || recentFailures.length || errors));

  return (
    <details className="card" open={open} onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary>
        <span className="inline-flex flex-wrap items-center gap-2">
          자동 게시 현황
          {s ? <Badge tone={warn ? "wait" : "ok"}>{warn ? "확인 필요" : "정상"}</Badge> : null}
        </span>
      </summary>

      <div className="mt-3 flex flex-col gap-3 text-[15px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="muted text-sm">
            {s ? `마지막 갱신 ${s.updatedAt} · ${s.source.workflow}` : loading ? "불러오는 중…" : ""}
          </span>
          <div className="flex gap-2">
            <a
              href={ACTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 items-center rounded-full border border-[var(--line)] px-3 text-sm"
            >
              GitHub Actions
            </a>
            <button
              type="button"
              onClick={() => load(pw, true)}
              disabled={loading}
              className="h-9 rounded-full bg-foreground px-4 text-sm font-semibold text-background disabled:opacity-40"
            >
              {loading ? "불러오는 중" : "새로고침"}
            </button>
          </div>
        </div>

        {data && !data.available ? (
          <div className="flex flex-col gap-2">
            <p className="rounded-lg bg-black/5 p-3 text-sm dark:bg-white/10">{data.reason}</p>
            {data.needPassword ? (
              <div className="flex gap-2">
                <input
                  type="password"
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  placeholder="관리자 비밀번호"
                  autoComplete="current-password"
                  className="min-w-0 flex-1 rounded-lg border border-black/15 bg-transparent p-2 text-base dark:border-white/20"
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
              <p className="rounded-lg bg-amber-500/15 p-3 text-sm">
                14시간 넘게 갱신이 없어요. 예약 실행(KST 10·12·15·18·21시)이 멈췄을 수 있으니 GitHub Actions를 확인해 주세요.
              </p>
            ) : null}
            {recentFailures.length ? (
              <p className="rounded-lg bg-red-600/10 p-3 text-sm">
                최근 실패: {[...new Set(recentFailures.map((r) => r.name))].join(", ")} — 아래 실행 목록에서 눌러 확인하세요.
              </p>
            ) : null}

            <div className="grid gap-3 md:grid-cols-2">
              <Section title="설정">
                <ul className="flex flex-col divide-y divide-[var(--line)]">
                  <Check ok={s.setup.igToken} label="인스타 토큰" detail="IG_ACCESS_TOKEN · IG_USER_ID" hint="GitHub Secrets에 두 값을 넣어 주세요" />
                  <Check ok={s.setup.blob} label="Blob 토큰" detail="BLOB_READ_WRITE_TOKEN" />
                  <Check ok={Boolean(s.setup.appUrl)} label="앱 주소" detail={s.setup.appUrl || "CARTAVIVA_URL"} />
                  <Check ok={s.setup.gemini} label="Gemini 키 (선택)" detail="배경 자동 생성용" hint="지금은 Flow·직접 촬영 업로드라 없어도 돼요" />
                </ul>
              </Section>

              <Section
                title="계정"
                aside={<Badge tone={s.published24h >= s.dailyLimit ? "wait" : "ok"}>24시간 {s.published24h}/{s.dailyLimit}</Badge>}
              >
                {s.account && "username" in s.account ? (
                  <p>
                    <b>@{s.account.username}</b> · 게시물 {s.account.mediaCount}개
                  </p>
                ) : s.account && "error" in s.account ? (
                  <p className="text-red-600 dark:text-red-400">계정 조회 오류: {s.account.error}</p>
                ) : (
                  <p className="muted">인스타 토큰을 넣으면 계정명과 게시 한도가 보여요.</p>
                )}
                <p className="muted text-sm">
                  문구 {s.phrases.total}행(미사용 {s.phrases.unused}) · 자동 배경 기록 {s.backgrounds.autoSlots}칸
                </p>
              </Section>

              <UsageSection s={s} />

              <Section title={`대기열 (${s.queue.length})`}>
                {s.queue.length ? (
                  <ul className="flex flex-col gap-2">
                    {s.queue.map((q) => (
                      <li key={q.id} className="flex flex-col">
                        <span className="flex items-center justify-between gap-2">
                          <b className="break-all">{q.id}</b>
                          <Badge tone={q.error ? "bad" : "wait"}>{q.error ? "실패" : "대기"}</Badge>
                        </span>
                        <span className="muted text-sm">
                          {q.kind || "-"} · {q.postAfter || "시각 없음"} 이후 게시
                        </span>
                        {q.error ? <span className="text-sm text-red-600 dark:text-red-400">{q.error}</span> : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">게시 대기 중인 항목이 없어요.</p>
                )}
              </Section>

              <Section title="최근 게시">
                {s.posts.length ? (
                  <ul className="flex flex-col gap-2">
                    {s.posts.map((p) => (
                      <li key={p.id} className="flex flex-col">
                        <span className="flex items-center justify-between gap-2">
                          <b className="break-all">{p.id}</b>
                          {p.url ? (
                            <a href={p.url} target="_blank" rel="noreferrer" className="text-sm underline">
                              인스타에서 보기
                            </a>
                          ) : (
                            <Badge tone={p.status === "발행완료" ? "ok" : "wait"}>{p.status || "-"}</Badge>
                          )}
                        </span>
                        <span className="muted text-sm">
                          {p.kind} · {p.publishedAt ? `게시 ${p.publishedAt}` : `예정 ${p.postAfter}`}
                        </span>
                        {p.firstLine ? <span className="text-sm">“{p.firstLine}”</span> : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">아직 기획된 게시물이 없어요.</p>
                )}
              </Section>

              {s.metrics ? (
                <Section title={`이번 달 성과 (${s.metrics.month})`} aside={<Badge tone="off">{s.metrics.bonusStatus}</Badge>}>
                  <p>
                    조회 <b>{s.metrics.views ?? "-"}</b> / 기준 {s.metrics.target || "미기록"} · 진행률 <b>{pct(s.metrics.progress)}</b>
                  </p>
                  {s.metrics.target ? (
                    <div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
                      <div className="h-full bg-foreground" style={{ width: `${Math.min(100, (s.metrics.progress ?? 0) * 100)}%` }} />
                    </div>
                  ) : null}
                  <p className="muted text-sm">
                    평균 저장률 {pct(s.metrics.saveRate)} · 공유율 {pct(s.metrics.shareRate)} · 게시물 {s.metrics.posts}개 · 수집 {s.metrics.updated}
                  </p>
                </Section>
              ) : null}

              <Section title="최근 실행">
                <ul className="flex flex-col divide-y divide-[var(--line)]">
                  {s.runs.map((r) => {
                    const [tone, label] = runTone(r);
                    return (
                      <li key={r.url}>
                        <a href={r.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-2 py-1.5">
                          <span className="min-w-0">
                            <span className="block font-medium">{r.name}</span>
                            <span className="muted text-xs">
                              {r.at} · {r.event === "schedule" ? "예약" : r.event === "workflow_dispatch" ? "수동" : r.event}
                              {r.branch && r.branch !== "main" ? " · 시험(브랜치)" : ""}
                            </span>
                          </span>
                          <Badge tone={tone}>{label}</Badge>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </Section>
            </div>

            {s.log.length ? (
              <Section title="게시 기록">
                <pre className="overflow-x-auto whitespace-pre-wrap text-xs leading-relaxed">{s.log.join("\n")}</pre>
              </Section>
            ) : null}
          </>
        ) : null}
      </div>
    </details>
  );
}
