"use client";

import { useMemo, useRef, useState } from "react";
import { MAX_ROWS, planBatch, runBatch, saveBlob, type BatchItem } from "@/lib/batch";
import { parsePhrases } from "@/lib/csv";

/** CSV → 카드 N장 → ZIP (SPEC 5.5 방식 A, 브라우저에서 진행) */
export function BatchPanel() {
  const [csv, setCsv] = useState("");
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [failed, setFailed] = useState<BatchItem[]>([]);
  const [message, setMessage] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  const items = useMemo(() => planBatch(parsePhrases(csv)), [csv]);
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
    <section className="mt-4 flex flex-col gap-3 border-t border-black/10 pt-6 dark:border-white/15">
      <h2 className="text-lg font-bold">CSV 일괄 생성</h2>
      <p className="text-xs opacity-60">열: id, lang, text, author, tag, series</p>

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
