// 업로드 전 브라우저에서 카드 크기로 맞춘다 (SPEC 5.4): 4:5 가운데 크롭 → 1080×1350 JPEG(85)
// 원본(수십 MB PNG)을 그대로 보내면 서버 요청 한도(4.5MB)를 넘는다.

const W = 1080;
const H = 1350;

function loadImage(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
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

export async function toCardJpeg(file: Blob): Promise<Blob> {
  const img = await loadImage(file);
  const target = W / H;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  // 더 긴 쪽을 잘라 4:5로
  if (sw / sh > target) sw = Math.round(sh * target);
  else sh = Math.round(sw / target);
  const sx = Math.round((img.naturalWidth - sw) / 2);
  const sy = Math.round((img.naturalHeight - sh) / 2);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas를 쓸 수 없어요.");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("JPEG 변환 실패"))), "image/jpeg", 0.85),
  );
}
