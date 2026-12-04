// 最小的靜態伺服器：把建置好的 dist/ 用 http://127.0.0.1:<port> 提供出來，給 make-thumbs.ps1 截圖用。
// 只用 Node 內建模組，沒有依賴；不會和 astro preview（同一專案一次只能開一個）互相衝突。
// 用法：node scripts/serve-dist.mjs 4499
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';

const port = Number(process.argv[2] ?? 4499);
if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  console.error(`連接埠不正確：${process.argv[2]}`);
  process.exit(1);
}
const root = join(process.cwd(), 'dist');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon',
};

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    let file = normalize(join(root, path));
    // 不允許跑出 dist/ 之外
    if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch (e) {
    // 找不到檔案回 404；其他錯誤（權限、讀取失敗、網址編碼錯誤）印出來，不默默吞掉
    if (e?.code !== 'ENOENT') console.error(`讀取 ${req.url} 失敗：${e?.message ?? e}`);
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('not found');
  }
}).on('error', (e) => {
  console.error(`無法在連接埠 ${port} 啟動：${e.message}`);
  process.exit(1);
}).listen(port, '127.0.0.1', () => console.log(`serving dist on http://127.0.0.1:${port}`));
