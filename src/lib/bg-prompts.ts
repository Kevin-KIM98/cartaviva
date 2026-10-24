// 배경 프롬프트 (SPEC 5.4). 앱(higgsfield.ts)과 scripts/bg(Gemini 주간 자동 생성)가 같이 쓴다.
// scripts가 Node 타입 제거 실행으로 읽으므로 import 없이 둔다.

export const COMMON = "no text, no letters, no people, minimal, 4:5";

export const BG_GROUPS = ["motivation", "music", "love", "calm"] as const;
export type BgGroup = (typeof BG_GROUPS)[number];

/** 그룹별 고정 프롬프트 5개. id = `${group}-${n}` */
export const BG_PROMPTS: Record<BgGroup, string[]> = {
  motivation: [
    "soft abstract gradient, warm latin sunset tones, bokeh",
    "first light of dawn over distant hills, soft haze, warm orange and violet",
    "empty open road vanishing into golden hour light, shallow depth of field, dreamy",
    "abstract upward light rays through deep indigo, subtle grain",
    "calm ocean horizon at sunrise, pastel coral sky, long exposure",
  ],
  music: [
    "abstract sound waves of soft neon light, deep purple background, bokeh",
    "close-up of vinyl record grooves in warm moody light, blurred",
    "blurred stage lights at night concert, magenta and amber bokeh",
    "soft focus acoustic guitar strings in warm candle light, dark background",
    "abstract flowing silk in dark plum and gold, like music in motion",
  ],
  love: [
    "soft rose petals floating in warm haze, blush and burgundy tones, bokeh",
    "two candle flames blurred in a dark room, warm intimate glow",
    "abstract pink and crimson watercolor bloom on dark paper texture",
    "evening city lights blurred through a rainy window, warm red tones",
    "dried flowers in soft window light, muted terracotta palette",
  ],
  calm: [
    "misty forest at blue hour, soft fog, muted teal tones",
    "still lake reflecting a lavender twilight sky, minimal",
    "abstract soft gradient of deep navy into dusty rose, film grain",
    "moonlight on gentle sea waves, silver and indigo, long exposure",
    "sheer curtain moving in soft night breeze, dark blue tones",
  ],
};

/** 1~5번 = 고정 프롬프트(수동 생성·업로드). 6번부터 = 자동 생성 칸 */
export const MANUAL_SLOTS = 5;

/** 자동 생성 칸 변주. 칸 n(≥6)은 고정 프롬프트 (n-1)%5 + 변주 floor((n-6)/5)%길이 */
export const AUTO_VARIANTS = [
  "in cool morning light, crisp air",
  "with soft film grain, muted tones",
  "in warm golden light, gentle glow",
  "macro detail, shallow depth of field",
  "wide minimal composition, lots of negative space",
  "with soft pastel tones, airy",
  "deep night tones with subtle highlights",
  "painterly texture, impressionist feel",
] as const;

/** 자동 생성 칸 최대 번호(그룹당) */
export const MAX_SLOT = 5 + AUTO_VARIANTS.length * 5;

const ID_RE = /^([a-z]+)-(\d{1,3})$/;

/** id = `${group}-${n}` (1 ≤ n ≤ MAX_SLOT) → 그룹. 아니면 null */
export function groupOfId(id: string): BgGroup | null {
  const m = ID_RE.exec(id);
  if (!m) return null;
  const n = Number(m[2]);
  const g = m[1] as BgGroup;
  return BG_GROUPS.includes(g) && n >= 1 && n <= MAX_SLOT ? g : null;
}

export function autoPromptFor(group: BgGroup, n: number): string {
  const base = BG_PROMPTS[group][(n - 1) % BG_PROMPTS[group].length];
  if (n <= MANUAL_SLOTS) return `${base}, ${COMMON}`;
  const v = AUTO_VARIANTS[Math.floor((n - MANUAL_SLOTS - 1) / BG_PROMPTS[group].length) % AUTO_VARIANTS.length];
  return `${base}, ${v}, ${COMMON}`;
}

/** 칸 id의 프롬프트. 모르는 id면 null */
export function promptForId(id: string): string | null {
  const g = groupOfId(id);
  return g ? autoPromptFor(g, Number(id.split("-")[1])) : null;
}
