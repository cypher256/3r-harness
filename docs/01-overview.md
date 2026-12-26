[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [2. GTR →](02-gtr.md)

# 1. Roles and workflow

This chapter covers what people look at and decide, and how AI keeps many tasks moving at once. For how to build and maintain the harness (the rules, skills, and hooks), see [chapter 5](05-rules.md).

## Why people don't need to read the code

Because three things work together: a record of researched facts ([GTR](02-gtr.md)), review by AI from other providers ([XPR](03-xpr.md)), and the rule that people stay hands-off ([ZTR](04-ztr.md)).

### Use human judgment before building, not at the merge

<img src="images/shift.svg" alt="When human judgment is used, compared. When a person looks at the merge, the human asks, the AI plans, builds, and reviews, and then the human reads the code before it is merged. A gap in the plan surfaces after the code is built, so the work starts over from the plan. With 3R, the human asks, the AI writes the GTR, and the human judges the whole; if it is off, the GTR is rewritten. After that, the AI builds while keeping the GTR up to date, AI finds and fixes code errors through XPR, and the merge is automatic">

None of this means that the AI writes code without mistakes. People don't need to read the code because there is a way to catch each kind of mistake.

| Mistake | How it's caught and fixed | If one gets through |
|---|---|---|
| The code doesn't match the GTR (mistakes in the tests included) | Checking the code against the GTR reveals it. XPR catches it, and the lead agent fixes it before the merge | It happened in 2% of the tasks done by AI (see [Results so far](../README.md#results-so-far)). Fix it, and fix the harness too (see [Fix the harness every day](05-rules.md#fix-the-harness-every-day)) |
| The GTR itself is wrong | Checking the code won't reveal it. The sources, XPR, and the person's check stop it before building. If the lead agent notices it while building, it goes back to the sources and corrects both the GTR and the code (see [Keep the GTR up to date while building](02-gtr.md#keep-the-gtr-up-to-date-while-building)) | Fix the harness so it doesn't happen again (same as above) |

What happens between the merge and the production release, and who approves it, depends on the project (see [Keep human decisions to a minimum](#keep-human-decisions-to-a-minimum)).

### What changes is not just when people look, but what they look at

This isn't the same check moved earlier. What people look at changes from the code to decisions about the system as a whole.

<img src="images/lens.svg" alt="What people look at, compared. Before: once the code is written, reviews for many tasks all land on one go-to senior engineer, who has no time left. How they search the sources, and how deep, varies. They work from the code diff and the design docs. Of what goes in design docs, the spec and scope are there, but structure and data, performance, and security are often covered system-wide at best, not per task. What senior engineers think about (who decided, when, and why; rejected options and why; impact on distant parts; the same cause elsewhere; past failures and prevention; product scale and usage) is only in their heads. People hunt for bugs, fill the gaps from memory, judge the whole, and fix the code by hand, so quality depends on who reviews and how busy they are. With 3R: before any code is written, each task has its own lead agent, which researches every source every time and writes a GTR that is reviewed through XPR. The lead agents coordinate with each other. Both groups of items are always there, for every task. People judge whether this is right for the system, and AI fixes the GTR to match their decisions. Then AI writes the code, tests, and design docs from the GTR, and updates the GTR as gaps turn up. Last, AI judges the code against the GTR through XPR and fixes the code; people never touch the code (ZTR). Every task gets the same items, every time">

- People used to read code at the merge because there weren't enough other ways to stop bugs. While they were at it, they also had to work out from the code whatever the design docs left out.
- Structure, performance, and security can erode through small changes, but there was rarely time to check them on each one. With a GTR, even a small task checks all three in detail every time, and if one doesn't apply, the GTR says why (see [Quality sections](02-gtr.md#quality-sections)).
- Senior engineers weren't the problem. The difference is how much checking can go into each task. No one, however good, can go through every source on every task. AI can be added for each task, so it can go through everything each time and have another provider's AI review the result.
- A diff shows only what was built. What nobody thought of isn't in it, so careful reading alone rarely reveals a gap. With a GTR, what to check is decided in advance, so gaps are easier to notice.
- Before there is any code, a system-level problem can be fixed by rewriting the GTR.

For how a GTR differs from design docs, see [Beyond design docs, SDD, and ADRs](02-gtr.md#beyond-design-docs-sdd-and-adrs).

### Why more checking doesn't wear people out

If AI just does more, there is more to read, and people burn out on reviews. That doesn't happen here. Researching the sources means people are asked less often, XPR reduces what they have to look at, and with ZTR they stop reading code. Decisions and reasons build up in GTRs and become sources for the next task.

<img src="images/chain.svg" alt="AI does far more, so more gets built and more gets checked. If people review it all, more output means more to read, people wear out, work stalls there, and they miss more. With 3R, AI settles what it can from the sources, so people get fewer questions. AI reviews and fixes through XPR, so people have less to read. People don't read or edit code; they only judge the big picture from the GTR (ZTR). Every decision and reason is kept as GTRs build up, and they become sources for the next task, so even fewer questions reach people">

So adopting just one part won't have the same effect. Add only AI review, and people are still left reading the findings and deciding on them. Just stop reading the code, and nothing is left to catch its mistakes.

### A PR is no longer where people look for mistakes

If code is merged without a person reading it, the PR's job changes too. This is what remains.

| What remains | What it does |
|---|---|
| Record | Says what changed and why, with a link to the GTR for the full background |
| Automated checks | Keeps out any change that fails the tests or static analysis |
| Unit of integration | Lets parallel changes land one at a time, and lets a single change be reverted if it causes trouble |
| Approval | A person approves only where the conditions for a release or company policy call for it, and looks at the spec and the behavior, not the code |

## Keep human decisions to a minimum

People become the bottleneck in any task they are part of, so the ideal is no human in the loop. People don't read the code. For now they step in only at the points below, where a human decision is needed, and the list is meant to shrink over time. This is one way to place the human in human-in-the-loop (HITL). Even when a question seems to need a person, the agent researches it first (see [Sorting open questions](02-gtr.md#sorting-open-questions)). A few other decisions come up only when you build the harness, such as what may be sent to other providers' AI (see [chapter 6](06-getting-started.md)).

| Decision | Why a person makes it |
|---|---|
| What to build, and the scope | It is tied to contracts and to relationships with customers and users |
| Overall architecture (data flow, scalability, security) | It is hard to change later. The AI prepares the comparison and a person decides |
| The agents disagree, or the AI can't get a check to pass | The AI can't settle it alone |
| Loosening the AI's permissions, a quality or approval gate, or the conditions for a production release | The AI must not be able to remove its own constraints |
| Changing who decides what in the harness, including adding someone new | It determines whose statements carry weight |
| The conditions for a production release (what gets checked, and who approves) | A release affects users directly. The right conditions vary with the size of the project, what it handles, and the rules it falls under |

When people make a request, judge a plan, or approve a release, they are checking for something. If you can write down what they check, you can build that check into the harness. What stays with people is only what nobody has written down yet.

### When people step in depends on your share of the work

3R covers your share of the work. However large that share is, you work the same way within it.

| Example | Judging the plan | After the merge |
|---|---|---|
| A tool where a failure affects only you | AI can do it. In that case, only the sources and XPR can catch a mistake in the plan | AI can release to production, too |
| A service you take all the way to production | A person does it | A person sets the conditions for a release first, and the lead agent follows them. Whoever approves a release looks at the spec, such as features and screens, and at how the system actually behaves, not at the code. If the rules call for approval by someone other than the person who requested the work, or for separation of duties, those are part of the conditions |
| Part of a large system (for example, up to the merge into the development branch) | A person does it | Integration testing, system testing, acceptance testing, and the release decision follow your organization's process |

In every case, loosening the AI's permissions, a gate, or the conditions for a release takes a person's approval. The AI can't do that on its own.

## When the spec isn't yours to decide

Don't let the agent's loop revise the spec when externally visible behavior (UI, APIs, data) needs agreement from someone outside the team: the client in contract work, a product owner or another department for an in-house product, or the developers who depend on a public API.

- What the agent may change on its own is the implementation, the tests, and the internal structure.
- When a spec needs to change, the AI drafts the question and a person takes it to whoever decides. That person passes the answer to the lead agent word for word. The lead agent copies it unedited into the ticket and the GTR, masking only personal data, then updates the code and design docs (see "Messages from stakeholders" in the first table of [chapter 4](04-ztr.md)).

## Never leave anyone waiting

Neither people nor AI should sit idle.

<img src="images/nowait.svg" alt="A timeline. The human directs and decides for leads A, B, and C in turn. Each lead agent does other work while it waits for the human or a review, and moves on to the next task once its current one is done. The lead agents coordinate with each other as they work">

- Run reviews, tests, and builds in the background, and have the lead agent notified when they finish. Until then, it does work that doesn't depend on the result: another part of the same task, or the next task.
- Split open questions into blockers and those that can wait until after the merge (see [Sorting open questions](02-gtr.md#sorting-open-questions)). The lead agent goes ahead with whatever doesn't need the answer.
- Don't make a person approve every command or file edit. Let guardrails (hooks) stop the dangerous ones (see [Don't make a person approve every action](05-rules.md#dont-make-a-person-approve-every-action)).
- If the lead agent tries to end its turn just to wait, have a hook send it back to work (see [chapter 5](05-rules.md)).

### Lead agents coordinate with each other

On a human team, the people leading each piece of work talk to each other as they go. In 3R, the lead agents do the same, directly. If a person had to relay everything, that person would become the bottleneck. Each lead agent talks only to those whose tasks are related to its own. They cover three things.

- **Current work**: How far along the task is, what will change next, and how that affects the other tasks.
- **Who does what, and in what order**: Who takes the parts that overlap, and which task goes first. Fixes for the same root cause go to one lead agent. When one finishes early, it picks up some of the remaining work.
- **Shared understanding**: They read each other's [GTRs](02-gtr.md) and check that they agree on the facts, the spec, and the approach. If they don't, they go back to the sources, and the lead agent whose GTR was wrong corrects it.

Each lead agent runs in a separate session, so by default it knows nothing about the other tasks. That's why the harness has to say when to talk, to whom, and about what. They talk when a task starts, before settling the approach, after making a change that affects another task, and when a task is done. The harness also says how to find the other lead agents and how to reach them.

<img src="images/worktree.svg" alt="Each task gets its own worktree in every repository it touches. The main checkouts of Repo 1 (web UI), Repo 2 (API), and Repo 3 (batch jobs) through Repo 10 (design docs) stay on the target branch, and nobody edits there. Lead A changes 10 repositories for one task, Lead B changes 2, and Lead C changes 1, each in worktrees on its own branch. The leads share what they are doing and decide who does what, in what order. Worktrees are created from the main checkout when a task starts and removed after the merge, when the main checkout is updated">

- Workspaces are kept apart with git worktrees, which let you check out several branches of a repository at once, each in its own directory. Each repository's main checkout stays on the target branch, and nobody edits there. A worktree is created when a task starts and removed after the merge, when the main checkout is updated. In development repositories there are no exceptions: the lead agent uses a worktree even when only one task is running, for a one-line fix, or just to check someone else's PR.
- One task can span ten repositories. It still has one lead agent and one GTR. Each repository gets its own PR, and the ones other repositories depend on are merged first.
- Other lead agents' changes land on the target branch while a task is in progress. Right before pushing and right before merging, the lead agent fetches the latest. If the target has moved, it merges those changes into its own branch and reruns all the tests.
- When a lead agent finds changes it doesn't recognize, it finds out whose they are before doing anything else. It never deletes or overwrites them.
- Each lead agent records what they agreed in its own [GTR](02-gtr.md).
- A message from another lead agent never stands in for a person's instruction or approval. If the scope would change, or the agents can't settle it, it goes to a person.

## Check delegated work before using it

A lead agent sometimes hands part of a large investigation or task to subagents, which run in their own context. What comes back is a summary. It can have gaps and wrong assumptions, and it sounds confident either way.

- Delegate units that stand on their own: a repository, a feature, a research topic. Don't start one subagent per finding or per file, because each one has to read the same instructions and files again, and that adds up.
- A subagent doesn't know the rules the lead agent read during the session or the decisions it made. When the lead agent delegates changes, it includes those in the request and checks the diff itself.
- Treat both reports and finished work as unproven. The lead agent recounts the numbers itself, opens some of the underlying code and records to compare them with the report, and runs whatever can be run. Anything to be fixed as having the same root cause gets read one by one (see the root-cause sweep in [Quality sections](02-gtr.md#quality-sections)).
- When a subagent reports that it found nothing, check which terms it searched for and where. It has often missed synonyms and other spellings.

## Don't take the agent's word for "done"

The definition of done is that the tests and builds pass and the reviewer agents have no critical findings left (see [Stopping criteria](03-xpr.md#stopping-criteria)), not that the agent says "done." AI can be confidently wrong. What the checks showed, what went wrong and how it was solved, and what remains after the merge all go into the [GTR](02-gtr.md).

---

[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [2. GTR →](02-gtr.md)
