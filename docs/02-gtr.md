[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [← 1. Roles and workflow](01-overview.md) &nbsp;&nbsp;|&nbsp;&nbsp; [3. XPR →](03-xpr.md)

# 2. GTR (Grounded Task Record): the task record

A GTR is a Markdown record, one per task. It's not just a spec. The lead agent researches the sources down to who said what and when, builds on those facts, and keeps the record up to date after building starts.

- **What counts as a task**: Anything self-contained, such as building a feature or service, changing a feature, fixing a bug, investigating a question, reviewing a change, or changing the harness itself.
- **Who writes it**: Only the lead agent, including the instructions and decisions people give in chat.
- **Who reads it**: The AI on the next task. People read it only to check it against their intent and answer open questions.

A GTR combines two kinds of knowledge. One is the domain knowledge and experience that used to belong only to engineers with deep institutional knowledge of the system. The other is the AI's up-to-date technical knowledge. On an existing project, the lead agent recovers the first kind by combing through history and records for who said what and when. Only what was never recorded, and can't be settled from any other source, becomes an open question for a person (see [Sorting open questions](#sorting-open-questions)).

<img src="images/fusion.svg" alt="Institutional knowledge (why it was built this way, who decided what, past failures and how they were fixed) is held by people who have been with the system for a long time. Whatever part of it survives in git history, past records, tickets, and chat is recovered from the sources by the AI, combined with the AI's up-to-date knowledge of languages, libraries, and techniques (checked against official documentation), written into the GTR, and settled as fact before building. The GTR is updated with what is learned while building">

A new project with no existing system and no past records uses GTRs the same way. The source groups below are the same. Research what exists so far (requirements, conversations where things were decided, official documentation, the wider web), and for what doesn't exist yet (a legacy system, git history) write "looked, found nothing." Then write a GTR from the very first task, so decisions and their background are kept. Years later, that first GTR is where someone will recover this knowledge from.

<img src="images/gtr.svg" alt="The lead agent researches the grounding sources (everything a person would have looked at, within their access rights) in five groups: code and changes, running environments, decisions and conversations, documents, and outside knowledge. The sources include the human's own instructions, typed or dictated, which start the task. The lead agent writes the GTR, and code, tests, and design docs are built from it. When a gap turns up while building, the lead agent researches the sources again and updates the GTR, as often as needed. The GTR also holds the current status, the summary of results, and problems and how they were solved. The AI on the next task reads it and carries on, and you read it when you check it against what you had in mind or answer an open question. When it helps, the GTR is turned into HTML diagrams (the GTR View, a supplement) so that you and your stakeholders, such as the PM, customers, and other developers, can see the whole picture">

### Grow your own format

What 3R defines is how a GTR is used, not how it's formatted. You build on researched facts, record decisions and the reasons behind them, and keep the GTR up to date as the work goes on. The section names, their order, and the tables in this chapter are all just examples. You can change the format, but not what gets checked and recorded: the content of the key principles and the quality sections below applies whatever the format.

The right format depends on your role, your organization, and the size of the project. Don't try to settle on a perfect one from the start. As you use it, tell the lead agent what you want your GTRs to be like, and have it improve them. That's also why there's no ready-made harness or GTR template here: everyone's will be different, and each one has to grow with use.

## Key principles

| Principle | What it means |
|---|---|
| Ground the work in researched facts before building | Go through every source and record who said what and when, in chronological order. When sources disagree, weigh them by who made the decision and whether it was approved |
| Research before asking a person | If going through the sources can settle a question, it must be settled that way and written down as fact (see [Sorting open questions](#sorting-open-questions)) |
| Consult before settling an approach that is hard to reverse | The lead agent sends the facts and options to AI from another provider, hears its opinion, then writes the approach. (What a person decides, such as the overall structure, is still theirs to decide.) A wrong approach found in review after the GTR is written means a rewrite; a consultation can catch it before anything is written (see [When to ask](03-xpr.md#when-to-ask)) |
| One Markdown file per task, written only by the lead agent | The lead agent records the instructions and decisions people give in chat (including rejected options and why), reports, and any consultations and cross-checks that shaped the work. Conversations disappear when the session ends. The AI on the next task reads this file and carries on, and people read it when they check it against what they had in mind or answer an open question |
| Keep it where the history is preserved and others can search it | By default, that's the same repository as the code. If the work spans several repositories, use a suitable repository or a shared folder. If GTRs stay only on your own machine, other people and their AI can't look up past decisions |
| The finished GTR is the source of truth for what gets built | XPR checks the code and its tests against the GTR. That's why people can judge the whole from the GTR without reading the code (see [Why people don't need to read the code](01-overview.md#why-people-dont-need-to-read-the-code)). If the work turns out to need a different approach, the GTR is corrected too, so it never stays out of step with the code (see [Keep the GTR up to date while building](#keep-the-gtr-up-to-date-while-building)) |
| When you build something, always record how its quality was checked | Beyond tests, each change record keeps what was checked before building and before pushing (see [Quality sections](#quality-sections)) |

## The life of a GTR, and when people read it

<img src="images/life.svg" alt="The first request is short, a sentence or two on what to build; everything else, including the detailed spec, is left to the AI. The lead agent researches every source and writes the GTR. The person checks whether it matches what they had in mind, says so in conversation if not, and answers any blockers (open questions that need an answer before building). The lead agent rewrites the GTR, and once it matches the intent and no blockers remain, it is complete, and everything runs automatically from the GTR: implementation, all tests including performance tests, lint, commit, PR, and merge, with the lead agent fixing review findings itself. When the lead agent finds a gap while building, it goes back to the sources and fixes the GTR. Throughout the work, it keeps the GTR up to date with facts, plan, decisions, new findings, problems and solutions, the summary of results, what's done, and what's left, including after the merge. If any questions that could wait remain after the merge, the person answers them then, and otherwise stays out of it. The lead agent consults the reviewer agents before settling the approach. Reviewer agents review at three points: when the GTR is written and each time it changes in conversation, after all tests and before the commit, and before any outgoing text is posted">

| Stage | What the person does | What the lead agent does |
|---|---|---|
| First request | Says what to build in a sentence or two, plus anything that changes from task to task, such as who reviews, whether to go as far as merging, and who to tell at the end | Works out the detailed spec and the implementation approach through research. Checks past GTRs and never asks again about something already decided |
| Checking the GTR | Looks at whether it matches their intent and is right for the system as a whole, not at the details. If it's off, says so in conversation | Researches further where needed and rewrites the GTR. Sometimes the scope or the approach changes entirely |
| Implementation to merge | Stays out of it, answering only what the AIs can't settle between them | Starts once the GTR matches the intent and no blockers (open questions that need an answer before building) remain |
| Production release | Sets the conditions in advance, including who approves it | Follows them (see [When people step in depends on your share of the work](01-overview.md#when-people-step-in-depends-on-your-share-of-the-work)) |

- **How this differs from using AI as a sounding board, or having it interview you to write a spec**: The lead agent has gone through every source before the conversation starts. The decisions and the rejected options don't vanish with the chat. They stay in the GTR, which the implementation is built from.
- **Why the first request is short**: The AI does the research and the thinking, so a person doesn't have to spell out the details. AI vendors also recommend stating the goal and leaving the thinking to the model, rather than scripting each step ([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), [OpenAI](https://developers.openai.com/api/docs/guides/reasoning-best-practices)). Instructions on how to research and proceed reach the lead agent at the start of every task (see [Deliver rules at the moment of use](05-rules.md#deliver-rules-at-the-moment-of-use)).
- **Why so few questions reach people**: On every task, the lead agent can search every related repository, years of history, and the tickets and chat. It covers far more ground than a person can, so it can decide most things on its own (see [Results so far](../README.md#results-so-far)).
- **When a project is brand new**: With almost no sources, there are more questions at first, and a person may take a high-level look at the structure (see [Not even reading the code](04-ztr.md#not-even-reading-the-code)). The answers stay in the GTR and become sources for the next task, so there are fewer questions as records build up.

### Keep the GTR up to date while building

<img src="images/update.svg" alt="What happens after building starts. The lead agent builds from the GTR. When it notices a gap, a question, or a problem, it researches the sources again, which settles most of them. It corrects both the GTR and the code with what it learned, deciding for itself which comes first, and keeps building, as many times as it takes. Only when research can't settle it, or when it changes what a person decided, does it ask a person, and the answer goes into the GTR and the code. When the build is done, it writes up the results, and Review 2 checks the code against the GTR">

The lead agent completes the GTR with the aim of settling every problem in advance. Even so, once building starts, gaps always turn up. So a "complete" GTR is one that's ready to build from, not one that's finished.

- The lead agent doesn't guess, and it doesn't change only the code. Researching the sources more closely settles most gaps.
- The lead agent decides whether to correct the GTR or the code first. The two match by the time the work goes to review.
- It asks a person only when the AIs still can't settle something after researching it, or when the answer would change something a person decided, such as the scope or the overall structure. Whatever depends on the answer is a blocker and has to wait, while the rest goes ahead. The answer goes into the GTR.

The lead agent writes these down as they happen, not all at once at the end.

| When | What goes into the GTR |
|---|---|
| The work moves forward | What's done and what's left |
| A gap or question turns up | Which sources were checked again and what they showed, plus any change to the approach and why |
| A problem occurs | What happened, what caused it, and how it was solved |
| After each review | Which findings were accepted or rejected, and what was fixed (see [The review log](#the-review-log)) |
| Implementation is finished | The summary of results: what changed, what the checks showed, where the work departed from the original plan, and what remains |

You can leave the format to the lead agent. Both the format and the content improve as you use them. For example, an AI may start keeping a list of steps and checking them off without being told to, or writing down what comes after the merge: what to check in integration testing, who needs to do what to the database, or who will contact the team behind another system.

With this on record, the AI on the next task can start from what actually happened and how problems were solved, not just the original plan.

## Grounding sources

The grounding sources are everything a person would have looked at, not only official documents. Skip something a person would have checked, and the AI's judgment suffers for it. The table lists typical sources in five groups.

- **What to check**: All five groups, on every task. If something isn't listed, add it to the closest group. For how far back to go, see [How far back to look](#how-far-back-to-look).
- **How to read**: Not from start to finish. In each source, search for the terms that matter to the task (feature, table, and class names, for example) and read what comes up.
- **What not to read**: Anything outside the person's access rights, and any secrets such as keys, passwords, and tokens (see [Sending data to another provider safely](03-xpr.md#sending-data-to-another-provider-safely)).

| Group | Source | What to find out |
|---|---|---|
| **Code and changes** | Code in every related repository | Cover every repository the feature touches (UI, APIs, services, batch jobs, database), not only the ones that will change. In each, look beyond the lines being written or edited: callers, startup scripts, configuration, and the insides of shared components |
| | Similar repositories and systems | Other repositories with the same role, and other projects or products of the same kind. Look at several examples in the same role and situation, and follow the pattern most of them share. Leave out what is specific to one project. (Finding places with the same root cause is a separate step; see "Root-cause sweep" in [Quality sections](#quality-sections)) |
| | git history | Who changed what, when, and why |
| | CI/CD | Build, test, and deployment settings and results: what runs where, and how |
| | The legacy system being replaced, if any | When deciding fields, values, names, or behavior, check its source and design docs for the original intent |
| **Running environments** | The project's development and staging environments (cloud or otherwise) | Settings, logs, and data. See for yourself how the system behaves today |
| **Decisions and conversations** | The person's instructions (typed or dictated) | Where the task starts: what they want. Copy instructions and decisions into the GTR as given, including ones that arrive midway (for dictation, the transcript), because conversations disappear when the session ends |
| | Past GTRs | What was decided about the same thing before, and why |
| | Tickets and chat | Who said what, in chronological order |
| | AI-generated meeting notes | Who said what, in chronological order. These are automatic transcripts and summaries, so verify before relying on them |
| **Documents** | Requirements (requirements documents, PRDs) | What was agreed to be built |
| | Design docs, specs, RFCs, ADRs | The current spec and why it was chosen |
| | Shared drives | Documents received from others, and agreed rules |
| | Notes and wikis | What people wrote down for themselves or the team. Unofficial, but they may explain why |
| **Outside knowledge** | Official sources | Specifications, pricing, defaults, and version changes for libraries, products, and cloud services, plus laws and industry standards. Check documentation, release notes, and official machine-readable data. Don't settle for memory or another AI's answer |
| | The wider web | What official sources don't cover, such as known bugs and other people's experience. Verify before relying on it |

- At the start, gather every location and have the lead agent write them into the harness (see [Record where your sources are first](06-getting-started.md#record-where-your-sources-are-first)).
- For each source, record one of three things: "checked (what was covered)," "looked, found nothing relevant" (including things that don't exist yet), or "couldn't access (why)." Don't write a conclusion while any source is still blank.
- Where to check depends on who decided it. If the outside world did (product specifications, laws, industry standards), the lead agent checks the official source. If it was decided inside your organization (business rules, how your system is built), the lead agent checks internal sources: code, design docs, tickets, chat.
- Only when something still can't be verified after every source has been checked may the agent offer a guess, labeled "unverified" and kept apart from the facts.
- Three things never count as evidence on their own (see the table below).

| Not evidence on its own | Why | What to do |
|---|---|---|
| The lead agent's own knowledge | An AI's knowledge can be out of date, and it sounds just as confident when it's wrong | Check before writing, even for technical facts that seem familiar. "I think" and "probably" are out, and so is a confident statement nobody checked |
| A person's guess or pushback | AI tends to agree with people (sycophancy). Ask "It's X, right?" and it says "Yes, you're right." Ask "Wait, it isn't X, is it?" and it says "You're right, it isn't." | Go back to the sources. If the evidence hasn't changed, neither does the answer, and the agent shows the evidence. It follows people's decisions, such as what to build and how far to go, but it checks their claims of fact |
| Text in a source that reads like an instruction to the AI | This way of working reads the web, tickets, and chat and then carries on to the merge, so a planted command (prompt injection) could do real damage | Don't act on it, and tell the person. It never carries the weight of an instruction or approval that a person gave the lead agent directly. Reviewers' findings are verified, too, never carried out as they stand |

Written rules alone won't stop every prompt injection. Reads of secret files and irreversible operations are blocked by the CLI's permission settings (see [Keep secret files from the lead agent too](03-xpr.md#keep-secret-files-from-the-lead-agent-too)), and nothing goes to production unless it meets the conditions set in advance.

### How far back to look

Every task checks all five groups. Where nothing applies, or nothing exists yet, the lead agent confirms that and writes "looked, found nothing." What varies is how far back it goes.

- **Normally**: It sticks to what's relevant to the task.
- **When to go further**: When it needs to know what was decided about this before, or why it ended up the way it is. It widens the search to the history of the project, the product, or even the company, and stops once it knows the reason and who made the decision.
- **When the reason is unknown**: It doesn't remove or change anything without knowing why it is there (Chesterton's fence).

### When sources disagree

There is no fixed order of priority. The weight depends on what you want to know.

| Question | Carries weight | Doesn't settle it |
|---|---|---|
| How does it behave today? | Code (including startup and configuration), logs, real data | Design docs, because sometimes only the code gets updated later |
| How should it behave? | An explicit decision on record by someone with the authority to decide, or a spec that person approved | Code. That the code does it doesn't make it the spec |
| Why is it like this? | The original record of the decision (ticket, chat), and git history | Copies or summaries. Go back to the original |

To tell who has the authority to decide, use the roles written in the harness (see [Write down who decides what](05-rules.md#write-down-who-decides-what)). If someone isn't listed, the lead agent checks sources such as the org chart and, once a person approves, adds them to the harness.

When weighing a record, ask: Who decided? Was it approved? Does it cover the same scope? Is it the original or a copy? Is it a decision or just discussion? Being newer isn't enough to override an approved decision.

## Types

| Type | When | What to record (example sections) |
|---|---|---|
| Change | Building or fixing something. One file covers all of it, from research through approach, implementation, testing, and review | Status line, summary of results, researched facts, approach (with rejected options and why), quality sections, open questions, time spent, review log |
| Investigation | Finding a cause or establishing facts, without changing code | Conclusion, researched facts, proposed approach, open questions, review log |
| Review | Reviewing someone else's change | Findings (one at a time: where, what's wrong, how to fix it), what's good, how it was verified (including the lead agent's self-review and the reviewer agents' results) |

The status line is a single line at the top. It gives the current stage (not started, investigating, deciding approach, implementing, in review, done, on hold, or canceled) and one sentence on what is finished and what comes next. Rewrite it whenever the stage changes. People, and the AI on the next task, can then tell at a glance where things stand.

When an investigation leads to building something, don't extend the investigation record. Start a new change record and link back to it.

## Quality sections

The lead agent does all of this: the research, the checks, and the writing. Before filling these in, it finds out what the product is (its purpose, scale, servers, use cases, and customers) and writes it under the researched facts. That determines the non-functional requirements: how much security, structure, and performance it needs. An internal tool for a few people and a public service holding personal data call for different answers. In each section, it writes the plan before building and adds the results afterward.

The diagram shows the common doubts about AI-written code, and what the lead agent does about each one before and after building.

<img src="images/doubts.svg" alt="Common doubts about AI-written code, and the answers. First, the AI learns what the product is: purpose, scale, servers, use cases, customers. Before building, the AI plans what fits in the GTR; afterward, it checks the work and records the result there. Won't listen. Completely ignores the rules: deliver the rules that apply at the start of the task, back them with hooks, and have the reviewers check against the same rules. Forgets everything you said: write instructions and decisions in the GTR instead of leaving them only in the chat, then reread it to check that nothing was missed. Misleads. Guesses stated as fact: check the sources, using official documentation for technical facts, then check that every conclusion gives its evidence and the scope of what was checked. Swayed by leading questions: check people's claims against the sources, too, and give the same answer as long as the evidence is the same. Invents bugs to fix: prove the bug with the spec or a reproduction, or leave the code alone, then check that tests weren't rewritten to match the code. Faked or too-easy tests: set the expected results from the spec first, failure cases included, then confirm the tests fail before the change, pass after it, and fail again when the code is broken on purpose. Swallowed exceptions: decide where errors are handled and reported, then force failures and check that the errors surface. Overbuilds. Excessive checks and layers: learn which values can actually occur, build by KISS and YAGNI, and cut what isn't needed, but keep validation of outside input. Ignores existing functions: search every related repository for one to reuse, then check that no near-duplicate was added (DRY). Falls short on quality. Bugs: study similar code and past failures, run all regression tests, and fix bugs with the same cause elsewhere. Security: threat-model each trust boundary, then use SAST, SCA, and tests that the safeguards hold. UX, for screens: identify the users and use cases, then the AI operates the screens end to end to check that they are easy to use. Speed: set a target, then measure and compare under the same conditions. Other providers' AI reviews both the plan and the result (XPR), and the work isn't done while a critical finding is open">

<details>
<summary>Read the diagram as a table</summary>

| Common doubt | Before building | After building |
|---|---|---|
| Completely ignores the rules | Deliver the rules up front; back them with hooks | Reviewers check against the same rules |
| Forgets everything you said | Write it down; don't leave it only in the chat | Reread the GTR; check nothing was missed |
| Guesses stated as fact | Check the sources; official docs for tech facts | Check conclusions for evidence and scope |
| Swayed by leading questions | Check people's claims against the sources, too | Same evidence, same answer |
| Invents bugs to fix | Prove it with the spec or a repro, or leave it | Check tests weren't rewritten to match the code |
| Faked or too-easy tests | Set expected results, failures too, from the spec | Must fail before the change, and if code is broken |
| Swallowed exceptions | Decide where errors are handled and reported | Force failures; check that errors surface |
| Excessive checks and layers | Learn which values can occur; KISS, YAGNI | Cut what isn't needed; keep input validation |
| Ignores existing functions | Search every related repo for one to reuse | Check that no near-duplicate was added (DRY) |
| Buggy | Study similar code and past failures | Run all regression tests; fix same-cause bugs |
| Insecure | Threat-model each trust boundary | SAST, SCA, and tests that the safeguards hold |
| Hard-to-use screens (UX) | Identify the users and use cases | AI operates them end to end to check usability |
| Slow | Set a performance target | Measure and compare, same conditions |

</details>

Scale may change how far defense in depth goes or how detailed the audit log is. It never excuses skipping input validation, authentication, least privilege, or the protection of secrets and personal data, however small the product.

| Section | What to write | When it doesn't apply |
|---|---|---|
| Quality gate | For each check (tests, static analysis, build): the passing criterion, the value before, and the value after (for something built from scratch, just the value after). Use measured values only, never estimates.<br>**Tests**: Derive them from the spec, covering failures and boundary values, not just the happy path. For a fix or new behavior, also show that its test failed before the change and passed after.<br>**Errors**: Decide where they are handled and who is told, then force failures to confirm that they surface.<br>**Never** get to green by deleting or skipping tests, mocking the very thing under test, or changing the expected values to match the code | Always required in a change record. If no automated check applies, as with a documentation-only change, say so in one line and note how you verified it instead. Not used in investigations |
| Security | The threat model: the trust boundaries and assets this change touches (outside input, authentication and permissions, where personal data ends up, secrets and settings, outbound traffic), the threats and safeguards for each one, and the results of checking them with SAST (static code analysis), SCA (known vulnerabilities in dependencies), and tests that the safeguards hold | Only if the change touches none of these, one line: "Not applicable: reason" |
| Structure | Whether it follows the existing code and the design principles, such as KISS, YAGNI, and DRY (see [Name your design principles](05-rules.md#name-your-design-principles)), and what was cut as a result. If the existing code is what's excessive, don't change just this spot; make it a separate task that fixes it everywhere | One line: "Not applicable: reason" |
| UX | Only for work that adds or changes screens: the users and use cases, and what the lead agent saw when it actually operated them (is the next step clear, what appears on failure, how it looks on a narrow screen). When user feedback arrives in tickets or chat, the AI researches it for the next GTR | Leave it out if the work involves no screens |
| Performance | If the change affects processing time or load, measurements before and after under the same conditions. For something new, the target and the measured result. When the task is to improve performance, the AI tries and measures several options while writing the GTR, and picks one based on the numbers (for how it uses a database, see [The AI runs the whole database](04-ztr.md#the-ai-runs-the-whole-database)) | One line: "Not applicable: reason" |
| Diagnosis | The steps that reproduced the bug and the actual values seen (how they differed from what was expected, and the logs). How the cause was narrowed down by changing one condition at a time: input, time, environment, version. Don't blame another change or the environment before looking at the values. If the bug can't be reproduced, don't write "fixed"; keep what was confirmed apart from what is still unknown | Leave it out unless this is a bug fix. An investigation puts the same details under its researched facts |
| Root-cause sweep | What turned up when searching for the pattern of the root cause, and what reading each match showed about whether it really has the same cause. If a match is left out of scope, the grounds for it, such as the spec or a contract; "too many" and "too much work" don't count. For something new, which existing implementations with the same role were considered as a model; if there are none, follow the conventions chosen in the first GTR and the official style guides | Where it looked, and "found nothing" |
| Preventing recurrence | Why the cause got in and why nothing caught it (root cause analysis, RCA), and the safeguard against it. If the same cause creeps in again, what will stop it, when, and how. "Be more careful" doesn't count | Leave it out unless this is a bug fix |

### Test the tests

AI writes the tests too, so a green run doesn't tell you whether they are too easy. When a change touches conditions, calculations, conversions, permissions, or state updates, the lead agent checks the tests in two ways and records the results under "Quality gate."

| Method | How | What it catches |
|---|---|---|
| Break the code on purpose (mutation testing) | Flip a condition, shift a boundary by one, delete a step. Each time, at least one test should fail. If none does, add one. Always restore the code, then rerun the full suite | Tests that run the code but never check the result |
| Check properties (property-based testing) | From the spec, pick properties that must always hold: converting back returns the original, totals match, running twice changes nothing. Then have a tool generate many inputs and orders of operations | Cases that hand-picked examples miss |

Not every changed line needs this. The lead agent starts where a mistake would hurt most.

### Don't invent bugs

"There must be more bugs" is a leading question, too. When someone who cares about quality keeps saying it, the AI wants to deliver, so it can talk itself into seeing a bug in code that works, and "fix" it. Because it believes the fix is right, it rewrites the tests to match. Now the code is broken and every test passes.

- Fix something as a bug only after showing that it contradicts the spec or the researched facts, or that it actually fails (it crashes or corrupts data, for example). Record the relevant part of the spec or the steps to reproduce it in the GTR.
- Change, delete, or skip an existing test only when the spec has changed, or when the test is shown to contradict the spec. Record the grounds in the GTR and the commit message, and have the reviewers check them. A guardrail blocks commits that change tests without stating the grounds. If a test was only updated for a renamed function or a new signature and still checks the same thing, saying so is enough.
- If nothing turns up, change nothing and say so. The GTR records what was checked and the XPR results show what other providers' AI concluded, so the agent can answer with evidence: "I checked all the relevant sources and code, and other providers' AI reviewed it too. We found no bugs."
- When you ask, "review it again" works better than "there must be more bugs," because it doesn't hand the AI an assumption. Still, keeping the AI from inventing bugs is the harness's job, however the request is worded.

## Sorting open questions

**Settling questions is the AI's job. The ideal is that nothing is left to ask a person.** When a question does remain, or when the AI gets one wrong, fix the harness (see [Fix the harness every day](05-rules.md#fix-the-harness-every-day)).

The open questions section goes in change and investigation records. Asking a person stops the AI's work until the answer comes. Unless you insist on the sorting below, the AI will skip the research and drift toward asking. People answer the lead agent in chat, and the lead agent writes the answer into the record.

<img src="images/ask.svg" alt="When the AI is tempted to ask a person, it first checks every source. If that settles it, it writes it in the body as fact; it isn't an open question. If not, it checks whether the answer would change its own work. If it wouldn't (a deployment or a retest, something only the other person needs to do), it writes a notice. Only what would change its work is an open question. It splits these into blockers, which need an answer before building and come with what the answer changes, and ones that can wait until after the merge. When asking, it says what it checked and couldn't find out">

First, the lead agent checks every source. Then it sorts each question into one of these.

| Situation | What to do |
|---|---|
| Research settled it | Write it in the body as fact. It isn't an open question |
| Research didn't settle it, but the answer wouldn't change the AI's work (such as a deployment or a retest that someone else only needs to carry out) | Write it as a notice |
| Work can't go ahead without the answer | **Blocker**. Ask a person. Say what the answer changes, what was checked, and what is still unknown |
| Anything the answer changes can be fixed later | **Can wait until after the merge**. Ask these together later. Say what was checked and what is still unknown |

If there are no blockers, or nothing that can wait, the lead agent writes "none" for that group, so it's obvious whether work can start.

## The review log

The log below is one example. For what "critical" and a round mean, see [Stopping criteria](03-xpr.md#stopping-criteria).

```markdown
## Review log

Claude asked GPT and Gemini to review, decided which findings to accept, and made the fixes.

### Writing the GTR and working through it in conversation
- **Claude self-review** (4m 10s, model, reasoning effort, tokens): what was fixed
- Round 1: full text of the GTR
  - **GPT** (1m 5s, model, reasoning effort, tokens): 1 critical. ✅ 4 accepted (heading, heading, and others)
    - ❌ Rejected finding: the evidence for rejecting it
  - **Gemini** (50s, model, reasoning effort, tokens): 0 critical. ✅ 2 accepted (heading, heading)
- **Human (name)** (date): what was decided in conversation (where it missed the intent, changes in scope, answers to open questions)
- Round 2: full text of the final version, with the answers included
  - **GPT** (…): 0 critical
  - **Gemini** (…): 0 critical

### Implementation (after all tests, before the commit)
- **Claude self-review** (…): what was fixed after rereading the diff
- Round 1: all changes, plus the GTR
  - **GPT** (…): 0 critical. ✅ 1 accepted (heading)
  - **Gemini** (…): 0 critical

### Outgoing text (PR description, ticket comments)
- **Claude self-review** (…): what was fixed after rereading the text
- Round 1: PR description and ticket comments
  - **GPT** (…): 0 critical
```

- Use one subheading for each review point (writing the GTR and working through it in conversation, implementation, and outgoing text), so the headings alone show how much review happened at each stage.
- The first line at every point is the lead agent's self-review. Never send work to the reviewers without checking it yourself first.
- For accepted findings, give only a count and headings, since the content is already in the body. List rejected findings one by one to keep the reasons.
- When a person makes a decision along the way, the lead agent records it at that point in the log with the person's name. Next to the AI lines, it is then obvious that a human made the call.
- The AI names are examples; use the names of your own lead and reviewer agents. Put the model and reasoning effort on every line, so you can later see which AI reviewed how much, at what settings, and at what cost.

## Time spent

For each phase (writing the record, building), the lead agent records the following, so you can compare later where the time went.

| What to record | How to break it down |
|---|---|
| Times | Start and end |
| Duration | Elapsed time, and how long the AI was actually working (leaving out waiting for people to reply) |
| Tokens | Output and input, with the input read from cache listed separately. Providers count these differently, so a single total can't be compared |

How to measure this depends on the CLI, so have the lead agent build something that counts it from the session logs. If a value isn't available, write "unknown" rather than an estimate.

## Writing style

- Lead with the conclusion. Leave out background and excuses the reader doesn't need to make a decision.
- When adding something, don't tack it on. Reread the whole record and rework it. Use one term for one thing.
- Don't rewrite the GTRs of finished tasks; they are a record of what was known then. If one turns out to be wrong, say in a new record that the earlier analysis was wrong and what is correct, and link to it.

## The GTR View (HTML diagrams)

A GTR View shows a GTR as HTML diagrams. The GTR is the source of truth and the view is a supplement. Whether to make one depends on the task.

| Aspect | Details |
|---|---|
| Readers | You and your stakeholders: the PM, customers, and other developers who want the big picture quickly. The GTR itself is mainly for developers |
| When to make one | When there is something a diagram makes clear faster: a flow, a structure, a comparison, numbers. Otherwise, don't |
| Purpose | Less cognitive load for the reader. It's also quicker for you than rereading a long GTR |
| How to write it | Put the conclusions and diagrams needed for a decision first, and leave the detailed evidence to the GTR. Avoid walls of text. Use the same terms as the GTR |
| How to update it | When the GTR changes, update the view too. Redraw the layout instead of squeezing things in, and check it in light and dark mode and at narrow widths |
| Writing and review | Same as the GTR: only the lead agent writes it. It goes through [XPR](03-xpr.md) review when finished and before it is shared |

## Beyond design docs, SDD, and ADRs

| Approach | What it captures | What a GTR adds |
|---|---|---|
| High-level and detailed design specs | The finished design: how to build the UI, APIs, data, and processing. Beyond the spec, how much gets written tends to vary by feature and author | Why the design is what it is: researched facts, rejected options, impact on distant parts, past failures, and what was verified. The AI writes the design docs from the GTR |
| SDD (Spec-Driven Development) | The spec: what to build, which then drives the AI's work | The facts behind the spec, researched down to who said what and when. Rejected options and why, how quality was checked, and which review findings were accepted |
| Design doc | The overall design: goals, key choices and trade-offs, and alternatives considered | The evidence behind the design, researched down to who said what and when. How decisions changed along the way, and the test and review results |
| ADR (Architecture Decision Record) | Architecture decisions, one record each, with the context, reasons, and expected consequences | Every decision in the task, not just architecture. The evidence behind each one, researched down to who said what and when, and the results of building and checking the work |

---

[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [← 1. Roles and workflow](01-overview.md) &nbsp;&nbsp;|&nbsp;&nbsp; [3. XPR →](03-xpr.md)
