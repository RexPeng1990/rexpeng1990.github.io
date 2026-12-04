# pstack 試用紀錄

試用的流程規則見 [PSTACK_TRIAL.md](PSTACK_TRIAL.md)。這份紀錄寫實際跑起來的情況，
給擁有者決定 pstack 的去留。每一點標明是實測、推論還是猜測。

## 設定（2026-12-05）

- 安裝：`pstack@cursor-plugins` 0.15.51，user scope，`claude plugin list` 顯示已啟用。
- 設定步驟照 `skills/setup-pstack/SKILL.md` 與 `docs/harness/claude-code.md` 完成。
  偵測到的模型是 `Agent` 工具接受的 `opus`、`sonnet`、`haiku`、`fable`，effort 從 `low` 到 `max`。
  擁有者選了預算 large。Gemini 席位依對照表改成 `inherit-parent`。結果寫在
  `~/.claude/rules/pstack-models.md`。
- setup 第 7、8 步會提議產生 verification skill 與 formal verification skill，結果見下方第一件任務。

## 比原流程好的地方

- （實測）poteto-mode 的停點比原流程少但更明確：可回退的事直接做，部署、刪資料、對外訊息才停。
  這個 repo 每次更新 `main` 都會部署，所以合併前停下來是 poteto-mode 自己的規則，
  不必靠我們額外加一道關卡。

## 比原流程差的地方

- （實測）pstack 為 Cursor 寫，Claude Code 只能靠對照表翻譯。每個技能開頭都要求先讀對照表，
  寫程式的子代理也要讀 `worker.md` 和 poteto-mode `SKILL.md`，前置閱讀量比原流程大。
- （實測）Gemini 用不到，所以跨廠商評審池在 Claude Code 沒有可用的評審，
  `arena` 的交叉評審等於失效。

## 在 Claude Code 被跳過或改變的步驟

- （實測）poteto-mode 標了 `disable-model-invocation`。agent 用 Skill 工具呼叫會被拒絕，
  錯誤訊息要求由擁有者自己輸入 `/pstack:poteto-mode`，並且不准 agent 用其他方式照做。
  所以每件任務都要由擁有者親自輸入指令啟動，agent 無法自己進入 poteto-mode。

## 第一件任務：issue #1 簡化專案狀態欄位

擁有者在對話輸入 `/pstack:poteto-mode` 加任務內容啟動。poteto-mode 把它歸到 Refactoring playbook。
成果是 PR #8，三個 commit：型別收斂（輸出不變）、兩個專案的標籤改正、刪掉重述程式的註解。

實際跑過的步驟：

1. 第一則訊息重述目標與最小改動，沒有寫計畫表。
2. 先固定現有行為：把建置好的 `dist/` 整份留底，再用一支小腳本列出每個詳細頁的狀態標籤。
3. 型別與資料的修改交給 `pstack:poteto-agent` 子代理（opus high）。
4. 主 agent 自己重跑檢查，沒有只信子代理的回報。
5. 交給 `pstack:comment-sicko` 子代理做 no-comments，刪了 4 則註解。
6. 開 PR（ready，不是 draft），內文用 Why／What changed／Scope／Tradeoffs／Blast Radius／Verification。
7. 交給另一個沒寫程式的子代理，在瀏覽器比對修改前後的頁面，把 `PASS`／`PASS+NOTES`／`FAIL` 貼到 PR 留言。

驗證結果是 `PASS+NOTES`。11 個專案、22 個詳細頁中只有預期的 4 頁改變，390px 與桌機寬度的中英文頁都正常，
網站本身沒有主控台錯誤。NOTES 是 TradeLedger 的標籤要不要改，交給擁有者決定。

2026-12-05 擁有者同意後合併（merge commit `36cb102`），部署成功。線上頁面的工時系統與 Purr 中英文標籤都已改成
「持續更新中／Actively updated」，TradeLedger 維持「已完成」。

### 比原流程好的地方

- （實測）Refactoring playbook 要求先固定行為才動結構。這次因此能證明第一個 commit 的建置結果和原本逐位元相同，
  第二個 commit 的標籤差異也只有預期的 4 行（2 個專案 × 中英文）。原流程只要求「跑 build 加看頁面」，
  抓不到「看起來一樣但其實變了」的情況。
- （實測）把「結構調整」和「內容修正」拆成不同 commit。擁有者看第二個 commit 就知道公開頁面改了什麼。
- （實測）驗證者沒有寫程式，而且照訪客的方式看頁面。原流程的審查者讀 diff，不一定實際打開頁面。
- （實測）no-comments 找出一則和程式脫節的註解（`ProjectDetail.astro` 提到已經不存在的 `running`）。
- （推論）PR 內文有固定標題，Tradeoffs 一節逼我寫出沒做的事（TradeLedger 標籤、`repo` 改名），擁有者審查時比較容易看到。

### 比原流程差的地方

- （實測）12 行的改動派了 3 個子代理：實作約 9.8 萬 token、68 秒，no-comments 約 9.1 萬 token、47 秒，
  驗證約 13.3 萬 token、160 秒，合計約 32 萬 token、4.6 分鐘，還不含主 agent 自己。
  原流程這種大小的改動由主 agent 自己改、自己審。
- （實測）no-comments 刪掉了「工作上的工具請避免寫出客戶名稱」這則提醒。這個技能的規則是：沒有程式強制的
  限制型註解，就刪掉並回報。這條規則在 `AGENTS.md` 仍然有效，但手動改 `projects.ts` 的人看不到了。
  這個 repo 最在意的就是機密，這一刪的取捨值得擁有者判斷。擁有者看過 PR 後決定加回來，
  再合併（`1504a7f`）。也就是說，這一點擁有者否決了 poteto-mode 的做法。
- （實測）comment-sicko 順手提出 `Project.repo` 改名的建議，超出 issue 範圍。poteto-mode 要主 agent 判斷，
  我沒有做，寫進 PR 的 Tradeoffs。
- （推論）PR 內文的英文標題，對不讀程式的擁有者不如原流程的「以前／現在」說明直白。

### 在 Claude Code 被跳過或改變的步驟

- Skipped in Claude Code: `/deslop`。`cursor-team-kit` 沒有安裝。
- Skipped in Claude Code: `control-ui`。`cursor-team-kit` 沒有安裝，改用 Claude 內建瀏覽器加 `scripts/serve-dist.mjs`。
- 驗證者原本是 Cursor cloud agent，改成本機子代理。
- Refactoring playbook 說發現 bug 要「拆出去，先上結構調整」。我拆成同一個 PR 的不同 commit，沒有拆成兩個 PR，
  因為每次合併到 `main` 都會部署，擁有者也要多審一次。
- 這個 repo 的 PR 沒有 CI，Babysit 沒有東西可以等，所以沒有跑。
- 子代理的模型依 `pstack-models.md` 的 `swarm workers`（opus high），因為改動屬於機械性編輯。
  Refactoring 的預設是 opus xhigh，poteto-mode 允許依工作調降。
