[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [← 5. Rules](05-rules.md)

# 6. Getting started

You don't have to build all of this at once. Some parts go in from the start, and others can wait until you're used to it. The order is the same for a new project and for one already under way.

## What you need

You set up just one thing: your first AI, the lead agent. It sets up the rest. Ask it to read this chapter and get everything ready. It handles the installs, the configuration, and any steps in the browser.

| What | Set up by | Examples and notes |
|---|---|---|
| A CLI for the lead agent | You | Claude Code, Codex CLI, or Gemini CLI / Antigravity CLI (pick one) |
| CLIs for one or two reviewer agents from other companies | AI | If Claude leads: Codex CLI and Gemini CLI / Antigravity CLI |
| A folder for GTRs (task records) | AI | By default, keep GTRs in the same repository as the code, so they are versioned alongside it and other people and their AI can search past ones. If your tasks span several repositories, set up a suitable repository for them. A shared folder works too, if that makes sharing easier in your organization. Wherever they go, never keep them only on your own machine |
| git | AI | To keep a history of the harness (rules, skills, guardrails) |

The lead agent must be able to call the reviewer CLIs non-interactively: pass the request as an argument or a file, and get the answer back.

During setup, you only make decisions and handle what the AI can't. Decide up front what may be sent to other companies' AI (see [Sending data to another provider safely](03-xpr.md#sending-data-to-another-provider-safely)). The AI can't, for example, install something your organization's policy blocks or complete a sign-in that needs you to verify your identity. If something is blocked, the AI shouldn't work around it; have it tell you exactly what you need to do. Some agents can even complete a subscription sign-up once you've approved the terms and cost. How far the AI can go depends on the agent and your organization.

## The order

<img src="images/steps.svg" alt="Start with GTR, XPR, and ZTR, which you can begin just by asking in plain words. Once you're used to it, add one source of rules and decide where rules live. When you notice mistakes, enforce rules with guardrails. Once the rules pile up, measure whether they work. Keep adding as you go. You ask, and the AI builds it">

| What to add | Why |
|---|---|
| [GTR](02-gtr.md), [XPR](03-xpr.md), [ZTR](04-ztr.md) | They depend on each other, so put all three in from the start (see [Why people don't need to read the code](01-overview.md#why-people-dont-need-to-read-the-code)). Leave one out, and people end up back in the code |
| [One source of rules](05-rules.md#one-source-of-rules), [where rules live](05-rules.md#where-rules-live) | Files maintained separately for each AI drift apart |
| [Enforcing rules with guardrails](05-rules.md#enforcing-rules-with-guardrails) | When you've pointed out the same thing twice, another written rule isn't enough |
| [Measuring whether rules work](05-rules.md#measuring-whether-rules-work) | When you want fewer rules, this tells you which ones can go |

## Having your AI build it

For an overview of what there is to build, see the diagram in [What to build](05-rules.md#what-to-build). Give your lead agent the parts you want and have it build what fits your environment.

1. Have the lead agent read the chapter you want, then ask: "Write a plan in a GTR for building this methodology with the CLIs we have here."
2. Have it show the plan to the reviewer agents (XPR).
3. If the GTR has open questions, answer them in chat, then let it build. You don't read the resulting rules or hook code ([5. Writing, enforcing, and measuring rules](05-rules.md)). For guardrails (hooks), have it also write tests for both what should be blocked and what should pass.
4. Use it every day. Have the lead agent fix the mistakes it notices on its own, writing a GTR first. When you notice something it hasn't, report it in chat (see [Fix the harness every day](01-overview.md#fix-the-harness-every-day)).

## What each CLI offers

These docs leave out CLI-specific syntax, such as hook event names, how to block an action, and where skills go, because it changes from release to release. Have your lead agent read the official documentation when it builds something.

| CLI | Instruction file | Guardrails and skills |
|---|---|---|
| [Claude Code](https://code.claude.com/docs) | CLAUDE.md | Hooks, skills, subagents |
| [Codex CLI](https://developers.openai.com/codex) | AGENTS.md | Hooks, skills, subagents |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | GEMINI.md (can be configured to read AGENTS.md as well) | Hooks, skills, subagents |

- On the free tier and on Google AI Pro and Ultra, Google has [moved Gemini CLI users to Antigravity CLI](https://github.com/google-gemini/gemini-cli), so use [Antigravity CLI](https://antigravity.google/docs) there. Gemini CLI remains available for enterprise licenses and paid API keys. The entries for Gemini CLI in these docs come from its own documentation, so check the Antigravity documentation for the differences.
- Claude Code, Codex CLI, and Gemini CLI all have hooks that run before and after tool use and at the end of a turn, skills that are read on demand, and subagents for delegating part of the work to an agent with its own context. Event names and ways to block differ between CLIs and change between versions, so have your agent read the current documentation before building.
- Share the content of the rules, but have the lead agent build guardrails and skills separately with each CLI's own features. Don't expect them to behave the same everywhere.
- Hooks are not a last line of defense. ([The Codex CLI hooks documentation](https://developers.openai.com/codex/hooks) also says that hooks are not a complete enforcement boundary.) That's why the written rules stay (see [Keep the written rule even with a guardrail](05-rules.md#keep-the-written-rule-even-with-a-guardrail)).

---

[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [← 5. Rules](05-rules.md)
