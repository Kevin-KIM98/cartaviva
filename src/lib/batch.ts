// 카드 URL과 브라우저 파일 저장. (CSV 일괄 생성 ZIP은 SPEC 5.13에서 앱에서 뺐다)

export { cardUrl, type CardInput } from "@/lib/card-query";

export function saveBlob(blob: Blob, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
