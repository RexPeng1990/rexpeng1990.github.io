---
name: pf-to-spec
description: "Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed."
---

<!-- 正文逐字取自個人技能 ~/.claude/skills/to-spec/SKILL.md（2026-12-05 複製）。
通用版更新時人工比對；本專案只改檔尾的「本專案裁決」。 -->

This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT interview the user; just synthesize what you already know.

The issue tracker and triage label vocabulary should have been provided to you. If not, tell the user to run `/setup-matt-pocock-skills`.

## Process

1. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the spec, and respect any ADRs in the area you're touching.

2. Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better - the ideal number is one.

Check with the user that these seams match their expectations.

3. Write the spec using the template below, then publish it to the project issue tracker. Apply the `ready-for-agent` triage label - no need for additional triage.

<spec-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

A LONG, numbered list of user stories. Each user story should be in the format of:

1. As an <actor>, I want a <feature>, so that <benefit>

<user-story-example>
1. As a mobile bank customer, I want to see balance on my accounts, so that I can make better informed decisions about my spending
</user-story-example>

This list of user stories should be extremely extensive and cover all aspects of the feature.

## Implementation Decisions

A list of implementation decisions that were made. This can include:

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications from the developer
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets. They may end up being outdated very quickly.

Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

## Testing Decisions

A list of testing decisions that were made. Include:

- A description of what makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests (i.e. similar types of tests in the codebase)

## Out of Scope

A description of the things that are out of scope for this spec.

## Further Notes

Any further notes about the feature.

</spec-template>

## 本專案裁決

- **落點**：規格寫進最近的既有 issue（更新 body 或留言）；沒有既有 issue 才開新票。
  規格與證據只有一份主要來源，不再複製成 brief、spec 檔或 handoff。
- **發布後接續**：已接受方向內的規格由主 agent 自行完成並發布，接著依 DEVELOPMENT 執行
  拆分或實作，不以規格完成再設一個「請同意下一步」節點。
- **接縫由 agent 決定並說明**：優先使用既有最高可觀察接縫；只有選擇會改變產品行為、
  驗收範圍、成本或重大風險時才交擁有者裁決。這項裁決覆寫正文的固定確認要求。
- **篇幅按風險與範圍**：一般變更的 user stories 只列會改變驗收的那些；高風險契約
  （公開頁面上的個人資訊與工作相關描述（可能洩漏機密）、部署設定（`.github/workflows/`、`astro.config.mjs`））補足失敗處置、相容性與回復方法。
- **Issue 慣例已備好**：正文要求先備妥的 issue tracker 與標籤慣例，在本專案就是
  `docs/agents/issue-tracker.md`；不執行 `/setup-matt-pocock-skills`，也不請擁有者執行。
- **`ready-for-agent`** 依 `docs/agents/issue-tracker.md` 的限制；不符合的票不貼。
