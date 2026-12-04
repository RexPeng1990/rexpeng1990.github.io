// 各專案詳細頁的文字。內容都要來自該 repo 的 README、程式碼，或擁有者直接提供的事實，不寫沒查證過的東西。
// 工作上的工具不可寫出客戶名稱、伺服器名稱、料號格式或任何內部資訊，
// 也不要寫暗示原本有內部資訊、後來才遮掉的說明。
//
// 寫法：用專業、扼要的語氣，先說要解決的問題（why），再說系統怎麼解決、核心功能有哪些（does），
// 最後對照互動展示介紹畫面上的主要區塊（guide）。該詳細的功能寫清楚，其餘一句帶過；
// 不寫「按了會跳確認視窗」這類基本操作細節，也不列出每個設定選項。
import type { T } from './site';

export interface Detail {
  /** 要解決的問題：原本遇到的麻煩 */
  why: T;
  /** 解決方式 */
  does: T;
  /** 畫面導覽：對照互動展示的主要區塊或按鈕 */
  guide: { name: T; text: T }[];
  /** 還沒做完的部分（誠實列出） */
  limits?: T[];
  /** 互動展示的補充說明，例如畫面只是示意 */
  demoNote?: T;
}

export const details: Record<string, Detail> = {
  'quantitative-trading': {
    why: {
      zh: '以真實資金測試交易規則成本高、風險大；研究用的程式也必須杜絕誤下真單的可能。',
      en: 'Testing trading rules with real money is costly and risky, and research code must have no way to place a real order.',
    },
    does: {
      zh: '只讀取行情的程式交易研究系統：日盤、夜盤分開監測，依策略自動模擬進出場，逐筆記錄點位、理由、成本與損益；可下載歷史行情回測、比較策略，作為調整規則的依據。',
      en: 'A read-only research system for program trading: it monitors the day and night sessions separately, simulates entries and exits by strategy, and records each trade’s points, reasons, costs and P&L. Historical data can be downloaded to backtest and compare strategies before rules are changed.',
    },
    guide: [
      { name: { zh: '總覽', en: 'Overview' }, text: { zh: '單場損益、價格走勢與目前持倉。', en: 'Session P&L, price chart and current position.' } },
      { name: { zh: '紀錄', en: 'Records' }, text: { zh: '逐筆模擬交易，含進出場點位、理由與成本。', en: 'Each simulated trade with its entry and exit points, reasons and costs.' } },
      { name: { zh: '交易規則', en: 'Trading rules' }, text: { zh: '單場的進出場門檻與風控設定，並列最近一次的實測值。', en: 'Entry, exit and risk settings for the session, next to the latest measured values.' } },
      { name: { zh: '可靠性', en: 'Reliability' }, text: { zh: '行情缺口與斷線次數，用來判斷該場資料是否可信。', en: 'Data gaps and disconnections, used to judge whether a session’s data is reliable.' } },
      { name: { zh: '完整研究、市場研究', en: 'Full research and market research' }, text: { zh: '跨策略比較研究結果；以封存資料研究開盤區間突破。', en: 'Research results compared across strategies; opening-range breakout studies on archived data.' } },
      { name: { zh: '策略草稿', en: 'Strategy draft' }, text: { zh: '參數調整先存為草稿，與現行設定比對差異，不影響運行中的策略。', en: 'Parameter changes are saved as drafts and compared with the current settings without affecting the running strategy.' } },
      { name: { zh: '練習盤', en: 'Practice' }, text: { zh: '歷史行情逐根回放，手動下單練習，結算後產出檢討報表；練習紀錄與監測資料分開。', en: 'Bar-by-bar replay of historical data for manual order practice, with a review report after settlement; practice records are kept apart from monitoring data.' } },
    ],
    limits: [
      { zh: '日盤、夜盤的完整驗收尚未完成。', en: 'Full acceptance for the day and night sessions is not finished.' },
      { zh: '目前尚無策略被證實有效。', en: 'No strategy has been shown to work yet.' },
    ],
    demoNote: {
      zh: '練習盤位於尚未合併的開發分支，此處為簡化示意，僅支援市價單。',
      en: 'The practice board is on a development branch that has not been merged; this is a simplified mock-up that supports market orders only.',
    },
  },

  'purr-stock-assistant': {
    why: {
      zh: '台股每天的市場變化分散在各處，熱門股等資料得逐一查詢；第一版的指標與規則沒有版本管理，訊號無法驗證，也無法重現。',
      en: 'Daily changes in the Taiwan market are spread across many sources, so hot stocks and similar data have to be checked one by one. The first version’s indicators and rules had no version control, so its signals could not be verified or reproduced.',
    },
    does: {
      zh: '新版設計先確保資料品質，再以規則與數值模型產生可回測的訊號，AI 只負責撰寫摘要；之後考慮加入融資增減、三大法人買賣超等每日資料。',
      en: 'The new design puts data quality first, then uses rules and numeric models to produce backtestable signals, with AI only writing summaries. Daily data such as margin changes and institutional net buying may be added later.',
    },
    guide: [
      { name: { zh: 'Hot Board', en: 'Hot Board' }, text: { zh: '依今日熱門、持續熱門、回落中、再轉強與高風險分類個股。', en: 'Groups stocks as hot today, still hot, pulling back, turning up again or high risk.' } },
      { name: { zh: 'Pullback Opportunity Queue', en: 'Pullback Opportunity Queue' }, text: { zh: '回落幅度、與支撐的距離及再轉強分數。', en: 'Pullback depth, distance to support and re-entry score.' } },
      { name: { zh: '個股頁', en: 'Stock page' }, text: { zh: '動能階段、回落狀態、事件時間軸與後續觀察重點。', en: 'Momentum stage, pullback state, event timeline and what to watch next.' } },
    ],
    limits: [
      { zh: '尚未串接真實資料來源。', en: 'Not connected to a real data source yet.' },
    ],
    demoNote: {
      zh: '此為示意畫面，尚未串接真實資料；價格、分數、狀態與事件都是虛構的。',
      en: 'An illustrative view that is not connected to real data yet; prices, scores, states and events are made up.',
    },
  },

  'release-sentinel': {
    why: {
      zh: '白宮、聯準會、財政部的公告與重要經濟數據分散在不同網站，發布時間不固定，只能逐一上網站查看。',
      en: 'White House, Federal Reserve and Treasury releases and major economic data are spread across different sites and published at irregular times, so each site had to be checked by hand.',
    },
    does: {
      zh: '定時輪詢各來源（每 30 分鐘，數據公布前後提高頻率），只把新消息推送到 Discord 或 Telegram，自動去重並標註重要性。',
      en: 'Polls each source on a schedule (every 30 minutes, more often around data releases), pushes only new items to Discord or Telegram, removes duplicates and tags each item with an importance level.',
    },
    guide: [
      { name: { zh: '輪詢一次', en: 'Poll once' }, text: { zh: '立即檢查所有來源，新消息出現在下方 Discord 頻道。', en: 'Checks all sources now; new items appear in the Discord channel below.' } },
      { name: { zh: 'Discord 推播', en: 'Discord alerts' }, text: { zh: '每則提醒標示來源與重要性；經濟數據附實際值、前值與是否修正。', en: 'Each alert shows its source and importance; economic data includes the actual and previous values and whether it was revised.' } },
      { name: { zh: 'HTML 收件匣', en: 'HTML inbox' }, text: { zh: '歷史提醒彙整成單頁，依來源與重要性統計。', en: 'Past alerts on one page, counted by source and importance.' } },
    ],
  },

  tradeledger: {
    why: {
      zh: '台股、美股、港股的交易紀錄分散，持股成本、損益與多幣別換算都要手動彙算。',
      en: 'Trades in Taiwan, U.S. and Hong Kong stocks were tracked separately, and holding cost, P&L and currency conversion had to be worked out by hand.',
    },
    does: {
      zh: '每筆交易只記錄一次，系統自動彙整持股、平均成本、市值、損益與報酬率，掌握持倉變化；資料可匯出備份。',
      en: 'Each trade is recorded once, and holdings, average cost, market value, P&L and return are compiled automatically to track holding changes; the data can be exported as a backup.',
    },
    guide: [
      { name: { zh: '總覽', en: 'Overview' }, text: { zh: '帳戶總值、持股市值、已實現與未實現損益，以及市值前五大持股。', en: 'Account value, market value, realized and unrealized P&L, and the top five holdings by value.' } },
      { name: { zh: '我的持股', en: 'Holdings' }, text: { zh: '由交易紀錄自動彙總各檔股數、成本與損益。', en: 'Shares, cost and P&L per stock, compiled from the trade history.' } },
      { name: { zh: '交易流水、新增紀錄', en: 'Transactions, New record' }, text: { zh: '買進、賣出與股息逐筆記錄，含幣別與匯率。', en: 'Every buy, sell and dividend, with its currency and exchange rate.' } },
    ],
    limits: [
      { zh: '交易日誌、技術線型與 LLM 分析頁面尚未啟用。', en: 'The journal, chart and LLM analysis pages are not enabled yet.' },
    ],
  },

  'component-check-tool': {
    why: {
      zh: '元件狀態存放在 SQL Server，過去透過舊的 VBS 腳本查詢，出錯時難以排查，需要確認狀態的人只能等待回覆。',
      en: 'Component status is kept in SQL Server and used to be queried with an old VBS script that was hard to troubleshoot, so people who needed a status often had to wait for an answer.',
    },
    does: {
      zh: '改寫為桌面工具並沿用原查詢邏輯：支援單筆與批次查詢，異常元件優先列出，所需檔案勾選後批次下載，相關人員可以自行快速確認。',
      en: 'A desktop rewrite with the same lookup logic: single and batch lookups, problem components listed first, and batch download of the selected files, so people can check status themselves.',
    },
    guide: [
      { name: { zh: '單隻查詢、批量查詢', en: 'Single, Batch' }, text: { zh: '查詢單一元件，或匯入清單批次查詢。', en: 'Look up one component, or import a list for a batch lookup.' } },
      { name: { zh: '查詢結果', en: 'Results' }, text: { zh: '各元件狀態與 EOL 日期（正常、即將到期、已過期、查無資料），異常優先排序。', en: 'Status and EOL date for each component (OK, expiring soon, expired, not found), with problems first.' } },
      { name: { zh: '下載', en: 'Download' }, text: { zh: '批次下載勾選的元件，完成後統計成功、略過與失敗數量。', en: 'Batch download of the selected components, with counts of successes, skips and failures.' } },
    ],
  },

  'iso-sha256-validator': {
    why: {
      zh: '批次取得的 ISO 映像需逐一計算 SHA-256 並與官方值比對，耗時且容易誤判。',
      en: 'Each batch of ISO images had to be hashed one by one and checked against the official values, which was slow and error-prone.',
    },
    does: {
      zh: '放進 ISO 所在的資料夾後執行，即可同時驗證多個檔案、自動比對並產出報告；設計成多數情況不必調整設定。',
      en: 'Run it from the folder that holds the ISOs and it verifies several files at the same time, compares them automatically and writes a report; it is designed to need no setting changes in most cases.',
    },
    guide: [
      { name: { zh: '主控台', en: 'Console' }, text: { zh: '逐檔顯示 PASS 或 FAIL，並標出缺少 .sha256 檔的 ISO。', en: 'PASS or FAIL for each file, with any ISO missing a .sha256 file flagged.' } },
      { name: { zh: '報表', en: 'Reports' }, text: { zh: '每次執行產出一份報告，檔名即反映結果，內容列出計算值與預期值。', en: 'A report for every run, named by its result, listing calculated and expected hashes.' } },
    ],
  },

  'wim-mount-tool': {
    why: {
      zh: '以 DISM 掛載、卸載 WIM 需要輸入冗長指令並記住映像索引；卸載參數選錯就會遺失修改。',
      en: 'Mounting and unmounting WIM images with DISM takes long commands and remembering image indexes, and a wrong unmount option discards changes.',
    },
    does: {
      zh: '以圖形介面完成掛載與卸載，卸載時明確選擇保留或捨棄變更；可同時掛載兩份映像、注入與管理驅動程式、編輯 WinPE 啟動腳本，掛載異常時一鍵修復。',
      en: 'A graphical interface for mounting and unmounting, with an explicit keep-or-discard choice on unmount. It can mount two images at once, inject and manage drivers, edit the WinPE startup script and repair a broken mount with one click.',
    },
    guide: [
      { name: { zh: 'WIM 掛載管理', en: 'WIM mounts' }, text: { zh: '兩個掛載點並列，選檔後列出所有映像索引；卸載時選擇保留或捨棄變更，異常可一鍵修復。', en: 'Two mount slots side by side; picking a file lists its image indexes. Choose keep or discard on unmount, and repair a broken mount with one click.' } },
      { name: { zh: '驅動管理', en: 'Drivers' }, text: { zh: '檢視映像內的驅動程式，可萃取、注入、移除或匯出清單。', en: 'View the drivers in an image and extract, inject, remove or export them.' } },
      { name: { zh: '腳本管理', en: 'Scripts' }, text: { zh: '直接編輯 WinPE 的 startnet.cmd，修改前可先備份。', en: 'Edit the WinPE startnet.cmd directly, with an optional backup first.' } },
    ],
  },

  'search-tool': {
    why: {
      zh: '測試失敗後，需要在多個資料夾與壓縮檔中逐一開啟、搜尋日誌並複製相關檔案，耗時費工。',
      en: 'After a test failure, logs had to be opened, searched and copied out one by one across many folders and archives.',
    },
    does: {
      zh: '以關鍵字一次搜尋所有可讀成文字的檔案（含 zip 壓縮檔），列出符合的內容，並依關鍵字分類複製、各自產出報告。',
      en: 'One keyword search covers every text-readable file, zip archives included, lists the matches, and copies them into one folder per keyword with a report for each.',
    },
    guide: [
      { name: { zh: '搜尋選項', en: 'Search options' }, text: { zh: '設定要包含與排除的關鍵字，也會搜尋 zip 壓縮檔的內容。', en: 'Keywords to include and exclude; zip archive contents are searched too.' } },
      { name: { zh: '搜尋結果', en: 'Results' }, text: { zh: '列出符合的檔案、命中的關鍵字與符合的內容。', en: 'Matching files, the keywords they hit and the matching text.' } },
      { name: { zh: '管理副檔名', en: 'Extensions' }, text: { zh: '分析資料夾內的檔案類型，再選擇要搜尋的類型。', en: 'Analyzes the file types in a folder so you can choose which to search.' } },
    ],
  },

  'compare-tool': {
    why: {
      zh: '規格表每次改版，都要把新舊 Excel 並排，逐列找出新增、刪除與修改，耗時又容易遺漏。',
      en: 'Every spec revision meant putting the old and new Excel files side by side and finding added, removed and changed rows by hand, which was slow and easy to get wrong.',
    },
    does: {
      zh: '一次比對即產出 Excel 差異報表，也能核對需求清單是否有遺漏或多出的項目；減少人為失誤，比對時間縮短約 95%。',
      en: 'One run produces an Excel difference report, and it can also check a requirement list for missing or extra items, reducing human error and cutting comparison time by about 95%.',
    },
    guide: [
      { name: { zh: '規格表比對', en: 'Spec compare' }, text: { zh: '新舊版比對、表格對清單比對、多份表格合併，或一次全部執行。', en: 'Old vs new, sheet vs list, merging several sheets, or all of them at once.' } },
      { name: { zh: '安裝需求比對', en: 'Install check' }, text: { zh: '依專案列出遺漏與多出的項目，可以只顯示異常。', en: 'Missing and extra items for a project, with a filter for problems only.' } },
      { name: { zh: '檔案改名', en: 'Rename files' }, text: { zh: '單檔或批次改名，改名後可直接帶入比對。', en: 'Rename one file or many and bring them straight into a comparison.' } },
    ],
  },

  'auto-connection-tool': {
    why: {
      zh: '每天開機都要手動連線多個網路共用資料夾；伺服器沒開或舊連線失效時，系統的錯誤訊息又難以判讀。',
      en: 'Several network shares had to be connected by hand at every startup, and Windows errors were hard to read when a server was down or an old connection had gone stale.',
    },
    does: {
      zh: '開機自動連線指定的共用資料夾：先確認伺服器可連線、清除失效連線、略過已連上的項目，失敗時指出是哪一台。並保護帳號密碼、避免外洩，也能用白名單限制哪些人能存取這些共用資料夾。',
      en: 'Connects the chosen shares at startup: it checks the servers are reachable, clears stale connections, skips shares already connected and names the server when a connection fails. It also protects the credentials against leaks, and a whitelist limits who can access those shares.',
    },
    guide: [
      { name: { zh: '建立連線', en: 'Connect' }, text: { zh: '逐台連線並回報每一台的結果。', en: 'Connects each server in turn and reports each result.' } },
      { name: { zh: '設定選項', en: 'Settings' }, text: { zh: '可設定開機自動連線、完成後自動關閉。', en: 'Connect at startup and close automatically when done.' } },
      { name: { zh: '示範情境', en: 'Demo scenario' }, text: { zh: '切換到「fs-demo-02 離線」，可以看到連線失敗時的提示。', en: 'Switch to “fs-demo-02 offline” to see the message for a failed connection.' } },
    ],
  },

  'timesheet-system': {
    why: {
      zh: '工時原本由員工手動填在 Excel；格式不一致或單日加總不等於 100% 時，行政人員月底就得花時間勘誤與整理。',
      en: 'Timesheets used to be filled in by hand in Excel. When formats differed or a day did not total 100%, admin staff had to spend time correcting and tidying them at month end.',
    },
    does: {
      zh: '把填報流程系統化、標準化：專案從清單選取，單日加總不是 100% 就無法送出，錯誤在填報當下就被擋下，行政人員可省下約 80% 的勘誤與整理時間。',
      en: 'Puts the process into one standard system: projects come from a list and a day that does not total 100% cannot be submitted, so errors are stopped at entry, saving admin staff about 80% of their correction and tidying time.',
    },
    guide: [
      { name: { zh: '員工填報', en: 'Employee entry' }, text: { zh: '即時顯示合計是否為 100%；可沿用前一次紀錄或從 Excel 匯入。', en: 'Shows right away whether the total is 100%; reuse the last entry or import from Excel.' } },
      { name: { zh: '本月工時紀錄', en: 'This month' }, text: { zh: '當月已填天數、完成率與每一筆紀錄。', en: 'Days filled in, completion rate and every entry for the month.' } },
      { name: { zh: '管理員後台', en: 'Admin console' }, text: { zh: '員工、部門與專案管理，以及工時匯出、鎖定與休假日設定。', en: 'Employee, department and project management, plus exports, locking and holidays.' } },
    ],
    limits: [
      { zh: '管理員後台（含報表匯出）尚在開發。', en: 'The admin console, including report export, is still in development.' },
    ],
    demoNote: {
      zh: '管理員後台為開發中功能，此處僅為示意，並省略登入流程。',
      en: 'The admin console is in development, so it is illustrative here, and sign-in is left out.',
    },
  },
};
