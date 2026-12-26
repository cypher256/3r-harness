[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [2. GTR →](02-gtr.md)

# 1. Overview

## Why people don't need to read the code

Because three things work together: a record of researched facts ([GTR](02-gtr.md)), review by AI from other providers ([XPR](03-xpr.md)), and the rule that people stay hands-off ([ZTR](04-ztr.md)).

### Use human judgment before building, not at the merge

<img src="images/shift.svg" alt="When human judgment is used, compared. When a person looks at the merge, the human asks, the AI plans, builds, and reviews, and then the human reads the code before it is merged. A gap in the plan surfaces after the code is built, so the work starts over from the plan. With 3R, the human asks, the AI writes the GTR, and the human judges the whole; if it is off, the GTR is rewritten. After that, the AI builds, AI finds and fixes code errors through XPR, and the merge is automatic">

Approving a production release is separate and stays with a person. Nor does this mean the AI writes code without mistakes. Once the GTR settles what to build, what's left afterward is mostly code that doesn't match the GTR. That can be found by checking the code against the GTR, so XPR catches it and the lead agent fixes it before the merge, without a person reading the code. AI writes the tests too, so XPR reviews them along with the code. In records from projects run this way, a bug where the code didn't match the GTR was found after the merge in 2% of the tasks AI built (see [Results so far](../README.md#results-so-far)).

A mistake in the GTR itself is a separate problem. Checking the code against the GTR won't reveal it, so the sources, XPR, and the person's check have to stop it before building. If one still gets through, fix the harness so it doesn't happen again (see [Fix the harness every day](#fix-the-harness-every-day)).

### What changes is not just when people look, but what they look at

This isn't the same check moved earlier. What people look at changes from the code to decisions about the system as a whole.

<img src="images/lens.svg" alt="What people look at, compared. Before: once the code is written, reviews for many tasks all land on one go-to senior engineer, who has no time left. How they search the sources, and how deep, varies. They work from the code diff and the design docs. Of what goes in design docs, the spec and scope are there, but structure and data, performance, and security are often covered system-wide at best, not per task. What senior engineers think about (who decided, when, and why; rejected options and why; impact on distant parts; the same cause elsewhere; past failures and prevention; product scale and usage) is only in their heads. People hunt for bugs, fill the gaps from memory, judge the whole, and fix the code by hand, so quality depends on who reviews and how busy they are. With 3R: before any code is written, each task has its own lead agent, which researches every source every time and writes a GTR that is reviewed through XPR. Both groups of items are always there, for every task. People judge whether this is right for the system, and AI fixes the GTR to match their decisions. Then AI writes the code, tests, and design docs from the GTR. Last, AI judges the code against the GTR through XPR and fixes the code; people never touch the code (ZTR). Every task gets the same items, every time">

- People used to read code at the merge because there weren't enough other ways to stop bugs. While they were at it, they also had to work out from the code whatever the design docs left out.
- Structure, performance, and security can erode through small changes, but there was rarely time to check them on each one. With a GTR, even a small task checks all three in detail every time, and if one doesn't apply, the GTR says why (see [Quality sections](02-gtr.md#quality-sections)).
- Senior engineers weren't the problem. The difference is how much checking can go into each task. No one, however good, can go through every source on every task. AI can be added for each task, so it can go through everything each time and have another provider's AI review the result.
- A diff shows only what was built. What nobody thought of isn't in it, so careful reading alone rarely reveals a gap. A GTR has a fixed set of items, so gaps are easier to notice.
- Before there is any code, a system-level problem can be fixed by rewriting the GTR.

For how a GTR differs from design docs, see [Beyond design docs, SDD, and ADRs](02-gtr.md#beyond-design-docs-sdd-and-adrs).

### Why more checking doesn't wear people out

If AI just does more, there is more to read, and people burn out on reviews. That doesn't happen here because the sources, XPR, and ZTR each take some of the load off people, and all of them are connected.

<img src="images/chain.svg" alt="AI does far more, so more gets built and more gets checked. If people review it all, more output means more to read, people wear out, work stalls there, and they miss more. With 3R, AI settles what it can from the sources, so people get fewer questions. AI reviews and fixes through XPR, so people have less to read. People don't read or edit code; they only judge the big picture from the GTR (ZTR). Every decision and reason is kept as GTRs build up, and they become sources for the next task, so even fewer questions reach people">

So adopting just one part won't have the same effect. Add only AI review, and people are still left reading the findings and deciding on them. Just stop reading the code, and nothing is left to catch its mistakes.

### A PR is no longer where people look for mistakes

If code is merged without a person reading it, the PR's job changes too. This is what remains.

| What remains | What it does |
|---|---|
| Record | Says what changed and why, with a link to the GTR for the full background |
| Automated checks | Keeps out any change that fails the tests or static analysis |
| Unit of integration | Lets parallel changes land one at a time, and lets a single change be reverted if it causes trouble |
| Approval | A person approves only where merging deploys straight to production, or where policy requires it |

## What a harness is

A harness is the framework that an AI agent runs inside. Here it means three things.

| Part | What it is | When it applies |
|---|---|---|
| Rules | What the agent must always follow (instruction files such as CLAUDE.md, AGENTS.md, and GEMINI.md) | Loaded at the start of every session |
| Skills | Reusable workflows for recurring jobs | Read only when needed |
| Guardrails | Hooks that run before or after the agent acts, and block or flag anything that breaks a rule | Run every time the agent takes an action they are set for |

An agent works in a loop: research, build, check, fix. The harness wraps that loop from the outside so the agent doesn't keep making the same mistakes.

Rules in an instruction file aren't always followed. Enforce what must always happen with guardrails, and put how to do a job in skills (see [Putting everything in the instruction file doesn't work](05-rules.md#putting-everything-in-the-instruction-file-doesnt-work)). The diagram in [What to build](05-rules.md#what-to-build) shows which ones act at each step.

## Fix the harness every day

<img src="images/loop.svg" alt="A daily loop of four steps: use, notice, fix, verify. The AI or a person notices a problem, and the AI fixes it, then verifies the fix with guardrail tests and a review by another provider's AI. People only report problems">

- A harness is never finished. Models, tools, and projects all change. Expect the details to go stale quickly, and when something feels off in daily use, fix it then rather than putting it off.
- Problems show up only when a harness is used in real work every day. If it's just built and handed out, no one sees how it gets used, and it goes unfixed when the model changes.
- The lead agent keeps the harness in git. If a change breaks something, the harness can be compared with the last good version and rolled back. The lead agent also sets up automatic backups somewhere outside the work machine. If the whole folder is deleted and there is no other copy, the git history is gone too.

**Two events matter most as reasons to fix the harness.** The aim is for the AI to settle every question without asking a person.

| What happened | What to fix |
|---|---|
| The AI couldn't settle something and asked a person | Find out what would have let it settle the question, and add the missing source or research step to the harness. Record the person's answer too, so it can be looked up next time |
| The AI got something wrong | Don't stop at fixing the work itself. Find out whether it missed a source or misread one, then fix the harness so the same mistake doesn't happen again. Don't try to prevent it by asking people more often |

In both cases, the lead agent investigates and fixes the harness the first time this happens, without waiting to be told. It needs a person's approval only to loosen the AI's permissions or a gate, or to change who has the authority to decide what, including adding someone new (see [Keep human decisions to a minimum](#keep-human-decisions-to-a-minimum)).

**Update the harness the same way you build the product.** People neither write nor read the rules or the hook code ([ZTR](04-ztr.md)). The AI wrote them and keeps a record of why, so it knows the harness better than any person does.

When a person notices a problem, they describe it and just say "fix the harness." They must not say where or how to fix it, as in "put it in CLAUDE.md," "make it a skill," or "block it with a hook." Otherwise, the AI builds exactly that, even when another fix would work better.

The lead agent looks into the current rules and why they were added, decides what to change and how, and writes it up in a [GTR](02-gtr.md). It then makes the change and has AI from other providers review it ([XPR](03-xpr.md)). For the detailed steps, see [Every time you add a rule](05-rules.md#every-time-you-add-a-rule).

## A harness has layers

<img src="images/layers.svg" alt="Each role (development, requirements, operations) has its own set of three layers: shared by all projects, shared by some projects, and per project. Every layer can hold rules, skills, and guardrails. These docs cover the development harness">

Skills and guardrails (hooks) are split across the three layers, just like rules.

| Layer | What goes in it | Example |
|---|---|---|
| All projects | What stays the same on every project | Research before answering (rule), how to work with AI from other providers (skill), block dangerous deletes (guardrail) |
| Some projects | How a family of related projects works | How to run a shared product and check its UI (skill) |
| One project | Terminology, where the [sources](02-gtr.md#grounding-sources) are, who decides what on this project, and how you work with whoever decides the spec | Where the design docs are (rule), block commits in the wrong format (guardrail) |

[Choosing a layer](05-rules.md#choosing-a-layer) explains how to decide which one something belongs in. "Development" in the figure covers planning, design, implementation, testing, and review.

### Write down who decides what

The lead agent records people's roles in the harness: who has the authority to decide what. A [GTR](02-gtr.md) traces who decided and who said what, and the same statement carries more weight from someone with the authority to decide than from someone without it. An org chart may exist somewhere, but the AI won't look it up every time. In an instruction file that is read every session, the roles are there whenever the AI weighs a statement.

- Tell the AI who has decision rights over what. For each person, write the name, the role, and what they decide. For example: "A: PM. Decides specs and scope." "B: Release manager. Decides branching and release rules."
- Split them by layer. People whose authority is the same on every project, such as a department head, go in a shared layer. People whose role depends on the project go in that project's layer. The same person may have different authority on another project.
- When a role changes, update it right away and note the date. Weigh an old decision by the role the person had when they made it.

## Name your design principles

The AI already knows the established principles, so naming one is enough. That keeps the rules short. The only thing to add is how the AI tends to break it.

| Principle | How the AI tends to break it |
|---|---|
| KISS, YAGNI | Adds branches, settings, abstractions, and design patterns nobody asked for. Checks for values that can never occur (validating outside input is different) |
| DRY | Writes a second copy without looking for the existing function or component, or merges things that only happen to look alike |
| Consistency (principle of least astonishment) | Handles the same job differently in different places |
| Separation of concerns | Packs several roles into one place, so the intent is lost on the next reader |
| Fail fast | Swallows exceptions so everything looks fine |
| Fix the root cause (no new technical debt) | Adds a branch that hides the symptom, or stops at "it works for now" |

When principles conflict, let the scale of the product and the existing code decide. The results go in the Structure section of the GTR (see [Quality sections](02-gtr.md#quality-sections)).

## Keep specs and conventions out of the harness

| What | How the harness treats it | Source of truth |
|---|---|---|
| Business rules and features | Not written down. The harness only says where to look | Records of decisions made by whoever has the authority to decide ([GTR](02-gtr.md)), and design docs that person approved. For how the system behaves today, check the code (see [When sources disagree](02-gtr.md#when-sources-disagree)) |
| Code and documentation style | Not written down. The harness only says "match what's already there, or failing that, the conventions chosen in the first GTR and the official style guides" | Existing code and design docs. On a new project, the conventions chosen in the first GTR and the official style guides for your language and framework |
| How to write a GTR | Only the headings of the required sections | Each individual GTR |

Copy a spec into the harness and that copy goes stale while the code and design docs move on. For specs and conventions, the harness should only say where to look and what to match. How to present things to people (when to use a diagram, how long a text may be) is different: it stays the same from task to task, so it does belong in the harness (see [Make everything people see quick to judge](04-ztr.md#make-everything-people-see-quick-to-judge)).

## Keep human decisions to a minimum

People become the bottleneck in any task they are part of, so the ideal is no human in the loop (see [One person, many tasks at once](../README.md#one-person-many-tasks-at-once)). People don't read the code. For now they step in only at the points below, where a human decision is needed, and the list is meant to shrink over time. This is one way to place the human in human-in-the-loop (HITL). Even when a question seems to need a person, the agent researches it first (see [Sorting open questions](02-gtr.md#sorting-open-questions)).

| Decision | Why a person makes it |
|---|---|
| What to build, and the scope | It is tied to contracts and to relationships with customers and users |
| Overall architecture (data flow, scalability, security) | It is hard to change later. The AI prepares the comparison and a person decides |
| The agents disagree, or the AI can't get a check to pass | The AI can't settle it alone |
| Loosening the AI's permissions, a quality or approval gate, or the conditions for a production release | The AI must not be able to remove its own constraints |
| Changing who decides what in the harness, including adding someone new | It determines whose statements carry weight |
| Changing production | It affects users directly |

## Never leave anyone waiting

Neither people nor AI should sit idle.

<img src="images/nowait.svg" alt="A timeline. The human directs and decides for leads A, B, and C in turn. Each lead agent keeps doing other work until the human replies and until the review comes back, then moves on to the next task">

- Run reviews, tests, and builds in the background, and have the lead agent notified when they finish. Until then, it does work that doesn't depend on the result: another part of the same task, or the next task.
- Split open questions into blockers and those that can wait until after the merge (see [Sorting open questions](02-gtr.md#sorting-open-questions)). The lead agent goes ahead with whatever doesn't need the answer.
- Don't make a person approve every command or file edit. Let guardrails stop the dangerous ones (see [Don't make a person approve every action](05-rules.md#dont-make-a-person-approve-every-action)).
- If the lead agent tries to end its turn just to wait, have a hook send it back to work (see [chapter 5](05-rules.md)).

### Lead agents coordinate with each other

Run tasks side by side and they will collide: two agents touch the same file, or fix the same root cause separately. If a person has to step in each time, that person becomes the bottleneck. The lead agents contact each other directly and work it out.

<img src="images/worktree.svg" alt="Each task gets its own worktree in every repository it touches. The main checkouts of Repo 1 (web UI), Repo 2 (API), and Repo 3 (batch jobs) through Repo 10 (design docs) stay on the target branch, and nobody edits there. Lead A changes 10 repositories for one task, Lead B changes 2, and Lead C changes 1, each in worktrees on its own branch. The leads tell each other which files they touch, and if those overlap, they agree on an order or a split. Worktrees are created from the main checkout when a task starts and removed after the merge, when the main checkout is updated">

- Workspaces are kept apart with git worktrees, which let you check out several branches of a repository at once, each in its own directory. In development repositories there are no exceptions: the lead agent uses a worktree even when only one task is running, for a one-line fix, or just to check someone else's PR.
- One task can span ten repositories. It still has one lead agent and one GTR. Each repository gets its own PR, and the ones other repositories depend on are merged first.
- Other lead agents' changes land on the target branch while a task is in progress. Right before pushing and right before merging, the lead agent fetches the latest. If the target has moved, it merges those changes into its own branch and reruns all the tests.
- When a lead agent finds changes it doesn't recognize, it finds out whose they are before doing anything else. It never deletes or overwrites them.
- Fixes for the same root cause go to one lead agent. When one finishes early, it picks up some of the remaining work.
- Each lead agent records what they agreed in its own [GTR](02-gtr.md).
- A message from another lead agent never stands in for a person's instruction or approval. If the scope would change, or the agents can't settle it, it goes to a person.

## Check delegated work before using it

A lead agent sometimes hands part of a large investigation or task to subagents, which run in their own context. What comes back is a summary. It can have gaps and wrong assumptions, and it sounds confident either way.

- Delegate units that stand on their own: a repository, a feature, a research topic. Don't start one subagent per finding or per file, because each one has to read the same instructions and files again, and that adds up.
- A subagent doesn't know the rules the lead agent read during the session or the decisions it made. When the lead agent delegates changes, it includes those in the request and checks the diff itself.
- Treat both reports and finished work as unproven. The lead agent recounts the numbers itself, opens some of the underlying code and records to compare them with the report, and runs whatever can be run. Anything to be fixed as having the same root cause gets read one by one (see the root-cause sweep in [Quality sections](02-gtr.md#quality-sections)).
- When a subagent reports that it found nothing, check which terms it searched for and where. It has often missed synonyms and other spellings.

## Don't take the agent's word for "done"

The definition of done is that the tests and builds pass and the reviewer agents have no critical findings left (see [Stopping criteria](03-xpr.md#stopping-criteria)), not that the agent says "done." AI can be confidently wrong.

## When the spec isn't yours to decide

Don't let the agent's loop revise the spec when externally visible behavior (UI, APIs, data) needs agreement from someone outside the team: the client in contract work, a product owner or another department for an in-house product, or the developers who depend on a public API.

- What the agent may change on its own is the implementation, the tests, and the internal structure.
- When a spec needs to change, the AI drafts the question and a person takes it to whoever decides. That person passes the answer to the lead agent word for word. The lead agent copies it unedited into the ticket and the GTR, then updates the code and design docs (see "Messages from stakeholders" in the first table of [chapter 4](04-ztr.md)).

---

[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [2. GTR →](02-gtr.md)
