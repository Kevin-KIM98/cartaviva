import type { Phrase } from "@/lib/csv";
import type { Lang } from "@/lib/i18n";

const CTA: Record<Lang, string> = {
  es: "Guárdala y compártela con quien la necesite hoy 💛 Síguenos en @cartaviva.es",
  en: "Save it and share it with someone who needs it today 💛 Follow @cartaviva.es",
  ja: "保存して、今日これが必要な人にシェアしてね 💛 フォローは @cartaviva.es",
  ko: "저장하고 오늘 이 말이 필요한 사람에게 공유해 주세요 💛 팔로우 @cartaviva.es",
};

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

/** tag 열 + 언어별 고정 태그, 중복 제거 후 10개 */
export function hashtags(p: Phrase): string[] {
  const all = [...p.tag.split(/[\s,;|]+/), ...BASE_TAGS[p.lang]]
    .map(toHashtag)
    .filter(Boolean);
  return Array.from(new Set(all)).slice(0, 10).map((t) => `#${t}`);
}

export function buildCaption(p: Phrase): string {
  return [
    p.text,
    p.author ? `— ${p.author}` : "",
    "",
    CTA[p.lang],
    "",
    AI_LABEL[p.lang],
    "",
    hashtags(p).join(" "),
  ]
    .filter((line, i, a) => !(line === "" && a[i - 1] === ""))
    .join("\n")
    .trim() + "\n";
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
