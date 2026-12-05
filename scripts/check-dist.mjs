// 檢查 `npm run build` 產出的頁面（dist/）。沒有任何依賴，執行：npm run check
// 收進之前每次手動做的檢查，失敗時列出哪一頁、哪一項、該怎麼修，並以非 0 結束。
//
// 1. 分享預覽：og:url 是網站網址加該頁路徑；中文頁 og:locale 為 zh_TW、用 og-zh.png，英文頁為 en_US、用 og-en.png。
// 2. 每頁的 id 不重複；頁內錨點連結（href="#…"）與 aria-controls／aria-labelledby 都指得到頁面上的 id。
// 3. 每頁的 view-transition-name 不重複（重複時瀏覽器會整個略過換頁轉場）。
// 4. 中英對應頁的連結、按鈕與標題「數量」相同，避免某一種語言漏了新加的介面元素；不比對文字內容。
// 5. 每頁有「跳到主要內容」且指得到 main。6. 首頁縮圖檔案存在，且語言和頁面一致。7. 上一個／下一個專案連結有效。8. 404 頁存在並能回首頁。
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE = 'https://rexpeng1990.github.io';
const dist = join(process.cwd(), 'dist');

const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name === 'index.html') pages.push(full);
  }
};
try {
  walk(dist);
} catch (e) {
  // 只有「資料夾不存在」才是沒建置；其他讀取錯誤照原樣丟出，不要誤報成沒建置
  if (e?.code !== 'ENOENT') throw e;
  console.error('找不到 dist/，請先執行 npm run build。');
  process.exit(1);
}
if (pages.length === 0) {
  console.error('dist/ 裡沒有任何頁面，請先執行 npm run build。');
  process.exit(1);
}

const problems = [];
const fail = (path, msg) => problems.push(`${path}：${msg}`);
const urlPath = (file) => '/' + relative(dist, file).split(sep).slice(0, -1).map((s) => s + '/').join('');
const meta = (html, prop) => html.match(new RegExp(`<meta property="${prop}" content="([^"]*)"`))?.[1];
const counts = (html) => ({
  a: (html.match(/<a\s/g) ?? []).length,
  button: (html.match(/<button\s/g) ?? []).length,
  heading: (html.match(/<h[1-3][\s>]/g) ?? []).length,
});

const byPath = new Map();
for (const file of pages) {
  const path = urlPath(file);
  const html = readFileSync(file, 'utf8');
  byPath.set(path, html);
  const en = path.startsWith('/en/');

  const url = meta(html, 'og:url');
  if (url !== SITE + path) fail(path, `og:url 是 ${url}，應該是 ${SITE + path}`);
  const locale = meta(html, 'og:locale');
  if (locale !== (en ? 'en_US' : 'zh_TW')) fail(path, `og:locale 是 ${locale}`);
  const image = meta(html, 'og:image') ?? '';
  if (!image.startsWith(`${SITE}/og-${en ? 'en' : 'zh'}.png`)) fail(path, `og:image 是 ${image}`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) fail(path, `id="${id}" 重複`);
    seen.add(id);
  }
  // 互動展示裡帶 data-tab／data-go 的分頁連結由展示自己的腳本切換，不是頁內錨點，略過
  for (const m of html.matchAll(/<a\s[^>]*href="#([^"]+)"[^>]*>/g)) {
    if (/\sdata-(tab|go)=/.test(m[0])) continue;
    if (!seen.has(m[1])) fail(path, `連結 #${m[1]} 指不到頁面上的任何 id`);
  }
  // 無障礙關聯：aria-controls、aria-labelledby 指的 id 都要存在
  for (const m of html.matchAll(/\saria-(controls|labelledby)="([^"]+)"/g)) {
    for (const id of m[2].split(/\s+/)) {
      if (!seen.has(id)) fail(path, `aria-${m[1]}="${id}" 指不到頁面上的任何 id`);
    }
  }

  const names = [...html.matchAll(/view-transition-name:\s*([\w-]+)/g)].map((m) => m[1]);
  const vt = new Set();
  for (const n of names) {
    if (vt.has(n)) fail(path, `view-transition-name ${n} 重複，換頁轉場會失效`);
    vt.add(n);
  }
}

for (const [path, html] of byPath) {
  if (path.startsWith('/en/')) continue;
  const enPath = '/en' + path;
  const enHtml = byPath.get(enPath);
  if (!enHtml) {
    fail(path, `沒有對應的英文頁 ${enPath}`);
    continue;
  }
  const zh = counts(html);
  const en = counts(enHtml);
  for (const k of Object.keys(zh)) {
    if (zh[k] !== en[k]) fail(path, `中文頁有 ${zh[k]} 個 ${k}，英文頁 ${enPath} 有 ${en[k]} 個，兩種語言的介面元素不一致`);
  }
}

// 5. 每頁最前面有「跳到主要內容」，而且 main 有對應的 id
for (const [path, html] of byPath) {
  if (!/<a class="skip-link" href="#main"/.test(html)) fail(path, '少了「跳到主要內容」連結（.skip-link → #main）');
  if (!/<main[^>]*\sid="main"/.test(html)) fail(path, '<main> 沒有 id="main"，跳轉連結指不到');
}

// 6. 首頁每個專案列都有縮圖、縮圖檔案存在，而且英文首頁用 /thumbs/en/ 的英文畫面（縮圖用 scripts/make-thumbs.ps1 產生）
for (const [path, html] of byPath) {
  const thumbs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((tag) => /\sclass="[^"]*\bthumb\b/.test(tag));
  for (const tag of thumbs) {
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src) fail(path, '有縮圖沒有 src');
    else if (!existsSync(join(dist, src))) fail(path, `縮圖 ${src} 不存在，請執行 scripts/make-thumbs.ps1`);
  }
  if (path === '/' || path === '/en/') {
    const rows = (html.match(/<li class="row"/g) ?? []).length;
    if (thumbs.length !== rows) fail(path, `首頁有 ${rows} 個專案列，但有 ${thumbs.length} 張縮圖`);
    // 縮圖畫面的語言要和頁面一致：英文首頁用 /thumbs/en/，中文首頁用 /thumbs/ 底下的中文畫面
    const isEn = path === '/en/';
    for (const tag of thumbs) {
      const src = tag.match(/\ssrc="([^"]+)"/)?.[1] ?? '';
      if (isEn !== src.startsWith('/thumbs/en/')) {
        fail(path, `縮圖 ${src} 的語言和頁面不符（英文頁要用 /thumbs/en/，中文頁不能用），請執行 scripts/make-thumbs.ps1`);
      }
    }
  }
}

// 7. 詳細頁的上一個／下一個專案連結都指到存在的頁面
for (const [path, html] of byPath) {
  const pager = html.match(/<nav class="pager[^"]*"[\s\S]*?<\/nav>/)?.[0];
  if (!path.includes('/projects/')) continue;
  if (!pager) {
    fail(path, '少了上一個／下一個專案的導覽');
    continue;
  }
  for (const m of pager.matchAll(/href="([^"]+)"/g)) {
    if (!byPath.has(m[1])) fail(path, `上一個／下一個連到 ${m[1]}，但沒有這一頁`);
  }
}

// 8. 404 頁存在，並有回中文與英文首頁的連結
const notFound = join(dist, '404.html');
if (!existsSync(notFound)) {
  problems.push('dist/404.html 不存在：網址打錯時會看到 GitHub 預設的錯誤頁');
} else {
  const html = readFileSync(notFound, 'utf8');
  if (!/href="\/"/.test(html) || !/href="\/en\/"/.test(html)) problems.push('404.html 少了回中文首頁（/）或英文首頁（/en/）的連結');
}

if (problems.length) {
  console.error(`dist 檢查失敗（${problems.length} 項）：`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log(`dist 檢查通過：${pages.length} 頁。`);
