import type { Phrase } from "./csv.ts";
import type { Lang } from "./i18n.ts";

const CTA: Record<Lang, string> = {
  es: "Guárdala y compártela con quien la necesite hoy 💛 Síguenos en @cartaviva_frases",
  en: "Save it and share it with someone who needs it today 💛 Follow @cartaviva_frases",
  ja: "保存して、今日これが必要な人にシェアしてね 💛 フォローは @cartaviva_frases",
  ko: "저장하고 오늘 이 말이 필요한 사람에게 공유해 주세요 💛 팔로우 @cartaviva_frases",
};

// 캐러셀은 넘겨 보고 저장하게 (SPEC 5.14)
const CTA_CAROUSEL: Partial<Record<Lang, string>> = {
  es: "Desliza, guarda la que más te llegue y compártela con quien la necesite 💛 Síguenos en @cartaviva_frases",
  en: "Swipe, save your favorite and share it with someone who needs it 💛 Follow @cartaviva_frases",
};

// 댓글·태그를 부르는 한 줄 (스페인어만, SPEC 5.14)
const QUESTION = {
  single: "¿A quién se la dedicarías? Etiquétala 👇",
  carousel: "¿Cuál es la tuya? Cuéntanos en comentarios 👇",
} as const;

// SPEC 5.6 AI 라벨
const AI_LABEL: Record<Lang, string> = {
  es: "Imagen generada con IA",
  en: "Image generated with AI",
  ja: "AIで生成された画像",
  ko: "AI로 생성된 이미지",
};

const BASE_TAGS: Record<Lang, string[]> = {
  es: ["frases", "frasesdelavida", "frasesbonitas", "reflexiones", "motivacion", "inspiracion", "pensamientos", "frasesquesuenan", "cartaviva", "musica", "amor"],
  en: ["quotes", "dailyquotes", "quoteoftheday", "motivation", "inspiration", "mindset", "selflove", "wordsthatsound", "cartaviva", "music", "positivevibes"],
  ja: ["名言", "言葉", "心に響く言葉", "今日の言葉", "前向き", "モチベーション", "名言集", "響く言葉", "cartaviva", "音楽", "日々"],
  ko: ["명언", "좋은글", "오늘의문장", "글귀", "동기부여", "위로", "감성글", "명언스타그램", "cartaviva", "음악", "힐링"],
};

function toHashtag(s: string): string {
  return s.toLowerCase().replace(/[^\p{L}\p{N}_]/gu, "");
}

export type CaptionOptions = {
  /** 해시태그 개수. ZIP 캡션은 10, API 게시용은 5 (AUTOMATION.md 작업 2) */
  maxTags?: number;
  /** AI 배경이면 AI 라벨 줄. 직접 찍은 사진 배경이면 false (SPEC 5.10) */
  ai?: boolean;
  /** 게시 형식. 캐러셀이면 넘겨 보기 CTA (SPEC 5.14). 없으면 기존 ZIP 캡션 그대로 */
  kind?: "single" | "carousel";
};

/** 캡션의 AI 라벨 줄을 알아보는 문구(게시 스크립트가 사진 배경일 때 지운다) */
export const AI_LABEL_TEXTS = Object.values(AI_LABEL);

export const ZIP_MAX_TAGS = 10;
export const API_MAX_TAGS = 5;

/** 두 언어 고정 태그를 번갈아 (SPEC 5.9) */
function interleave(a: string[], b: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) out.push(a[i]);
    if (b[i]) out.push(b[i]);
  }
  return out;
}

/** tag 열 + 언어별 고정 태그(보조 언어가 있으면 번갈아), 중복 제거 후 maxTags개(기본 10) */
export function hashtags(
  p: Pick<Phrase, "tag" | "lang" | "subLang">,
  { maxTags = ZIP_MAX_TAGS }: CaptionOptions = {},
): string[] {
  // API 게시(5개 이하, 스페인어): 주제 + 중간 크기 스페인어 2개 + 영어 1개(보조가 영어일 때) + 시리즈 태그 (SPEC 5.14)
  if (maxTags <= 5 && p.lang === "es") {
    const curated = [...p.tag.split(/[\s,;|]+/), "frases", "reflexiones", p.subLang === "en" ? "quotes" : "frasesbonitas", "frasesquesuenan"];
    return Array.from(new Set(curated.map(toHashtag).filter(Boolean))).slice(0, maxTags).map((t) => `#${t}`);
  }
  const base = p.subLang && p.subLang !== p.lang ? interleave(BASE_TAGS[p.lang], BASE_TAGS[p.subLang]) : BASE_TAGS[p.lang];
  const all = [...p.tag.split(/[\s,;|]+/), ...base]
    .map(toHashtag)
    .filter(Boolean);
  return Array.from(new Set(all)).slice(0, maxTags).map((t) => `#${t}`);
}

/**
 * 해시태그를 뺀 본문. 발행 대장의 caption 칸.
 * 문구(+영어·한국어 보조, 작가) / CTA(+영어 CTA) / AI 라벨 — 묶음 사이에 빈 줄 (SPEC 5.9)
 */
export function captionBody(p: Phrase, { ai = true, kind }: CaptionOptions = {}): string {
  const sub = p.sub && p.subLang && p.subLang !== p.lang ? p.subLang : null;
  const cta = (l: Lang) => (kind === "carousel" ? (CTA_CAROUSEL[l] ?? CTA[l]) : CTA[l]);
  const blocks = [
    // 한국어(보조 2)는 문구만 싣고 CTA·AI 라벨은 ES·EN만
    // 작가가 브랜드명이면 줄을 뺀다(CTA에 핸들이 있음, SPEC 5.18)
    [p.text, sub ? p.sub : "", p.sub2 ?? "", p.author && !/^cartaviva$/i.test(p.author) ? `— ${p.author}` : ""],
    // 자동 게시(kind 있음)만 댓글·태그 유도 한 줄
    [kind && p.lang === "es" ? QUESTION[kind] : "", cta(p.lang), sub ? cta(sub) : ""],
    [ai ? [AI_LABEL[p.lang], ...(sub ? [AI_LABEL[sub]] : [])].join(" · ") : ""],
  ];
  return blocks
    .map((lines) => lines.filter(Boolean).join("\n"))
    .filter(Boolean)
    .join("\n\n");
}

export function buildCaption(p: Phrase, opts: CaptionOptions = {}): string {
  return `${captionBody(p, opts)}\n\n${hashtags(p, opts).join(" ")}`.trim() + "\n";
}

/** SPEC 5.5 series 슬러그 */
export function slug(s: string): string {
  const out = s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return out || "cartaviva";
}

export function fileBase(p: Phrase): string {
  return `${slug(p.series)}_${p.lang}_${slug(p.id)}`;
}
