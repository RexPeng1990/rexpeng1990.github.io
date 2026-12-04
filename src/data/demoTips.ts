// 第一次打開某個專案的互動展示時，展示上方的「可以先試試」提示卡內容。
// 每一句只提畫面上真的有的按鈕與分頁（照各展示的實際文字撰寫），中英意思相同。
// 展示改版、按鈕改名時要一起更新。
import type { Lang } from './site';

export const demoTips: Record<string, Record<Lang, string[]>> = {
  'quantitative-trading': {
    zh: ['左側選單可切換 8 個分頁，例如「紀錄」「完整研究」。', '標題區右側可切換「日盤」「夜盤」兩個場次。', '第 8 頁「練習盤」可以逐根播放 K 棒、自己下單，再按「結算」。'],
    en: ['Use the left menu to move between the 8 pages, such as Records and Full research.', 'Switch between the Day session and Night session on the right of the title area.', 'Page 8, Practice, replays candles bar by bar so you can place orders and then Settle.'],
  },
  'purr-stock-assistant': {
    zh: ['上方可切換「Dashboard」和「Watchlist」。', '點「[今日熱門]」「[高風險]」等標籤篩選股票。'],
    en: ['Switch between Dashboard and Watchlist at the top.', 'Click tags such as [Hot today] or [High risk] to filter the stocks.'],
  },
  'release-sentinel': {
    zh: ['按「輪詢一次」，模擬檢查一輪有沒有新發布。', '按「產生 HTML 收件匣」或「測試 Discord」，看推送出來的樣子。'],
    en: ['Press Poll once to simulate one round of checking for new releases.', 'Press Render HTML inbox or Test Discord to see what the alerts look like.'],
  },
  tradeledger: {
    zh: ['上方分頁可切換「我的持股」「交易流水」「技術線型」。', '在「新增紀錄」試著加一筆交易。'],
    en: ['Use the tabs to switch between Holdings, Transactions and Charts.', 'Try adding a trade under New record.'],
  },
  'component-check-tool': {
    zh: ['先選「單隻查詢」或「批量查詢」，再按「查詢」。', '查完先勾選要下載的元件，再按「下載」；或用「自選批量下載」挑選。'],
    en: ['Pick Single or Batch, then press Query.', 'After a query, tick the parts you want, then press Download, or use Pick and batch download.'],
  },
  'iso-sha256-validator': {
    zh: ['按「▶ 執行工具」，看它一次驗證一整批 ISO 的 SHA-256。'],
    en: ['Press ▶ Run the tool to watch it check the SHA-256 of a whole batch of ISOs.'],
  },
  'wim-mount-tool': {
    zh: ['左側可切換「WIM 掛載管理」「驅動管理」「腳本管理」。', '試著按「掛載 WIM」，再按「卸載 WIM」。'],
    en: ['Switch between WIM mounts, Drivers and Scripts on the left.', 'Try Mount WIM, then Unmount WIM.'],
  },
  'search-tool': {
    zh: ['按「開始搜尋」，看它在日誌與 zip 壓縮檔裡找檔案。', '「管理關鍵字」可以看分資料夾用的關鍵字。'],
    en: ['Press Search to watch it look for files in logs and zip archives.', 'Open Keywords to see the keywords used to sort files into folders.'],
  },
  'compare-tool': {
    zh: ['按「🚀 執行比對」，再按「📄 查看結果」看差異報表。', '左側的圖示可以切換到其他功能頁。'],
    en: ['Press 🚀 Run compare, then 📄 View result to see the difference report.', 'The icons on the left switch to the other pages.'],
  },
  'auto-connection-tool': {
    zh: ['按「🚀 建立連線」，看它逐一連上共用資料夾。', '再按「🔍 檢查狀態」看連線結果。'],
    en: ['Press 🚀 Connect to watch it connect to each shared folder.', 'Then press 🔍 Check status to see the results.'],
  },
  'timesheet-system': {
    zh: ['在「員工填報」按「+ 新增一列」填工時，加總不是 100% 時會提醒。', '切到「管理員後台」看管理者的畫面。'],
    en: ['On Employee entry, press + Add row to log hours; it warns you when the total is not 100%.', 'Switch to Admin console to see the admin view.'],
  },
};
