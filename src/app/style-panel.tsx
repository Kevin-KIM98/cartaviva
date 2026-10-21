"use client";

import { useEffect, useState } from "react";
import { loadPresets, savePresets, type Presets } from "@/lib/presets";
import {
  DEFAULT_STYLE,
  FONT_LABELS,
  FONTS,
  LOGO_POSITIONS,
  RANGES,
  type CardStyle,
  type LogoPosition,
} from "@/lib/style";

const LOGO_LABELS: Record<LogoPosition, string> = {
  tl: "↖ 좌상",
  tr: "↗ 우상",
  bl: "↙ 좌하",
  br: "↘ 우하",
};

const field =
  "rounded-lg border border-black/15 bg-transparent p-2 text-base dark:border-white/20";
const chip = (on: boolean) =>
  `h-9 rounded-full border px-3 text-sm ${
    on
      ? "border-foreground bg-foreground text-background"
      : "border-black/15 dark:border-white/20"
  }`;

function Slider({
  label,
  value,
  min,
  max,
  unit,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
  display?: string;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="flex justify-between">
        {label}
        <span className="opacity-60">{display ?? `${value}${unit}`}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-current"
      />
    </label>
  );
}

/** SPEC 5.3 스타일 패널 */
export function StylePanel({
  style,
  onChange,
}: {
  style: CardStyle;
  onChange: (s: CardStyle) => void;
}) {
  const [presets, setPresets] = useState<Presets>({});
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  // localStorage는 마운트 후에만 읽는다(정적 프리렌더와 맞추기 위해)
  useEffect(() => setPresets(loadPresets()), []);

  const set = <K extends keyof CardStyle>(key: K, v: CardStyle[K]) =>
    onChange({ ...style, [key]: v });

  function updatePresets(next: Presets, ok: string) {
    setPresets(next);
    setNote(savePresets(next) ? ok : "이 브라우저에서는 저장할 수 없어요(비공개 모드 등).");
  }

  function save() {
    const n = name.trim();
    if (!n) return;
    updatePresets({ ...presets, [n]: style }, `"${n}" 저장됨`);
    setName("");
  }

  function remove(n: string) {
    const next = { ...presets };
    delete next[n];
    updatePresets(next, `"${n}" 삭제됨`);
  }

  const autoSize = style.size === 0;

  return (
    <details className="rounded-xl border border-black/10 p-3 dark:border-white/15">
      <summary className="cursor-pointer font-semibold">스타일</summary>

      <div className="mt-3 flex flex-col gap-4">
        <div className="flex flex-col gap-1 text-sm">
          폰트
          <div className="flex flex-wrap gap-2">
            {FONTS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => set("font", f)}
                className={chip(style.font === f)}
              >
                {FONT_LABELS[f]}
              </button>
            ))}
          </div>
          <span className="text-xs opacity-60">일본어·한국어 글자는 항상 Noto Sans JP/KR</span>
        </div>

        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={autoSize}
              onChange={(e) => set("size", e.target.checked ? 0 : 72)}
            />
            글자 크기 자동 (48~96px)
          </label>
          {autoSize ? null : (
            <Slider
              label="글자 크기"
              value={style.size}
              min={RANGES.size[0]}
              max={RANGES.size[1]}
              unit="px"
              onChange={(v) => set("size", v)}
            />
          )}
        </div>

        <Slider
          label="배경 이미지 어둡게"
          value={style.overlay}
          min={RANGES.overlay[0]}
          max={RANGES.overlay[1]}
          unit="%"
          onChange={(v) => set("overlay", v)}
        />
        <Slider
          label="모서리 라운드"
          value={style.radius}
          min={RANGES.radius[0]}
          max={RANGES.radius[1]}
          unit="px"
          onChange={(v) => set("radius", v)}
        />
        <Slider
          label="안전 여백"
          value={style.margin}
          min={RANGES.margin[0]}
          max={RANGES.margin[1]}
          unit="px"
          onChange={(v) => set("margin", v)}
        />

        <div className="flex flex-col gap-1 text-sm">
          워터마크 위치
          <div className="grid grid-cols-4 gap-2">
            {LOGO_POSITIONS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => set("logo", p)}
                className={chip(style.logo === p)}
              >
                {LOGO_LABELS[p]}
              </button>
            ))}
          </div>
        </div>
        <Slider
          label="워터마크 투명도"
          value={style.logoOpacity}
          min={RANGES.logoOpacity[0]}
          max={RANGES.logoOpacity[1]}
          unit="%"
          display={style.logoOpacity === 0 ? "숨김" : undefined}
          onChange={(v) => set("logoOpacity", v)}
        />

        <button
          type="button"
          onClick={() => onChange(DEFAULT_STYLE)}
          className="self-start text-sm underline"
        >
          기본값으로
        </button>

        <div className="flex flex-col gap-2 border-t border-black/10 pt-3 dark:border-white/15">
          <span className="text-sm font-semibold">프리셋</span>
          <div className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={30}
              placeholder="프리셋 이름"
              className={`${field} min-w-0 flex-1`}
            />
            <button
              type="button"
              onClick={save}
              disabled={!name.trim()}
              className="h-10 rounded-full bg-foreground px-4 text-sm font-semibold text-background disabled:opacity-40"
            >
              저장
            </button>
          </div>
          {Object.keys(presets).length ? (
            <ul className="flex flex-col gap-1">
              {Object.entries(presets).map(([n, s]) => (
                <li key={n} className="flex items-center justify-between gap-2 text-sm">
                  <button
                    type="button"
                    onClick={() => onChange(s)}
                    className="min-w-0 flex-1 truncate text-left underline"
                  >
                    {n}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(n)}
                    className="text-xs opacity-60"
                    aria-label={`${n} 삭제`}
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-xs opacity-60">저장된 프리셋 없음</span>
          )}
          {note ? <span className="text-xs opacity-70">{note}</span> : null}
        </div>
      </div>
    </details>
  );
}
