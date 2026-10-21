export const LANGS = ["es", "en", "ja", "ko"] as const;

export type Lang = (typeof LANGS)[number];

/** 미지정·알 수 없는 값은 SPEC 5.1에 따라 es */
export function normalizeLang(value: string | null | undefined): Lang {
  const v = (value ?? "").trim().toLowerCase();
  return (LANGS as readonly string[]).includes(v) ? (v as Lang) : "es";
}
