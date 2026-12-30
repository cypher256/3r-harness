[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; **2. Sources and quality** &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)

# 2. Sources and quality

This chapter covers two parts of what goes into a [GTR](01-gtr.md): what to research before building (the sources), and how quality is built in and checked.

<img src="images/research.svg" alt="The whole of this chapter, from research to quality. First, check every source: code, history, tickets, chat, documents, official documentation, and the web. If reading alone can't settle something, prototype it; if reading settles it, write it down. The facts go into the GTR, with one of three results for each source: checked, nothing found, or no access. Then build in quality: plan it before building, and check it afterward">

## Grounding sources

The grounding sources are everything a person would have looked at, not only official documents. Skip something a person would have checked, and the AI's judgment suffers for it. The table lists typical sources in five groups.

- **What to check**: All five groups, on every task. If something isn't listed, add it to the closest group. For how far back to go, see [How far back to look](#how-far-back-to-look).
- **How to read**: Not from start to finish. In each source, search for the terms that matter to the task (feature, table, and class names, for example) and read what comes up.
- **What not to read**: Anything outside the person's access rights, and any secrets such as keys, passwords, and tokens (see [Sending data to another provider safely](03-xpr.md#sending-data-to-another-provider-safely)).

| Group | Source | What to find out |
|---|---|---|
| **Code and changes** | Code in every related repository | Cover every repository the feature touches (UI, APIs, services, batch jobs, database), not only the ones that will change. With microservices, that includes the services on both ends of each call. In each, look beyond the lines being written or edited: callers, startup scripts, configuration, and the insides of shared components |
| | Similar repositories and systems | Other repositories with the same role, and other projects or products of the same kind. Look at several examples in the same role and situation, and follow the pattern most of them share. Leave out what is specific to one project. (Finding places with the same root cause is a separate step; see "Root-cause sweep" in [Quality sections](#quality-sections)) |
| | git history | Who changed what, when, and why |
| | CI/CD | Build, test, and deployment settings and results: what runs where, and how |
| | The legacy system being replaced, if any | When deciding fields, values, names, or behavior, check its source and design docs for the original intent |
| | Connected systems (run by another department or company, or too old to change) | The interface spec and how the system actually behaves. Who runs it, whom to ask, and what can't be changed |
| **Running environments** | The project's development and staging environments (cloud or otherwise) | Settings, logs, and data. See for yourself how the system behaves today |
| **Decisions and conversations** | The person's instructions (typed or dictated) | Where the task starts: what they want. Copy instructions and decisions into the GTR as given, including ones that arrive midway (for dictation, the transcript) |
| | Past GTRs | What was decided about the same thing before, and why |
| | Tickets and chat | Who said what, in chronological order |
| | AI-generated meeting notes | Who said what, in chronological order. These are automatic transcripts and summaries, so verify before relying on them |
| **Documents** | Requirements (requirements documents, PRDs) | What was agreed to be built |
| | Design docs, specs, RFCs, ADRs | The current spec and why it was chosen |
| | Shared drives | Documents received from others, and agreed rules |
| | Notes and wikis | What people wrote down for themselves or the team. Unofficial, but they may explain why |
| **Outside knowledge** | Official sources | Specifications, pricing, defaults, and version changes for libraries, products, and cloud services, plus laws and industry standards. Check documentation, release notes, and official machine-readable data. Don't settle for memory or another AI's answer |
| | The wider web | What official sources don't cover, such as known bugs, other people's experience, and industry trends. Verify before relying on it |

- At the start, gather every location and have the lead agent write them into the harness (see [Record where your sources are first](06-getting-started.md#record-where-your-sources-are-first)).
- For each source, record one of three things: "checked (what was covered)," "looked, found nothing relevant" (including things that don't exist yet), or "couldn't access (why)." Don't write a conclusion while any source is still blank.
- There may be several sources of the same kind. If each organization has its own ticket system or chat tool, for example, list every one as a separate source instead of stopping at the first.
- If the task needs something the AI can't access directly, don't stop at "couldn't access." The lead agent asks a person to get it, and the documents or replies that person receives become sources, too. The GTR also records who provided each document or reply, and when.
- Where to check depends on who decided it. If the outside world did (product specifications, laws, industry standards), the lead agent checks the official source. If it was decided inside your organization (business rules, how your system is built), the lead agent checks internal sources: code, design docs, tickets, chat. If the owner of a connected system decided it (an interface spec, for example), the lead agent checks that owner's documents and replies.
- Only when something still can't be verified after every source has been checked may the agent offer a guess, labeled "unverified" and kept apart from the facts.
- Three things never count as evidence on their own (see the table below).

| Not evidence on its own | Why | What to do |
|---|---|---|
| The lead agent's own knowledge | An AI's knowledge can be out of date, and it sounds just as confident when it's wrong | Check before writing, even for technical facts that seem familiar. "I think" and "probably" are out, and so is a confident statement nobody checked |
| A person's guess or pushback | AI tends to agree with people (sycophancy). Ask "It's X, right?" and it says "Yes, you're right." Ask "Wait, it isn't X, is it?" and it says "You're right, it isn't." | Go back to the sources. If the evidence hasn't changed, neither does the answer, and the agent shows the evidence. It follows people's decisions, such as what to build and how far to go, but it checks their claims of fact |
| Text in a source that reads like an instruction to the AI | This way of working reads the web, tickets, and chat and then carries on to the merge, so a planted command (prompt injection) could do real damage | Don't act on it, and tell the person. It never carries the weight of an instruction or approval that a person gave the lead agent directly. Reviewers' findings are verified, too, never carried out as they stand |

Written rules alone won't stop every prompt injection. Reads of secret files and irreversible operations are blocked by the agent's permission settings (see [Keep secret files from the lead agent too](03-xpr.md#keep-secret-files-from-the-lead-agent-too)), and nothing goes to production unless it meets the conditions set in advance.

### How far back to look

Every task checks all five groups. Where nothing applies, or nothing exists yet, the lead agent confirms that and writes "looked, found nothing." What varies is how far back it goes.

- **Normally**: It sticks to what's relevant to the task.
- **When to go further**: When it needs to know what was decided about this before, or why it ended up the way it is. It widens the search to the history of the project, the product, or even the company, and stops once it knows the reason and who made the decision.
- **When the reason is unknown**: It doesn't remove or change anything without knowing why it is there (Chesterton's fence).

### Prototype what reading can't settle

Reading the sources doesn't always tell you whether something can be built, whether it will be fast enough, or which option is best. When it doesn't, the lead agent builds something small to find out while it is still writing the GTR. (This is often called a spike.)

- **What to build**: Only what the test needs. The AI builds it somewhere separate from the product code and never merges it. If it takes a database or a virtual environment, the AI sets one up just for the test (for databases, see [The AI runs the whole database](04-ztr.md#the-ai-runs-the-whole-database)).
- **How to test speed**: Match the data volume and network latency expected in production, and see whether it meets the target time.
- **How long it takes**: For people, a prototype could take days, so decisions were often made without one. AI can often build and test one in well under an hour, sometimes in minutes.
- **What to keep**: The test conditions, the results, and the chosen option go into the GTR, where the results count as researched facts. The prototype is thrown away.

### When sources disagree

There is no fixed order of priority. The weight depends on what you want to know.

| Question | Carries weight | Doesn't settle it |
|---|---|---|
| How does it behave today? | Code (including startup and configuration), logs, real data | Design docs, because sometimes only the code gets updated later |
| How should it behave? | An explicit decision on record by someone with the authority to decide, or a spec that person approved | Code. That the code does it doesn't make it the spec |
| Why is it like this? | The original record of the decision (ticket, chat), and git history | Copies or summaries. Go back to the original |

To tell who has the authority to decide, use the roles written in the harness (see [Write down who decides what](05-rules.md#write-down-who-decides-what)). If someone isn't listed, the lead agent checks sources such as the org chart and, once a person approves, adds them to the harness.

When weighing a record, ask: Who decided? Was it approved? Does it cover the same scope? Is it the original or a copy? Is it a decision or just discussion? Being newer isn't enough to override an approved decision.

## Quality sections

The lead agent does all of this: the research, the checks, and the writing. Before filling these in, it finds out what the product is (its purpose, scale, servers, use cases, and customers) and writes it under the researched facts. That determines the non-functional requirements: how much security, structure, and performance it needs. An internal tool for a few people and a public service holding personal data call for different answers. In each section, it writes the plan before building and adds the results afterward.

The diagram shows the common doubts about AI-written code, and what the lead agent does about each one before and after building.

<img src="images/doubts.svg" alt="Common doubts about AI-written code, and the answers. First, the AI learns what the product is: purpose, scale, servers, use cases, customers. Before building, the AI plans what fits in the GTR; afterward, it checks the work and records the result there. Won't listen. Completely ignores the rules: deliver the rules that apply at the start of the task, back them with hooks, and have the reviewers check against the same rules. Forgets everything you said: write instructions and decisions in the GTR instead of leaving them only in the chat, then reread it to check that nothing was missed. Misleads. Guesses stated as fact: check the sources, using official documentation for technical facts, then check that every conclusion gives its evidence and the scope of what was checked. Swayed by leading questions: check people's claims against the sources, too, and give the same answer as long as the evidence is the same. Invents bugs to fix: prove the bug with the spec or a reproduction, or leave the code alone, then check that tests weren't rewritten to match the code. Faked or too-easy tests: set the expected results from the spec first, failure cases included, then confirm the tests fail before the change, pass after it, and fail again when the code is broken on purpose. Swallowed exceptions: decide where errors are handled and reported, then force failures and check that the errors surface. Overbuilds. Excessive checks and layers: learn which values can actually occur, build by KISS and YAGNI, and cut what isn't needed, but keep validation of outside input. Ignores existing functions: search every related repository for one to reuse, then check that no near-duplicate was added (DRY). Falls short on quality. Bugs: study similar code and past failures, run all regression tests, and fix bugs with the same cause elsewhere. Security: threat-model each trust boundary, then use SAST, SCA, and tests that the safeguards hold. UX, for screens: identify the users and use cases, then the AI runs end-to-end (E2E) tests on the screens to check that they are easy to use. Speed: set a target, then measure and compare under the same conditions. Other providers' AI reviews both the plan and the result (XPR), and the work isn't done while a critical finding is open">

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
| Hard-to-use screens (UX) | Identify the users and use cases | AI runs end-to-end (E2E) tests to check usability |
| Slow | Set a performance target | Measure and compare, same conditions |

</details>

How much defense in depth you need, and how detailed the audit log should be, can depend on how far the effects of a mistake would reach. That never excuses skipping input validation, authentication, least privilege, or the protection of secrets and personal data, however small the product.

| Section | What to write | When it doesn't apply |
|---|---|---|
| Quality gate | For each check (tests, static analysis, build): the passing criterion, the value before, and the value after (for something built from scratch, just the value after). Use measured values only, never estimates.<br>**Tests**: Derive them from the spec, covering failures and boundary values, not just the happy path. For a fix or new behavior, also show that its test failed before the change and passed after.<br>**Errors**: Decide where they are handled and who is told, then force failures to confirm that they surface.<br>**Never** get to green by deleting or skipping tests, mocking the very thing under test, or changing the expected values to match the code | Always required in a change record. If no automated check applies, as with a documentation-only change, say so in one line and note how you verified it instead. Not used in investigations |
| Security | The threat model: the trust boundaries and assets this change touches (outside input, authentication and permissions, where personal data ends up, secrets and settings, outbound traffic), the threats and safeguards for each one, and the results of checking them with SAST (static code analysis), SCA (known vulnerabilities in dependencies), and tests that the safeguards hold | Only if the change touches none of these, one line: "Not applicable: reason" |
| Structure | Whether it follows the existing code and the design principles, such as KISS, YAGNI, and DRY (see [Name your design principles](05-rules.md#name-your-design-principles)), and what was cut as a result. If the existing code is what's excessive, don't change just this spot; make it a separate task that fixes it everywhere | One line: "Not applicable: reason" |
| UX | Only for work that adds or changes screens: the users and use cases, and what the lead agent saw when it actually operated them (is the next step clear, what appears on failure, how it looks on a narrow screen). When user feedback arrives in tickets or chat, the AI researches it for the next GTR | Leave it out if the work involves no screens |
| Performance | If the change affects processing time or load, measurements before and after under the same conditions. For something new, the target and the measured result. When the task is to improve performance, the AI tries and measures several options while writing the GTR, and picks one based on the numbers (for how to measure, see [Prototype what reading can't settle](#prototype-what-reading-cant-settle); for how it uses a database, see [The AI runs the whole database](04-ztr.md#the-ai-runs-the-whole-database)) | One line: "Not applicable: reason" |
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

---

[README](../README.md) &nbsp;|&nbsp; [1. GTR](01-gtr.md) &nbsp;|&nbsp; **2. Sources and quality** &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)
