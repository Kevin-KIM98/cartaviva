"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BenchmarkPanel } from "@/app/benchmark-panel";
import { BgPanel, type BgInfo } from "@/app/bg-panel";
import { PromptsPanel } from "@/app/prompts-panel";
import { ReelsPanel } from "@/app/reels-panel";
import { StatusPanel } from "@/app/status-panel";
import { StylePanel } from "@/app/style-panel";
import { cardUrl, saveBlob } from "@/lib/batch";
import type { PhraseBankItem } from "@/lib/ig-status";
import { normalizePhrase } from "@/lib/phrase-normalize";
import { loadLastStyle, loadStyleMode, saveLastStyle, saveStyleMode } from "@/lib/presets";
import { autoPresetKey, DEFAULT_STYLE, resolveStyle, type CardStyle, type StyleMode } from "@/lib/style";

export default function Home() {
  const [text, setText] = useState("La música dice lo que el corazón calla.");
  // 보조 문구(영어, SPEC 5.9). 비우면 한 언어만
  const [sub, setSub] = useState("Music says what the heart keeps quiet.");
  const [sub2, setSub2] = useState("음악은 마음이 삼킨 말을 대신 들려줘요.");
  // 작가 줄은 쓰지 않는다(워터마크 핸들로 대신, SPEC 5.18). 언어는 스페인어 본문 고정
  const author = "";
  const lang = "es";
  // 추천 문구(문구 은행, SPEC 5.18)
  const [bank, setBank] = useState<PhraseBankItem[]>([]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  // 직접 조정한 스타일(세부 조정). 실제 카드 스타일은 모드에 따라 resolveStyle (SPEC 5.17)
  const [customStyle, setCustomStyle] = useState<CardStyle>(DEFAULT_STYLE);
  const [styleMode, setStyleMode] = useState<StyleMode>("auto");
  const [styleLoaded, setStyleLoaded] = useState(false);

  const [bgInfo, setBgInfo] = useState<BgInfo | null>(null);
  const [bgLoaded, setBgLoaded] = useState(false);
  const bgVersion = bgInfo?.version ?? "";

  const autoKey = autoPresetKey(text, "", sub);
  const style = useMemo(
    () => resolveStyle(styleMode, customStyle, text, "", sub),
    [styleMode, customStyle, text, sub],
  );

  const url = useMemo(
    () =>
      cardUrl({ text: text.trim(), sub: sub.trim(), sub2: sub2.trim(), author: author.trim(), lang }, style, bgVersion),
    [text, sub, sub2, author, lang, style, bgVersion],
  );

  // 배경 목록(버전) — 카드 URL에 붙여 배경이 바뀌면 새 카드를 받는다
  const loadBackgrounds = useCallback(async () => {
    try {
      const res = await fetch("/api/bg", { cache: "no-store" });
      if (res.ok) setBgInfo((await res.json()) as BgInfo);
    } catch {
      // 목록을 못 받아도 카드는 그려진다(서버가 배경을 고른다)
    } finally {
      setBgLoaded(true);
    }
  }, []);
  useEffect(() => {
    loadBackgrounds();
    // 앱으로 돌아올 때마다 최신 배경·프롬프트 상태로 (SPEC 5.4)
    const onVisible = () => {
      if (document.visibilityState === "visible") loadBackgrounds();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [loadBackgrounds]);

  // 추천 문구: 아직 기획·게시에 안 쓴 자체 문구(ES·EN·KO 묶음)
  const fresh = useMemo(() => bank.filter((b) => b.es && !b.inPost && b.status !== "used"), [bank]);
  const applyPhrase = useCallback((b: PhraseBankItem) => {
    setText(b.es);
    setSub(b.en);
    setSub2(b.ko);
    setPickedId(b.id);
  }, []);
  useEffect(() => {
    fetch("/api/suggestions", { cache: "no-store" })
      .then((r) => r.json())
      .then((j: { items?: PhraseBankItem[] }) => {
        const items = j.items ?? [];
        setBank(items);
        // 처음 열 때 샘플 대신 미사용 문구 하나로 시작
        const first = items.find((b) => b.es && !b.inPost && b.status !== "used");
        if (first) applyPhrase(first);
      })
      .catch(() => {
        // 추천을 못 받아도 직접 입력으로 동작
      });
  }, [applyPhrase]);
  const [markNote, setMarkNote] = useState("");
  // 앱에서 만든 카드를 직접 올렸으면 표시 → 자동 게시·추천에서 빠진다 (SPEC 5.19)
  async function markManual() {
    if (!pickedId) return;
    let pw = "";
    try {
      pw = localStorage.getItem("cartaviva.adminPassword") ?? "";
    } catch {
      // 저장소가 막혀 있으면 매번 묻는다
    }
    if (!pw) pw = window.prompt("관리자 비밀번호") ?? "";
    if (!pw) return;
    try {
      const res = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-password": pw },
        body: JSON.stringify({ id: pickedId }),
      });
      const j = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(j.error ?? `HTTP ${res.status}`);
      try {
        localStorage.setItem("cartaviva.adminPassword", pw);
      } catch {
        // 저장 못 해도 동작
      }
      const id = pickedId;
      setBank((prev) => prev.map((b) => (b.id === id ? { ...b, status: "used", manual: true } : b)));
      setMarkNote(`#${id} 직접 올림으로 표시했어요. 자동 게시·추천에서 빠져요.`);
      nextPhrase();
    } catch (err) {
      setMarkNote(err instanceof Error ? err.message : String(err));
    }
  }

  function nextPhrase() {
    if (!fresh.length) return;
    const i = fresh.findIndex((b) => b.id === pickedId);
    applyPhrase(fresh[(i + 1) % fresh.length]);
  }
  // 직접 쓴 문구가 은행의 다른 문구와 같으면 알려 준다(정규화 비교)
  const duplicate = useMemo(() => {
    const n = normalizePhrase(text);
    return n ? bank.find((b) => b.id !== pickedId && normalizePhrase(b.es) === n) : undefined;
  }, [bank, text, pickedId]);

  // 마지막 스타일 복원·자동 저장 (마운트 후에만 localStorage 접근)
  useEffect(() => {
    setCustomStyle(loadLastStyle());
    setStyleMode(loadStyleMode());
    setStyleLoaded(true);
  }, []);
  useEffect(() => {
    if (!styleLoaded) return;
    saveLastStyle(customStyle);
    saveStyleMode(styleMode);
  }, [customStyle, styleMode, styleLoaded]);

  // 타이핑할 때마다 렌더하지 않도록 디바운스
  useEffect(() => {
    if (!text.trim() || !styleLoaded || !bgLoaded) return;
    const t = setTimeout(() => {
      setLoading(true);
      setPreviewUrl(url);
    }, 400);
    return () => clearTimeout(t);
  }, [url, text, styleLoaded, bgLoaded]);

  async function download() {
    setDownloading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      saveBlob(await res.blob(), `cartaviva_${lang}_${Date.now()}.png`);
    } catch {
      alert("다운로드에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-6 lg:max-w-[1200px] lg:px-8 lg:py-10">
      <header className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-4">
        <h1 className="text-2xl font-bold tracking-[0.2em]">CARTAVIVA</h1>
        {/* 배포 확인용: 머지 후 안내받은 커밋 번호와 같으면 새 버전 (SPEC 5.5.1) */}
        <p className="muted text-xs">{process.env.NEXT_PUBLIC_APP_VERSION}</p>
      </header>

      {/* SPEC 5.11: 모바일 한 줄, PC 두 줄(왼쪽 카드 만들기 · 오른쪽 현황·관리) */}
      <div className="mt-4 flex flex-col gap-4 lg:mt-6 lg:grid lg:grid-cols-[440px_minmax(0,1fr)] lg:items-start lg:gap-8">
        <div className="lg:hidden">
          <StatusPanel />
        </div>

        <section className="flex flex-col gap-4">
          <h2 className="hidden text-lg font-bold lg:block">카드 만들기</h2>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] p-3 text-sm">
          <span className="min-w-0">
            <b>추천 문구</b>{" "}
            <span className="muted">
              {fresh.length
                ? pickedId
                  ? `#${pickedId} · 미사용 ${fresh.length}개 중`
                  : `미사용 ${fresh.length}개`
                : bank.length
                  ? "미사용 문구가 없어요(매일 기획이 채워요)"
                  : "불러오는 중이거나 아직 없어요"}
            </span>
          </span>
          <span className="flex gap-2">
            <button
              type="button"
              onClick={markManual}
              disabled={!pickedId}
              title="이 카드를 인스타에 직접 올렸으면 눌러 주세요"
              className="h-9 rounded-full border border-[var(--line)] px-3 text-sm disabled:opacity-40"
            >
              ✅ 직접 올림
            </button>
            <button
              type="button"
              onClick={nextPhrase}
              disabled={!fresh.length}
              className="h-9 rounded-full bg-foreground px-4 text-sm font-semibold text-background disabled:opacity-40"
            >
              🔀 다른 문구
            </button>
          </span>
          {markNote ? <span className="w-full text-xs">{markNote}</span> : null}
        </div>

        <label className="flex flex-col gap-1 text-sm">
          스페인어 문구(본문)
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setPickedId(null);
            }}
            rows={4}
            maxLength={300}
            className="rounded-lg border border-black/15 bg-transparent p-3 text-base dark:border-white/20"
            placeholder="카드에 들어갈 문구"
          />
          <span className="flex justify-between text-xs">
            <span className="text-amber-600 dark:text-amber-400">
              {duplicate ? `이미 있는 문구예요(#${duplicate.id}). 다른 문구를 써 주세요.` : ""}
            </span>
            <span className="muted">{text.length}/300</span>
          </span>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          영어 문구(보조) <span className="muted text-xs">스페인어 아래 작게 들어가요. 비우면 한 언어만</span>
          <textarea
            value={sub}
            onChange={(e) => setSub(e.target.value)}
            rows={2}
            maxLength={200}
            className="rounded-lg border border-black/15 bg-transparent p-3 text-base dark:border-white/20"
            placeholder="English line (optional)"
          />
        </label>

          <label className="flex flex-col gap-1 text-sm">
            한국어 문구(보조 2) <span className="muted text-xs">영어 아래 작게 들어가요. 비우면 빠져요</span>
            <textarea
              value={sub2}
              onChange={(e) => setSub2(e.target.value)}
              rows={2}
              maxLength={200}
              className="rounded-lg border border-black/15 bg-transparent p-3 text-base dark:border-white/20"
              placeholder="한국어 문구 (선택)"
            />
          </label>

        <StylePanel
          style={style}
          mode={styleMode}
          autoKey={autoKey}
          onMode={setStyleMode}
          onChange={(s) => {
            // 세부 조정을 건드리면 지금 보이는 스타일에서 이어서 "직접" 모드로
            setCustomStyle(s);
            setStyleMode("custom");
          }}
        />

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

        <ReelsPanel cardUrl={previewUrl} namePrefix={`cartaviva_${lang}`} />
        </section>

        <section className="flex flex-col gap-4">
          <div className="hidden lg:block">
            <StatusPanel openOnDesktop />
          </div>
          <BenchmarkPanel />
          <BgPanel info={bgInfo} onChanged={setBgInfo} />
          <PromptsPanel info={bgInfo} />
        </section>
      </div>
    </main>
  );
}
