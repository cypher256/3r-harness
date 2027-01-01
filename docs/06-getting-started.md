[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; **6. Getting started**

# 6. Getting started

You don't have to build all of this at once. Some parts go in from the start, and you add the others over time. The order is the same for a new project and for one already under way.

<img src="images/steps.svg" alt="The order for adding things. Start by recording where your sources are, adopting GTR, XPR, and ZTR with hooks to enforce them, and setting up one source of rules with a place for each kind of rule. When you notice mistakes, enforce rules with guardrails. When rules pile up, measure whether they work. Keep adding as you go. You ask, and the AI builds it">

## What you need

You set up just one thing: your first AI, the lead agent. It sets up the rest. You also tell it where to find any sources it can't locate on its own (see [Record where your sources are first](#record-where-your-sources-are-first)). Paste the prompt from the [Quick start](../README.md#quick-start-have-your-ai-build-your-3r-harness) in the README, and the lead agent handles the installs, the configuration, and any steps in the browser.

| What | Set up by | Examples and notes |
|---|---|---|
| A coding agent to be the lead agent | You | Claude Code, Codex (also in the ChatGPT desktop app), or Antigravity CLI / Gemini CLI (pick one). It has to be able to edit files and run commands; a chat-only AI can't build or run a harness |
| One or two reviewer agents from other providers | AI | If Claude Code leads: Codex CLI and Antigravity CLI / Gemini CLI |
| A folder for GTRs (task records) | AI | By default, in the same repository as the code. For other choices, see [Key principles](01-gtr.md#key-principles) |
| git | AI | To keep a history of the harness (rules, skills, guardrails) |

- **The lead agent**: Use it from a terminal, an editor, a desktop app, a browser, or a phone. But whether hooks run, whether it can call the reviewers, and whether it can reach your sources depend on where you use it, so test that first (see [Check what works where you use it](04-ztr.md#check-what-works-where-you-use-it)).
- **The reviewer agents**: The lead agent must be able to call them non-interactively: pass the request as a command argument or a file, and get the answer back. So set up their CLIs (command-line versions), not their apps.

During setup, you only make decisions and handle what the AI can't.

- **What to decide up front**: What may be sent to other providers' AI (see [Sending data to another provider safely](03-xpr.md#sending-data-to-another-provider-safely)). If other AIs will take on jobs such as making images and videos or navigating websites, which AI does which job (see [The lead agent assigns each job to the AI that is best at it](04-ztr.md#the-lead-agent-assigns-each-job-to-the-ai-that-is-best-at-it)).
- **What the AI can't do**: For example, install something your organization's policy blocks, or complete a sign-in that needs you to verify your identity. If something is blocked, the AI shouldn't work around it; have it tell you exactly what you need to do.
- **Subscription sign-ups**: Some agents can complete one once you've approved the terms and cost.

How far the AI can go depends on the agent and your organization.

## Record where your sources are first

The AI can't check a [source](02-sources-and-quality.md#grounding-sources) it doesn't know about or can't find. And if you only mention one in chat, the AI in the next session won't know about it. So before you start, gather every location known at that point and have the lead agent write them all into the harness. Miss one, and on every task the AI will reach its conclusions without looking there.

1. The lead agent goes down the table of sources in [chapter 2](02-sources-and-quality.md#grounding-sources) and finds what it can in your environment: repositories, git history, CI, and so on.
2. It asks you, all at once and without putting it off, about the ones it couldn't find. You tell it where to find the chat, tickets, shared drives, wiki, legacy system, connected systems, and so on, and arrange any access it's missing. If there are several chat tools or ticket systems, tell it about every one. Also tell it which documents are out of date and can't be relied on.
3. It checks that it can actually read each one, then sorts what it will record as follows. It writes this into the harness when it [builds the foundation](#build-the-foundation-first).
4. It shows you a list covering every row of the chapter 2 table, each marked "location found," "doesn't exist in this project," or "can't access (why)." Development doesn't start until every row has one of these three. If some sources still can't be accessed, you decide whether to start anyway.

| What to write | Where | Example |
|---|---|---|
| The rule to check every source | Instruction file (the layer for all projects) | "Before writing a conclusion, check every source on the project's list" |
| The list of sources: where each one is, what it tells you, which are out of date, which don't exist, and which can't be accessed | Instruction file (the layer for one project, or the layer for some projects if they share the sources) | "Policies are in this folder on the shared drive. The design docs in the repository are the current ones; the copies on the shared drive are old" |
| How to read each one (commands, how to search) | Skill | "How to search chat by keyword and date range" |
| A safeguard against reaching a conclusion with sources left unchecked | Guardrail (hook) | "If a reply or GTR states a conclusion but is missing the result (checked, nothing found, or couldn't access) for any source on the list, send it back" |

Have the lead agent build this hook from the start, because "check every source" is the rule AI breaks most easily (see [Deliver rules at the moment of use](05-rules.md#deliver-rules-at-the-moment-of-use)). The hook can only tell whether a result was written down, not whether the AI really looked. So keep the written rule too, and have XPR check it.

The locations of your sources go in the instruction file because it's loaded every session. If they were saved in the AI's memory feature, they might never be read, and they might not reach other people's AI (see [What goes where](05-rules.md#what-goes-where)). This table settles what goes where; leave the format and the name of the global file to the AI, since they depend on the agent you use.

Later, when a new source appears or a gap comes to light, the lead agent adds it right away (see [Fix the harness every day](05-rules.md#fix-the-harness-every-day)).

## What to add, and in what order

Add things in the order shown in the diagram at the top of this chapter. Here is why each one goes in.

| What to add | Why |
|---|---|
| Where your sources are ([above](#record-where-your-sources-are-first)) | A GTR is written by checking every source |
| [GTR](01-gtr.md), [XPR](03-xpr.md), [ZTR](04-ztr.md) | They depend on each other, so put all three in from the start (see [Why people don't need to read the code](04-ztr.md#why-people-dont-need-to-read-the-code)). Leave one out, and people end up back in the code |
| [Where rules live](05-rules.md#where-rules-live) | With every project's rules in one place, the AI follows them less reliably and applies them to projects they weren't written for |
| [One source of rules](05-rules.md#one-source-of-rules) | Files maintained separately for each AI drift apart. You use reviewer agents from the start, so they need the same rules from the start, too |
| [Enforcing rules with guardrails](05-rules.md#enforcing-rules-with-guardrails) | Beyond the hooks in the foundation, add one wherever you've pointed out the same thing twice. Another written rule would just be broken again |
| [Measuring whether rules work](05-rules.md#measuring-whether-rules-work) | When you want fewer rules, this tells you which ones can go |

## Having your AI build it

The lead agent writes the rules, the skills, and the hooks. You make requests and answer its questions.

### Build the foundation first

Start with a foundation you can build on. It doesn't have to be perfect, but it does need everything below. Leave one out, and the three parts don't work. Have the lead agent write the actual content into the rules and skills. If they only say "read these docs," they won't work in a session that doesn't have the docs at hand. Have it keep what all your projects share in a separate layer from what belongs to a single project (see the diagram in [A harness has layers](05-rules.md#a-harness-has-layers)).

- **In the instruction file** (rules for one project go in the repository's AGENTS.md, so the reviewer agents read the same file; see [One source of rules](05-rules.md#one-source-of-rules))
  - How every task runs: write a GTR first and keep it up to date while building ([chapter 1](01-gtr.md)); show a person the plan and start writing code only after they approve it (skip this only where a person has decided to leave judging the plan to AI, and only if there are no blockers; see [When people step in depends on your share of the work](04-ztr.md#when-people-step-in-depends-on-your-share-of-the-work)); prototype what reading can't settle ([chapter 2](02-sources-and-quality.md)); consult reviewer agents from other providers before hard-to-reverse decisions, cross-check answers with them, and have them review the finished work, with the lead agent deciding which answers and findings to accept even when they disagree ([chapter 3](03-xpr.md)); let only AI write and fix, and link tickets, PRs, and GTRs ([chapter 4](04-ztr.md)); and have lead agents coordinate when tasks run side by side (see [Agent swarm: lead agents coordinate with each other](04-ztr.md#agent-swarm-lead-agents-coordinate-with-each-other))
  - The rule to check every source, and the list of sources (see [Record where your sources are first](#record-where-your-sources-are-first))
  - Your share of the work (how far the AI goes by default, whether a person or AI judges the plan, and whether the AI fixes separate problems it finds along the way; until this is decided, a person judges the plan), the conditions for a production release, who decides what, what may be sent to other providers' AI, and which actions need a person's approval
- **As skills**
  - How to write a GTR (which sections to use, what to add and when, and the review log). Start from the examples in chapter 1 and adapt them as you go
  - How to read the sources (those that need a command or a search)
  - How to ask AI from other providers for consultations, cross-checks, and reviews (the command to call them, what to hand over, how to attach the rules, when to stop reviewing). If other AIs will take on jobs such as making images and videos or navigating websites, how to assign those jobs to them
  - If you run tasks side by side: how to split off work and hand it over, and how to find the other lead agents and reach them
- **As hooks**
  - A safeguard that sends the AI back when it states a conclusion with sources left unchecked
  - A safeguard that blocks writing product code until the task has a GTR (it lets through throwaway prototypes, which are kept somewhere else)

"Write the GTR first" also needs a hook to enforce it, because AI breaks this rule when it exists only as text. On small fixes, it often changes the code first and writes the GTR afterward. That takes away your chance to judge the GTR before any code is written. The hook can only tell whether a GTR exists; checking what it says is up to XPR and you.

Have the lead agent decide up front how the hook knows which GTR belongs to the current task. Get this wrong, and the hook stops blocking from the second task on (see [What to specify for each rule](05-rules.md#what-to-specify-for-each-rule)).

If you run the agent without permission prompts, also have it build the hooks that block dangerous actions from the start (see [Don't make a person approve every action](05-rules.md#dont-make-a-person-approve-every-action)).

Follow these steps in order. Building a harness is a task too, so it runs the way every later task will, with one difference: the lead agent may build without waiting for your answers, because the foundation can still be changed once you give them. (On later tasks, the plan is judged first, as described in [chapter 4](04-ztr.md).) There are no skills yet, so the lead agent works directly from chapters 1 to 3 when it writes the GTR and works with AI from other providers.

1. Use the prompt from the [Quick start](../README.md#quick-start-have-your-ai-build-your-3r-harness) in the README. After this chapter, the lead agent reads chapters 1 to 5 as well.
2. The lead agent sets up its share of [What you need](#what-you-need). You decide what may be sent to other providers' AI. Until you do, nothing goes to the reviewer agents, but the building can go ahead.
3. The lead agent gathers the locations of your sources and shows you the list (see the section above). It can move on without waiting for your answers, but the first development task doesn't start until the list is complete.
4. It writes the plan in a GTR and goes straight on to build the foundation, without putting it anywhere that affects all your projects yet. Anything that needs your answer, such as what may be sent to other providers' AI, sources it couldn't find, and who decides what, is marked "undecided" for now. For every hook, have it also write tests for both what should be blocked (such as when the only GTRs belong to other tasks, both finished and still open) and what should pass. Writing them isn't enough: have it run them all and confirm that the hook blocks and passes as expected before you rely on it.
5. Answer the open questions in chat, and check that the GTR matches your intent. If it doesn't, say so. You don't read the resulting rules (see [chapter 5](05-rules.md)). The lead agent updates the GTR and the foundation to match your answers and, once you've decided what may be sent, has the reviewer agents review both and fixes what they find (XPR). After that, it puts everything in place.
6. Open a new session and test it with one small task. The session that built the foundation already knows what's in it, so it can't be the test. If, without being told how, the new one checks the list of sources, writes a GTR before any code, shows it to the reviewers, and then shows you the plan before it writes any code, the foundation works. (If you've left judging the plan to AI, it should finish the work without showing you the plan, unless there is a blocker.) If not, tell the lead agent and have it fix the harness. Also have the lead agent check that the same rules reach the reviewer agents (see [Check that the rules arrive](05-rules.md#check-that-the-rules-arrive)).

### Add to it as you use it

Use it every day and add what's missing. Have the lead agent fix the mistakes it notices on its own, writing a GTR first. Have it run a statistical analysis of the review logs, too, and fix the weaknesses that keep coming back. When you notice something it hasn't, report it in chat (see [Fix the harness every day](05-rules.md#fix-the-harness-every-day)).

For what you can add later, see the diagram in [What to build](05-rules.md#what-to-build). Have the lead agent build only what you need, following the same steps as the foundation.

## What each agent offers

These docs leave out agent-specific syntax, such as hook event names, how to block an action, and where skills go, because it changes from release to release. Have your lead agent read the official documentation when it builds something.

| Agent | Project instruction file | Global instruction file | Guardrails and skills |
|---|---|---|---|
| Claude Code | AGENTS.md. By default, if there is also a CLAUDE.md, Claude Code reads only CLAUDE.md. There is a setting to read both, and ways to have CLAUDE.md load AGENTS.md ([Claude Code: How Claude remembers your project](https://code.claude.com/docs/en/memory)) | CLAUDE.md | Hooks, skills, subagents |
| Codex | AGENTS.md ([OpenAI: Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)) | AGENTS.md | Hooks, skills, subagents |
| Antigravity CLI | AGENTS.md and GEMINI.md ([Antigravity: Rules](https://antigravity.google/docs/rules)) | AGENTS.md and GEMINI.md | Hooks, skills, subagents |
| Gemini CLI | GEMINI.md. It can be configured to read AGENTS.md as well ([Gemini CLI: Provide context with GEMINI.md files](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md)) | GEMINI.md | Hooks, skills, subagents |

- On the free tier and on Google AI Pro and Ultra, Google has moved Gemini CLI users to Antigravity CLI ([Gemini CLI: README](https://github.com/google-gemini/gemini-cli)), so use Antigravity CLI there ([Antigravity: Docs](https://antigravity.google/docs)). Gemini CLI remains available for enterprise licenses and paid API keys.
- Claude Code, Codex, Antigravity CLI, and Gemini CLI all have hooks that run before and after tool use and at the end of a turn, skills that are read on demand, and subagents for delegating part of the work to an agent with its own context. Some of these may not work everywhere you can use the agent.
- Share the content of the rules, but have the lead agent build guardrails and skills separately with each agent's own features. Don't expect them to behave the same everywhere.
- Hooks are not a last line of defense. OpenAI's documentation also says that hooks are not a complete enforcement boundary ([OpenAI: Hooks](https://learn.chatgpt.com/docs/hooks)). That's why the written rules stay (see [Keep the written rule even with a guardrail](05-rules.md#keep-the-written-rule-even-with-a-guardrail)).

---

[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; **6. Getting started**
