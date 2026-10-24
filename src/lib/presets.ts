// 스타일 프리셋 (SPEC 5.3). localStorage가 막혀 있어도(사파리 비공개 모드 등) 앱은 동작해야 한다.

import { DEFAULT_STYLE, normalizeStyle, STYLE_PRESETS, type CardStyle, type StyleMode } from "@/lib/style";

const LAST_KEY = "cartaviva.style";
const PRESETS_KEY = "cartaviva.presets";
const MODE_KEY = "cartaviva.styleMode";

function read(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadLastStyle(): CardStyle {
  const v = read(LAST_KEY);
  return v && typeof v === "object" ? normalizeStyle(v) : DEFAULT_STYLE;
}

export function saveLastStyle(style: CardStyle) {
  write(LAST_KEY, style);
}

export type Presets = Record<string, CardStyle>;

export function loadPresets(): Presets {
  const v = read(PRESETS_KEY);
  if (!v || typeof v !== "object") return {};
  const out: Presets = {};
  for (const [name, style] of Object.entries(v)) {
    if (style && typeof style === "object") out[name] = normalizeStyle(style);
  }
  return out;
}

export function savePresets(presets: Presets): boolean {
  return write(PRESETS_KEY, presets);
}

/** 스타일 모드(자동 추천·프리셋·직접). 기본 자동 (SPEC 5.17) */
export function loadStyleMode(): StyleMode {
  const v = read(MODE_KEY);
  return v === "custom" || v === "auto" || (typeof v === "string" && v in STYLE_PRESETS) ? (v as StyleMode) : "auto";
}

export function saveStyleMode(mode: StyleMode) {
  write(MODE_KEY, mode);
}
