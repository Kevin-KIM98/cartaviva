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

/** 1~5번 = 고정 프롬프트(추상 배경, 수동 생성·업로드). 6번부터 = 실사풍 칸 */
export const MANUAL_SLOTS = 5;

/**
 * 글자가 비치기 쉬운 사물(손편지·펼친 책)은 빈 봉투·덮인 책으로, 로고가 찍히기 쉬운 운동화·헤드폰·레코드 라벨은 무지로 바꿨다(2026-10-25).
 * 6번부터 = 실사 사진풍 (SPEC 5.10 ②). 실제 장소·사물 사진처럼 보이게, 글자 들어갈 여백을 둔다.
 * 칸 n(≥6)은 PHOTO_PROMPTS[(n-6)%5] + PHOTO_VARIANTS[floor((n-6)/5)%길이]
 */
export const PHOTO_PROMPTS: Record<BgGroup, string[]> = {
  motivation: [
    "real photograph of an empty mountain road at sunrise, warm golden light, mist in the valley",
    "real photograph of a city rooftop at dawn, soft orange sky, distant skyline silhouettes",
    "real photograph of plain unbranded running shoes on a wet track at early morning, low angle, soft light",
    "real photograph of a lone tree on a hill against a clear morning sky",
    "real photograph of ocean waves at sunrise on a quiet Mexican beach, wet sand reflections",
  ],
  music: [
    "real photograph of an acoustic guitar leaning by a window in warm afternoon light",
    "real photograph of a vinyl record with a plain blank center label spinning on an old turntable, warm lamp light",
    "real photograph of an empty small stage with warm string lights before a concert",
    "real photograph of plain unbranded headphones on a wooden table next to a cup of coffee, soft daylight",
    "real photograph of a street musician's open guitar case on a cobblestone street at dusk, blurred background",
  ],
  love: [
    "real photograph of two coffee cups on a café table by a rainy window, warm tones",
    "real photograph of a bouquet of wildflowers on a linen tablecloth, soft window light",
    "real photograph of a colorful street in Oaxaca with bougainvillea on the walls, golden hour",
    "real photograph of a sealed blank envelope with a wax seal and dried roses on a wooden desk, warm light",
    "real photograph of city lights reflected on a wet street at night, warm red and amber bokeh",
  ],
  calm: [
    "real photograph of a misty forest path in the early morning, soft diffused light",
    "real photograph of a still lake at dusk reflecting a pastel sky, wooden pier",
    "real photograph of white curtains moving by an open window, soft morning light",
    "real photograph of a cup of tea and a closed book with a plain blank cover on a bed, overcast daylight",
    "real photograph of gentle sea waves at blue hour, long exposure, calm horizon",
  ],
};

export const PHOTO_VARIANTS = [
  "shot on 35mm film, natural grain, true-to-life colors",
  "smartphone photo, natural daylight, slightly muted colors",
  "golden hour backlight, gentle lens flare",
  "overcast soft light, calm muted palette",
  "shallow depth of field, soft bokeh background",
  "wide shot with lots of empty sky for text",
  "blue hour, cool calm tones",
  "late afternoon warm light, long soft shadows",
] as const;

const PHOTO_COMMON = "photorealistic, authentic real photo, no text, no letters, no people, no faces, no logos, no watermark, 4:5";

/** 자동 생성 칸 최대 번호(그룹당) */
export const MAX_SLOT = MANUAL_SLOTS + PHOTO_VARIANTS.length * 5;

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
  if (n <= MANUAL_SLOTS) return `${BG_PROMPTS[group][n - 1]}, ${COMMON}`;
  const list = PHOTO_PROMPTS[group];
  const k = n - MANUAL_SLOTS - 1;
  const v = PHOTO_VARIANTS[Math.floor(k / list.length) % PHOTO_VARIANTS.length];
  return `${list[k % list.length]}, ${v}, ${PHOTO_COMMON}`;
}

/** 칸 id의 프롬프트. 모르는 id면 null */
export function promptForId(id: string): string | null {
  const g = groupOfId(id);
  return g ? autoPromptFor(g, Number(id.split("-")[1])) : null;
}
