// Google Fonts에서 카드에 쓰인 글자만 서브셋으로 받아 next/og에 넘긴다.
// (CJK 전체 폰트는 수 MB라 번들에 넣지 않는다.)

export type Lang = "es" | "en" | "ja" | "ko";

type FontWeight = 400 | 700;

export type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: FontWeight;
  style: "normal";
};

const FAMILIES = ["Noto Sans", "Noto Sans JP", "Noto Sans KR"] as const;

const cache = new Map<string, Promise<ArrayBuffer | null>>();

async function fetchSubset(
  family: string,
  weight: FontWeight,
  text: string,
): Promise<ArrayBuffer | null> {
  const url =
    `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}` +
    `&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!src) return null;
  const res = await fetch(src[1]);
  if (!res.ok) return null;
  return res.arrayBuffer();
}

function loadSubset(family: string, weight: FontWeight, text: string) {
  const key = `${family}|${weight}|${text}`;
  let p = cache.get(key);
  if (!p) {
    p = fetchSubset(family, weight, text).catch(() => null);
    cache.set(key, p);
    if (cache.size > 200) cache.delete(cache.keys().next().value!);
  }
  return p;
}

/** lang에 맞는 패밀리 우선순위 (한자 자형이 JP/KR에서 다르다) */
export function fontStack(lang: Lang): string[] {
  if (lang === "ja") return ["Noto Sans", "Noto Sans JP", "Noto Sans KR"];
  if (lang === "ko") return ["Noto Sans", "Noto Sans KR", "Noto Sans JP"];
  return [...FAMILIES];
}

export async function loadFonts(
  texts: Partial<Record<FontWeight, string>>,
): Promise<OgFont[]> {
  const jobs: Promise<OgFont | null>[] = [];
  for (const [w, text] of Object.entries(texts)) {
    if (!text) continue;
    const weight = Number(w) as FontWeight;
    // 같은 글자는 한 번만 요청
    const uniq = Array.from(new Set(Array.from(text))).join("");
    for (const name of FAMILIES) {
      jobs.push(
        loadSubset(name, weight, uniq).then((data) =>
          data ? { name, data, weight, style: "normal" as const } : null,
        ),
      );
    }
  }
  return (await Promise.all(jobs)).filter((f): f is OgFont => f !== null);
}
