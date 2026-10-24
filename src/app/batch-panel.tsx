"use client";

import { useMemo, useRef, useState } from "react";
import { MAX_ROWS, planBatch, runBatch, saveBlob, type BatchItem } from "@/lib/batch";
import { pairBilingual, parsePhrases } from "@/lib/csv";
import { LANGS, type Lang } from "@/lib/i18n";
import type { CardStyle } from "@/lib/style";

/** CSV → 카드 N장 → ZIP (SPEC 5.5 방식 A, 브라우저에서 진행) */
export function BatchPanel({ style, bgVersion }: { style: CardStyle; bgVersion: string }) {
  const [csv, setCsv] = useState("");
  // 꺼 둔 언어만 기억 → CSV를 바꿔도 새로 생긴 언어는 기본 포함
  const [off, setOff] = useState<Set<Lang>>(new Set());
  // SPEC 5.9: 같은 id의 ES·EN·KO 행을 한 장으로(기본 켬)
  const [pair, setPair] = useState(true);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [failed, setFailed] = useState<BatchItem[]>([]);
  const [message, setMessage] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  const parsed = useMemo(() => parsePhrases(csv), [csv]);
  const phrases = useMemo(() => (pair ? pairBilingual(parsed) : parsed), [parsed, pair]);
  const paired = phrases.filter((p) => p.sub).length;
  const counts = useMemo(() => {
    const c = new Map<Lang, number>();
    for (const p of phrases) c.set(p.lang, (c.get(p.lang) ?? 0) + 1);
    return c;
  }, [phrases]);
  // SPEC 5.1 언어 선택: 고른 언어의 행만 생성
  const items = useMemo(
    () => planBatch(phrases.filter((p) => !off.has(p.lang))),
    [phrases, off],
  );

  function toggleLang(l: Lang) {
    setOff((prev) => {
      const next = new Set(prev);
      if (next.has(l)) next.delete(l);
      else next.add(l);
      return next;
    });
  }
  const running = progress !== null;

  async function loadSample() {
    try {
      const res = await fetch("/api/phrases");
      if (!res.ok) throw new Error(String(res.status));
      setCsv(await res.text());
    } catch {
      setMessage("샘플을 불러오지 못했어요.");
    }
  }

  async function loadFile(file: File | undefined) {
    if (file) setCsv(await file.text());
  }

  async function start() {
    if (items.length === 0 || items.length > MAX_ROWS) return;
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setFailed([]);
    setMessage("");
    setProgress({ done: 0, total: items.length });
    const t0 = performance.now();
    try {
      const result = await runBatch(
        items,
        style,
        bgVersion,
        (done, total) => setProgress({ done, total }),
        ctrl.signal,
      );
      const sec = ((performance.now() - t0) / 1000).toFixed(1);
      setFailed(result.failed);
      if (result.done > 0) {
        const stamp = new Date().toISOString().slice(0, 10);
        saveBlob(result.zip, `cartaviva_${stamp}.zip`);
      }
      setMessage(`${result.done}장 완료 · ${sec}초`);
    } catch {
      setMessage(ctrl.signal.aborted ? "중단했어요." : "ZIP을 만들지 못했어요.");
    } finally {
      setProgress(null);
      abortRef.current = null;
    }
  }

  const tooMany = items.length > MAX_ROWS;

  return (
    <section className="card flex flex-col gap-3">
      <h2 className="text-lg font-bold">CSV 일괄 생성</h2>
      <p className="muted text-sm">
        열: id, lang, text, author, tag, series · 위 스타일이 그대로 적용돼요
      </p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={loadSample}
          disabled={running}
          className="h-10 flex-1 rounded-full border border-black/15 text-sm font-semibold disabled:opacity-40 dark:border-white/20"
        >
          샘플 불러오기
        </button>
        <label className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-full border border-black/15 text-sm font-semibold dark:border-white/20">
          CSV 파일 선택
          <input
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            disabled={running}
            onChange={(e) => loadFile(e.target.files?.[0])}
          />
        </label>
      </div>

      <textarea
        value={csv}
        onChange={(e) => setCsv(e.target.value)}
        rows={6}
        disabled={running}
        placeholder={"id,lang,text,author,tag,series\n001,es,\"Hola\",CARTAVIVA,motivacion,Frases que suenan"}
        className="rounded-lg border border-black/15 bg-transparent p-3 font-mono text-xs dark:border-white/20"
      />

      {counts.size ? (
        <div className="flex flex-col gap-1 text-sm">
          생성할 언어
          <div className="flex flex-wrap gap-2">
            {LANGS.filter((l) => counts.has(l)).map((l) => {
              const on = !off.has(l);
              return (
                <button
                  key={l}
                  type="button"
                  disabled={running}
                  aria-pressed={on}
                  onClick={() => toggleLang(l)}
                  className={`h-9 rounded-full border px-3 text-sm ${
                    on
                      ? "border-foreground bg-foreground text-background"
                      : "border-black/15 opacity-60 dark:border-white/20"
                  }`}
                >
                  {l.toUpperCase()} {counts.get(l)}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={pair}
          disabled={running}
          onChange={(e) => setPair(e.target.checked)}
          className="mt-1"
        />
        <span>
          ES+EN+KO 한 장으로 합치기
          <span className="muted block text-xs">같은 id의 스페인어·영어·한국어 행을 한 카드에 (합친 카드 {paired}장)</span>
        </span>
      </label>

      <p className="text-sm">
        카드 {items.length}장
        {tooMany ? <span className="text-red-500"> · 한 번에 최대 {MAX_ROWS}장</span> : null}
      </p>

      {running ? (
        <div className="flex flex-col gap-2">
          <div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
            <div
              className="h-full bg-foreground transition-[width]"
              style={{ width: `${(progress.done / progress.total) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>
              {progress.done} / {progress.total}
            </span>
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
              className="text-sm underline"
            >
              중단
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={start}
          disabled={items.length === 0 || tooMany}
          className="h-12 rounded-full bg-foreground font-semibold text-background disabled:opacity-40"
        >
          ZIP 만들기 (PNG + 캡션 TXT)
        </button>
      )}

      {message ? <p className="text-sm">{message}</p> : null}
      {failed.length > 0 ? (
        <p className="text-sm text-red-500">
          실패 {failed.length}장(ZIP에서 제외): {failed.map((f) => f.phrase.id).join(", ")}
        </p>
      ) : null}
    </section>
  );
}
