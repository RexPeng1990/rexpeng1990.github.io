# Rex Peng — Portfolio

我的作品集網站（中文／English）：https://rexpeng1990.github.io

## 本機開發

```bash
npm install
npm run dev
```

打開 http://localhost:4321 。

## 修改內容

- 自我介紹、聯絡方式、技能：`src/data/site.ts`
- 專案清單：`src/data/projects.ts`

push 到 `main` 會自動部署到 GitHub Pages。

## 開發流程

這個 repo 用 AI agent（Claude Code、Codex）協助開發，規則如下：

- `AGENTS.md`：安全基線，哪些事 agent 可以自己做、哪些要先請准，以及網站內容的硬性規則。
- `docs/DEVELOPMENT.md`：計畫、風險分級、驗證與審查的流程。
- `docs/AI_COLLABORATION.md`：多個 agent 或對話之間怎麼分工。
- `docs/agents/issue-tracker.md`：什麼事情要開 issue。
- `CLAUDE.md`：Claude 開工時載入的規則，以及網站的技術、檔案結構與設計慣例。
