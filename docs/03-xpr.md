[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; **3. XPR** &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)

# 3. XPR (Cross-Provider Review): working with AI from other providers

<img src="images/overview.svg" alt="Cross-provider orchestration. The human gives instructions and decisions only to the lead agent (for example, Anthropic's Claude), a cross-provider orchestrator, through chat, and reads the GTR, the task record the lead agent writes, only to check it against their intent and answer open questions. The lead agent consults reviewer agents from other providers (for example, OpenAI's GPT and Google's Gemini) before starting, cross-checks answers with them, and has them review finished work and anything about to be published or sent. It decides which findings to accept (XPR). The human never asks the reviewer agents directly (ZTR). The AI names are examples; substitute your own.">

In XPR, AI from other providers finds what the lead agent missed. This way of working is called **cross-provider orchestration**: the lead agent builds the work itself and calls on other providers' AI for consultations, cross-checks, and reviews. That makes the lead agent a cross-provider orchestrator.

- **What it asks for**: Consultations before starting, cross-checks before answering, and reviews when work is finished and before anything is published or sent (see [When to ask](#when-to-ask)). "Review" in the name covers all of these, and the AI that does them is always called a reviewer agent.
- **Before showing its work**: The lead agent always reviews and fixes it first.
- **Which findings to accept**: The lead agent verifies each finding and decides.

The diagram shows the review loop.

<img src="images/xpr.svg" alt="The lead agent (for example, Claude) builds something and reviews it itself, then shows the same version to reviewer agents from other providers (for example, GPT and Gemini) in parallel. It verifies each finding, decides whether to accept it, and makes fixes. It also decides whether another round is needed, repeats until no further round is needed, and then pushes. No human takes part in this loop; only the lead agent and the reviewer agents do (XPR)">

## Why another provider's AI

Self-review by the lead agent works. Unlike at the start of the task, it now has the facts it gathered and a finished piece of work in front of it. But a review in the same conversation tends to carry over the assumptions the work began with, and some misses are shared by every instance of the same provider's AI. AI from another provider often misses different things, so it can find what's left. That is why the lead agent fixes what its own review turns up first, then shows the result to another provider's AI.

In records from projects run this way, 100% of tasks that had been through self-review still had a finding from another provider's AI that was accepted and fixed. In 38% of tasks, the first round turned up a critical finding (see [Results so far](../README.md#results-so-far) for the full table).

<img src="images/blind.svg" alt="Three instances of one provider's AI have overlapping blind spots, so the misses they share remain. With two providers (XPR), only what both miss remains, and with three, even less. AIs from different providers can still miss the same thing, so the overlap never reaches zero">

- XPR replaces human code review; it doesn't assist it. Findings don't go to a person: the lead agent decides on them and makes the fixes. Hand them to people, and the more the AI does, the more people have to read (see [Why more checking doesn't wear people out](04-ztr.md#why-more-checking-doesnt-wear-people-out)).
- The lead agent, not a reviewer, decides which findings to accept because it knows the task best. Even if you add another AI to judge the findings, someone still has to decide whether to accept its judgment.
- Use at least two providers. Even a single reviewer from another provider helps. In the same records, in the first round after the self-review, each reviewer on its own produced an accepted finding in at least 95% of tasks. A second one is worth having, too: in 81% of the rounds with a critical finding, only one of the two raised one.
- Plenty of tools already let one provider's AI review another's work. XPR differs in making review part of the whole way of working: every AI gets the same rules (see [One source of rules](05-rules.md#one-source-of-rules)), fixes are finished before the push, and the GTR logs which findings were accepted and why the others were rejected ([chapter 1](01-gtr.md)).

## When to ask

Whenever one of these moments comes up, the lead agent asks. Every time. Making the request, acting on what comes back, and keeping the log are all the lead agent's work, not a person's.

<img src="images/when.svg" alt="When building: after the request, consult before starting, review when the work is finished, and review outgoing text, such as PR descriptions and comments, before anything is pushed, posted, or sent. When answering: cross-check before writing the answer to a question. The cross-check is sent in the background before the lead agent starts thinking. The text of an outgoing reply also gets the review before it is sent. Consultations, cross-checks, and reviews all go to AI from other providers, the reviewer agents (XPR). AI does everything except the request and the question">

These are the typical moments.

| When | What to ask for | What it covers |
|---|---|---|
| Before starting (before a decision that is hard to reverse) | Consultation | Just before writing down a design decision, when the possible causes won't narrow down, when torn between two options, or when an assumption falls apart and the design has to be redone. Send the facts and the options rather than finished work, and ask only for an opinion on direction |
| Before answering | Cross-check | Any question where a wrong answer goes straight to a person or outside the team: replies to people, the substance of a message to someone else, urgent questions. If you're in a hurry, use quick-answer mode below. Once a reply is written, it also gets reviewed before it is sent. Send the same question in the background before the lead agent starts thinking (sending it afterward adds the wait on top), then compare the two answers before replying |
| When finished (for a GTR, before implementation starts and each time it changes in conversation; for the implementation, once after all tests, before committing and reporting completion) | Review | Everything that was made: code, tests, configuration, design docs, the GTR and GTR View, and the harness itself |
| Before posting or sending (ticket text, comments, PR descriptions, chat messages) | Review | The text itself, even if it's short and even if it's urgent. Never post first and review later |

- "It's small" and "it's urgent" are not reasons to skip. If you skip the cross-check when rushed, a wrong assumption from a single AI goes straight to a person. Keep the check and remove the wait instead, using quick-answer mode.
- Quick-answer mode is how to cross-check in a hurry. Decide which questions deserve it based on how you work. Consultations and reviews for actual work use normal effort.
  - The lead agent sends the same question in the background before it starts thinking. The two think in parallel, so you wait only as long as the slower one takes.
  - It lowers the reviewer's reasoning effort so the answer comes sooner.
- Consultations and cross-checks take one pass. The reviewer's answer is still a hypothesis: the lead agent checks it against primary sources before accepting it. If one of them shaped the work, note who was asked and what was accepted next to the decision in the GTR (for a change, in the approach section). This is separate from the log of review rounds.
- The unit of review is a coherent piece of work, the same unit a [GTR](01-gtr.md) covers: building one feature or service, changing one feature, fixing one bug. Don't review file by file. Split it only where later work builds on a decision and a mistake would be expensive to undo.
- The sections from "Running a round" to "The log" cover what happens inside each "Review" box in the diagram above.

## Running a round

<img src="images/round.svg" alt="What happens inside each Review box in the When to ask diagram (XPR). 1. Send the request, the full diff, and the full text of the changed files. The request asks for findings only, with no edits, and for the severity, the evidence, and a fix for each. It also lists what to look for and findings rejected in earlier rounds, and includes the full text of any rules the reviewer won't load itself. For an implementation, the GTR goes along with the diff. Usually, only a few representative files are sent in full; after restructuring and in the last round, every changed file is. 2. The reviewer agents, GPT and Gemini, read in parallel in the background. 3. The lead agent verifies each finding and accepts or rejects it. 4. If there is a critical finding, or a major one affecting behavior or the spec was accepted, fix, self-review, and run another round. If a critical finding is rejected, send the evidence against it and run another round. If such a major finding was rejected with evidence logged, or only small fixes were made, it is OK to stop. 5. Log every round at the end of the GTR">

- Every reviewer reads the same version, in parallel and in the background, while the lead agent does other work. The diagram shows two reviewers, but one, or three or more, works the same way.
- The lead agent always runs reviewers on the latest model, for consultations and cross-checks too. It updates the reviewer's CLI (its command-line version) before each call, and no model version is hard-coded in the instructions: it picks the provider's newest model in the tier in use, such as the fast one or the deep-reasoning one. If you pin a version, an outdated model keeps reviewing until someone notices that a newer one has been released.
- The lead agent starts each reviewer at the root of the repository under review, so the reviewer reads the repository's rules on its own. Rules it won't load itself, such as those shared by all projects, go into the request in full (see [One source of rules](05-rules.md#one-source-of-rules)).
- The request asks for findings only, with no edits, and for each finding a severity (critical, major, or minor), the evidence, and a fix. What to look for includes incorrect behavior, security holes, and over- or under-engineering (see [Quality sections](02-sources-and-quality.md#quality-sections)). Include findings rejected in earlier rounds so they don't come back.
- When the implementation is reviewed, send the GTR along with it and have the reviewers check that the code matches it. They also check that anything changed in the GTR during implementation is backed by evidence. When the GTR itself is reviewed, have them check that its facts and decisions are backed by evidence and that nothing was overlooked.
- Send the full diff. But a diff alone hides contradictions between what changed and what didn't. Even in an ordinary round, add the full text of a few representative files. After restructuring, and in the last round, send the full text of every changed file. For what must not be sent, see [Sending data to another provider safely](#sending-data-to-another-provider-safely).
- For a finding about behavior, the lead agent writes a test, sees whether it really fails, and decides with the spec in hand.
- If accepting a finding would make this file differ from others that play the same role, the lead agent doesn't change just this one; it opens a separate task that changes them all.

## Stopping criteria

The findings in a round decide whether to go on or stop. A critical finding is one about incorrect behavior, a security hole, or data loss or corruption.

| Findings in the round | What to do next |
|---|---|
| There was a critical finding | Fix, self-review, and run another round. If you reject it, send the evidence that it is wrong and run another round |
| A major finding about behavior or the spec was accepted | Fix, self-review, and run another round |
| A major finding about behavior or the spec was rejected, and the evidence can be logged | OK to stop |
| Only small fixes were made, or there were no findings | OK to stop |

- The work isn't done while a critical finding is open. Rejecting a critical finding, or a major one about behavior or the spec, takes evidence from a primary source; without it, accept the finding.
- A rejected critical finding still gets another round, so that the lead agent doesn't dismiss a real bug on a wrong assumption. If the reviewers see the evidence and come back with nothing new to back the finding, treat it as closed, even if they repeat it.
- If the lead agent made fixes after that last full-text round, the same conditions apply.
- Always review, but scale the number of rounds and the amount of testing to how far the effects of a mistake would reach and how hard it would be to notice. Data migrations and hard-to-reproduce bugs get more of both.
- For a small fix, decide up front where to stop (say, one run of the affected tests and one full run at the end), and don't rerun passing tests when neither code nor configuration has changed.
- When the reviewers disagree with each other or with the lead agent, the lead agent decides. It never passes the disagreement on to a person, because that person would then have to judge who is right, and their workload wouldn't get any lighter.
- If critical findings persist round after round, the lead agent goes back to the sources and rethinks the approach. If something still can't be settled, it becomes an open question (see [Sorting open questions](01-gtr.md#sorting-open-questions)).
- To save usage: if none of a reviewer's findings were accepted in a round, the lead agent can run the next ones with the other reviewer only and bring the first one back for the last full-text round.
- If a reviewer hits its usage limit, don't call it again until the limit resets, and use the other one in the meantime. If no reviewer is available, write "not reviewed" in the GTR and don't call the work done.

## The log

Whatever was reviewed (code, design docs, outgoing text, the harness, the GTR itself), the lead agent logs each round in a consistent format at the end of that task's GTR ([chapter 1](01-gtr.md#the-review-log) shows an example). AI later analyzes these logs statistically to improve the harness. When the GTR itself was reviewed, its findings go in the same place. The review covers the body as it stood then, so adding to the log doesn't call for another round.

Identify each AI by name, such as Claude or GPT. Log the lead agent's self-review and human decisions as well.

## Sending data to another provider safely

XPR means handing work, background material, questions, and images to another provider's AI, and all of it goes to that provider's servers. Before you adopt XPR, a person checks your contracts and company policy and decides what may be sent. For material received from another company, that includes the contract with that company. Even within those limits, the lead agent takes out anything that must not leave before it sends the request.

### Name exactly what you send

| Do | Don't |
|---|---|
| Name the files, diffs, and material the consultation, cross-check, or review needs | Ask it to "look at everything" without deciding what it gets |
| To look for missed spots, let a reviewer search for files that use the changed code, but only in repositories you have confirmed contain no secrets or personal data, including files git doesn't track, such as environment settings and logs | Let a reviewer search a folder that contains secrets or personal data |
| Run reviewers read-only, in a mode that can't change files | Give reviewers permission to write or run commands |
| For a long request, put the agreed material in one file and have the reviewer read that | Run a reviewer in a folder that contains files with secrets |

### Take these out first

| Remove | Examples |
|---|---|
| Personal data | People's names, identifying numbers such as member or account IDs, addresses, phone numbers, usage history, including anything in logs, data, or screenshots from production or production-like environments |
| Secrets | Passwords, API keys, tokens, connection strings |
| Names of people outside your organization | Contacts at customers or partners. They haven't agreed to have their names sent to an AI provider, so refer to them by role, such as "the customer's contact" |

- If the format of a value matters, mask it (for example, `********1234`).
- Images and logs that show personal data are never sent. The lead agent transcribes only the part it needs and masks it.
- Internal sequential IDs that only the system uses, such as database primary keys that users never see, are fine to send. Just don't link them to personal data: put the two in the same table or sentence and the pair becomes personal data.

### Keep secret files from the lead agent too

Use the lead agent's permission settings to block reads of secret files, such as credentials, keys, and each AI's login files.

- Permission settings often look only at the text of a command, so they can't stop a read that happens inside a script. Put "never read secret files" in the written rules as well, for the same reason given in [Keep the written rule even with a guardrail](05-rules.md#keep-the-written-rule-even-with-a-guardrail).
- Block irreversible operations, such as force pushes and commands that discard uncommitted changes, with the same settings.

---

[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; **3. XPR** &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)
