# Claude, GPT, Gemini: One Builds, the Others Review. Humans Don't Touch the Code.

**3R Harness** is a methodology for handing development over to AI, with no human editing or even reading the code. The work runs on **cross-provider orchestration**: one AI, the lead agent, does the building and has AI from other companies advise on the approach, cross-check its answers, and review what it builds. The three Rs are Record (GTR), Review (XPR), and Rule (ZTR), and they are meant to be used together.

| Part | What it does | Without it |
|---|---|---|
| **GTR**<br>Grounded Task **Record** | Before building, the AI writes down the facts it found and the reasons behind each decision | More questions land on people. Reviewers have no evidence either, so guesses get checked against guesses |
| **XPR**<br>Cross-Provider **Review** | AI from other companies is consulted before the approach is settled, cross-checks answers, and reviews both the GTR and the finished work | People have to hunt for what's left after the AI's self-review |
| **ZTR**<br>Zero-Touch **Rule** | Only AI writes and fixes the artifacts. People don't read the code; they only make decisions | People have more and more to review until they wear out and the work stalls. Unrecorded changes creep in, too |

The three depend on each other. Take one away, and people end up back in the code. The lead agent at the center of the team is the **cross-provider orchestrator**. Claude, GPT, and Gemini are examples; any coding agent can take that role.

<img src="docs/images/overview.svg" alt="Cross-provider orchestration. The human gives instructions and decisions only to the lead agent (for example, Anthropic's Claude), a cross-provider orchestrator, through chat, and reads the GTR, the task record the lead agent writes, only to check it against their intent and answer open questions. The lead agent consults reviewer agents from other companies (for example, OpenAI's GPT and Google's Gemini) before starting, cross-checks answers with them, and has them review finished work and anything about to be published or sent. It decides which findings to accept (XPR). The human never works directly with the reviewer agents or the tools (ZTR). The AI names are examples; substitute your own.">

## Quick start: have your AI build your 3R harness

A harness is the framework your AI runs inside: rules, skills, hooks, and so on. Your own agent reads these docs and builds a 3R harness that fits your environment and your project. Paste this into your coding agent:

```text
Read https://github.com/cypher256/3r-harness, starting with docs/06-getting-started.md, and follow it in order to build the 3R Harness foundation in this environment. If there are sources you can't find on your own, ask me where they are and write the locations into the harness. Before sending anything to another company's AI, ask me what may be sent. Tell me only what I have to decide or do myself.
```

What you get first is a foundation to build on: the rules for running every task with GTR, XPR, and ZTR, and a list of where to find your sources (code, tickets, chat, documents, and so on). Once it's ready, describe what you want built in a sentence or two. The agent takes it from there. As you use the harness, keep improving it the same way, with GTR, XPR, and ZTR (see [Fix the harness every day](docs/01-overview.md#fix-the-harness-every-day)).

There's no ready-made harness here, on purpose. A harness grows around your environment and the mistakes your AI makes, and the syntax for hooks and skills changes from one CLI release to the next. Instead, these docs describe what to check, when to check it, what to block, and why.

[What to set up first, and what to add later →](docs/06-getting-started.md)

## Goals

**Make AI's work trustworthy enough that no human has to look. That's what lets one person run many tasks at once.**

| Goal | What it means |
|---|---|
| Trust it (quality) | Ship software that is correct, secure, and no bigger than it needs to be, without a human reading the code. Automated checks (tests, static analysis) back up the three parts above. Quality isn't what you trade for speed. It's what makes it safe to let go and move fast |
| Never block it (speed) | Don't let humans slow the AI down. People become the bottleneck in any task they are part of, so the ideal is no human in the loop at all. For now, human effort goes only where human judgment and accountability are needed, such as deciding scope and releasing to production (see [Keep human decisions to a minimum](docs/01-overview.md#keep-human-decisions-to-a-minimum)) |
| Let it compound (learning) | Reasons stay in the GTRs, and failures turn into guardrails. The next task's AI starts by reading them, so the more you use it, the fewer questions reach a person and the fewer mistakes repeat |

## Why people don't need to read the code

Because with a GTR and XPR, AI can find and fix mistakes in the code without a person reading it. The GTR settles what to build before any code is written. Then AI from a different company than the one that wrote the code checks the code against the GTR through XPR, and the lead agent fixes whatever doesn't match before the merge.

In records from projects run this way, a bug where the code didn't match the GTR was found after the merge in **2%** of the tasks AI built (see [Results so far](#results-so-far)). 3R doesn't stop there. Each time such a bug is found, the lead agent adds a guardrail to your harness against the same mistake. Working toward 0% as you go is part of the methodology (see [Fix the harness every day](docs/01-overview.md#fix-the-harness-every-day)).

What people look at isn't the code. It's the GTR, before anything is built. They judge whether it's right for the system as a whole. This is also the stage for stopping mistakes in the GTR itself. That judgment used to depend on what a few very good engineers carried in their heads. What 3R changes isn't how good the people are. It's how much checking each task gets.

<img src="docs/images/lens.svg" alt="What people look at, compared. Before: once the code is written, reviews for many tasks all land on one go-to senior engineer, who has no time left. How they search the sources, and how deep, varies. They work from the code diff and the design docs. Of what goes in design docs, the spec and scope are there, but structure and data, performance, and security are often covered system-wide at best, not per task. What senior engineers think about (who decided, when, and why; rejected options and why; impact on distant parts; the same cause elsewhere; past failures and prevention; product scale and usage) is only in their heads. People hunt for bugs, fill the gaps from memory, judge the whole, and fix the code by hand, so quality depends on who reviews and how busy they are. With 3R: before any code is written, each task has its own lead agent, which researches every source every time and writes a GTR that is reviewed through XPR. Both groups of items are always there, for every task. People judge whether this is right for the system, and AI fixes the GTR to match their decisions. Then AI writes the code, tests, and design docs from the GTR. Last, AI judges the code against the GTR through XPR and fixes the code; people never touch the code (ZTR). Every task gets the same items, every time">

But if AI simply does more, people wear out on reviews instead. The same three parts prevent that, too.

<img src="docs/images/chain.svg" alt="AI does far more, so more gets built and more gets checked. If people review it all, more output means more to read, people wear out, work stalls there, and they miss more. With 3R, AI settles what it can from the sources, so people get fewer questions. AI reviews and fixes through XPR, so people have less to read. People don't read or edit code; they only judge the big picture from the GTR (ZTR). Every decision and reason is kept as GTRs build up, and they become sources for the next task, so even fewer questions reach people">

[Why human judgment goes before building, and what a PR is for →](docs/01-overview.md#why-people-dont-need-to-read-the-code)

## One person, many tasks at once

The diagram at the top shows a single task. One person runs many of these at the same time.

<img src="docs/images/team.svg" alt="One human gives instructions and decisions in chat to several lead agents and runs many tasks at once. Each task has its own lead agent, with its own reviewers, tools, and GTR. The lead agents talk to each other: they check whether their work will collide and redistribute it to finish sooner. It is a methodology for one person to do the work of 100; 10 tasks in parallel means 30 agents (1 lead and 2 reviewers each), and a single task can span 10 repositories under one lead agent">

The lead agents coordinate among themselves, too, so the person is much less likely to become the bottleneck as tasks are added.

The goal of 3R is for one person to do the work of 100 people.

[How to keep work moving, and how lead agents coordinate →](docs/01-overview.md#never-leave-anyone-waiting)

## GTR: facts before code

GTR stands for Grounded Task Record: one Markdown file per task, written by the lead agent before it builds anything.

<img src="docs/images/gtr.svg" alt="The lead agent researches the grounding sources (everything a person would have looked at, within their access rights) in five groups: code and changes, running environments, decisions and conversations, documents, and outside knowledge. The sources include the human's own instructions, typed or dictated, which start the task. The lead agent writes the GTR, and code, tests, and design docs are built from it. The AI on the next task reads it and carries on, and you read it when you check it against what you had in mind or answer an open question. When it helps, the GTR is turned into HTML diagrams (the GTR View, a supplement) so that you and your stakeholders, such as the PM, customers, and other developers, can see the whole picture">

Long-time engineers know why the system looks the way it does. Much of that knowledge is still sitting in git history, old tickets, and chat, so the lead agent digs it out, down to who said what and when. If research can settle a question, the agent settles it. Only what research can't settle goes to a person.

[Sources, required sections, and the review log →](docs/02-gtr.md)

## XPR: cross-provider orchestration finds what the lead agent missed

XPR stands for Cross-Provider Review.

<img src="docs/images/blind.svg" alt="Three instances of one company's AI have overlapping blind spots, so the misses they share remain. With two companies, only what both miss remains, and with three, even less. Different companies' AI can still miss the same thing, so the overlap never reaches zero">

The lead agent reviews its own work first and fixes what it finds. AI from other companies then finds what it still missed (see [Results so far](#results-so-far)). XPR is more than review: the lead agent consults the other AIs before settling the approach, cross-checks with them before answering a question, and has them review what it built and any text about to go out. It verifies each finding, decides whether to accept it, fixes the ones that hold up, and records why it rejected the rest. Reviews repeat until no critical findings remain.

[When to ask, what to hand over, and when to stop →](docs/03-xpr.md)

## ZTR: not even a typo

**AI writes 100% of the code. It writes the tests, design docs, tickets, and PRs, too.** People don't write a single character, and they don't read the code, either.

The AI runs the tools as well. To improve performance, for example, it builds a local database, generates hundreds of millions of rows if it needs them, measures the options against each other, and throws it all away when it's done (see [The AI runs the whole database](docs/04-ztr.md#the-ai-runs-the-whole-database)).

ZTR stands for Zero-Touch Rule. People set the direction, make the decisions, and approve production releases. They never edit the artifacts. Apart from approving a production release, these are the only points where people come in during a task:

<img src="docs/images/life.svg" alt="The first request is just a sentence or two on what to build; everything else, including the detailed spec, is left to the AI. The lead agent researches every source and writes the GTR. The person checks whether it matches what they had in mind, says so in conversation if not, and answers any blockers (open questions that need an answer before building). The lead agent rewrites the GTR, and once it matches the intent and no blockers remain, it is complete, and everything runs automatically as the GTR says: implementation, all tests including performance tests, lint, commit, PR, and merge, with the lead agent fixing review findings itself. If any questions that could wait remain after the merge, the person answers them then, and otherwise stays out of it. The lead agent consults the reviewer agents before settling the approach. Reviewer agents review at three points: when the GTR is written and each time it changes in conversation, after all tests and before the commit, and before any outgoing text is posted">

Isn't it faster to fix a typo yourself? Only for that one typo. Ask the AI, and it also looks for the same typo everywhere else and leaves a record. When a person edits by hand, the AI doesn't know about the change, so it can't fix the other places with the same root cause or keep the mistake from happening again.

Taking your hands off the code doesn't take you off the hook. People still decide what gets built and answer for the result. So the AI gives them diagrams, annotated screenshots, and short text, to make those decisions quick.

[Why hands off, and where the lines are →](docs/04-ztr.md)

## Results so far

These figures were counted from the GTRs, commits, and PRs of development done this way.

| Part | What was counted | Result |
|---|---|---|
| XPR | Tasks where the lead agent's self-review found something to fix | 80% |
| XPR | Tasks where, after that self-review, a finding from another company's AI was accepted and fixed | 100% |
| XPR | Tasks with a critical finding, among those reviewed more than once (first round → last round) | 44% → 11% |
| XPR | Rounds with a critical finding where only one of the two reviewers raised one | 81% |
| GTR | Tasks where no question still needed a person's answer before implementation could start | 92% |
| ZTR | Commits with an AI co-author trailer (`Co-Authored-By`) | 100% |
| ZTR | Tasks built by AI where a bug from code not matching the GTR was found after the merge | 2% |
| ZTR | PRs merged without another person's approval (the rest required one by policy) | 96% |

- Treat these as reference values. They are not a before-and-after comparison, and yours will vary with your product, your AI, and the kind of work.
- The 2% covers bugs found so far. Problems that came from an error or gap in the GTR itself are not included. AI traced later fixes back to their causes and classified them, and unclear cases were counted as code bugs.

[Why another company's AI reviews after the self-review →](docs/03-xpr.md#why-another-companys-ai) &nbsp;&nbsp;|&nbsp;&nbsp; [How to measure whether your rules work →](docs/05-rules.md#measuring-whether-rules-work)

## "But AI-written code isn't safe"

> "I read the rules, but I didn't follow them."

An AI actually told me this. More than once.

If you've had AI write code, you've probably run into at least one of the doubts on the left of the diagram. If nobody reads the code, what protects quality? An AI that doesn't know what the product is tends to protect too little and build too much. So the lead agent starts every change by finding that out, then answers each doubt. If one doesn't apply, it writes down why (UX applies only to work on screens). AI does all the work shown in the diagram.

<img src="docs/images/doubts.svg" alt="Common doubts about AI-written code, and the answers. First, the AI learns what the product is: purpose, scale, servers, use cases, customers. Before building, the AI plans what fits in the GTR; afterward, it checks the work and records the result there. Won't listen. Completely ignores the rules: deliver the rules that apply at the start of the task, back them with hooks, and have the reviewers check against the same rules. Forgets everything you said: write instructions and decisions in the GTR instead of leaving them only in the chat, then reread it to check that nothing was missed. Misleads. Guesses stated as fact: check the sources, using official documentation for technical facts, then check that every conclusion gives its evidence and the scope of what was checked. Swayed by leading questions: check people's claims against the sources, too, and give the same answer as long as the evidence is the same. Invents bugs to fix: prove the bug with the spec or a reproduction, or leave the code alone, then check that tests weren't rewritten to match the code. Faked or too-easy tests: set the expected results from the spec first, failure cases included, then confirm the tests fail before the change, pass after it, and fail again when the code is broken on purpose. Swallowed exceptions: decide where errors are handled and reported, then force failures and check that the errors surface. Overbuilds. Excessive checks and layers: learn which values can actually occur, build by KISS and YAGNI, and cut what isn't needed, but keep validation of outside input. Ignores existing functions: search every related repository for one to reuse, then check that no near-duplicate was added (DRY). Falls short on quality. Bugs: study similar code and past failures, run all regression tests, and fix bugs with the same cause elsewhere. Security: threat-model each trust boundary, then use SAST, SCA, and tests that the safeguards hold. UX, for screens: identify the users and use cases, then the AI operates the screens end to end to check that they are easy to use. Speed: set a target, then measure and compare under the same conditions. Other companies' AI reviews both the plan and the result (XPR), and the work isn't done while a critical finding is open">

None of this guarantees zero problems. When one slips through, the fix includes something that stops the same cause from coming back.

[The sections every GTR must have →](docs/02-gtr.md#quality-sections) &nbsp;&nbsp;|&nbsp;&nbsp; [How to get rules followed →](docs/05-rules.md#putting-everything-in-the-instruction-file-doesnt-work)

## "But AI can't handle large or existing codebases"

Critics say the demos that wow people on social media are mostly one person's new, throwaway projects. They're right that this proves little. Something you plan to throw away has no history to respect and no users to let down, so its success says little about a product you have to maintain.

3R grew out of daily work on an existing system that spans many repositories. When something fails at that scale, look for missing facts and checks before blaming the model.

| What people say | Why it happens | How 3R answers it |
|---|---|---|
| It works on small personal projects, not at scale | The context window is limited, so the AI works from the files in front of it without knowing the rest | Don't try to load everything. For each task, search across repositories for what's relevant and write the facts in the GTR. Split large work, and let the lead agents coordinate |
| It works on new projects, not on existing code | The AI changes code without knowing why it is that way, and breaks something far away | Recover the reasons from history, tickets, and chat. Check the callers and everywhere else with the same root cause, and run all regression tests. Where there are no tests, first write characterization tests that pin down the current behavior |

An existing system also has something a new one doesn't: working code and a record of past decisions. The more of it survives, the less the AI has to guess. It asks a person only about what was never recorded and can't be settled from any other source.

| Scale | What to expect |
|---|---|
| Starting point | A single new repository is enough. GTRs and the harness build up from the first task |
| Number of repositories | Tens to hundreds as the system grows. One feature spans several repositories, and the same root cause shows up in more than one of them |
| Length of history | On a long-lived system, the lead agent sometimes has to read a repository's history back to its first commits. The reason something looks the way it does may survive only in an old record |

The day after its first release, a new project is an existing one too, and its repositories and history keep growing. So work the same way from the very first task.

[What to research, and how far back →](docs/02-gtr.md)

## "Aren't the AI vendors' own methods enough?"

For a new product whose spec you control, they often are. 3R itself is built on the vendors' CLIs and documentation. The difference is the kind of development it's designed for.

| | Typical examples in vendor docs | What 3R is designed for |
|---|---|---|
| The spec | The team building it can decide | Customers or other departments decide, and the team can't change it alone |
| Why it is the way it is | Write what matters in the repository | The reasons are scattered across years of tickets, chat, and history, so trace them before building (GTR) |
| Review | An AI from the same vendor, or a person | Always an AI from a different company, so that blind spots are less likely to overlap (XPR) |
| People reading code | A person reads and approves it, or reads it when needed | The process doesn't count on it. Even if only 10% needed human eyes, you'd end up reading all of it if you couldn't tell which 10% (ZTR) |

OpenAI has published a case where it [built a product of its own with no hand-written code](https://openai.com/index/harness-engineering/). Human code review was optional, almost all review moved to agents, and people set priorities and validated the results. But the project started from an empty repository, and the article warns against assuming the approach carries over without a similar investment. 3R describes what that investment looks like for teams that don't control the spec alone and have a long history behind them.

Vendor docs naturally center on the vendor's own AI. How to combine AIs from different companies is up to you. Tools to connect them exist, such as [OpenAI's plugin for getting a Codex review from Claude Code](https://github.com/openai/codex-plugin-cc). 3R defines the process: when to ask, what to hand over, and when to stop.

[When the spec isn't yours to decide →](docs/01-overview.md#when-the-spec-isnt-yours-to-decide)

## Chapters

| Chapter | What it covers |
|---|---|
| [1. Overview](docs/01-overview.md) | Why people don't need to read the code, what a PR is for, what a harness is, why you fix it every day, which design principles to name, which decisions stay with people, how to run many tasks without waiting, how lead agents coordinate, how to check delegated work, and what changes when the spec isn't yours to decide |
| [2. GTR: the task record](docs/02-gtr.md) | Grounding sources, required sections, the review log, and the GTR View |
| [3. XPR: working with AI from other companies](docs/03-xpr.md) | When to consult, cross-check, and review; what to hand over; when to stop; and what must never be sent to another provider |
| [4. ZTR: hands off](docs/04-ztr.md) | Why people don't touch the artifacts, the tools, or the reviewer agents, and why requests go only to the lead agent. How to make what people see quick to judge. How the AI runs a database from creation to disposal |
| [5. Writing, enforcing, and measuring rules](docs/05-rules.md) | Why an instruction file alone isn't enough, a map of the skills and hooks to build, one source of rules for every AI, where each rule lives, enforcing rules with guardrails, and measuring whether they work |
| [6. Getting started](docs/06-getting-started.md) | What to set up first, what to add later, and what each CLI offers |

## Before you read

- The text uses role names (lead agent, reviewer agent). Where the title and examples say Claude, GPT, or Gemini, substitute whichever AI you use.
- These docs stick to ideas and mechanisms so that they work in any country, company, language, product, or scale. Substitute your own CLI syntax, ticket system, and chat tool. If you don't have one of the sources, record in the GTR that you looked and found nothing, and carry on.
- Where a law, a contract, or company policy requires human review or approval, that comes first. Build it in as a point where a person approves.
- Company and product names are trademarks or registered trademarks of their respective owners. They appear only as examples, and this project is not affiliated with any of those companies.

## License

The text and diagrams are © 2026 cypher256, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Under its terms you may use, adapt, and share them, including commercially, as long as you credit cypher256, link to the license, and note any changes.

---

[1. Overview →](docs/01-overview.md)
