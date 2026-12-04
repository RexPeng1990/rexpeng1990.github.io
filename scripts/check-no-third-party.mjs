// 建置後檢查：網站頁面載入時不得向其他主機要資源（字型、樣式、腳本、圖片、影音、iframe、object）。
// 原因：訪客瀏覽器一連第三方，就會把 IP 交出去（GDPR 風險，例如 Google Fonts）。
// 一般超連結（<a href>）是訪客自己點才會連，不算載入，不檢查。
// 範圍是 HTML 標籤與 CSS 裡的靜態資源網址；JS 執行時才組出來的連線（fetch 等）不在檢查範圍。
// 用法：node scripts/check-no-third-party.mjs [dist 目錄]　測試：node --test "scripts/*.test.mjs"
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

// 會讓瀏覽器自動向外連線的寫法；絕對網址或 // 開頭都算外部。
const external = String.raw`(?:https?:)?//[^\s"'()<>]+`;
const eq = String.raw`\s*=\s*["']?`;
const patterns = [
  // <link> 只抓會自動連線的 rel；canonical、alternate 等只是網址說明，瀏覽器不會去抓
  new RegExp(String.raw`<link\b(?=[^>]*\brel${eq}(?:stylesheet|preconnect|dns-prefetch|preload|prefetch|modulepreload|icon|manifest)\b)[^>]*\bhref${eq}(${external})`, 'gi'),
  new RegExp(String.raw`<(?:script|img|iframe|frame|source|track|video|audio|embed|input)\b[^>]*\bsrc${eq}(${external})`, 'gi'),
  new RegExp(String.raw`<(?:img|source)\b[^>]*\bsrcset${eq}[^"'>]*?(${external})`, 'gi'),
  new RegExp(String.raw`<video\b[^>]*\bposter${eq}(${external})`, 'gi'),
  new RegExp(String.raw`<object\b[^>]*\bdata${eq}(${external})`, 'gi'),
  // SVG 內嵌圖片與引用
  new RegExp(String.raw`<(?:image|use|feImage)\b[^>]*\b(?:xlink:)?href${eq}(${external})`, 'gi'),
  new RegExp(String.raw`url\(\s*["']?(${external})`, 'gi'),
  new RegExp(String.raw`@import\s+(?:url\()?\s*["']?(${external})`, 'gi'),
  new RegExp(String.raw`\bimport\s*\(\s*["'](${external})`, 'gi'),
];

/** 回傳文字中所有會自動載入的外部網址 */
export function findThirdParty(text) {
  const found = [];
  for (const re of patterns) for (const m of text.matchAll(re)) found.push(m[1]);
  return [...new Set(found)];
}

/** 掃描目錄，回傳 { files, problems }；目錄不存在或沒有 HTML 時丟出錯誤 */
export function checkDir(root) {
  if (!existsSync(root)) throw new Error(`找不到 ${root}，請先建置。`);
  const files = [];
  (function walk(dir) {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(html|css|js|mjs)$/.test(name)) files.push(p);
    }
  })(root);
  if (!files.some((f) => f.endsWith('.html'))) throw new Error(`在 ${root} 找不到任何 HTML，請先建置。`);
  const problems = [];
  for (const file of files) {
    for (const url of findThirdParty(readFileSync(file, 'utf8'))) problems.push(`${relative(root, file)}: ${url}`);
  }
  return { files, problems: [...new Set(problems)] };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const root = process.argv[2] ?? 'dist';
  let result;
  try {
    result = checkDir(root);
  } catch (err) {
    console.error(`check-no-third-party: ${err.message}`);
    process.exit(1);
  }
  if (result.problems.length) {
    console.error('check-no-third-party: 以下資源會讓訪客瀏覽器連到第三方，請改成從本站提供：');
    for (const p of result.problems) console.error(`  ${p}`);
    process.exit(1);
  }
  console.log(`check-no-third-party: ${result.files.length} 個檔案，沒有第三方資源。`);
}
