"use client";

import { useEffect, useMemo, useState } from "react";

const LANGS = [
  { value: "es", label: "ES" },
  { value: "en", label: "EN" },
  { value: "ja", label: "JA" },
  { value: "ko", label: "KO" },
] as const;

type Lang = (typeof LANGS)[number]["value"];

function cardUrl(text: string, author: string, lang: Lang) {
  const q = new URLSearchParams({ text, lang });
  if (author) q.set("author", author);
  return `/api/card?${q.toString()}`;
}

export default function Home() {
  const [text, setText] = useState("La música dice lo que el corazón calla.");
  const [author, setAuthor] = useState("CARTAVIVA");
  const [lang, setLang] = useState<Lang>("es");
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const url = useMemo(() => cardUrl(text.trim(), author.trim(), lang), [text, author, lang]);

  // 타이핑할 때마다 렌더하지 않도록 디바운스
  useEffect(() => {
    if (!text.trim()) return;
    const t = setTimeout(() => {
      setLoading(true);
      setPreviewUrl(url);
    }, 400);
    return () => clearTimeout(t);
  }, [url, text]);

  async function download() {
    setDownloading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `cartaviva_${lang}_${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch {
      alert("다운로드에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-4 px-4 py-6">
      <h1 className="text-xl font-bold tracking-[0.2em]">CARTAVIVA</h1>

      <label className="flex flex-col gap-1 text-sm">
        문구
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          maxLength={300}
          className="rounded-lg border border-black/15 bg-transparent p-3 text-base dark:border-white/20"
          placeholder="카드에 들어갈 문구"
        />
        <span className="self-end text-xs opacity-60">{text.length}/300</span>
      </label>

      <div className="flex gap-2">
        <label className="flex flex-1 flex-col gap-1 text-sm">
          작가
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            maxLength={60}
            className="rounded-lg border border-black/15 bg-transparent p-3 text-base dark:border-white/20"
          />
        </label>
        <label className="flex w-24 flex-col gap-1 text-sm">
          언어
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="rounded-lg border border-black/15 bg-transparent p-3 text-base dark:border-white/20"
          >
            {LANGS.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-900">
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewUrl}
            alt="카드 미리보기"
            className="h-full w-full object-cover"
            onLoad={() => setLoading(false)}
            onError={() => setLoading(false)}
          />
        ) : null}
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-white/70">
            렌더링 중…
          </div>
        ) : null}
      </div>

      <button
        onClick={download}
        disabled={!text.trim() || downloading}
        className="h-12 rounded-full bg-foreground font-semibold text-background disabled:opacity-40"
      >
        {downloading ? "준비 중…" : "PNG 다운로드 (1080×1350)"}
      </button>

      <a
        href="/api/batch"
        className="flex h-12 items-center justify-center rounded-full border border-black/15 font-semibold dark:border-white/20"
      >
        샘플 CSV 전체 ZIP 다운로드
      </a>
    </main>
  );
}
