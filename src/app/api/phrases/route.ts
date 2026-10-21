import { readFile } from "node:fs/promises";
import path from "node:path";

/** 샘플 문구 CSV (SPEC 5.5 입력: 샘플 불러오기) */
export async function GET() {
  const csv = await readFile(path.join(process.cwd(), "data", "phrases.csv"), "utf8");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Cache-Control": "no-store" },
  });
}
