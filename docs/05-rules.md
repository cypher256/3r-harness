[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; **5. Harness** &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)

# 5. The harness: building it, enforcing its rules, and keeping it up to date

A harness is the framework that an AI agent runs inside. It has three parts: rules (in instruction files), skills, and guardrails (hooks).

<img src="images/harness.svg" alt="The harness, the framework AI runs inside. Three things surround what AI does (a loop of research, build, check, and fix): rules (what to follow, loaded at the start or with certain files), skills (how to do a job, read only when needed), and guardrails (hooks that run on every action you set them for, and block or flag any that break a rule). It keeps AI from repeating the same mistakes, and the lead agent improves it every day">

This chapter covers how to build the harness, enforce its rules, and keep it up to date. Every AI gets its rules from one source. Where a rule lives depends on how it gets read and how widely it applies, guardrails enforce the ones that keep getting broken, and measuring the effect shows which ones can go. And you keep fixing the harness every day as you use it.

The lead agent does all the work in this chapter. A person only points out in chat what the AI hasn't noticed, and approves the few changes that need it (see [Keep human decisions to a minimum](04-ztr.md#keep-human-decisions-to-a-minimum)). Rules, hook code, and hook tests are treated like product code: people neither write them nor read them ([ZTR](04-ztr.md)).

## Putting everything in the instruction file doesn't work

It's easy to think that all you need is a good CLAUDE.md, AGENTS.md, or GEMINI.md (called instruction files here). You do need one, but it is only one part of a harness.

**Enforce what must always happen with guardrails (hooks), and put how to do a job in skills. Keep the instruction file short, with only what every session needs.**

An instruction file is text that the AI reads. On its own it enforces nothing.

- **The AI decides whether to follow it.** A common complaint is that the AI "completely ignores" the file or "forgets everything." But even when the AI has read the file, it may not follow it. An AI may even tell you, "I read the rules, but I didn't follow them."
- **The longer the file gets, the less reliably it's followed.** It also leaves less context for the work. Adding stronger wording only makes the file longer.
- **Rules get lost in a long session.** The agent may replace older messages with a summary (context compaction), and rules the AI read along the way can disappear. Hooks run outside the conversation, so this doesn't affect them.

The official documentation for each agent describes a size target, a size limit, or the cost of sending the whole file every time, and offers other places to put things.

| Agent | The instruction file | Where the rest goes |
|---|---|---|
| Claude Code | CLAUDE.md is context, not enforced configuration. Aim for under 200 lines per file; longer files are followed less reliably ([Claude Code: How Claude remembers your project](https://code.claude.com/docs/en/memory)) | Rules you don't want left to the AI's judgment go in hooks or deny rules ([Claude Code: Best practices](https://code.claude.com/docs/en/best-practices)) |
| Codex | Codex stops adding AGENTS.md files once they reach a combined size limit, 32 KiB by default ([OpenAI: Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)) | Repeated work goes in skills. A short, accurate AGENTS.md beats a long, vague one ([OpenAI: Best practices](https://learn.chatgpt.com/guides/best-practices)) |
| Antigravity CLI | AGENTS.md and GEMINI.md are cut off beyond 24,000 bytes per file ([Antigravity: Rules](https://antigravity.google/docs/rules)) | Skills and hooks are available ([Antigravity: Agent skills](https://antigravity.google/docs/skills), [Antigravity: Hooks](https://antigravity.google/docs/hooks)) |
| Gemini CLI | The full contents of GEMINI.md are sent with every prompt ([Gemini CLI: Provide context with GEMINI.md files](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md)) | Skills load their contents only when needed ([Gemini CLI: Agent Skills](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md)). Hooks can enforce policies ([Gemini CLI: Hooks](https://github.com/google-gemini/gemini-cli/blob/main/docs/hooks/index.md)) |

Skills are also text that the AI reads, so they can't enforce anything either. The difference is that a skill loads only for the job it covers, so it can go into detail without using up context the rest of the time. Hooks run on the actions you set them for, no matter what the AI decides, but depending on how they're written, things can slip past them. So don't rely on any one of the three; use them together.

## What to build

<img src="images/kit.svg" alt="The workflow (research and write the GTR, review through XPR, build and test, commit to merge, fix the harness), with skills on the left and hooks on the right. Skills say how to do the work: how to write and update GTRs, read tickets and chat, coordinate with other lead agents, ask another provider's AI for consultations, cross-checks, and reviews, run the app and check the screens, open a PR, clean up worktrees, add a rule, and do the regular cleanup. Hooks block or warn. They send the AI back when it reaches a conclusion with sources left unchecked, asks a person without researching, or stops just to wait. They block calls while a usage limit is in effect, writing code with no GTR, dangerous deletes, commits in the wrong format, and test changes with no reason given. They warn before a rule is edited and say when a cleanup is due">

These are typical examples. Reviews also run after the build and before anything goes out ([chapter 3](03-xpr.md)). You don't need everything on day one. Add things in this order.

| When | What to build |
|---|---|
| At the start (see [chapter 6](06-getting-started.md#build-the-foundation-first)) | Skills: writing a GTR, reading the sources, and asking another provider's AI for consultations, cross-checks, and reviews. Hooks: one that sends back conclusions reached with sources left unchecked, and one that blocks writing code until the task has a GTR. If you run tasks side by side, also skills for splitting off work and for reaching the other lead agents |
| Before using a mode that skips permission prompts | Hooks that block dangerous actions (see [Don't make a person approve every action](#dont-make-a-person-approve-every-action)) |
| When the same mistake has happened twice | Something that stops that mistake (see [Told twice? Build a safeguard](#told-twice-build-a-safeguard)). For example, send the AI back when it asks a person without researching or stops just to wait, and block test changes with no reason given and commits in the wrong format |

## One source of rules

When you use AI from several providers, they all have to follow the same rules. Maintain those rules separately in each AI's instruction file (CLAUDE.md, AGENTS.md, GEMINI.md), and they soon drift apart. So keep each rule in one place, a single source of truth (SSOT), and don't make copies.

<img src="images/source.svg" alt="One source of rules, delivered to every AI. The rules for one project go in AGENTS.md, one per repository. The lead agent and the reviewer agents each read that same file at the start of a session. The rules shared by all projects are only in the lead agent's global file (for example, CLAUDE.md). The lead agent (for example, Claude) reads it at the start of a session and attaches it in full to every review request it sends to the reviewer agents (for example, GPT and Gemini) (XPR). Nothing is copied, so each rule is edited in one place">

### Where each rule lives, and how it gets delivered

| Rules | Source (only one) | Lead agent | Reviewer agents |
|---|---|---|---|
| Rules for one project | AGENTS.md at the root of the repository | Reads it on its own | Started at the root of the repository, they read the same file on their own |
| Rules shared by all projects | The lead agent's global instruction file | Reads it on its own | The lead agent attaches the full text to the request |
| Rules shared by some projects | An instruction file in the folder that holds their repositories | Reads it on its own (if your agent doesn't, configure it to) | The lead agent attaches the full text to the request, because some AIs don't read folders above the repository |

- **Why AGENTS.md**: Many agents read a file with this name. If an agent looks for a different name first, use the method its documentation describes, such as a setting or a link, to have it read the same AGENTS.md. Don't copy the contents into a second file.
- **Why the full text, not just the path**: If the request only says "read this file," a reviewer may not open it, or may miss part of it. Also have the lead agent build a hook that blocks a request with no rules attached.
- **Long rules**: Some agents load only up to a size limit and cut off the rest without telling you. If the repository's AGENTS.md is over the limit, shorten it. If you can't, attach its full text, too.
- **What may be sent**: Attached rules go to the reviewer's provider like everything else in the request. Keep secrets and personal data out of the rules, and follow [Sending data to another provider safely](03-xpr.md#sending-data-to-another-provider-safely).

### Check that the rules arrive

An agent can fail to load a rule file without any warning. Have the lead agent start two new sessions of each AI, one at the root of the repository and one in a folder below it, and check that the AI can state the first and last rules in both. Check again when you move a rule file or when an agent gets a major update.

### Shared or per-AI?

When in doubt, ask: "Would I want another provider's AI to follow this rule too?"

| Who should follow it | Where it goes | Example |
|---|---|---|
| Every AI | Shared rules | "Check every source before writing a conclusion" |
| Only this AI | Per-AI additions (somewhere only that AI reads) | "In this agent, run long jobs with its background option" |
| It's a mechanism for getting a rule followed | That AI's hooks and skills. The instruction file still keeps at least one line on what the rule protects, plus the name of the mechanism | "The X guardrail blocks this. Follow the rule even when the guardrail stays silent." (For why, see [Keep the written rule even with a guardrail](#keep-the-written-rule-even-with-a-guardrail)) |

The shared rules live in a file the lead agent reads, so it's fine if they include rules for the lead agent alone, such as how to use its skills. A reviewer only needs to know what to check the work against. Rules for one reviewer alone don't go there; they are per-AI additions.

### Reviewers read the same rules

When a reviewer agent works from different rules than the lead agent, its findings miss the point. Deliver the rules as shown in the table above, and reviewers judge by the same standards as the lead agent. They can also point out when the lead agent has broken a rule.

A request that has nothing to do with your rules, such as cross-checking the answer to a general question, doesn't need them attached.

## Where rules live

Decide where something goes by how it gets read and by how widely it applies (see [A harness has layers](#a-harness-has-layers)). Get this wrong, and some rules don't get read when they're needed, while others get read every time for nothing.

### What goes where

| What | Where | How it gets read |
|---|---|---|
| Rules that change how the AI behaves, who decides what, where the sources are | Instruction file | Loaded at the start of every session |
| Rules that must always be followed | Instruction file, plus a guardrail (a hook or a deny rule) | Runs on the actions you set it for |
| Procedures and exact commands | Skill | Read only for that kind of job |
| Rules that matter only when working on certain files | A rule file that loads when the AI touches those files (a skill, if your agent has no such feature) | Loaded when the AI touches one of those files. If you use a skill instead, it is read only when the AI does the work it covers |
| How a task went, why things were decided, what failed and how it was fixed | That task's [GTR](01-gtr.md) | AI on later tasks searches for it and reads it |
| Facts that change over time and are needed by more than one task | Markdown files in a designated folder in the repository (the instruction file says where their index is) | The AI checks the index and opens only the files it needs |
| Choices that change per task (who approves the PR, if anyone needs to; whether to merge; who to tell) | Not in the harness. A person puts them in the request | That task only |

- A rule that changes behavior must go in the instruction file or in a rule file that loads when certain files are touched. Assume the AI may never open a file that is only listed in an index.
- Put an example next to a rule only if the rule would be misread without it, and keep it to one example on one line. When a new case comes up, don't add a second example. If the new one makes the rule clearer, use it instead. If examples keep piling up, the instruction file grows with every task and gets followed less reliably. The full story goes in that task's GTR.
- Once a hook or a test enforces the rule, delete the example.
- Don't use the AI's own memory feature for anything other people or other AIs also need. What it saves often stays on one person's machine, where only that AI can read it, so it doesn't reach your teammates' AI or reviewer agents from other providers.

### Deliver rules at the moment of use

An AI doesn't always follow a rule just because it is in the instruction file. Laborious ones, like "check every source," are the first to go: once an answer seems to be in sight, the AI tends to stop looking. So state the same rule again, briefly and by name, along with the request.

Saying the same thing every time isn't wasteful. Pasting the same text by hand every time is. So split it in two.

| Part | Examples | How it gets delivered |
|---|---|---|
| What never changes | The sources that must be checked, the principles to follow, consulting and cross-checking with the reviewer agents, self-review, and review by the reviewer agents | Put it in a skill for each kind of task (write a record, review, build) that a person starts with a short command. The full text then reaches the lead agent on the spot |
| What changes per task | Who approves the PR (if anyone needs to), whether to merge, who to tell | The person adds it to the command |

- If you put the changing part in the harness, people stop seeing it, old choices linger, and both the person and the AI work from wrong assumptions.
- When a task-specific choice in the request differs from a default in the harness, the request wins. But rules that protect secrets and personal data are never waived, even on request. To loosen a gate, the lead agent first says what would get through, and a person approves it.
- Have the lead agent state in one line which choices it is going with before it acts, so the person can catch a misunderstanding.
- These rules now live in both the skill and the instruction file, so follow [Handling duplicates](#handling-duplicates).

### A harness has layers

<img src="images/layers.svg" alt="The three layers of a development harness. Harnesses for requirements, operations, and other roles have the same layers. The bottom layer is shared by all projects. Its rules are to write the GTR first and to check every source. Its skills cover how to write a GTR and how to call on another provider's AI. Its guardrails (hooks) stop the AI from drawing conclusions before it checks the sources and from writing code before there is a GTR. Projects A and B have a second layer, shared by some projects, such as those for the same product. It holds a rule on where the shared sources are and a skill for running the product and checking its UI. The top layer belongs to each project. For project A, the rules in this layer cover the sources, the glossary, your share of the work, who decides what, and who confirms specs, and a guardrail enforces the commit format. AI working on A or B uses all three layers together. Project C has only the top and bottom layers, and AI working on it uses both. Don't put the same thing in two layers. When two layers conflict, which one wins depends on the AI agent you use">

Each role, such as development (everything from planning to testing and review), requirements, or operations, has its own harness, split into three layers.

To choose a layer for a rule, a skill, or a guardrail, ask: "Would this be the same on other projects?" For how the rules in each layer reach each AI, see [One source of rules](#one-source-of-rules).

### Write down who decides what

The lead agent records people's roles in the harness: who has the authority to decide what. A [GTR](01-gtr.md) traces who decided and who said what, and the same statement carries more weight from someone with the authority to decide than from someone without it. An org chart may exist somewhere, but the AI won't look it up every time. In an instruction file that is read every session, the roles are there whenever the AI weighs a statement.

- Tell the AI who has decision rights over what. For each person, write the name, the role, and what they decide. For example: "A: PM. Decides specs and scope." "B: Release manager. Decides branching and release rules."
- Split them by layer. People whose authority is the same on every project, such as a department head, go in a shared layer. People whose role depends on the project go in that project's layer. The same person may have different authority on another project.
- When a role changes, update it right away and note the date. Weigh an old decision by the role the person had when they made it.

### Name your design principles

The AI already knows the established principles, so naming one is enough. That keeps the rules short. The only thing to add is how the AI tends to break it.

| Principle | How the AI tends to break it |
|---|---|
| KISS, YAGNI | Adds branches, settings, abstractions, and design patterns nobody asked for. Checks for values that can never occur (validating outside input is different) |
| DRY | Writes a second copy without looking for the existing function or component, or merges things that only happen to look alike |
| Consistency (principle of least astonishment) | Handles the same job differently in different places |
| Separation of concerns | Packs several roles into one place, so the intent is lost on the next reader |
| Fail fast | Swallows exceptions so everything looks fine |
| Fix the root cause (no new technical debt) | Adds a branch that hides the symptom, or stops at "it works for now" |

When principles conflict, let how the product is used, how far its effects reach, and the existing code decide. The results go in the Structure section of the GTR (see [Quality sections](02-sources-and-quality.md#quality-sections)).

### Keep specs and conventions out of the harness

| What | How the harness treats it | Source of truth |
|---|---|---|
| Business rules and features | Not written down. The harness only says where to look | Records of decisions made by whoever has the authority to decide ([GTR](01-gtr.md)), and design docs that person approved. For how the system behaves today, check the code (see [When sources disagree](02-sources-and-quality.md#when-sources-disagree)) |
| Code and documentation style | Not written down. The harness only says "match what's already there, or failing that, the conventions chosen in the first GTR and the official style guides" | Existing code and design docs. On a new project, the conventions chosen in the first GTR and the official style guides for your language and framework |
| How to write a GTR | The instruction file lists only the headings of the sections you've decided to use. How to write them goes in a skill | Each individual GTR |

Copy a spec into the harness and that copy goes stale while the code and design docs move on. For specs and conventions, the harness should only say where to look and what to match. How to present things to people (when to use a diagram, how long a text may be) is different: it stays the same from task to task, so it does belong in the harness (see [Make everything people see quick to judge](04-ztr.md#make-everything-people-see-quick-to-judge)).

### Handling duplicates

The default is DRY: keep one original and refer to it from everywhere else. Duplicate on purpose where the AI is likely to fail because it won't follow the reference: exact commands inside a skill, prohibitions, safety rules.

- When something is duplicated, the lead agent writes next to the original: "Also in X. Change both."
- When in doubt, choose whichever makes the AI fail less often.

## Enforcing rules with guardrails

Enforce the rules that get broken most with guardrails: hooks that run before or after the AI acts.

### Block or warn

<img src="images/guard.svg" alt="A guardrail (hook) runs before or after an AI action such as a file write or a command. If the guardrail can determine automatically whether the rule was followed, it blocks any action that breaks the rule and says what's wrong and how to fix it. The AI reads the reason, fixes the problem, and tries again. If it can't tell, it warns, and the AI reads the content and decides">

- **If an automatic check can tell whether the rule was followed**: Block any action that breaks the rule, and say what's wrong and how to fix it. The AI reads the reason, fixes the problem, and tries again.
- **If it can't**: Only warn, and let the AI read the content and decide.

### Don't make a person approve every action

By default, coding agents ask a person for permission before running commands or editing files. That ties someone to the screen and makes it impossible to run many tasks in parallel. It also tends to turn into clicking "approve" without reading. So run the agent in a mode that doesn't ask, and let guardrails and deny rules stop dangerous actions.

- The lead agent builds the guardrails and deny rules first, tests that they still block in that mode, and switches to it only with a person's approval. In Claude Code, hooks that deny an action and deny rules still apply in `bypassPermissions`, the mode that skips permission prompts ([Claude Code: Automate actions with hooks](https://code.claude.com/docs/en/hooks-guide), [Claude Code: Choose a permission mode](https://code.claude.com/docs/en/permission-modes)).
- Whether to run it on your everyday machine is your call, within your organization's policy. In 3R, it's fine if the machine can't reach production and you use hooks to strictly block irreversible actions, such as deleting whole folders and force-pushing. The Claude Code documentation recommends an isolated environment, and so does GPT.
- Until those safeguards are in place, use a mode where another AI decides whether to allow each action, if your agent has one.

### What to specify for each rule

Before building a guardrail, the lead agent writes down the following in the GTR for each rule. This is the methodology part. It then writes the code from the agent's official documentation.

| Item | Example |
|---|---|
| When it runs | Before a tool runs, after it runs, at the end of a turn, when a person's message arrives, at session start |
| What it looks at | The command string, the name and content of the file being written, the text of the AI's last response |
| What it blocks or warns about | "If the last response does nothing but wait while something is running in the background (a review, a test run), block it and tell the agent to keep working" |
| Exceptions | What must not be blocked, such as read-only commands |
| The message | What the AI sees when it is blocked: what's wrong and how to fix it |
| Tests | Both cases that should be blocked and cases that should pass |

Some guardrails apply per task, such as "block code until this task has a GTR." For those, also write down how the hook knows which GTR belongs to the current task: the branch name, a task number, and so on. If any GTR at all is enough to pass, the hook stops blocking from the second task on. If the status line is all it checks, the hook won't block while another task's GTR is still open.

### Keep the written rule even with a guardrail

Things get past guardrails, depending on how they are built.

| How it gets past | Example |
|---|---|
| The guardrail crashes, or its settings file is broken | Some agents let the action through when a hook fails. A broken settings file can disable every guardrail at once |
| You use the agent somewhere else | A hook that runs on your own machine may not run in the cloud or from a phone (see [Check what works where you use it](04-ztr.md#check-what-works-where-you-use-it)) |
| It matches words or patterns | It misses the same thing said differently |
| It sees only certain tools or paths | It watches file writes but not files rewritten through shell commands |
| No automatic check can really tell whether the rule was followed | Whether research was actually done can only be judged by whether a required line is present |

So for every guardrail, the lead agent keeps at least one line in the instruction file saying what it protects. If any row above applies, it also keeps the full rule, with its conditions, exceptions, and reasons, and adds: "The X guardrail blocks this. Follow the rule even when the guardrail stays silent."

### Test the guardrails too

The lead agent uses examples to check that each guardrail blocks what it should and lets correct actions through. After changing a guardrail, it runs every example before putting it to use. When something is blocked by mistake, it adds that case to the tests before fixing the guardrail. As with product code, it breaks the guardrail's checks on purpose and sees whether an example fails (see mutation testing in [chapter 2](02-sources-and-quality.md#test-the-tests)). If none does, it adds one that covers that check.

## Measuring whether rules work

Rules tend to pile up. The more there are, the more text is read every session, the more context it takes, and the less reliably the later ones are followed. Before a rule is cut or shortened, the lead agent measures to see whether that is safe.

### Count the hits

Whenever a guardrail blocks or warns, it logs the rule's name and the time. The lead agent counts these for each rule.

| Result | What it means |
|---|---|
| A rule that is hit often | The AI breaks it often. Keep both the written rule and the guardrail |
| A rule that hasn't been hit in a long time | Either the AI no longer breaks it, or the guardrail isn't working. Find out which before shortening it |
| A warn-only rule that is still broken after the warning | A warning isn't enough. See whether it can be made to block |

The lead agent tallies and reviews the counts on a regular schedule, such as once a month.

### Compare before and after

To find out whether a rule can be shortened, the lead agent runs an A/B test.

1. From past tasks, pick situations where the rule blocked something or someone pointed out a violation.
2. Run the same request in the same repository under the old rules (A) and the new rules (B).
3. Have another AI, not told which is A, judge whether the rule was followed and whether the output is right (LLM-as-a-judge).
4. If the rule is still followed under B, shorten it. If not, don't.

<img src="images/ab.svg" alt="From past tasks, pick situations where the rule should matter: ones where it blocked something or someone pointed out a violation. Give the AI the same request in the same repository under the old rules (A) and the new rules (B). Another AI, not told which is A, judges whether the rule was followed and whether the output is right (LLM-as-a-judge). If the rule is still followed under B, shorten it; if not, don't">

- A single run is subject to the model's non-determinism. Run each situation several times.
- Use the same model and reasoning effort for A and B, and record both. When the lead agent moves to a new model, don't carry over old results; measure again. The same effort level can behave differently from model to model, so choose the level again for the new model before measuring.
- If the test has the lead agent swap out the real instruction files, run it when no other AI is working, and confirm afterward that the originals are back.

## Fix the harness every day

<img src="images/loop.svg" alt="A daily loop of four steps: use, notice, fix, verify. The AI or a person notices a problem while working, and the AI also finds problems through statistical analysis of the review logs. The AI makes the fix, then verifies it with guardrail tests and a review by another provider's AI. People just report what they notice">

- A harness is never finished. Models, tools, and projects all change. Expect the details to go stale quickly, and when something feels off in daily use, fix it then rather than putting it off.
- Problems show up only when a harness is used in real work every day. If it's just built and handed out, no one sees how it gets used, and it goes unfixed when the model changes.
- The lead agent keeps the harness in git. If a change breaks something, the harness can be compared with the last good version and rolled back. The lead agent also sets up automatic backups somewhere outside the work machine. If the whole folder is deleted and there is no other copy, the git history is gone too.

**Two events matter most as reasons to fix the harness.** The aim is for the AI to settle every question without asking a person.

| What happened | What to fix |
|---|---|
| The AI couldn't settle something and asked a person | Find out what would have let it settle the question, and add the missing source or research step to the harness. Record the person's answer too, so it can be looked up next time |
| The AI got something wrong | Don't stop at fixing the work itself. Find out whether it missed a source or misread one, then fix the harness so the same mistake doesn't happen again. Don't try to prevent it by asking people more often |

In both cases, the lead agent investigates and fixes the harness the first time this happens, without waiting to be told. It needs a person's approval only to loosen the AI's permissions, a gate, or the conditions for a production release, or to change who has the authority to decide what, including adding someone new (see [Keep human decisions to a minimum](04-ztr.md#keep-human-decisions-to-a-minimum)).

**Update the harness the same way you build the product.** The AI wrote the rules and the hook code and keeps a record of why, so it knows the harness better than any person does.

When a person notices a problem, they describe it and just say "fix the harness." They must not say where or how to fix it, as in "put it in CLAUDE.md," "make it a skill," or "block it with a hook." Otherwise, the AI builds exactly that, even when another fix would work better.

The lead agent looks into the current rules and why they were added, decides what to change and how, and writes it up in a [GTR](01-gtr.md). It then makes the change and has AI from other providers review it ([XPR](03-xpr.md)). For the detailed steps, see [Every time you add a rule](#every-time-you-add-a-rule).

### Learn from the review logs

Fixing failures one at a time doesn't show which weaknesses keep coming back across many tasks. So the lead agent runs a statistical analysis of the [review logs](01-gtr.md#the-review-log) from past GTRs and improves the harness on its own. It does this on the same schedule as counting guardrail hits (see [Count the hits](#count-the-hits)).

| What the numbers show (examples) | What to fix |
|---|---|
| The same kind of finding gets accepted on many tasks | Add a rule that prevents it, for either the research or the build |
| Self-review keeps missing a kind of problem that only the reviewers catch | Add it to what self-review looks for |
| The same finding keeps getting rejected | Put the reason for rejecting it in the review request |
| The number of findings doesn't go down, no matter how many rounds it runs | Rethink the request, the material the reviewers get, and the stopping criteria |

### Every time you add a rule

Whenever a rule is added, changed, or removed, have the lead agent do the following. Make this a skill too.

1. Before writing, search every layer for a rule that already says the same thing, including in different words. If there is one, change it instead of adding another.
2. Decide where it goes (see [What goes where](#what-goes-where) and [A harness has layers](#a-harness-has-layers)).
3. Don't tack it on. Reread the section and rework it so nothing overlaps or conflicts.
4. If there are duplicates (see [Handling duplicates](#handling-duplicates)), update all of them.
5. Check that the guardrail's message and the terms it looks for still match the rule. If the guardrail changes, run its tests.
6. Show it to another provider's AI ([XPR](03-xpr.md)).
7. Commit it to git.

### Told twice? Build a safeguard

The first time, the lead agent fixes the rule or the research step (see the two events above). When a person has pointed out problems with the same root cause twice, the lead agent doesn't just add another written rule. The AI in the next session won't remember being corrected in the last one. "I'll be more careful next time" fixes nothing.

<img src="images/root.svg" alt="Where to stop a repeated mistake, closest to the source first: design (make the mistake impossible), types (a mistake won't build), static analysis (found before it runs), tests (found by running it), and guardrails (block the AI's action). A written rule alone is the last resort">

1. Prevent the mistake as early as possible (shift left). Consider where to stop it, in this order: design (make the mistake impossible), types (a mistake won't build), static analysis (found before it runs), tests, and guardrails. A written rule alone is the last resort.
2. For a new check or guardrail, prefer what costs no context, meaning check scripts (and their tests) that run without the AI reading them. First see whether adding a case to an existing guardrail or check is enough.
3. Add a test case that proves it really catches the problem.
4. For what can't be detected automatically, such as paraphrases and misread meaning, write down why, and what will catch it instead: a step written into a skill, or something for reviewers to look for.

Use guardrails that warn by adding text sparingly. Everything they add takes up context.

### Clean up regularly

Adding rules one at a time eventually leads to overlaps and contradictions. A hook that runs when the AI starts measures how much the instruction file has grown and how long it has been since the last cleanup, and alerts the lead agent when either one passes a threshold. The lead agent then takes a backup that can't be overwritten, goes through everything, and has AI from other providers review the result. It doesn't ask for permission to start, and it doesn't report every change to a person. The history stays in git. It needs a person's approval only in the same cases as any other fix.

---

[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; **5. Harness** &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)
