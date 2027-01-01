[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; **4. ZTR** &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)

# 4. ZTR (Zero-Touch Rule): roles and workflow

**AI writes 100% of the code. It writes the tests, design docs, tickets, and PRs, too.** People don't write a single character, and they don't read the code, either.

<img src="images/ztr.svg" alt="The human gives instructions and decisions to the lead agent in chat, reads the GTR it writes only to check it against their intent and answer open questions, and never works directly with the other AIs or the tools (ZTR). The lead agent (for example, Claude) does a self-review of all the work, including other AIs' work, again and again, both along the way and at the end. It calls the reviewer agents (for example, GPT and Gemini), gives jobs such as making images and videos or navigating websites to the AIs specified in the harness (for example, Claude, GPT, Gemini, Muse, and Grok), and operates the editor, browser, git, database, tickets, and CI/CD">

This chapter covers why people stay hands-off, what they look at and decide, and how AI keeps many tasks moving at once. For how to build and maintain the harness (the rules, skills, and hooks), see [chapter 5](05-rules.md).

People never touch the artifacts, and no fix is too small to count. This doesn't mean giving up responsibility. People no longer write the artifacts themselves. They decide what to build, set the conditions for a production release, and answer for the result. The writing can be left to the AI because several safeguards back each other up: researched facts ([GTR](01-gtr.md)), review by AI from other providers ([XPR](03-xpr.md)), tests and static analysis, and the conditions for a production release.

| Category | What it covers | Who handles it |
|---|---|---|
| Artifacts | Code, tests, configuration, design docs, the harness itself (rules, skills, guardrails), the [GTR](01-gtr.md) (task record) and GTR View (HTML diagrams), and the text and comments of tickets and PRs | Only the lead agent, which may give jobs such as making images and videos or navigating websites to the AIs specified in the harness |
| Instructions and decisions | Scope, direction, answers to open questions | A person tells the lead agent in chat. The lead agent writes them into the GTR, and the person reads it only to check it against their intent and answer open questions |
| Approvals | Production releases (when the conditions call for a person's approval), any change that loosens the AI's permissions, a quality or approval gate, or the conditions for a production release, and any change to who decides what | A person, who only approves and doesn't edit the artifact. For a release, they look at the spec and the behavior, not the code |
| Messages from stakeholders | Replies from customers or users, acceptance test results | The person who receives them passes them to the lead agent word for word. The lead agent copies them unedited into the ticket and the GTR, masking only personal data (names are replaced with roles, such as "the customer's contact"). It also writes the summary, the reply, and the design doc updates |

## Why hands off

When a person writes or edits an artifact, the AI doesn't know about the change, and here is what gets lost.

| What the AI can do when it knows every change | What happens when a person edits directly |
|---|---|
| Sweep for every place with the same root cause and fix them consistently | Only the one spot the person noticed gets fixed, and the root cause stays everywhere else |
| Trace a problem back through the records to find out why it happened | The change isn't in any record, so the trail ends |
| Notice a mistake and fix the harness so it doesn't happen again | The mistake happened outside the AI, so the harness never learns from it |

When every change goes through the AI, it has the full picture. It can keep quality even across the codebase and improve things when they go wrong. A one-line manual fix teaches the next task nothing.

## Why people don't need to read the code

Because three things work together: a record of researched facts ([GTR](01-gtr.md)), review by AI from other providers ([XPR](03-xpr.md)), and the rule that people stay hands-off (ZTR).

### Shift left: use human judgment before building, not at the merge

<img src="images/shift.svg" alt="When human judgment is used, compared. When a person looks at the merge, the human asks, the AI plans, builds, and reviews, and then the human reads the code and then merges it. A gap in the plan surfaces after the code is built, so the work starts over from the plan. With 3R, the human asks, the AI writes the GTR, and the human judges the whole; if it is off, the GTR is rewritten. After that, the AI builds while keeping the GTR up to date, AI finds and fixes code errors through XPR, and AI merges automatically">

Catching problems at an earlier stage, as shown here, is called shifting left. On every task, 3R starts checking in the GTR, before any code is written. (For safeguards that keep the same mistake from happening again, see [Told twice? Build a safeguard](05-rules.md#told-twice-build-a-safeguard).)

None of this means that the AI writes code without mistakes. People don't need to read the code because there is a way to catch each kind of mistake.

| Mistake | How it's caught and fixed | If one gets through |
|---|---|---|
| The code doesn't match the GTR (mistakes in the tests included) | Checking the code against the GTR reveals it. XPR catches it, and the lead agent fixes it before the merge | It happened in 2% of the tasks done by AI (see [Results so far](../README.md#results-so-far)). Fix it, and fix the harness too (see [Fix the harness every day](05-rules.md#fix-the-harness-every-day)) |
| The GTR itself is wrong | Checking the code won't reveal it. The sources, XPR, and the person's check stop it before building. If the lead agent notices it while building, it goes back to the sources and corrects both the GTR and the code (see [Keep the GTR up to date while building](01-gtr.md#keep-the-gtr-up-to-date-while-building)) | Fix the harness so it doesn't happen again (same as above) |

What happens between the merge and the production release, and who approves it, depends on the project (see [Keep human decisions to a minimum](#keep-human-decisions-to-a-minimum)).

### What changes is not just when people look, but what they look at

This isn't the same check moved earlier. What people look at changes from the code to decisions about the system as a whole.

<img src="images/lens.svg" alt="What people look at, compared. Before: once the code is written, reviews for many tasks all land on one go-to senior engineer, who has no time left. How they search the sources, and how deep, varies. They work from the code diff and the design docs. Of what goes in design docs, the spec and scope are there, but structure and data, performance, and security are often covered system-wide at best, not per task. What senior engineers think about (who decided, when, and why; rejected options and why; impact on distant parts; the same cause elsewhere; past failures and prevention; product scale and usage) is only in their heads. People hunt for bugs, fill the gaps from memory, judge the whole, and fix the code by hand, so quality depends on who reviews and how busy they are. With 3R: before any code is written, each task has its own lead agent, which researches every source every time and writes a GTR that is reviewed through XPR. The lead agents coordinate with each other. Both groups of items are always there, for every task. People judge whether this is right for the system, and AI fixes the GTR to match their decisions. Then AI writes the code, tests, and design docs from the GTR, and updates the GTR as gaps turn up. Last, AI judges the code against the GTR through XPR and fixes the code; people never touch the code (ZTR). Every task gets the same items, every time">

- People used to read code at the merge because there weren't enough other ways to stop bugs. While they were at it, they also had to work out from the code whatever the design docs left out.
- Structure, performance, and security can erode through small changes, but there was rarely time to check them on each one. With a GTR, even a small task checks all three in detail every time, and if one doesn't apply, the GTR says why (see [Quality sections](02-sources-and-quality.md#quality-sections)).
- Senior engineers weren't the problem. The difference is how much checking can go into each task. No one, however good, can go through every source on every task. AI can be added for each task, so it can go through everything each time and have another provider's AI review the result.
- A diff shows only what was built. What nobody thought of isn't in it, so careful reading alone rarely reveals a gap. With a GTR, what to check is decided in advance, so gaps are easier to notice.
- Before there is any code, a system-level problem can be fixed by rewriting the GTR.

For how a GTR differs from design docs, see [Beyond design docs, SDD, and ADRs](01-gtr.md#beyond-design-docs-sdd-and-adrs).

### Why more checking doesn't wear people out

<img src="images/chain.svg" alt="AI does far more, so more gets built and more gets checked. If people review it all, more output means more to read, people wear out, work stalls there, and they miss more. With 3R, AI settles what it can from the sources, so people get fewer questions. AI reviews and fixes through XPR, so people have less to read. People don't read or edit code; they only judge the big picture from the GTR (ZTR). Every decision and reason is kept as GTRs build up, and they become sources for the next task, so even fewer questions reach people">

GTR, XPR, and ZTR work together, so adopting just one won't have the same effect. Add only AI review, and people are still left reading the findings and deciding on them. Just stop reading the code, and nothing is left to catch its mistakes.

### 3R doesn't need human PR reviews

XPR catches mistakes in the code, the lead agent fixes them before the merge, and the GTR keeps the full background. So you don't need PRs for human code review and approval. If everyone on the team uses 3R, PRs have only the three jobs below. If something else does these jobs, you don't have to use PRs at all.

| Job | What it does |
|---|---|
| Record | Says what changed in that repository. The reasons are in the GTR, which you can reach through links (see [Link tickets, PRs, and GTRs](#link-tickets-prs-and-gtrs)) |
| Automated checks | Keeps out any change that fails the tests or static analysis |
| Unit of integration | Lets parallel changes land one at a time, and lets a single change be reverted if it causes trouble |

If people who don't use 3R work in the same repository, you do need PRs, as a gate where changes made in other ways get checked before they're merged. Also use PRs when your organization's rules require approval.

### Not even reading the code

People don't just stop writing code. They stop reading it. When someone asks, "Which file and line is that in?", they don't open the code. They ask the lead agent and pass on the answer. The same goes for the code in the harness, such as hooks and check scripts.

The one exception is the early days of a project, when there are few sources to research. The AI has little to base its decisions on, so a person may take a high-level look at the product to make sure the AI hasn't picked a bad structure or architecture. Even then, they don't go line by line, and they leave any fixes to the lead agent.

After that, they stop looking. No person can read every change across many parallel tasks and check each one against all the related repositories and years of history. If the process depends on people reading it all, the faster the AI builds, the sooner they wear out, miss things, and hold up the work. Review by AI from other providers ([XPR](03-xpr.md)) and a mature [GTR](01-gtr.md), backed by a deep set of sources, do that checking on every task. Human judgment goes into the GTR before building, not into the code (see [Shift left: use human judgment before building, not at the merge](#shift-left-use-human-judgment-before-building-not-at-the-merge)).

## Keep human decisions to a minimum

People become the bottleneck in any task they are part of, so the ideal is no human in the loop. People don't read the code. For now they step in only at the points below, where a human decision is needed, and the list is meant to shrink over time. This is one way to place the human in human-in-the-loop (HITL). Even when a question seems to need a person, the agent researches it first (see [Sorting open questions](01-gtr.md#sorting-open-questions)). Disagreements between AIs aren't a reason to bring in a person, because the lead agent decides those (see [Stopping criteria](03-xpr.md#stopping-criteria)). A few other decisions come up only when you build the harness, such as what may be sent to other providers' AI (see [chapter 6](06-getting-started.md)).

| Decision | Why a person makes it |
|---|---|
| What to build, and the scope | It is tied to contracts and to relationships with customers and users |
| Whether the plan (the GTR) is right | Only the person who asked knows whether it matches their intent. If a mistake would affect only you, you can leave this to AI (see [When people step in depends on your share of the work](#when-people-step-in-depends-on-your-share-of-the-work)) |
| Architecture that affects things outside and that research can't settle (for example, how data is exchanged with other systems, or a foundation that many teams build on) | A mistake is costly to fix. The AI prepares the comparison and a recommendation, and a person decides. If a mistake would have no effect outside, or if research settles the choice, the AI decides |
| Loosening the AI's permissions, a quality or approval gate, or the conditions for a production release | The AI must not be able to remove its own constraints |
| Changing who decides what in the harness, including adding someone new | It determines whose statements carry weight |
| The conditions for a production release (what gets checked, and who approves) | A release affects users directly. The right conditions vary with how far the effects reach, what data the system handles, and the rules it falls under |

When people make a request, judge a plan, or approve a release, they are checking for something. If you can write down what they check, you can build that check into the harness. What stays with people is only what nobody has written down yet.

### When people step in depends on your share of the work

3R covers your share of the work. However large that share is, you work the same way within it.

What changes is how much a person decides in advance. The dividing line is whether the effects of a mistake stay inside what you built or reach outside it: the people who use it, other systems, or behavior visible from outside.

- **The effects stay inside**: AI can fix or rebuild what it built, so leave it to AI.
- **The effects reach outside**: Fixing a mistake takes coordination, time, and money, and sometimes a rebuild isn't possible at all. So AI settles what research can settle, and before anything is built, a person decides the rest and judges whether the plan as a whole is right.

| Example | What a mistake affects, and who judges the plan | After the merge |
|---|---|---|
| A tool where a failure affects only you | Only you. You can just rebuild all of it, so AI can judge the plan, too. If you leave that to AI, it asks you about any blockers, and if there are none, it starts building without showing you the plan. In that case, only the sources and XPR can catch a mistake in the plan | AI can release to production, too. For example, you can set up your harness so that when AI comes across a bug while working on something else and confirms that it is a bug, it fixes every instance, merges, and releases without asking you |
| A service you take all the way to production | The people who use it. It can be fixed, but that takes coordination, so a person judges the plan | A person sets the conditions for a release first, and the lead agent follows them. Whoever approves a release looks at the spec, such as features and screens, and at how the system actually behaves, not at the code. If the rules call for approval by someone other than the person who requested the work, or for separation of duties, those are part of the conditions |
| Part of a large system (for example, up to the merge into the development branch) | Many people and systems. Rebuilding the whole system is rarely possible, so a person judges the plan | Integration testing, system testing, acceptance testing, and the release decision follow your organization's process |

In every case, loosening the AI's permissions, a gate, or the conditions for a release takes a person's approval. The AI can't do that on its own.

## When the spec isn't yours to decide

Don't let the agent's loop revise the spec when externally visible behavior (UI, APIs, data) needs agreement from someone outside the team: the client in contract work, a product owner or another department for an in-house product, or the developers who depend on a public API.

- What the agent may change on its own is whatever affects nothing outside: the implementation, the tests, and the internal structure.
- When a spec needs to change, the AI drafts the question and a person takes it to whoever decides. That person passes the answer to the lead agent word for word. The lead agent copies it unedited into the ticket and the GTR, masking only personal data, then updates the code and design docs (see "Messages from stakeholders" in the first table of this chapter).
- When you can't change a connected system, because another department or company runs it or because it's too old, the AI leaves it alone and adapts your side. If that isn't enough, the AI drafts a request for the change, and a person takes it to whoever runs the system.

## Make everything people see quick to judge

Once people stop touching the work, what's left for them is judgment. Hand them a wall of text, and every task running in parallel waits while they decode it. So the lead agent keeps the cognitive load low in anything a person will look at.

| What people see | How the lead agent presents it |
|---|---|
| Design docs, GTRs | Mermaid for process flows, data flows, states, and table relationships. Tables for comparisons and lists. Prose only for the reasoning that diagrams and tables can't show |
| Diagrams for the big picture | An HTML [GTR View](01-gtr.md#the-gtr-view-html-diagrams) drawn in SVG, when layout and emphasis matter more than Mermaid allows |
| Screens (UI) | A screenshot, cropped to the part that matters, with a box around it and a short label. For a fix, before and after side by side. Only test data may appear in it |
| Tickets, PRs, mentions, chat | Short, the way a person would write it: only the conclusion, why it's needed, and anything to watch out for when deciding. Background, evidence, and full lists stay in the GTR, stored where the reader can open it and reachable through links (see [Link tickets, PRs, and GTRs](#link-tickets-prs-and-gtrs)). The rules set length limits in numbers (for example, 6 lines for a ticket, 5 for a comment, about 200 words for a PR description) |

Open a GTR in any viewer that supports Mermaid, such as GitHub or Markblink ([Chrome Web Store: Markblink](https://chromewebstore.google.com/detail/gedabfjogljejpplkeimpjnlmmdphkil)). People only read the GTR, so the viewer doesn't need editing features.

"Keep it short" and "make it clear" aren't enough; AI still tends to be wordy. Set a number, and list what to leave out: anything the diff already shows, such as the names of changed files, how the research went, and test counts.

### Link tickets, PRs, and GTRs

If your team uses tickets or chat, the lead agent does the following, so that readers can get from any one of them to the others. Skip whatever involves a tool you don't use.

<img src="images/links.svg" alt="How one ticket leads to its GTRs and PRs. In this example, one ticket has three GTRs, one for each task (A, B, and C). Each task has one or more PRs in every repository it changes: 40 for task A, 35 for task B, and 25 for task C, or 100 in all. The ticket and the GTRs link to each other. Each GTR links to all of its task's PRs, and each PR links to the ticket. No single PR shows the whole task, so look at the GTR">

Start from the ticket. Each task has one GTR, so when a ticket splits into several tasks, it has several GTRs. Each GTR leads to at least one PR in every repository it changes. One ticket can end up with 3 GTRs and 100 PRs. No single PR shows you the whole task. To see the whole task, go from the ticket to its GTRs.

<img src="images/ticket.svg" alt="When the lead agent deals with the ticket, the GTR, the PR, and messages to people. When a request comes in, it finds or creates the ticket and links to it from the GTR. When the GTR is written, it links to the GTR from the ticket, and if there are blockers, asks the person who can answer. When a PR is opened, it links to the ticket from the PR and to every PR from the GTR. Before the merge, it checks incoming messages. After the merge, it updates the ticket's status, fills in what the ticket needs, and briefly tells whoever should know what was done and why, along with any handoff notes. Follow-up work becomes a new ticket, which leads back to the first step. The lead agent does all of it">

| When | What the lead agent does |
|---|---|
| A request comes in | Finds the ticket for it, or creates one if there isn't any (a feature, a bug, an investigation, or whatever type fits the work), and links to it from the GTR |
| The GTR is written | Adds a link to the GTR in the ticket, and one to the GTR View if there is one. If the ticket gets more GTRs, adds those links, too |
| Blockers remain | If needed, asks the person who can answer, by mention or chat |
| A PR is opened | Adds a link to the ticket in the PR (or to the GTR, if you don't use tickets), and adds every PR for the task to the list of links in the GTR |
| Before the merge | Checks mentions and chat messages sent to the person who made the request, in case something has changed or someone wants it to wait. If it can't see them, it asks that person to check |
| After the merge | Updates the ticket's status (your organization's rules decide which one) and fills in what the ticket needs. Briefly tells whoever should know what was done and why, and sends any handoff notes to the people they are for. Opens a new ticket for any follow-up work and links it to the current one. The same cycle starts again from that ticket |

## What people don't touch directly

People talk only to the lead agent. They never work directly with the reviewer agents, the other AIs specified in the harness, or the tools.

| What | What the AI does | Where the line is |
|---|---|---|
| GTR | Keeps it up to date: researched facts, instructions and decisions, reports, consultations and cross-checks that shaped the work, review results, problems and how they were solved, and the summary of results | People only read it. If something needs changing, they tell the lead agent in chat |
| Reviewer agents | The lead agent calls them to consult, cross-check, and review ([XPR](03-xpr.md)) | People don't prompt them directly, and don't act on their findings themselves. The lead agent makes every decision about which answers and findings to accept |
| Other AIs specified in the harness | The lead agent gives them jobs such as making images and videos or navigating websites, and checks the results (see [The lead agent assigns each job to the AI that is best at it](#the-lead-agent-assigns-each-job-to-the-ai-that-is-best-at-it)) | People don't prompt them directly |
| Editor and terminal | Reads and writes files, starts the app, runs APIs and batch jobs to check them | — |
| Browser | Opens the pages it built, uses them, and checks screenshots (end-to-end testing) | — |
| git | Branches, commits, brings in the latest target branch, pushes, opens PRs, merges | Releases follow the conditions a person set in advance (see [When people step in depends on your share of the work](#when-people-step-in-depends-on-your-share-of-the-work)). If merging deploys straight to production, the same conditions apply to the merge |
| Database | Runs a local development database from creation to disposal (see [The AI runs the whole database](#the-ai-runs-the-whole-database)), and writes migrations | Never makes unapproved changes to a database other people share, including shared development and staging. Never touches the production database directly. CI/CD applies changes once they meet the conditions for a release |
| Tickets | Creates them, comments, changes their status | People don't write in them. Customer replies and acceptance results are copied in word for word by the lead agent, with only personal data masked |
| CI/CD | Creates and edits pipelines, triggers runs, reads results, and investigates failures | A person sets the conditions for a release and the gates, and approves any change that loosens them |

### The AI runs the whole database

This isn't "the AI writes the SQL, and a person runs it and checks the results." The AI runs it and reads the results, too. Unless there's a reason to, people never even look at the SQL.

<img src="images/db.svg" alt="In a local development database, on the machine where the AI runs and shared with nobody, the AI does four things. It builds the schemas, tables, indexes, and permissions from the DDL. It generates data, hundreds of millions of rows if needed. It measures the current design and each option under the same conditions, going back to the build step for the next option. When it is done, it throws everything away. The conditions, numbers, and chosen option go into the GTR. People never build or touch the database (ZTR). Shared development databases, staging, and production are never used this way">

The AI builds the database from the DDL, generates data (hundreds of millions of rows if needed), measures the current design and each option under the same conditions, and deletes the database when it's done. The conditions, the numbers, and the chosen option go into the GTR.

- When a table or index definition changes, the AI updates the ER diagram and the DDL as well.
- Performance is compared on generated data, at close to production volume. With too few rows, every option can look fast and the difference may not show.
- Only a local database that nobody else uses can be built and thrown away freely. Rebuilding a shared one, even for development, stops other people's work. Before it builds anything, and again before it deletes anything, the AI confirms that it is connected to the local database. If it can't confirm that, it does nothing.

## A single point of contact

| Role | What it does | Who directs it |
|---|---|---|
| Lead agent | Does the work, writes the GTR, decides which answers and findings to accept, makes the fixes, and operates the tools. Does a self-review of all the work, including other AIs' work, again and again, both along the way and at the end | The human, in chat |
| Reviewer agent | Returns opinions and findings when the lead agent consults it, cross-checks with it, or asks for a review. Never edits files | The lead agent |
| Other AIs specified in the harness (only when needed) | Take on jobs the lead agent assigns, such as making images and videos or navigating websites, and hand back the results | The lead agent |
| Human | Sets scope and direction, and approves | — |

- With several points of contact, a person has to direct each AI and reconcile their conflicting findings, and becomes the bottleneck. With one, all that is left for the person is direction and decisions.
- "One" means one per task. When several tasks run at once, each has its own lead agent, and the lead agents handle the coordination (see [Agent swarm: lead agents coordinate with each other](#agent-swarm-lead-agents-coordinate-with-each-other)).
- Claude, GPT, or Gemini can be the lead agent; switch as the models change. The roles are fixed. Who fills them isn't.

### The lead agent assigns each job to the AI that is best at it

<img src="images/assign.svg" alt="The human asks only the lead agent, and first says which AI does what. The lead agent has the full context, assigns the work, and checks it. The harness lists which AI does which job, and the lead agent follows it to assign images, videos, voiceovers, music and sound effects, 3D models, and more to the best AI for each job, and gets the results back. The GTR keeps the goal and the request, and AI from other providers reviews the results through XPR. People never ask those AIs directly (ZTR)">

Other AIs may be better at making images, videos, voiceovers, music and sound effects, or 3D models. The lead agent assigns each of these jobs to the AI that does it best. The lead agent is the one with the full context. It tells the other AI what the result is for and what has already been decided, checks the result, and has it redone if something is off. Jobs that don't produce a file, such as navigating a website, can be assigned the same way.

- **At the start, you decide which AI does what**, because the AIs you can use depend on you and your environment. Tell the lead agent, and it writes that into the harness and assigns the work accordingly from then on. If you haven't decided, it looks into the AIs you can use and suggests some. The best AI for a job changes quickly, so the lead agent also suggests when to switch.
- **Asking the other AI directly may be faster that time, but it costs you later.** The lead agent doesn't know why the result came out the way it did. When the request goes through the lead agent, the goal and the request stay in the GTR, and later fixes or new pieces in the same style can start from that record.
- **The results go through XPR, too.** If a reviewer agent can't process video or audio directly, the lead agent turns it into something the reviewer can check, such as still frames or the script.
- **The limits on what may be sent** are the same as for reviewer agents (see [Sending data to another provider safely](03-xpr.md#sending-data-to-another-provider-safely)).

## Never leave anyone waiting

Neither people nor AI should sit idle.

<img src="images/nowait.svg" alt="A timeline. The human directs and decides for leads A, B, and C in turn. Each lead agent does other work while it waits for the human or a review, and moves on to the next task once its current one is done. The lead agents coordinate with each other as they work">

- Run reviews, tests, and builds in the background, and have the lead agent notified when they finish. Until then, it does work that doesn't depend on the result: another part of the same task, or the next task.
- Wait only for blockers, the questions that must be answered before building. Everything else becomes a handoff note for whoever it concerns, and the work goes on (see [Sorting open questions](01-gtr.md#sorting-open-questions)). Even with a blocker, the lead agent goes ahead with whatever doesn't need the answer.
- Don't make a person approve every command or file edit. Let guardrails (hooks) stop the dangerous ones (see [Don't make a person approve every action](05-rules.md#dont-make-a-person-approve-every-action)).
- If the lead agent tries to end its turn just to wait, have a hook send it back to work (see [chapter 5](05-rules.md)).

### Split off work for another lead agent

<img src="images/split.svg" alt="How work is split and handed to another lead agent. The human just asks lead agent A to split a part off. Lead A splits the work where a part can stand alone and writes a new GTR for that part, with what to do and what is known so far. Lead agent B, in a new session, works from the GTR it was handed. Lead A carries on with the rest in the original GTR. B asks A, not the human, for details. The two also agree on who does what, and when, and each task is merged on its own, after XPR review. You can also open the new session yourself and hand it the GTR">

- Split the work where a part can stand alone (see what counts as a task in [chapter 1](01-gtr.md#how-a-gtr-is-made-who-writes-it-and-who-reads-it)). The original GTR and the new one link to each other.
- The lead agent in the new session starts by reading the GTR. For background and details, it asks the original lead agent, not a person, and writes the answer into its own GTR. If the original lead agent is no longer running, it goes to the sources.
- This isn't the same as using a subagent. A subagent hands its result back to the lead agent and is finished (see [Check delegated work before using it](#check-delegated-work-before-using-it)). The lead agent for the split-off work has its own GTR and takes the work through to the merge.
- Even if your agent can branch the whole conversation, write the GTR. Other lead agents and the AI on later tasks can't see a copy of a conversation.

### Agent swarm: lead agents coordinate with each other

On a human team, the people leading each piece of work talk to each other as they go. In 3R, the lead agents do the same, directly. Routing everything through a person, or through one AI in charge of it all, would create a bottleneck. Each lead agent talks only to those whose tasks are related to its own.

A group of AI agents working together is called an **agent swarm**. In some swarms, one agent coordinates the rest, and in others, the agents interact directly ([IBM: What are agent swarms?](https://www.ibm.com/think/topics/agent-swarm)). 3R uses both. Within a task, the lead agent is the coordinator. Across tasks, no single AI is in charge.

Lead agents talk about three things.

- **Current work**: How far along the task is, what will change next, and how that affects the other tasks.
- **Who does what, and in what order**: Who takes the parts that overlap, and which task goes first. Fixes for the same root cause go to one lead agent. When one finishes early, it picks up some of the remaining work.
- **Shared understanding**: They read each other's [GTRs](01-gtr.md) and check that they agree on the facts, the spec, and the approach. If they don't, they go back to the sources, and the lead agent whose GTR was wrong corrects it.

Each lead agent runs in a separate session, so by default it knows nothing about the other tasks. That's why the harness has to say when to talk, to whom, and about what. They talk when a task starts, before settling the approach, after making a change that affects another task, and when a task is done. The harness also says how to find the other lead agents and how to reach them.

<img src="images/worktree.svg" alt="Each task gets its own worktree in every repository it touches. The main checkouts of Repo 1 (web UI), Repo 2 (API), and Repo 3 (batch jobs) through Repo 10 (design docs) stay on the target branch, and nobody edits there. Lead A changes 10 repositories for one task, Lead B changes 2, and Lead C changes 1, each in worktrees on its own branch. The leads share what they are doing and decide who does what, in what order. Worktrees are created from the main checkout when a task starts and removed after the merge, when the main checkout is updated">

- Workspaces are kept apart with git worktrees, which let you check out several branches of a repository at once, each in its own directory. Each repository's main checkout stays on the target branch, and nobody edits there. A worktree is created when a task starts and removed after the merge, when the main checkout is updated. For changes that someone else merges, set up something that notices the merge and removes the worktree, so that finished ones don't pile up. On your own machine, there are no exceptions in development repositories: the lead agent uses a worktree even when only one task is running, for a one-line fix, or just to check someone else's PR. In the cloud, if each task gets its own environment with its own copy of the repository, the workspaces are already separate and no worktree is needed.
- One task can span ten repositories. It still has one lead agent and one GTR. Each of those repositories gets at least one PR, and PRs in the repositories that others depend on are merged first.
- Other lead agents' changes land on the target branch while a task is in progress. Right before pushing and right before merging, the lead agent fetches the latest. If the target has moved, it merges those changes into its own branch and reruns all the tests.
- When a lead agent finds changes it doesn't recognize, it finds out whose they are before doing anything else. It never deletes or overwrites them.
- Each lead agent records what was agreed in its own [GTR](01-gtr.md).
- A message from another lead agent never stands in for a person's instruction or approval. If lead agents disagree, the one responsible for that part decides. If something a person decided, such as the scope, would have to change, the lead agents ask that person.

### Check what works where you use it

3R works the same way wherever you use it. A terminal, an editor, a desktop app, a browser, and a phone are all just ways to talk to the lead agent. What matters is whether the agent runs on your own machine or in the cloud, and what it can do there. The settings, sign-ins, and files on your own machine don't always carry over to the cloud, and even with the same AI, hooks may not run everywhere you can use it.

So before you start using a new place, have the lead agent test in a new session there whether these three things actually work, and set up whatever is missing. Until they do, run the work somewhere that is already set up.

- **Working hooks to enforce your rules**: The lead agent checks the official documentation for how hooks work there and rebuilds them to match. If hooks can't run there, have automated checks test whether the rules were followed, and set up the repository so that changes that fail the checks can't be merged.
- **Access to other providers' AI**: The lead agent calls a reviewer and checks that an answer comes back. In the cloud, a person allows network access and stores the credentials in that environment. Until the lead agent can call the reviewers, it writes "not reviewed" and doesn't call the work done.
- **Access to your sources**: A person arranges permissions and a connection to your internal network. If something is still out of reach, such as a system another company runs, a person gathers what's needed and hands it over.

## Check delegated work before using it

A lead agent sometimes hands part of a large investigation or task to subagents, which run in their own context. What comes back is a summary. It can have gaps and wrong assumptions, and it sounds confident either way.

- Delegate units that stand on their own: a repository, a feature, a research topic. Don't start one subagent per finding or per file, because each one has to read the same instructions and files again, and that adds up.
- A subagent doesn't know the rules the lead agent read during the session or the decisions it made. When the lead agent delegates changes, it includes those in the request and checks the diff itself.
- Treat both reports and finished work as unproven. The lead agent recounts the numbers itself, opens some of the underlying code and records to compare them with the report, and runs whatever can be run. Anything to be fixed as having the same root cause gets read one by one (see the root-cause sweep in [Quality sections](02-sources-and-quality.md#quality-sections)).
- When a subagent reports that it found nothing, check which terms it searched for and where. It has often missed synonyms and other spellings.

## Don't take the agent's word for "done"

The definition of done is that the tests and builds pass and the reviewer agents have no critical findings left (see [Stopping criteria](03-xpr.md#stopping-criteria)), not that the agent says "done." AI can be confidently wrong. What the checks showed, what went wrong and how it was solved, and what remains after the merge all go into the [GTR](01-gtr.md).

## Common questions

| Question | Answer |
|---|---|
| Isn't it faster to fix a typo myself? | Only for that one typo. Ask the AI, and it also looks for the same typo elsewhere and leaves a record |
| What if the AI can't fix something? | Have the lead agent go back to the sources and rethink the approach. If something still can't be settled, or if it takes a person (to grant access, for example), the lead agent adds just that to the open questions. Don't fix it by hand |
| What if production is down and I can't wait for the AI? | Someone authorized to operate production may act first, on their own judgment, but only to stop the damage: roll back to the previous version, shut something down. They still don't edit code or configuration. They tell the lead agent right away what they did, and it goes into the GTR. The lead agent handles the root-cause investigation and the permanent fix |

---

[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; **4. ZTR** &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)
