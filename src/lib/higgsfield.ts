// Higgsfield 배경 (SPEC 5.4)
// Higgsfield MCP는 작업 세션의 도구라 앱이 런타임에 호출할 수 없다.
// 생성은 앱 밖에서 FREE_ONLY 파라미터로만 하고, 결과 URL을 data/bg-cache.json에 넣는다.
// 앱은 그 캐시를 읽어 배경을 고르고, 없으면 그라데이션으로 폴백한다.

import cacheFile from "../../data/bg-cache.json";

/** 무료 생성 전용. 크레딧으로 넘어가지 않고, 변형 없이 1장만. */
export const FREE_ONLY = {
  use_free_gens: true,
  max_credits: 0,
  count: 1,
} as const;

export const BG_ASPECT_RATIO = "4:5";

const COMMON = "no text, no letters, no people, minimal, 4:5";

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

const TAG_ALIASES: Record<BgGroup, string[]> = {
  motivation: ["motivacion", "motivation", "exito", "success", "やる気", "前向き", "동기부여", "성공"],
  music: ["musica", "music", "cancion", "song", "lyric", "音楽", "歌", "음악", "노래"],
  love: ["amor", "love", "corazon", "heart", "恋", "愛", "사랑", "연애"],
  calm: ["calma", "calm", "paz", "peace", "癒し", "위로", "힐링"],
};

function normalize(s: string): string {
  return s.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function groupForTag(tag: string | null | undefined): BgGroup {
  const t = normalize(tag ?? "");
  if (!t) return "calm";
  for (const g of BG_GROUPS) {
    if (TAG_ALIASES[g].some((a) => normalize(a) === t)) return g;
  }
  return "calm";
}

export type BgPrompt = { id: string; group: BgGroup; prompt: string };

export function allPrompts(): BgPrompt[] {
  return BG_GROUPS.flatMap((group) =>
    BG_PROMPTS[group].map((p, i) => ({
      id: `${group}-${i + 1}`,
      group,
      prompt: `${p}, ${COMMON}`,
    })),
  );
}

/** MCP generate_image에 그대로 넘길 파라미터 (생성은 앱 밖에서) */
export function generateParams(promptId: string, model = "gpt_image_2_5") {
  const p = allPrompts().find((x) => x.id === promptId);
  if (!p) throw new Error(`unknown prompt id: ${promptId}`);
  return { model, prompt: p.prompt, aspect_ratio: BG_ASPECT_RATIO, ...FREE_ONLY };
}

export type BgCacheItem = { id: string; url: string; createdAt?: string };

/** 외부 http(s) 주소 또는 저장소 파일 /bg/xxx.jpg|png (public/bg) */
export const LOCAL_BG = /^\/bg\/[\w-]+\.(jpe?g|png)$/;

function isBgUrl(url: unknown): url is string {
  return typeof url === "string" && (/^https?:\/\//.test(url) || LOCAL_BG.test(url));
}

export type Background = BgCacheItem & { group: BgGroup; source: "repo" | "upload" };

export function groupForId(id: string): BgGroup | null {
  return allPrompts().find((p) => p.id === id)?.group ?? null;
}

/** 저장소 캐시(bg-cache.json) 검증: 알려진 프롬프트 id, http(s)·/bg/ URL, id당 첫 항목만 */
export function cachedBackgrounds(): Background[] {
  const known = new Map(allPrompts().map((p) => [p.id, p.group]));
  const seen = new Set<string>();
  const items = (cacheFile as { items?: BgCacheItem[] }).items ?? [];
  const out: Background[] = [];
  for (const it of items) {
    const group = known.get(it?.id);
    if (!group || seen.has(it.id) || !isBgUrl(it.url)) continue;
    seen.add(it.id);
    out.push({ ...it, group, source: "repo" });
  }
  return out;
}

/** FNV-1a: 같은 문구는 항상 같은 배경 */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * 태그 그룹 → 없으면 전체 배경 → 없으면 null(그라데이션).
 * avoid = 피할 배경 id(직전 게시물과 겹치지 않게, AUTOMATION.md 작업 5). 다 피하면 남는 게 없을 때만 무시.
 */
export function pickBackgroundItem(
  all: Background[],
  tag: string | null | undefined,
  key: string,
  avoid: readonly string[] = [],
): Background | null {
  if (all.length === 0) return null;
  const group = groupForTag(tag);
  const fresh = all.filter((b) => !avoid.includes(b.id));
  for (const list of [fresh, all]) {
    const pool = list.filter((b) => b.group === group);
    const from = pool.length ? pool : list;
    if (from.length) return from[hash(key) % from.length];
  }
  return null;
}

export function pickBackground(
  all: Background[],
  tag: string | null | undefined,
  key: string,
): string | null {
  return pickBackgroundItem(all, tag, key)?.url ?? null;
}
