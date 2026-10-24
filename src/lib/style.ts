// 스타일 패널 파라미터 (SPEC 5.3). 서버(쿼리 파싱)와 브라우저(쿼리 생성)가 같이 쓴다.

export const FONTS = ["noto", "inter", "playfair"] as const;
export type FontKey = (typeof FONTS)[number];

export const FONT_LABELS: Record<FontKey, string> = {
  noto: "Noto Sans",
  inter: "Inter",
  playfair: "Playfair Display",
};

/** Google Fonts 패밀리 이름 */
export const FONT_FAMILY: Record<FontKey, string> = {
  noto: "Noto Sans",
  inter: "Inter",
  playfair: "Playfair Display",
};

export const LOGO_POSITIONS = ["tl", "tr", "bl", "br"] as const;
export type LogoPosition = (typeof LOGO_POSITIONS)[number];

export type CardStyle = {
  font: FontKey;
  /** 0 = 자동(48~96) */
  size: number;
  /** 배경 이미지 위 검정 오버레이 % */
  overlay: number;
  radius: number;
  margin: number;
  logo: LogoPosition;
  logoOpacity: number;
};

export const DEFAULT_STYLE: CardStyle = {
  font: "noto",
  size: 0,
  overlay: 45,
  radius: 0,
  margin: 96,
  logo: "br",
  logoOpacity: 45,
};

export const RANGES = {
  size: [48, 96],
  overlay: [0, 80],
  radius: [0, 120],
  margin: [48, 160],
  logoOpacity: [0, 100],
} as const;

type NumKey = keyof typeof RANGES;

function clampNum(key: NumKey, raw: unknown): number {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n)) return DEFAULT_STYLE[key];
  // size 0은 자동
  if (key === "size" && n === 0) return 0;
  const [min, max] = RANGES[key];
  return Math.min(max, Math.max(min, n));
}

function oneOf<T extends string>(list: readonly T[], v: unknown, fallback: T): T {
  return list.includes(v as T) ? (v as T) : fallback;
}

/** 저장된 값·쿼리 등 신뢰할 수 없는 입력을 안전한 스타일로 */
export function normalizeStyle(input: Partial<Record<keyof CardStyle, unknown>>): CardStyle {
  const s: CardStyle = { ...DEFAULT_STYLE };
  if (input.font != null) s.font = oneOf(FONTS, input.font, DEFAULT_STYLE.font);
  if (input.logo != null) s.logo = oneOf(LOGO_POSITIONS, input.logo, DEFAULT_STYLE.logo);
  for (const key of Object.keys(RANGES) as NumKey[]) {
    if (input[key] != null && input[key] !== "") s[key] = clampNum(key, input[key]);
  }
  return s;
}

export function styleFromParams(params: URLSearchParams): CardStyle {
  const raw: Partial<Record<keyof CardStyle, unknown>> = {};
  for (const key of Object.keys(DEFAULT_STYLE) as (keyof CardStyle)[]) {
    const v = params.get(key);
    if (v !== null) raw[key] = v;
  }
  return normalizeStyle(raw);
}

/** 기본값과 다른 항목만 쿼리에 넣는다(URL을 짧게, CDN 캐시 공유) */
export function setStyleParams(q: URLSearchParams, style: CardStyle) {
  for (const key of Object.keys(DEFAULT_STYLE) as (keyof CardStyle)[]) {
    if (style[key] !== DEFAULT_STYLE[key]) q.set(key, String(style[key]));
  }
}

/**
 * 자동 게시용 이름 붙은 스타일 (AUTOMATION.md 작업 1·5). 발행 대장 style 칸 = 이 키.
 * 화면의 프리셋(localStorage)과는 별개. 캐러셀은 전 장 같은 프리셋.
 */
export const STYLE_PRESETS = {
  "preset-classic": {},
  "preset-sunset": { font: "playfair", overlay: 40 },
  "preset-bold": { font: "inter", overlay: 55, margin: 120 },
  "preset-soft": { font: "noto", overlay: 35, margin: 128, logoOpacity: 35 },
  "preset-night": { font: "playfair", overlay: 60, logo: "bl" },
} as const satisfies Record<string, Partial<CardStyle>>;

export type StylePresetKey = keyof typeof STYLE_PRESETS;

/** 모르는 이름은 기본 스타일 */
export function stylePreset(name: string | null | undefined): CardStyle {
  const p = (STYLE_PRESETS as Record<string, Partial<CardStyle>>)[name ?? ""];
  return normalizeStyle(p ?? {});
}

/** 프리셋 이름(화면 표시) */
export const STYLE_PRESET_LABELS: Record<StylePresetKey, { name: string; desc: string }> = {
  "preset-sunset": { name: "감성 세리프", desc: "에디토리얼 세리프 · 사랑·위로 문구" },
  "preset-bold": { name: "모던 산세리프", desc: "굵은 산세리프 · 동기부여 짧은 문구" },
  "preset-night": { name: "나이트", desc: "진한 배경 · 음악·밤 감성" },
  "preset-soft": { name: "여백 넉넉", desc: "넓은 여백 · 긴 문구 가독성" },
  "preset-classic": { name: "클래식", desc: "기본값" },
};

export type StyleMode = "auto" | StylePresetKey | "custom";

// 태그·문구로 주제 짐작 (higgsfield.ts 의 그룹 매핑과 같은 갈래, scripts 공용이라 여기 따로 둔다)
const TOPIC = {
  love: /amor|love|coraz[oó]n|heart|beso|사랑|연애|愛|恋/i,
  calm: /calma|calm|paz|peace|respira|descans|위로|힐링|癒/i,
  music: /m[uú]sica|music|canci[oó]n|song|melod|lyric|음악|노래|音楽|歌/i,
};

/**
 * 자동 추천 스타일 (SPEC 5.17). 2025~26 텍스트 카드 흐름:
 * 긴 문구는 여백 넓은 산세리프(가독성), 사랑·위로는 에디토리얼 세리프, 음악·밤은 진한 배경 세리프,
 * 그 밖(동기부여 등)은 굵은 산세리프.
 */
export function autoPresetKey(text: string, tag = "", sub = ""): StylePresetKey {
  const len = [...text].length + [...sub].length / 2;
  if (len > 110) return "preset-soft";
  const hay = `${tag} ${text}`;
  if (TOPIC.love.test(hay) || TOPIC.calm.test(hay)) return "preset-sunset";
  if (TOPIC.music.test(hay)) return "preset-night";
  return "preset-bold";
}

/** 모드에 따른 실제 스타일. custom 이면 직접 고친 스타일 */
export function resolveStyle(mode: StyleMode, custom: CardStyle, text: string, tag = "", sub = ""): CardStyle {
  if (mode === "custom") return custom;
  return stylePreset(mode === "auto" ? autoPresetKey(text, tag, sub) : mode);
}
