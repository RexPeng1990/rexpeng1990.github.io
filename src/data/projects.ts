// 專案清單。新增專案：在對應分類的 projects 陣列加一筆即可。
// repo：公開 repo 才填網址，頁面會顯示「看原始碼」；私人 repo 留 undefined，頁面不顯示任何 repo 說明。
// 注意：工作上的工具請避免寫出客戶名稱或內部機密。
import type { Lang, T } from './site';

export type Status = 'running' | 'done' | 'used' | 'redesign';

export interface Project {
  /** 詳細頁網址：/projects/<slug>/ 與 /en/projects/<slug>/ */
  slug: string;
  /** 中英文同名填字串；不同名填 { zh, en } */
  name: string | T;
  summary: T;
  status: Status;
  repo?: string;
}

export const projectName = (p: Project, lang: Lang) => (typeof p.name === 'string' ? p.name : p.name[lang]);

export const groups: { title: T; projects: Project[] }[] = [
  {
    title: { zh: '測試與產線工具', en: 'Test & production tools' },
    projects: [
      {
        slug: 'component-check-tool',
        name: 'Component Check Tool',
        summary: {
          zh: '查詢 SQL Server 裡的元件狀態，讓大家都能快速確認，減少不確定的等待時間。',
          en: 'Looks up component status in SQL Server so anyone can check it quickly instead of waiting for someone to confirm.',
        },
        status: 'used',
      },
      {
        slug: 'iso-sha256-validator',
        name: { zh: 'ISO SHA-256 驗證工具', en: 'ISO SHA-256 Validator' },
        summary: {
          zh: '一次驗證大量 ISO 的 SHA-256，不必逐一比對。',
          en: 'Verifies the SHA-256 of many ISO files at once, instead of comparing them one by one.',
        },
        status: 'used',
      },
      {
        slug: 'wim-mount-tool',
        name: { zh: 'WIM 掛載工具', en: 'WIM Mount Tool' },
        summary: {
          zh: '把 DISM 的 WIM 掛載與卸載做成圖形介面，操作更容易；還能注入驅動程式，掛載出問題時一鍵修復。',
          en: 'Puts DISM’s WIM mounting and unmounting behind a graphical interface so it is easier to use; it can also inject drivers and fix a broken mount with one click.',
        },
        status: 'done',
      },
      {
        slug: 'search-tool',
        name: 'Search Tool',
        summary: {
          zh: '用關鍵字搜尋所有能讀成文字的檔案（zip 壓縮檔也算）並列出符合的內容，在大量檔案裡找日誌更省事。',
          en: 'Searches every text-readable file, zip archives included, by keyword and lists the matches, so finding logs among many files is easier.',
        },
        status: 'used',
      },
      {
        slug: 'compare-tool',
        name: 'Compare Tool',
        summary: {
          zh: '快速比對 Excel 規格表的差異，減少人為失誤，比對時間縮短約 95%。',
          en: 'Compares Excel spec sheets quickly, reducing human error and cutting comparison time by about 95%.',
        },
        status: 'used',
      },
      {
        slug: 'auto-connection-tool',
        name: 'Auto Connection Tool',
        summary: {
          zh: '開機時自動連上指定的共用資料夾，保護帳號密碼、避免外洩，還能用白名單限制哪些人能存取這些共用資料夾。',
          en: 'Connects to chosen shared folders at startup, protects the account credentials against leaks, and uses a whitelist to limit who can access those shares.',
        },
        status: 'used',
      },
    ],
  },
  {
    title: { zh: '網頁應用', en: 'Web apps' },
    projects: [
      {
        slug: 'timesheet-system',
        name: 'Timesheet System',
        summary: {
          zh: '把原本手動填在 Excel 的工時報表系統化：流程標準化、填錯時由程式擋下，管理員後台的報表匯出還在開發；行政人員可省下約 80% 的勘誤與整理時間。',
          en: 'Moves timesheets that were filled in by hand in Excel into a system with one standard process and entry errors blocked by the program; report export in the admin console is still in development. It saves the admin staff about 80% of their checking and tidying time.',
        },
        status: 'done',
      },
    ],
  },
  {
    title: { zh: '交易與市場資料', en: 'Trading & market data' },
    projects: [
      {
        slug: 'quantitative-trading',
        name: 'Quantitative Trading',
        summary: {
          zh: '研究台指期（微台 TMF）程式交易的系統：依策略自動下模擬單，記錄進出場點位與損益，也能下載歷史行情回測策略，或回放行情自己下單練習（開發中）。',
          en: 'A system for researching program trading on Taiwan index futures (Micro TAIEX, TMF): it places simulated orders by strategy, records entry and exit points and P&L, and can download historical data to backtest strategies or replay the market for manual practice (in development).',
        },
        status: 'running',
      },
      {
        slug: 'purr-stock-assistant',
        name: 'Purr Stock Assistant',
        summary: {
          zh: '快速掌握台股每天的市場變化：第一版列出熱門股，之後想加入融資增減、三大法人買賣超等每天要分頭查的資料。',
          en: 'Keeps up with daily changes in the Taiwan stock market. The first version lists hot stocks; next I want to add data I now look up separately each day, such as margin changes and institutional net buying.',
        },
        status: 'redesign',
      },
      {
        slug: 'release-sentinel',
        name: { zh: '發布哨兵', en: 'Release Sentinel' },
        summary: {
          zh: '自動推播可能影響股市的美國消息：白宮（川普政府）、聯準會（Fed）、財政部的公告和重要經濟數據有新發布時，推送到 Discord 或 Telegram。',
          en: 'Automatic alerts for U.S. news that can move the stock market: new White House (Trump administration), Federal Reserve and Treasury releases and major economic data are pushed to Discord or Telegram.',
        },
        status: 'done',
      },
      {
        slug: 'tradeledger',
        name: 'TradeLedger',
        summary: {
          zh: '台股、美股、港股的交易紀錄與持倉變化：每筆交易記一次，自動算出持股成本和損益。',
          en: 'Trade records and holding changes for Taiwan, U.S. and Hong Kong stocks: record each trade once, and the holding cost and P&L are worked out automatically.',
        },
        status: 'used',
      },
    ],
  },
];

/** 首頁所有專案（照分組順序），詳細頁用它產生網址與上一個／下一個專案。 */
export const allProjects: Project[] = groups.flatMap((g) => g.projects);
