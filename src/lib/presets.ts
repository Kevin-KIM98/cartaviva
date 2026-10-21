// 스타일 프리셋 (SPEC 5.3). localStorage가 막혀 있어도(사파리 비공개 모드 등) 앱은 동작해야 한다.

import { DEFAULT_STYLE, normalizeStyle, type CardStyle } from "@/lib/style";

const LAST_KEY = "cartaviva.style";
const PRESETS_KEY = "cartaviva.presets";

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
