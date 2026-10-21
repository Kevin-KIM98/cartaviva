// 브라우저 배치 (SPEC 5.5 방식 A): /api/card를 동시 5개씩 요청해 ZIP으로 묶는다.
// 카드 1장 = 서버 요청 1번이라 함수 제한 시간에 걸리지 않는다.

import { zipSync, strToU8, type Zippable } from "fflate";
import { buildCaption, fileBase } from "@/lib/caption";
import type { Phrase } from "@/lib/csv";
import type { Lang } from "@/lib/i18n";
import { DEFAULT_STYLE, setStyleParams, type CardStyle } from "@/lib/style";

const CONCURRENCY = 5;
export const MAX_ROWS = 200;

export type CardInput = { text: string; author?: string; lang: Lang; tag?: string };

export function cardUrl(
  { text, author, lang, tag }: CardInput,
  style: CardStyle = DEFAULT_STYLE,
  bgVersion = "",
): string {
  const q = new URLSearchParams({ text, lang });
  if (author) q.set("author", author);
  if (tag) q.set("tag", tag);
  setStyleParams(q, style);
  // 배경 목록이 바뀌면 다른 URL → CDN에 캐시된 이전 카드를 받지 않는다 (SPEC 5.4)
  if (bgVersion) q.set("bgv", bgVersion);
  return `/api/card?${q.toString()}`;
}

export type BatchItem = { phrase: Phrase; name: string };

/** 파일명 결정. 겹치면 _2, _3 접미사 */
export function planBatch(phrases: Phrase[]): BatchItem[] {
  const seen = new Map<string, number>();
  return phrases.map((phrase) => {
    const base = fileBase(phrase);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { phrase, name: n === 1 ? base : `${base}_${n}` };
  });
}

async function fetchCard(
  p: Phrase,
  style: CardStyle,
  bgVersion: string,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  const url = cardUrl(p, style, bgVersion);
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return new Uint8Array(await res.arrayBuffer());
    } catch (err) {
      // 실패 시 1번만 재시도 (중단은 재시도하지 않음)
      if (attempt >= 1 || signal?.aborted) throw err;
    }
  }
}

export type BatchResult = {
  zip: Blob;
  done: number;
  failed: BatchItem[];
};

export async function runBatch(
  items: BatchItem[],
  style: CardStyle,
  bgVersion: string,
  onProgress?: (finished: number, total: number) => void,
  signal?: AbortSignal,
): Promise<BatchResult> {
  const pngs = new Array<Uint8Array | null>(items.length).fill(null);
  let next = 0;
  let finished = 0;

  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      try {
        pngs[i] = await fetchCard(items[i].phrase, style, bgVersion, signal);
      } catch {
        if (signal?.aborted) throw new DOMException("중단됨", "AbortError");
      }
      onProgress?.(++finished, items.length);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, items.length) }, worker),
  );

  // PNG는 이미 압축돼 있어 저장만(level 0), TXT는 압축
  const files: Zippable = {};
  const failed: BatchItem[] = [];
  items.forEach((item, i) => {
    const png = pngs[i];
    if (!png) {
      failed.push(item);
      return;
    }
    files[`${item.name}.png`] = [png, { level: 0 }];
    files[`${item.name}.txt`] = strToU8(buildCaption(item.phrase));
  });
  const zip = zipSync(files, { level: 6 });

  return {
    zip: new Blob([zip as BlobPart], { type: "application/zip" }),
    done: items.length - failed.length,
    failed,
  };
}

export function saveBlob(blob: Blob, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
