import { readFile } from "node:fs/promises";
import path from "node:path";
import { zipSync, strToU8, type Zippable } from "fflate";
import { buildCaption, fileBase } from "@/lib/caption";
import { parsePhrases, type Phrase } from "@/lib/csv";
import { renderQuote } from "@/lib/render";

export const maxDuration = 60;

const CONCURRENCY = 5; // SPEC 5.5 서버 렌더 병렬 5
const MAX_ROWS = 200;

async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

async function buildZip(csv: string): Promise<Response> {
  const phrases = parsePhrases(csv);
  if (phrases.length === 0) {
    return Response.json({ error: "CSV에 text가 있는 행이 없습니다." }, { status: 400 });
  }
  if (phrases.length > MAX_ROWS) {
    return Response.json({ error: `한 번에 최대 ${MAX_ROWS}행까지 처리합니다.` }, { status: 413 });
  }

  // 같은 파일명은 _2, _3 접미사
  const seen = new Map<string, number>();
  const named = phrases.map((p) => {
    const base = fileBase(p);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { p, name: n === 1 ? base : `${base}_${n}` };
  });

  const pngs = await mapLimit(named, CONCURRENCY, async ({ p }: { p: Phrase }) => {
    const res = await renderQuote(p);
    return new Uint8Array(await res.arrayBuffer());
  });

  // PNG는 이미 압축돼 있어 저장만(level 0), TXT는 압축
  const files: Zippable = {};
  named.forEach(({ p, name }, i) => {
    files[`${name}.png`] = [pngs[i], { level: 0 }];
    files[`${name}.txt`] = strToU8(buildCaption(p));
  });
  const zip = zipSync(files, { level: 6 });

  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(new Blob([zip as BlobPart], { type: "application/zip" }), {
    headers: {
      "Content-Disposition": `attachment; filename="cartaviva_${stamp}.zip"`,
      "Cache-Control": "no-store",
      "X-Card-Count": String(named.length),
    },
  });
}

/** data/phrases.csv 전체 */
export async function GET() {
  const csv = await readFile(path.join(process.cwd(), "data", "phrases.csv"), "utf8");
  return buildZip(csv);
}

/** 요청 본문 CSV */
export async function POST(req: Request) {
  return buildZip(await req.text());
}
