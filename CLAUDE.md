# Rex Peng 作品集網站

求職用的個人作品集，中英雙語，部署在 GitHub Pages（https://rexpeng1990.github.io）。
請用繁體中文（台灣用語）跟使用者溝通。

@AGENTS.md

@docs/DEVELOPMENT.md

上方的安全基線與開發流程隨本檔載入，開工及範圍改變時依 DEVELOPMENT 第 1 節路由；
派工與跨對話協作見 `docs/AI_COLLABORATION.md`。本檔補 Claude 特有的執行方式，以及這個
網站的技術、檔案結構與文案、設計慣例。不論任務怎麼要求都要成立的內容規則（中英雙語、
只寫查證過的事實、私人 repo 不放連結、不洩漏工作機密、互動展示只用假資料）寫在
`AGENTS.md` 的 Domain invariants，這裡不重複。

**pstack 試用期間**：擁有者用 `/pstack:poteto-mode` 開頭的任務，開發流程以 poteto-mode 為準；
沒有用這個指令開頭的任務照原流程。本檔「任務與模型」「審查、技能與
交付」「額度與計費護欄」以及 DEVELOPMENT、AI_COLLABORATION 中被取代的條文，列在
`docs/PSTACK_TRIAL.md`；沒列到的照舊有效。

## 任務與模型

- Claude 獨立負責擁有者交付的任務，自己規劃、選擇執行模型與驗收。
- 複雜規劃由適任高階模型完成；介面、失敗處置與驗收清楚後，優先評估中階模型承接完整
  實作、測試與一般修正，簡單抽取可用輕量模型。這是投入建議，不是拒絕其他配對的理由。
- 高風險指實際改變公開頁面上的個人資訊與工作相關描述（可能洩漏機密）、部署設定
  （`.github/workflows/`、`astro.config.mjs`）；需要適任高階獨立審查。只修正這些模組的
  文案不自動升級。
- 真正派工時明傳模型；effort 使用當次工具確實支援的控制方式。子代理若只能繼承母對話的
  effort，據實標示，不假造覆寫。
- 規格只解決重要契約與取捨，不為較小模型逐行預寫實作。執行者發現設計缺口時帶證據回報
  主 agent；普通錯誤自行修正。

## 審查、技能與交付

主 agent 依 DEVELOPMENT 第 1 節自主判定並執行適用技能，告知後繼續完整交付，不等擁有者
逐站輸入指令或核准。技能不可用時直接相稱替代並如實標明。所有實質程式變更完成規格與標準
兩觀點審查，審查者數量依第 4 節的風險分級。

專案版技能放在 `.claude/skills/`（`pf-to-spec`、`pf-to-tickets`、`pf-implement`），正文取自
個人層級的通用技能，檔尾的「本專案裁決」覆寫通用版的固定確認站。

只有真正移交或暫停才寫 handoff。普通工作分支推送與非 `main` 合併依 `AGENTS.md` 自主
完成；更新 `main` 前交代實務改善並做一次成果審查。

## 額度與計費護欄

- 不自動使用 usage credits、購買額度或啟用額外計費選項。原方案額度不足時評估已涵蓋且
  適任的替代模型；無法確認費用或需要新增支出時先由擁有者決定。
- 不啟用未核准的排程、daemon 或自動重派。effort 不可用時據實處理，不以靜默降級冒充
  符合指定投入。

## 技術

- Astro 靜態網站，沒有前端框架、沒有 CSS 框架。
- `npm run dev` 本機預覽（http://localhost:4321），`npm run build` 輸出到 `dist/`。
- push 到 `main` 後，`.github/workflows/deploy.yml` 會自動建置並部署到 GitHub Pages。
- 字型用 Fontsource 套件從本站提供。頁面不載入任何第三方資源（訪客 IP 不外流，避開 GDPR 問題）；
  `npm run build` 最後會跑 `scripts/check-no-third-party.mjs`，發現外部字型、樣式、腳本或圖片就讓建置失敗
  （檢查本身的測試：`node --test "scripts/*.test.mjs"`）。

## 檔案結構

- `src/data/site.ts`：個人資料、自我介紹、介面文字、技能清單。
- `src/data/projects.ts`：各分類的專案清單（首頁照這個順序，不另設主力專案）；每個專案的 `slug` 決定詳細頁網址。
- `src/data/details.ts`：各專案詳細頁的「要解決的問題／做了什麼／目前還做不到」。**改內容幾乎只需要動這三個檔案。**
- `src/components/Portfolio.astro`：首頁版面與樣式，中英文共用。
- `src/components/ProjectDetail.astro`：專案詳細頁版面，依 `slug` 選擇對應的互動展示。
- `src/components/demos/`：每個專案一個互動展示（`*Demo.astro`），共用 `DemoFrame.astro`（視窗外框）與 `util.ts`。
- `src/styles/shared.css`（吊牌、段落標題、跳到主要內容等共用元素）、`src/styles/demo.css`（互動展示共用樣式）。
- `src/pages/index.astro`、`src/pages/en/index.astro`、`src/pages/projects/[slug].astro`、`src/pages/en/projects/[slug].astro` 只負責傳入語言與專案。
- `src/pages/404.astro`：網址打錯時的頁面，中英並列。
- `src/data/demoTips.ts`：第一次打開展示時的「可以先試試」提示，只寫畫面上真的有的按鈕；展示改版或按鈕改名時要一起改。
- `public/thumbs/`：首頁的專案縮圖，用 `scripts/make-thumbs.ps1` 從各詳細頁的展示截圖產生（`scripts/serve-dist.mjs` 是它用的暫時伺服器）；展示畫面改了就重跑。

## 互動展示慣例

- 動態產生的元素用 `demo.css` 的全域樣式，不要用 scoped style。
- 失敗／警告狀態用 `--fail`／`--warn`，只限展示內使用；黃色吊牌不用在展示裡。

## 文案慣例

- 文案用平實的主動語氣，說明專案解決什麼問題，不寫行銷用語。

## 設計規則

- 風格：淺色星際。月光白底 `--paper`、深藍墨色 `--ink`、鋼灰 `--steel`、驗證綠 `--pass`、檢驗吊牌黃 `--tag`；
  星雲紫 `--nebula`（裝飾）／`--nebula-ink`（文字）只用在星星、軌道、衛星與滑過、目前位置等狀態。
- 太空元素（星空、行星、衛星、太空站、火箭、天線）只放在視覺與動畫上；按鈕、導覽與標題的文字一律用一般用語，
  讓人一看就知道點了會去哪。太空元件放在 `src/components/space/`，互動腳本在 `SpaceMotion.astro`。
- 黃色吊牌（`.tag`）只用在語言切換與專案狀態；其餘黃色只當小面積裝飾（指示燈、火箭色帶），不當文字底色。
- 字型：Archivo（英文，名字用最寬的 125%）＋ Noto Sans TC（中文）。
- 版面寬度填滿 16:9 寬螢幕（`--page-max`，最多約 1600px；兩側留白 `--gutter` 隨螢幕縮放），手機改成單欄。
  寬螢幕多出來的空間給並排版面與互動展示；段落行寬仍不超過 64ch（`--measure`）。
- 版面靠左對齊；專案用列表分隔線呈現，不要改成一格一格的卡片。
- 簡潔不等於陽春：版面乾淨整齊，但內容要充實、有互動感，讓人覺得有趣、願意停留。
- 歡迎加入動畫與轉場（換頁轉場、滑過與點擊回饋、進場效果等），用來引導視線、回應操作、串起頁面。
  做法以效能為準：只動 `transform`／`opacity`，不動寬高、邊距等會重新排版的屬性；不放影片背景；
  新增動畫函式庫前先依 `AGENTS.md` 核對來源與授權。一律尊重 prefers-reduced-motion，開啟時改顯示靜態結果。
- 改完版面的檢查方式見 `docs/DEVELOPMENT.md` 第 3 節（390px 與桌機寬度、中英文頁）。
