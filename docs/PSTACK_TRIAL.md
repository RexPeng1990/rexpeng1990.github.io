# pstack 試用期間的流程

從 2026-12-05 起，這個 repo 的開發流程以 pstack 的 `poteto-mode` 為準，直到擁有者看過
[試用紀錄](pstack-trial-log.md)後決定去留。擁有者的決定：「衝突沒關係，但他應該有他的道理，
我們應該用他那一套來試試看，可以改寫我們的標準。」

- 版本：`pstack@cursor-plugins` 0.15.51，以 user scope 安裝。
- 啟動：由擁有者在 Claude Code 輸入 `/pstack:poteto-mode` 加任務內容。poteto-mode 標了
  `disable-model-invocation`，agent 不能自己啟動，也不能自行照它的流程做。啟動後，poteto-mode
  引用的其他 pstack 技能（`architect`、`unslop`、principle 系列等）多半也會被 Skill 工具拒絕，
  這時 agent 依對照表直接讀 plugin 內的 `skills/<名稱>/SKILL.md` 照做。
- 名稱對照：pstack 用 Cursor 的工具名，對照表在 plugin 內 `docs/harness/claude-code.md`。
- 模型：每個角色用哪個模型、哪個 effort，以 `~/.claude/rules/pstack-models.md` 為準
  （預算 large，寫程式與判斷用 `opus xhigh`，雜務用 `opus high`，Gemini 席位改成 `inherit-parent`）。

本檔只適用於擁有者用 `/pstack:poteto-mode` 開頭的任務；其他任務照原流程（擁有者 2026-12-05 決定）。
本檔只列被取代的條文。沒列到的條文照舊有效。

## 被取代的條文

| 原條文 | 試用期間改成 | 原因 |
| --- | --- | --- |
| `AGENTS.md`「Before any task that performs work, explain the purpose, steps, verification and completion」；`DEVELOPMENT.md` §1「事前計畫與階段完成標準」的十階段表與「計畫調整與新增事項」 | 第一則訊息只重述目標，以及滿足目標的最小改動，然後直接做。功能任務改用 Feature playbook 的四項 throughput checkpoint（阻擋步驟、可平行的工作、共用狀態、最小拆分） | poteto-mode 不主張先寫完整計畫。它的理由是可回退的工作先做再給人看，比先等人看計畫便宜（Never Block on the Human） |
| `DEVELOPMENT.md` §1 技能觸發表（grilling、`pf-to-spec`、`pf-to-tickets`、`pf-implement`、兩觀點審查技能）；`CLAUDE.md`「專案版技能」段 | 依任務類型開 poteto-mode 的 playbook（Feature、Bug fix、Investigation、Visual parity 等），由 playbook 決定何時用 `architect`、`arena`、`interrogate`、`swarm`、`tdd`、`unslop`、`technical-writing` | 兩套路由並存時 agent 會兩邊各做一半。`.claude/skills/pf-*` 留在 repo，試用期間不用 |
| `DEVELOPMENT.md` §1「依變更風險選擇流程」、§4 審查分級表與 Spec／Standards 兩軸；`CLAUDE.md`「審查、技能與交付」的兩觀點審查 | 寫程式的 agent 不驗收自己的成果。Feature 與 Bug fix 由子代理實作，主 agent 審 diff。合併前由沒寫這段程式的 verifier 照使用者的操作方式實際跑一次，回報 `PASS`、`PASS+NOTES` 或 `FAIL`。設計有爭議時跑 `interrogate` 面板。**本專案補充**：改到 `AGENTS.md` Domain invariants 或部署設定的變更一律跑 `interrogate` | poteto-mode 認為作者自審和綠燈 CI 都不算結論，只有實際跑過的人給的結論才算。它用「實際跑過」取代「多一位讀 diff 的人」 |
| `DEVELOPMENT.md` §4 發現處置表（接受、不採納、延後、待釐清） | 每則審查意見各自判斷。只有能拿出證據的問題才擋 PR：當前 head 跑失敗、使用者會遇到的 bug，或這個 PR 寫錯的文件。其餘開 follow-up | poteto-mode 只擋能重現的問題，避免審查意見無限擴張 |
| `DEVELOPMENT.md` §4「糾正落點」 | 用 pstack 的 `correct` 技能：先試架構，再試型別、lint、測試，最後才寫文件，而且新檢查要先擋下一次真實的舊錯 | 兩者方向相同。`correct` 多一條「新檢查要證明擋得住真實舊錯」，並在指示檔維護規則對照表 |
| `CLAUDE.md`「任務與模型」；`docs/AI_COLLABORATION.md`「模型與投入」 | 依 `pstack-models.md` 的角色選模型：寫程式、修 bug、判斷與文字用 `opus xhigh`，雜務與驗證用 `opus high`。Fable 只在審查面板出現，除非擁有者指定或兩次 Opus xhigh 都沒過 | poteto-mode 依角色決定模型，不依「剩餘難度」臨場判斷 |
| `docs/AI_COLLABORATION.md`「多 Agent」的「同時最多 3 個子代理」與「派工 prompt 明寫先讀 `AGENTS.md`、`DEVELOPMENT.md`」；`AGENTS.md`「Agent skills」的「不強制額外 agent」 | 子代理用 `pstack:poteto-agent`，派工第一行是 `Read <poteto-mode 資料夾>/worker.md before anything else.`，再附 poteto-mode `SKILL.md` 的絕對路徑、目標與任務。每輪修正派新的子代理。Feature playbook 規定寫程式一定要交給子代理。面板大小依 playbook 與角色清單 | poteto-mode 要求寫的人和審的人分開，所以委派是必經步驟。`AGENTS.md` 由 Claude Code 自動載入，不必在派工裡重寫 |
| `DEVELOPMENT.md` §4「主幹前的一次成果審查」的五點說明格式；`AGENTS.md` 要求先寫實務問題與以前／現在情境 | PR 內文依 Opening a PR：40 行內，標題依序是 `## Why`、`## What changed`、`## Scope`、`## Tradeoffs`、`## Blast Radius`、`## Verification`，空的省略。內文用繁體中文寫。PR 一律以 ready 開，不開 draft | poteto-mode 把 PR 內文當成一分鐘看完的簡報，細節放連結 |
| `DEVELOPMENT.md` §1「開工時核對規則來源」；§1 技能表的 handoff 列 | 接手用 Session pickup playbook，暫停用 Pause safely playbook，長時間或無人看管的工作用 `show-me-your-work` 留決策紀錄 | poteto-mode 把前一段紀錄當成可信輸入，不重跑已完成的工作 |
| `CLAUDE.md`「額度與計費護欄」的「不啟用未核准的排程、daemon 或自動重派」 | Babysit、Autopilot 可以在當次對話內用 `/loop` 輪詢。跨對話的排程（cron、scheduled task、RemoteTrigger）與 daemon 仍要先問擁有者 | poteto-mode 的 Babysit 與 Autopilot 靠輪詢追 PR 狀態 |
| `AGENTS.md`「force pushing」需要逐次核准 | 只限 agent 自己開的工作分支，可以用 `git push --force-with-lease` 重整自己的 commit。`main`、別人的分支與公開 repo 的歷史改寫仍要先問 | Autopilot-full 要求負責 PR 的 agent 自己 rebase。`.git/hooks/pre-push` 仍會擋下不是從公開 repo 初始提交延伸的推送 |
| `DEVELOPMENT.md` §4「流程起始包對照提案」 | 試用期間暫停，改寫進[試用紀錄](pstack-trial-log.md)，試用結束後再決定要不要提案 | 試用結果還沒出來 |

## 合併 PR 仍然要擁有者同意

Autopilot-full 與 Shipping 會讓 agent 自己合併 PR。這個 repo 每次更新 `main` 都會部署公開網站，
而 poteto-mode 的 Autonomy 段本來就規定部署前要停下來。所以合併到 `main` 時，Shipping 與
Autopilot-full 一律停在 merge-ready（等於 Autopilot-stack），由擁有者看過再合併。
合併到非 `main` 的工作分支照 playbook 自己做。

這不是保留舊規則，而是 poteto-mode 自己的停點剛好落在這裡。

## 照舊有效的條文

- `AGENTS.md` 的 Domain invariants 全部有效。verifier 與 `interrogate` 都要檢查這些。
- `AGENTS.md` 的 Scope、Changes、Commands and resources、Dependencies、Secrets，以及上表沒列到的
  核准事項：repo 外的檔案、部署設定、公開 repo 的歷史、repo 可見性、私人 repo 連結、
  新公開的聯絡方式、`claude -p` 巢狀執行。poteto-mode 的 Autonomy 段同樣要求部署、刪資料、
  對外訊息前停下來。
- `DEVELOPMENT.md` §3 的檢查方式：`npm run build`、`npm run check`、390px 與桌機寬度、
  中英文頁。這是 poteto-mode「Prove It Works」要用的實際入口。
- 繁體中文溝通、收尾狀態行與時間戳記、`CLAUDE.md` 的技術、檔案結構、文案與設計規則。

## Claude Code 裡會跳過的步驟

pstack 是為 Cursor 寫的。下列步驟在 Claude Code 沒有對應工具，跑到時在回覆寫一行
`Skipped in Claude Code: <步驟>. <原因>.` 然後繼續。

- `cursor-team-kit` 的 `/deslop`、`control-ui`、`control-cli`：沒有安裝。網頁驗證改用
  `npm run dev` 加 Claude 內建瀏覽器，也就是 `DEVELOPMENT.md` §3 的做法。
- Cursor cloud agent、Automations、Bugbot：Claude Code 沒有。cloud agent 改成本 repo 內的 worktree。
- Gemini 審查席：Claude Code 不能用，改成 `inherit-parent`，所以跨廠商評審池沒有可用的評審。
- PR 的 CI：這個 repo 只有推到 `main` 才跑的 `deploy.yml`，PR 上沒有 CI 可以等。
