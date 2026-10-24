"use client";

import { useState } from "react";
import { GROUP_LABEL, type BgInfo, type BgPrompt } from "@/app/bg-panel";

const SOURCE_LABEL = { repo: "완료 · 저장소", upload: "완료 · 업로드" } as const;

/**
 * SPEC 5.4 앱에서 프롬프트 보기. 내용은 /api/bg(= higgsfield.ts)에서 받아
 * 코드의 프롬프트를 고쳐 배포하면 여기도 자동으로 최신이 된다.
 */
export function PromptsPanel({ info }: { info: BgInfo | null }) {
  const [note, setNote] = useState("");
  const [onlyMissing, setOnlyMissing] = useState(false);

  if (!info) return null;

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNote(`${label} 복사했어요.`);
    } catch {
      setNote("복사하지 못했어요. 글자를 길게 눌러 직접 복사해 주세요.");
    }
  }

  const prompts = onlyMissing ? info.prompts.filter((p) => !p.source) : info.prompts;
  const groups = [...new Set(info.prompts.map((p) => p.group))];
  const missing = info.prompts.filter((p) => !p.source);
  const r = info.rule;

  return (
    <details className="card">
      <summary>
        이미지 생성 프롬프트 (빈 칸 {missing.length})
      </summary>

      <div className="mt-3 flex flex-col gap-4">
        <p className="rounded-lg bg-black/5 p-2 text-sm leading-relaxed dark:bg-white/10">
          아래는 <b>1~5번 고정 칸</b>(추상 배경) 프롬프트예요. 새로 늘리는 배경은 <b>배경 관리 → 그룹의 &quot;새 칸&quot;</b>을
          누르면 <b>실사 사진풍</b> 프롬프트가 복사돼요. Google Flow에서 비율 <b>{r.aspect_ratio}</b>로 <b>{r.count}장</b>만
          만들고, 직접 찍은 사진이 있으면 그걸 먼저 올려 주세요(SPEC 5.10).
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={missing.length === 0}
            onClick={() =>
              copy(missing.map((p) => `${p.id}: ${p.prompt}`).join("\n"), `빈 칸 ${missing.length}개 프롬프트를`)
            }
            className="h-9 rounded-full bg-foreground px-4 text-sm font-semibold text-background disabled:opacity-40"
          >
            빈 칸 프롬프트 전체 복사
          </button>
          <label className="flex items-center gap-1 text-sm">
            <input
              type="checkbox"
              checked={onlyMissing}
              onChange={(e) => setOnlyMissing(e.target.checked)}
            />
            빈 칸만 보기
          </label>
        </div>

        {groups.map((g) => {
          const list = prompts.filter((p) => p.group === g);
          if (list.length === 0) return null;
          return (
            <div key={g} className="flex flex-col gap-2">
              <span className="text-sm font-semibold">{GROUP_LABEL[g] ?? g}</span>
              <ul className="flex flex-col gap-2">
                {list.map((p) => (
                  <PromptRow key={p.id} p={p} onCopy={copy} />
                ))}
              </ul>
            </div>
          );
        })}

        {note ? <p className="text-xs opacity-80">{note}</p> : null}
      </div>
    </details>
  );
}

function PromptRow({
  p,
  onCopy,
}: {
  p: BgPrompt;
  onCopy: (text: string, label: string) => void;
}) {
  return (
    <li className="flex flex-col gap-1 rounded-lg border border-black/10 p-2 dark:border-white/15">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold">{p.id}</span>
        <span className={p.source ? "opacity-60" : "font-semibold text-amber-600 dark:text-amber-400"}>
          {p.source ? SOURCE_LABEL[p.source] : "비어 있음"}
        </span>
      </div>
      <p className="select-all text-sm leading-snug">{p.prompt}</p>
      <button
        type="button"
        onClick={() => onCopy(p.prompt, `${p.id} 프롬프트를`)}
        className="self-end text-xs underline"
      >
        복사
      </button>
    </li>
  );
}
