"use client";

import { useState } from "react";
import { saveBlob } from "@/lib/batch";
import type { ReelProgress } from "@/lib/reels";

const STAGE_LABEL: Record<ReelProgress["stage"], string> = {
  load: "변환기 불러오는 중(첫 사용 시 약 30MB)",
  frames: "프레임 그리는 중",
  encode: "MP4 인코딩 중",
};

/** SPEC 5.5.2 릴스 MP4: 현재 카드 또는 고른 PNG → 5초 1080×1920 */
export function ReelsPanel({ cardUrl, namePrefix }: { cardUrl: string; namePrefix: string }) {
  const [progress, setProgress] = useState<ReelProgress | null>(null);
  const [message, setMessage] = useState("");
  const running = progress !== null;

  async function convert(getPng: () => Promise<Blob>, name: string) {
    setMessage("");
    setProgress({ stage: "load", ratio: 0 });
    const t0 = performance.now();
    try {
      const { pngToReel } = await import("@/lib/reels");
      const mp4 = await pngToReel(await getPng(), setProgress);
      saveBlob(mp4, `${name}.mp4`);
      setMessage(`완료 · ${((performance.now() - t0) / 1000).toFixed(1)}초`);
    } catch (err) {
      setMessage(`변환하지 못했어요: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setProgress(null);
    }
  }

  function fromCard() {
    convert(async () => {
      const res = await fetch(cardUrl);
      if (!res.ok) throw new Error(`카드 HTTP ${res.status}`);
      return res.blob();
    }, `${namePrefix}_${Date.now()}`);
  }

  function fromFile(file: File | undefined) {
    if (!file) return;
    convert(async () => file, file.name.replace(/\.[^.]+$/, "") || `${namePrefix}_${Date.now()}`);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={fromCard}
          disabled={running || !cardUrl}
          className="h-11 flex-1 rounded-full border border-black/15 text-sm font-semibold disabled:opacity-40 dark:border-white/20"
        >
          릴스 MP4 (5초)
        </button>
        <label
          className={`flex h-11 flex-1 items-center justify-center rounded-full border border-black/15 text-sm font-semibold dark:border-white/20 ${
            running ? "pointer-events-none opacity-40" : "cursor-pointer"
          }`}
        >
          PNG 골라서 변환
          <input
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            disabled={running}
            onChange={(e) => {
              fromFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      {progress ? (
        <div className="flex flex-col gap-1 text-xs">
          <span>
            {STAGE_LABEL[progress.stage]}
            {progress.stage === "load" ? "" : ` ${Math.round(progress.ratio * 100)}%`}
          </span>
          <div className="h-1.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
            <div
              className="h-full bg-foreground transition-[width]"
              style={{ width: `${progress.ratio * 100}%` }}
            />
          </div>
        </div>
      ) : null}
      {message ? <p className="text-xs">{message}</p> : null}
    </div>
  );
}
