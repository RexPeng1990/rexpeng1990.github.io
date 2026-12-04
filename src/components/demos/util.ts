// 互動展示共用的小工具。所有展示都只在瀏覽器裡模擬，不呼叫任何後端。

export interface DemoRoot<T> {
  el: HTMLElement;
  t: T;
  lang: 'zh' | 'en';
}

/** 找到展示的根元素並讀出它的翻譯文字 */
export function demoRoot<T = Record<string, any>>(name: string): DemoRoot<T> | null {
  const el = document.querySelector<HTMLElement>(`[data-demo="${name}"]`);
  if (!el) return null;
  return { el, t: JSON.parse(el.dataset.t || '{}') as T, lang: el.dataset.lang === 'en' ? 'en' : 'zh' };
}

export const $ = <E extends Element = HTMLElement>(root: ParentNode, sel: string) => root.querySelector(sel) as E;
export const $$ = <E extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll(sel)) as E[];

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** 簡單填入 {name} 佔位字 */
export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

export const pad = (n: number, w = 2) => String(n).padStart(w, '0');

/** 20260412_153012 */
export function stamp(d = new Date()) {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

export function fmt(n: number, lang: 'zh' | 'en', digits = 0) {
  return n.toLocaleString(lang === 'zh' ? 'zh-TW' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** 可重現的亂數，讓每次載入的假資料都一樣 */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 假的十六進位字串（例如雜湊值），由種子決定 */
export function fakeHex(seed: number, len = 64) {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < len; i++) s += Math.floor(r() * 16).toString(16);
  return s.toUpperCase();
}

/** 在日誌區塊加一行，並捲到最下面 */
export function logLine(log: HTMLElement, text: string, cls = '') {
  const line = document.createElement('div');
  if (cls) line.className = cls;
  line.textContent = text;
  log.append(line);
  log.scrollTop = log.scrollHeight;
}

/**
 * 標出目前排序的欄位（aria-sort 一次只放在一個表頭）；th 傳 null 表示目前沒有排序。
 * 可排序的表頭寫成 <th data-sort="key"><button type="button">標題</button></th>，鍵盤由 button 處理。
 */
export function markSort(table: HTMLTableElement, th: HTMLElement | null, dir = 1) {
  table.querySelectorAll('th[data-sort]').forEach((h) => h.removeAttribute('aria-sort'));
  th?.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
}

/**
 * 讓表格可以點欄位標題排序。getRows 回傳目前資料，render 用排序後的資料重畫。
 * 回傳的函式用在資料換新、畫面回到未排序時：清掉排序狀態與 aria-sort。
 */
export function sortable<R>(table: HTMLTableElement, getRows: () => R[], render: (rows: R[]) => void) {
  let key = '';
  let dir = 1;
  table.querySelectorAll<HTMLElement>('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.dataset.sort!;
      dir = key === k ? -dir : 1;
      key = k;
      markSort(table, th, dir);
      const rows = [...getRows()].sort((a: any, b: any) => {
        const x = a[k];
        const y = b[k];
        return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * dir;
      });
      render(rows);
    });
  });
  return () => { key = ''; dir = 1; markSort(table, null); };
}

/**
 * 可選取的表格列：列要有 tabindex="0"，Tab 聚焦後按 Enter／Space 等同點一下那一列。
 * onEnter 給的話，Enter 在選取後再執行它（例如照原工具「Enter 開啟」）。
 */
export function rowKeys(tbody: HTMLElement, onEnter?: () => void) {
  tbody.addEventListener('keydown', (e) => {
    const tr = e.target as HTMLElement;
    if (tr.tagName !== 'TR' || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    tr.click();
    if (e.key === 'Enter') onEnter?.();
  });
}

/** 重畫表格內容；焦點原本在某一列（或列裡的按鈕）時，重畫後移回同一列的同一位置。 */
export function refill(tbody: HTMLTableSectionElement, html: string) {
  const a = document.activeElement as HTMLElement | null;
  const tr = a && tbody.contains(a) ? a.closest('tr') : null;
  const i = tr ? tr.sectionRowIndex : -1;
  const onRow = a === tr;
  tbody.innerHTML = html;
  const row = i >= 0 ? tbody.rows[i] : undefined;
  if (!row) return;
  (onRow ? row : row.querySelector<HTMLElement>('button') ?? row).focus({ preventScroll: true });
}

export interface WinButton { label: string; run?: () => void }
export interface WinDialogOptions {
  title: string;
  /** 對話框圖示；不給就不顯示圖示 */
  kind?: 'info' | 'warn' | 'error' | 'question';
  body: string;
  /** body 是已處理好的 HTML（例如表格），不再跳脫 */
  html?: boolean;
  wide?: boolean;
  buttons?: WinButton[];
}

const WIN_ICONS = { info: 'ℹ️', warn: '⚠️', error: '❌', question: '❓' };

let winDialogSeq = 0;

/**
 * 仿 Windows／tkinter 訊息框，蓋在 host（要有 position: relative）上面。
 * 按 ✕ 或 Esc 等同按最後一顆按鈕（通常是「取消」「關閉」），讓等待結果的流程一定會收到回應。
 */
export function winDialog(host: HTMLElement, o: WinDialogOptions) {
  host.querySelector(':scope > .win-ov')?.remove();
  const en = host.closest('[data-lang]')?.getAttribute('data-lang') === 'en';
  const id = `win-dlg-${++winDialogSeq}`;
  const opener = document.activeElement as HTMLElement | null;
  const ov = document.createElement('div');
  ov.className = 'win-ov';
  const icon = o.kind ? `<span class="win-ico" aria-hidden="true">${WIN_ICONS[o.kind]}</span>` : '';
  const body = o.html ? o.body : `<span class="win-msg">${esc(o.body)}</span>`;
  ov.innerHTML = `<div class="win-dlg${o.wide ? ' win-dlg--wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="${id}"><div class="win-dlg-bar"><span id="${id}">${esc(o.title)}</span><button type="button" class="win-x" aria-label="${en ? 'Close' : '關閉'}">✕</button></div><div class="win-dlg-body">${icon}<div class="win-dlg-main">${body}</div></div><div class="win-dlg-foot"></div></div>`;
  const buttons = o.buttons ?? [{ label: en ? 'OK' : '確定' }];
  let done = false;
  const finish = (run?: () => void) => {
    if (done) return;
    done = true;
    ov.remove();
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    run?.();
  };
  const cancel = () => finish(buttons[buttons.length - 1]?.run);
  ov.querySelector('.win-x')!.addEventListener('click', cancel);
  ov.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); cancel(); } });
  const foot = ov.querySelector('.win-dlg-foot')!;
  buttons.forEach((b) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tk-btn';
    btn.textContent = b.label;
    btn.addEventListener('click', () => finish(b.run));
    foot.append(btn);
  });
  host.append(ov);
  // 展示很高時，對話框可能在畫面外：捲到看得到的位置。
  ov.querySelector('.win-dlg')!.scrollIntoView({ block: 'nearest' });
  (foot.querySelector('button') as HTMLButtonElement | null)?.focus({ preventScroll: true });
  return { close: () => finish(), body: ov.querySelector('.win-dlg-main') as HTMLElement };
}

/**
 * 從 n 往外找第一個真的可以捲動的容器（詳細頁的展示視窗內容區）；找不到代表展示跟著整頁捲。
 * 只設 overflow-x 的表格外框，overflow-y 也會算成 auto，靠「內容真的比高度高」排除。
 */
function scrollBox(n: HTMLElement): HTMLElement | null {
  for (let p = n.parentElement; p && p !== document.body; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}

/**
 * 把 n 的頂端捲到它所在捲動容器的頂端，只捲那個容器、不動外層頁面。
 * onlyIfAbove：n 的頂端已經看得到時不捲。沒有捲動容器時照舊捲整頁，fallback 是頁面要捲到的元素（預設 n）。
 */
export function scrollToTop(n: HTMLElement, onlyIfAbove = false, fallback: HTMLElement = n) {
  if (!n.getClientRects().length) return; // 沒有顯示的元素量不到位置，不捲
  const box = scrollBox(n);
  if (!box) {
    if (!onlyIfAbove || fallback.getBoundingClientRect().top < 0) fallback.scrollIntoView({ block: 'start' });
    return;
  }
  const delta = n.getBoundingClientRect().top - box.getBoundingClientRect().top;
  if (onlyIfAbove && delta >= 0) return;
  box.scrollTop += delta;
}

/** 讓右鍵選單留在容器內，不超出右緣或下緣。 */
export function placeMenu(menu: HTMLElement, box: DOMRect, x: number, y: number) {
  menu.hidden = false;
  const w = menu.offsetWidth, h = menu.offsetHeight;
  menu.style.left = `${Math.max(0, Math.min(x - box.left, box.width - w - 4))}px`;
  menu.style.top = `${Math.max(0, Math.min(y - box.top, box.height - h - 4))}px`;
}

/** 分頁切換：按鈕 [data-tab=x] 對應面板 [data-panel=x] */
export function tabs(root: HTMLElement, onChange?: (name: string) => void) {
  const btns = $$<HTMLButtonElement>(root, '[data-tab]');
  const show = (name: string) => {
    btns.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
    $$(root, '[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== name));
    onChange?.(name);
  };
  btns.forEach((b) => b.addEventListener('click', () => show(b.dataset.tab!)));
  return show;
}
