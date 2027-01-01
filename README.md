**README** &nbsp;|&nbsp; [1. GTR](docs/01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](docs/02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](docs/03-xpr.md) &nbsp;|&nbsp; [4. ZTR](docs/04-ztr.md) &nbsp;|&nbsp; [5. Harness](docs/05-rules.md) &nbsp;|&nbsp; [6. Getting started](docs/06-getting-started.md)

# You Judge the Plan – Rival AIs Check the Code

## Cross-provider orchestration

<img src="docs/images/hero.svg" alt="You say what you want in one or two sentences, AI sends back a plan, and you judge it before any code is written. You talk only to the lead agent. From there to the merge, AI does everything, and you never read the code. The lead agent (for example, Claude) gathers the facts, plans, codes, tests, and fixes. The reviewer agents, AIs from other providers (for example, GPT and Gemini), each review the work and send back what the lead agent missed. This repeats until no critical findings remain, and then the lead agent merges">

**3R Harness** is a methodology for handing software development over to AI. It runs on **cross-provider orchestration**: one AI, the lead agent (the **cross-provider orchestrator**), does the building, and it calls on AI from other providers for advice on the approach, a second answer to compare with its own, and reviews of what it builds. You no longer have to read the code, so one person can run many tasks at once.

Maybe you already have one AI review another's work, and you copy and paste the findings back yourself. If so, every AI you add means more work for you. The copying isn't even the hard part. You also have to judge which findings are right, and go back and forth until everything is fixed. With 3R, the lead agent does all of that.

All you need to start is one coding agent, such as Claude Code or Codex in ChatGPT. Paste the [quick start prompt](#quick-start-have-your-ai-build-your-3r-harness) into it, and it builds a harness (the rules, skills, and hooks that your AI runs inside) that fits your project.

**[Try it](#quick-start-have-your-ai-build-your-3r-harness)** &nbsp;|&nbsp; **[Is AI-written code safe?](#but-ai-written-code-isnt-safe)** &nbsp;|&nbsp; **[Results so far](#results-so-far)**

## Agent swarm

<img src="docs/images/team.svg" alt="One person gives AI several tasks at once and makes the decisions. In every task, a lead agent (for example, Claude) builds, and reviewer agents from other providers (for example, GPT and Gemini) review. The lead agents decide together who does what and in what order, and they read each other's GTRs to stay aligned. Because they coordinate on their own, you can add as many more tasks as you like">

The goal of 3R is for one person to do the work of 100. Three things make that possible.

- **You don't become the bottleneck.** AI settles what it can on its own, and you decide only what needs you, such as the scope and whether the plan is right.
- **You can let go of the code.** Research, review, and automated checks (tests, static analysis) do the checking you would otherwise do by reading.
- **The more you use it, the better it gets.** Every decision is recorded with its reason, and every failure leads to a safeguard against it. AI also runs statistical analysis on the review logs as they build up and improves those safeguards on its own. The AI on the next task starts with all of that, so it asks you less and repeats fewer mistakes.

[How to keep work moving, and how lead agents coordinate →](docs/04-ztr.md#never-leave-anyone-waiting)

## Quick start: have your AI build your 3R harness

Paste the prompt below into your coding agent. It reads these docs and builds a 3R harness that fits your role, your environment, and your project. **The chapters are for your AI to read. You don't have to read them all yourself.**

```text
Read https://github.com/cypher256/3r-harness, starting with docs/06-getting-started.md,
and follow it in order to build the 3R Harness foundation in this environment.
If there are sources you can't find on your own,
ask me where they are and write the locations into the harness.
Before sending anything to another provider's AI, ask me what may be sent.
Tell me only what I have to decide or do myself.
```

The agent you paste this into sets up the rest, including the reviewer agents.

What you get first is a foundation to build on: the rules for running every task with GTR, XPR, and ZTR ([explained below](#why-people-dont-need-to-read-the-code)), and a list of where to find your sources (code, tickets, chat, documents, and so on). Once it's ready, open a new session and describe what you want built in a sentence or two, starting with something small. The agent takes it from there. As you use the harness, keep improving it the same way, with GTR, XPR, and ZTR (see [Fix the harness every day](docs/05-rules.md#fix-the-harness-every-day)).

There's no ready-made harness here, on purpose: a harness grows around your environment and the mistakes your AI makes. Instead, these docs describe what to check, when to check it, what to block, and why.

[What to set up first, and what to add later →](docs/06-getting-started.md)

## Why people don't need to read the code

<img src="docs/images/why.svg" alt="In the usual approach, a person reads all the code after AI builds it and then merges it, so the more AI writes, the more there is to read. With 3R, the lead agent researches the facts and writes a plan. The reviewer agents review it and send their findings to the lead agent, which verifies them and fixes the plan. You get the plan from the lead agent and judge whether it is right. Then the lead agent builds from the plan. When it finds a gap, it goes back to the sources and updates the plan, too. The reviewer agents check the code against the plan, and the lead agent fixes whatever doesn't match and then merges the code. GTR is the record of the facts and the plan, kept up to date as the work goes on. XPR is the review of both the plan and the code by other providers' AIs. ZTR means that only AI writes and fixes, from start to finish">

You judge the plan, not the code. AI writes the plan first, with the facts it found and the reasons behind each decision. You decide whether it's right for the system as a whole. After that, AI from another provider checks the code and its tests against the plan, and the lead agent fixes whatever doesn't match before the merge.

In records from projects run this way, **2%** of AI-built tasks had a bug that turned up after the merge because the code didn't match the plan. Each time, the lead agent adds a safeguard against the same mistake to the harness, bringing the rate closer to 0%.

What if the plan itself is wrong? That gets caught before anything is built: the lead agent checks every source and prototypes what reading can't settle, AI from other providers reviews the plan, and you judge it. Even so, building always turns up something the plan missed. When that happens, the lead agent goes back to the sources and updates the plan along with the code.

With 3R, you don't need PRs for human code review and approval. If you use them, they serve as a record and a gate for automated checks.

Three Rs make this work: Record, Review, and Rule. Take one away, and people end up back in the code.

| Part | What it does |
|---|---|
| **GTR**<br>Grounded Task **Record** | The plan described above. It's **humanity's collective wisdom, brought to bear on one task** (what your people know, what AI has learned, and what's current in the world). It goes beyond a design doc: it also records who decided what and why, which options were rejected, what went wrong along the way and how it was solved, and the results. [Chapter 1 →](docs/01-gtr.md) |
| **XPR**<br>Cross-Provider **Review** | AI from other providers (the reviewer agents) advises, cross-checks, and reviews both the plan and the code. The lead agent decides which findings to accept, because it knows the task best. [Chapter 3 →](docs/03-xpr.md) |
| **ZTR**<br>Zero-Touch **Rule** | Only AI writes and fixes. People make the decisions. [Chapter 4 →](docs/04-ztr.md) |

[What people used to look at, what they look at now, and whether you still need PRs →](docs/04-ztr.md#why-people-dont-need-to-read-the-code)

## Why the reviewers come from other providers

<img src="docs/images/blind.svg" alt="Three instances of one provider's AI have overlapping blind spots, so the misses they share remain. With two providers (XPR), only what both miss remains, and with three, even less. AIs from different providers can still miss the same thing, so the overlap never reaches zero">

The lead agent's own review does catch mistakes. But if every reviewer comes from the same provider, the misses they share tend to remain. AI from another provider often misses different things. So the lead agent reviews and fixes its own work first, and then AI from other providers looks for what's left. Having a different model review the code like this is often called cross-model code review.

[Why another provider's AI, and when to ask →](docs/03-xpr.md#why-another-providers-ai)

## What you do, and what you never do

<img src="docs/images/you.svg" alt="Three examples of how large your share of the work is and when you step in. With a tool just for you (if it breaks, only you are affected), you ask, and AI does everything from the plan to production. With a team's service, you ask, AI researches and plans, you judge the plan, AI builds, merges, and tests, and a designated approver signs off on the release after checking the spec and the behavior, not the code. With part of a large system, your share ends when AI merges into the development branch, and testing, release meetings, and so on follow your organization's process. However large your share is, you work the same way, and nobody reads the code">

3R covers your share of the work. Within your share, AI does the writing, the fixing, and the merging. How large your share is depends on the project.

- **Normally, you step in when you ask and when you judge the plan.** For a tool where a failure affects only you, asking can be enough: try it, and if it's no good, have it rebuilt. In between, the lead agent asks you only when research can't settle something, or when something you decided would have to change. If the AIs disagree with each other, the lead agent decides. After the merge, only handoff notes are left, and nothing waits for your answer. The lead agent sends the ones for other people through tickets or chat, and opens a new ticket for any follow-up work.
- **Merging is separate from releasing to production.** Here, merging means merging into the branch that holds your share of the work, such as the development branch. If your share includes production, you also set the conditions for a release in advance, such as who approves it.
- **Approving a release doesn't mean approving the code.** The approver looks at the spec, such as features and screens, and at how the system actually behaves. In 3R, nobody reads the code, and that includes the approver.
- **AI writes 100% of the code, and the tests, design docs, tickets, and PRs, too.** You don't even fix a typo yourself. Ask the AI, and it also looks for the same typo everywhere else and leaves a record. When a person edits by hand, the AI doesn't know about the change.
- **Taking your hands off the code doesn't take you off the hook.** You still decide what gets built and answer for the result. So the AI gives you diagrams, annotated screenshots, and short text so you can decide quickly.

[Why hands off, and where the lines are →](docs/04-ztr.md)

## "But AI-written code isn't safe"

> "I read the rules, but I didn't follow them."

An AI actually told me this. More than once. If you've had AI write code, you've probably run into at least one of these.

<img src="docs/images/worries.svg" alt="Common doubts about AI-written code, and what 3R does about each one. Ignores the rules: hooks block actions that break a rule. States guesses as fact: it must check the sources and show its evidence. Fakes the tests: AI breaks the code on purpose to see if a test fails. Overbuilds: it must find out what inputs are really possible and cut the checks nobody needs. Leaves security holes: the safeguards are planned first, and AI from other providers reviews them">

AI does all of this work. When a check doesn't apply to a change, it writes down why. The lead agent checks that the tests aren't too easy to pass, and AI from other providers reviews them along with the code. None of this guarantees zero problems, but when one slips through, the fix includes something that stops the same cause from coming back.

[All 13 doubts, and what AI does about each one →](docs/02-sources-and-quality.md#quality-sections) &nbsp;&nbsp;|&nbsp;&nbsp; [How to get rules followed →](docs/05-rules.md#putting-everything-in-the-instruction-file-doesnt-work)

## "But AI can't handle large or existing codebases"

Critics say the demos that wow people on social media are mostly one person's new, throwaway projects, and they're right that this proves little. 3R grew out of daily work on an existing system that spans many repositories.

- **At scale**, the AI can't fit everything in its context window. So for each task, it searches across repositories for what's relevant and writes the facts down. Large work is [split among lead agents](docs/04-ztr.md#split-off-work-for-another-lead-agent), and they coordinate. It works the same way with microservices spread across many repositories, and with connected systems run by other departments or companies.
- **In existing code**, the AI breaks things when it doesn't know why the code is the way it is. So it digs the reasons out of history, tickets, and chat, checks the callers and every other place with the same root cause, and runs all regression tests. Where there are no tests, it first writes some to pin down the current behavior.

A single new repository is enough to start. The day after its first release, it counts as existing code too, so work the same way from the very first task.

[What to research, and how far back →](docs/02-sources-and-quality.md#grounding-sources)

## "Aren't the AI vendors' own methods enough?"

For a new product whose spec you control, they often are. 3R itself is built on the vendors' agents and documentation. It's designed for development where one or more of these is true:

- Customers or other departments decide the spec, and your team can't change it alone.
- The reasons behind the system are scattered across years of tickets, chat, and history.
- You can't tell which 10% of the code needs human eyes, so you'd end up reading all of it.

OpenAI has published a case where it built a product of its own with no hand-written code, with almost all review moved to agents ([OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)). But the project started from an empty repository, and the article warns against assuming the approach carries over without a similar investment. 3R describes what that investment looks like for teams with a long history behind them.

Vendor docs naturally center on the vendor's own AI. 3R defines how to combine AIs from different providers: when to ask, what to hand over, and when to stop.

3R works the same way in a terminal, a desktop app, or the cloud, but what the AI can do depends on where you use it. Check three things there first: whether your hooks run, whether the AI can call other providers' AI, and whether it can reach your sources (see [Check what works where you use it](docs/04-ztr.md#check-what-works-where-you-use-it)).

[When the spec isn't yours to decide →](docs/04-ztr.md#when-the-spec-isnt-yours-to-decide)

## Results so far

These figures come from the records of development done with 3R. Yours will vary with your product, your AI, and the kind of work.

| Part | What was counted | Result |
|---|---|---|
| GTR | Tasks with no blockers left (open questions the task can't go ahead without) | 92% |
| XPR | Tasks where the lead agent's self-review found something to fix | 80% |
| XPR | Tasks where, after that self-review, a finding from another provider's AI was accepted and fixed | 100% |
| XPR | Among rounds with a critical finding, those where only one of the two reviewers caught it | 81% |
| XPR | Tasks with a critical finding in the first round | 38% |
| ZTR | Tasks where a bug from code not matching the GTR was found after the merge | 2% |
| ZTR | PRs merged without another person's approval | 100% |

[Why another provider's AI reviews after the self-review →](docs/03-xpr.md#why-another-providers-ai) &nbsp;&nbsp;|&nbsp;&nbsp; [How to measure whether your rules work →](docs/05-rules.md#measuring-whether-rules-work)

## Chapters

[github.io: See the big picture first, in figures and a 45-second video →](https://cypher256.github.io/3r-harness/)

| Chapter | What it covers |
|---|---|
| [1. GTR: the task record](docs/01-gtr.md) | What to record for each task, and how to keep it up to date while building |
| [2. Sources and quality](docs/02-sources-and-quality.md) | What to research before building, and how quality is built in and checked |
| [3. XPR: working with AI from other providers](docs/03-xpr.md) | When to consult, cross-check, and review; what to hand over; and when to stop |
| [4. ZTR: roles and workflow](docs/04-ztr.md) | Why people don't need to read the code, what they decide, and how to run many tasks at once |
| [5. The harness](docs/05-rules.md) | How to build the rules, skills, and hooks, make sure the AI follows them, and keep fixing them |
| [6. Getting started](docs/06-getting-started.md) | What to set up first, what to add later, and what each agent offers |

## What to know as you read

- The text uses role names (lead agent, reviewer agent). Where the diagrams and examples name an AI, such as Claude, GPT, or Gemini, substitute whichever one you use.
- These docs stick to ideas and mechanisms so that they work for any country, company, language, or product, at any scale. Substitute your own agent's syntax, ticket system, and chat tool. If you don't have one of the sources, record in the GTR that you looked and found nothing, and carry on.
- Where a law, a contract, or company policy requires human review or approval, that comes first. Build it in as a point where a person approves.
- Company and product names are trademarks or registered trademarks of their respective owners. They appear only as examples, and this project is not affiliated with any of those companies.

## License

The text and diagrams are © 2026 cypher256, licensed under [Creative Commons: CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Under its terms you may use, adapt, and share them, including commercially, as long as you credit cypher256, link to the license, and note any changes.

---

**README** &nbsp;|&nbsp; [1. GTR](docs/01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](docs/02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](docs/03-xpr.md) &nbsp;|&nbsp; [4. ZTR](docs/04-ztr.md) &nbsp;|&nbsp; [5. Harness](docs/05-rules.md) &nbsp;|&nbsp; [6. Getting started](docs/06-getting-started.md)
