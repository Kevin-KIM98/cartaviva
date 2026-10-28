// HTML → PDF (Chromium). python 빌더(build_ebook.py)가 부른다.
//   node tools/ebook/print.mjs <in.html> <out.pdf> <footer-text|-> <width> <height>
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";

// 전역 설치된 playwright(CommonJS 경로 탐색)를 쓴다. 앱 package.json 에 넣지 않는다
const { chromium } = createRequire(import.meta.url)("playwright");

const [, , inHtml, outPdf, footer, width, height] = process.argv;
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(path.resolve(inHtml)).href, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);

const withFooter = footer && footer !== "-";
const footerTemplate = `<div style="width:100%;font-family:Georgia,serif;font-size:6.5px;letter-spacing:1.2px;color:#8a8580;display:flex;justify-content:space-between;padding:0 15mm 4.5mm">
  <span>${footer ?? ""}</span><span class="pageNumber"></span></div>`;

await page.pdf({
  path: outPdf,
  width,
  height,
  printBackground: true,
  preferCSSPageSize: false,
  displayHeaderFooter: withFooter,
  headerTemplate: "<div></div>",
  footerTemplate: withFooter ? footerTemplate : "<div></div>",
  margin: withFooter
    ? { top: "16mm", bottom: "17mm", left: "15mm", right: "15mm" }
    : { top: "0", bottom: "0", left: "0", right: "0" },
});
await browser.close();
