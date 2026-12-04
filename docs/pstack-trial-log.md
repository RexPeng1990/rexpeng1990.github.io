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

## 第一件任務

（待填）
