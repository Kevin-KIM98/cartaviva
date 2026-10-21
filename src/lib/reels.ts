// 릴스 MP4 변환 (SPEC 5.5.2). 브라우저 전용.
// 프레임은 canvas로 그리고(소수점 줌이 부드럽다) 인코딩만 ffmpeg.wasm에 맡긴다.

import type { FFmpeg } from "@ffmpeg/ffmpeg";

export const REEL_WIDTH = 1080;
export const REEL_HEIGHT = 1920;
const FPS = 30;
const SECONDS = 5;
const ZOOM_TO = 1.05;
const BG = "#0e0b16";

// 싱글스레드 core: SharedArrayBuffer·COOP/COEP 헤더 없이 동작
const CORE_BASE = "https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd";

export type ReelProgress = { stage: "load" | "frames" | "encode"; ratio: number };

let ffmpegPromise: Promise<FFmpeg> | null = null;

/** core(~31MB)는 첫 사용 때 한 번만 받는다 */
function getFFmpeg(): Promise<FFmpeg> {
  ffmpegPromise ??= (async () => {
    const [{ FFmpeg }, { toBlobURL }] = await Promise.all([
      import("@ffmpeg/ffmpeg"),
      import("@ffmpeg/util"),
    ]);
    const ffmpeg = new FFmpeg();
    await ffmpeg.load({
      coreURL: await toBlobURL(`${CORE_BASE}/ffmpeg-core.js`, "text/javascript"),
      wasmURL: await toBlobURL(`${CORE_BASE}/ffmpeg-core.wasm`, "application/wasm"),
    });
    return ffmpeg;
  })().catch((err) => {
    ffmpegPromise = null;
    throw err;
  });
  return ffmpegPromise;
}

function loadImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("이미지를 읽지 못했어요."));
    };
    img.src = url;
  });
}

function canvas2d(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("canvas를 쓸 수 없어요.");
  return { c, ctx };
}

/** 위아래 빈 곳: 같은 카드를 꽉 채워 흐리게·어둡게. blur 미지원 브라우저는 단색 */
function drawBackdrop(img: HTMLImageElement): HTMLCanvasElement {
  const { c, ctx } = canvas2d(REEL_WIDTH, REEL_HEIGHT);
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, REEL_WIDTH, REEL_HEIGHT);
  if ("filter" in ctx) {
    ctx.filter = "blur(48px) brightness(0.45)";
    const scale = Math.max(REEL_WIDTH / img.width, REEL_HEIGHT / img.height) * 1.1;
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.drawImage(img, (REEL_WIDTH - w) / 2, (REEL_HEIGHT - h) / 2, w, h);
    ctx.filter = "none";
  }
  return c;
}

function toJpeg(c: HTMLCanvasElement): Promise<Uint8Array> {
  return new Promise((resolve, reject) =>
    c.toBlob(
      (b) => (b ? b.arrayBuffer().then((a) => resolve(new Uint8Array(a))) : reject(new Error("frame"))),
      "image/jpeg",
      0.92,
    ),
  );
}

/** PNG(카드) → 5초 1080×1920 MP4 */
export async function pngToReel(
  png: Blob,
  onProgress?: (p: ReelProgress) => void,
): Promise<Blob> {
  onProgress?.({ stage: "load", ratio: 0 });
  const [ffmpeg, img] = await Promise.all([getFFmpeg(), loadImage(png)]);

  const backdrop = drawBackdrop(img);
  const { c, ctx } = canvas2d(REEL_WIDTH, REEL_HEIGHT);
  ctx.imageSmoothingQuality = "high";
  // 카드는 가로를 꽉 채우고 세로 가운데
  const baseW = REEL_WIDTH;
  const baseH = (img.height / img.width) * REEL_WIDTH;

  const total = FPS * SECONDS;
  const names: string[] = [];
  try {
    for (let i = 0; i < total; i++) {
      const zoom = 1 + (ZOOM_TO - 1) * (i / (total - 1));
      const w = baseW * zoom;
      const h = baseH * zoom;
      ctx.drawImage(backdrop, 0, 0);
      ctx.drawImage(img, (REEL_WIDTH - w) / 2, (REEL_HEIGHT - h) / 2, w, h);
      const name = `f${String(i).padStart(3, "0")}.jpg`;
      await ffmpeg.writeFile(name, await toJpeg(c));
      names.push(name);
      onProgress?.({ stage: "frames", ratio: (i + 1) / total });
    }

    const onLog = ({ progress }: { progress: number }) =>
      onProgress?.({ stage: "encode", ratio: Math.min(1, Math.max(0, progress)) });
    ffmpeg.on("progress", onLog);
    try {
      const code = await ffmpeg.exec([
        "-framerate", String(FPS),
        "-i", "f%03d.jpg",
        "-c:v", "libx264",
        "-preset", "ultrafast",
        "-crf", "20",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        "-y", "out.mp4",
      ]);
      if (code !== 0) throw new Error(`ffmpeg 종료 코드 ${code}`);
    } finally {
      ffmpeg.off("progress", onLog);
    }

    const data = await ffmpeg.readFile("out.mp4");
    await ffmpeg.deleteFile("out.mp4");
    return new Blob([data as BlobPart], { type: "video/mp4" });
  } finally {
    // 메모리(MEMFS) 정리. 실패해도 무시
    await Promise.all(names.map((n) => ffmpeg.deleteFile(n).catch(() => undefined)));
  }
}
