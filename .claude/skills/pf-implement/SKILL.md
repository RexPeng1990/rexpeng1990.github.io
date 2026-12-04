---
name: pf-implement
description: "Implement a piece of work based on a spec or set of tickets."
---

<!-- 正文逐字取自個人技能 ~/.claude/skills/implement/SKILL.md（2026-12-05 複製）。
通用版更新時人工比對；本專案只改檔尾的「本專案裁決」。 -->

Implement the work described by the user in the spec or tickets.

Use /tdd where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once done, use /mattpocock-code-review to review the work.

Commit your work to the current branch.

## 本專案裁決

- **先貼計畫再動手**：載入本技能後、寫第一行程式前，先在對話貼出 DEVELOPMENT「事前計畫」
  表的全程步驟與要測的接縫；普通技術選擇說明後繼續，不等待確認。
- **接縫先定**：由 agent 選擇並寫出要測的接縫；缺陷修正先取得能辨識錯誤的失敗測試，
  做不到就記錄具體限制與替代驗證。
- **品質模式**：候選版本跑 `npm run build` 一次；迭代中只跑受影響的檢查。
- **檢查以本專案實際有的為準**：正文提到的 typecheck、單檔測試與完整測試，本專案沒有的
  就不執行，也不回報為通過。
- **風險分級審查**：固定基準是本任務起始 commit，Spec 與 Standards 結果分開記錄與處置；
  審查者數量依 DEVELOPMENT 第 4 節，覆寫正文及通用技能的固定雙代理要求。
- **持續交付**：完成一票、子代理交回或工作分支整合後，自行接續已接受任務的下一步。
- **commit 只含本任務成果**；工作分支推送與非 `main` 合併已授權，更新
  `main` 前才做一次成果審查。
- **驗收未完用 Refs**：仍連到待部署、啟用或外部驗收的 issue 使用 `Refs #N`；合併本身
  完成整張票驗收才用 `Closes`／`Fixes`。
- **交付證據與成果說明分開**：issue 保留完整修改路徑、審查發現處置與實際使用的技能；
  對話先說原本問題、實際改善與驗證。
