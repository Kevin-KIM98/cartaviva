"use client";

import { useEffect, useState } from "react";
import { BG_GROUPS, MANUAL_SLOTS, MAX_SLOT, autoPromptFor } from "@/lib/bg-prompts";
import { toCardJpeg } from "@/lib/image-prep";

export type BgItem = {
  id: string;
  group: string;
  url: string;
  source: "repo" | "upload";
  /** false = 직접 찍은 사진(AI 레이블 없음, SPEC 5.10) */
  ai?: boolean;
};

export type BgPrompt = {
  id: string;
  group: string;
  prompt: string;
  /** 채워졌으면 저장소/업로드, 비었으면 null */
  source: "repo" | "upload" | null;
};

export type BgInfo = {
  rule: { use_free_gens: boolean; max_credits: number; count: number; aspect_ratio: string };
  version: string;
  uploadEnabled: boolean;
  cached: BgItem[];
  missing: BgPrompt[];
  prompts: BgPrompt[];
};

const PW_KEY = "cartaviva.adminPassword";
export const GROUP_LABEL: Record<string, string> = {
  motivation: "motivation · 동기부여",
  music: "music · 음악",
  love: "love · 사랑",
  calm: "calm · 차분함(기본)",
};

function readPw(): string {
  try {
    return localStorage.getItem(PW_KEY) ?? "";
  } catch {
    return "";
  }
}

function writePw(pw: string) {
  try {
    if (pw) localStorage.setItem(PW_KEY, pw);
    else localStorage.removeItem(PW_KEY);
  } catch {
    // 저장 못 해도 이번 화면에서는 쓸 수 있다
  }
}

type Slot = { id: string; group: string; item?: BgItem; prompt?: string; extra?: boolean };

/** 그룹마다 비어 있는 첫 자동 칸(6번~). Flow 등에서 직접 만든 이미지를 올리는 자리 (SPEC 5.4.1) */
function nextExtraSlots(info: BgInfo): Slot[] {
  const used = new Set(info.cached.map((b) => b.id));
  return BG_GROUPS.flatMap((group) => {
    for (let n = MANUAL_SLOTS + 1; n <= MAX_SLOT; n++) {
      const id = `${group}-${n}`;
      if (!used.has(id)) return [{ id, group, prompt: autoPromptFor(group, n), extra: true }];
    }
    return [];
  });
}

function slotsOf(info: BgInfo): Slot[] {
  const slots: Slot[] = [
    ...info.cached.map((item) => ({ id: item.id, group: item.group, item })),
    ...info.missing.map((m) => ({ id: m.id, group: m.group, prompt: m.prompt })),
    ...nextExtraSlots(info),
  ];
  return slots.sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));
}

/** SPEC 5.4 앱에서 직접 업로드: 슬롯(프롬프트 id)별 배경 올리기·삭제 */
export function BgPanel({
  info,
  onChanged,
}: {
  info: BgInfo | null;
  /** 업로드·삭제 응답에 담긴 최신 배경 정보 */
  onChanged: (next: BgInfo) => void;
}) {
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState("");
  // 직접 찍은 사진(AI 아님)으로 올리기 (SPEC 5.10)
  const [photo, setPhoto] = useState(false);

  useEffect(() => setPw(readPw()), []);

  async function call(id: string, method: "POST" | "DELETE", body?: Blob): Promise<BgInfo> {
    const qs = method === "POST" && photo ? "&photo=1" : "";
    const res = await fetch(`/api/bg?id=${encodeURIComponent(id)}${qs}`, {
      method,
      headers: { "x-admin-password": pw, ...(body ? { "content-type": "image/jpeg" } : {}) },
      body,
    });
    const json = (await res.json().catch(() => ({}))) as BgInfo & { error?: string };
    if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`);
    return json;
  }

  async function upload(id: string, file: File | undefined) {
    if (!file) return;
    setBusy(id);
    setNote(`${id}: 크기 맞추는 중…`);
    try {
      const jpeg = await toCardJpeg(file);
      setNote(`${id}: 올리는 중… (${Math.round(jpeg.size / 1024)}KB)`);
      const next = await call(id, "POST", jpeg);
      writePw(pw);
      setNote(`${id}: 올렸어요${photo ? " (직접 찍은 사진 · AI 레이블 없음)" : ""}.`);
      onChanged(next);
    } catch (err) {
      setNote(`${id}: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(null);
    }
  }

  async function remove(id: string) {
    if (!confirm(`${id} 업로드 이미지를 지울까요?`)) return;
    setBusy(id);
    try {
      const next = await call(id, "DELETE");
      writePw(pw);
      setNote(`${id}: 지웠어요.`);
      onChanged(next);
    } catch (err) {
      setNote(`${id}: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(null);
    }
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNote("프롬프트를 복사했어요.");
    } catch {
      setNote(text);
    }
  }

  if (!info) return null;
  const slots = slotsOf(info);
  const groups = [...new Set(slots.map((s) => s.group))];
  const canEdit = info.uploadEnabled && pw.length > 0 && busy === null;

  return (
    <details className="card">
      <summary>
        배경 관리 ({info.cached.length}/{slots.filter((s) => !s.extra).length})
      </summary>

      <div className="mt-3 flex flex-col gap-4">
        {info.uploadEnabled ? (
          <label className="flex flex-col gap-1 text-sm">
            관리자 비밀번호
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              autoComplete="current-password"
              className="rounded-lg border border-black/15 bg-transparent p-2 text-base dark:border-white/20"
            />
            <span className="text-xs muted">
              올리면 4:5로 잘라 1080×1350 JPEG로 줄여서 저장해요. 같은 칸에 다시 올리면 바뀌어요.
              그룹마다 마지막 &quot;새 칸&quot;에 올리면 배경이 한 장 늘어나요(Flow·Higgsfield 실사풍 이미지 또는 직접 찍은 사진).
            </span>
          </label>
        ) : null}
        {info.uploadEnabled ? (
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={photo} onChange={(e) => setPhoto(e.target.checked)} className="mt-1" />
            <span>
              직접 찍은 사진(AI 아님)으로 올리기
              <span className="muted block text-xs">
                이 배경을 쓴 게시물은 AI 레이블·&quot;Imagen generada con IA&quot; 문구를 붙이지 않아요. 글자·사람 얼굴·로고가 없는 사진만.
              </span>
            </span>
          </label>
        ) : (
          <p className="rounded-lg bg-black/5 p-2 text-xs dark:bg-white/10">
            업로드가 꺼져 있어요. Vercel 프로젝트에 Blob 저장소를 연결하고 환경 변수
            ADMIN_PASSWORD를 설정한 뒤 다시 배포하면 켜져요.
          </p>
        )}

        {groups.map((g) => (
          <div key={g} className="flex flex-col gap-2">
            <span className="text-sm font-semibold">{GROUP_LABEL[g] ?? g}</span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-5">
              {slots
                .filter((s) => s.group === g)
                .map((s) => (
                  <div key={s.id} className="flex flex-col gap-1">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-black/10 dark:bg-white/10">
                      {s.item ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={s.item.url}
                          alt={s.id}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => s.prompt && copy(s.prompt)}
                          className="flex h-full w-full items-center justify-center p-1 text-center text-[10px] leading-tight muted"
                        >
                          {s.extra ? "새 칸" : "비어 있음"}
                          <br />
                          (눌러서 프롬프트 복사)
                        </button>
                      )}
                      {busy === s.id ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs text-white">
                          처리 중…
                        </div>
                      ) : null}
                    </div>
                    <span className="flex items-center justify-between text-[11px]">
                      {s.id.replace(/^\w+-/, "#")}
                      <span className="muted">
                        {s.item ? (s.item.source === "upload" ? (s.item.ai === false ? "사진" : "업로드") : "저장소") : ""}
                      </span>
                    </span>
                    {info.uploadEnabled ? (
                      <div className="flex gap-1">
                        <label
                          className={`flex h-7 flex-1 items-center justify-center rounded-full border border-black/15 text-[11px] dark:border-white/20 ${
                            canEdit ? "cursor-pointer" : "pointer-events-none opacity-40"
                          }`}
                        >
                          {s.item ? "바꾸기" : "올리기"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={!canEdit}
                            onChange={(e) => {
                              upload(s.id, e.target.files?.[0]);
                              e.target.value = "";
                            }}
                          />
                        </label>
                        {s.item?.source === "upload" ? (
                          <button
                            type="button"
                            disabled={!canEdit}
                            onClick={() => remove(s.id)}
                            className="h-7 rounded-full px-2 text-[11px] opacity-60 disabled:opacity-30"
                            aria-label={`${s.id} 삭제`}
                          >
                            삭제
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                ))}
            </div>
          </div>
        ))}

        {note ? <p className="text-xs opacity-80">{note}</p> : null}
      </div>
    </details>
  );
}
