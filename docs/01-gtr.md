[README](../README.md) &nbsp;|&nbsp; **1. GTR** &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)

# 1. GTR (Grounded Task Record): the task record

A GTR is a Markdown record, one per task. It's **humanity's collective wisdom, brought to bear on one task**.

<img src="images/fusion.svg" alt="A GTR is humanity's collective wisdom, brought to bear on one task. It draws on three kinds of knowledge. What your people know (why it was built this way, who decided what, past failures and how they were fixed; it sits in people's heads, history, and records) is what the harness makes AI dig up. With what AI has learned (what humanity has written, across many fields; which options exist, and what can go wrong; it can be out of date or wrong, so it gets checked), AI connects the dots. What's current in the world (technology: security, quality, performance, methods; industry: standards, laws, trends; found in official sources and on the web) is what the harness makes AI look up. What research can settle is settled as fact before building, and the record is updated with what is learned along the way. It sees further than any one senior engineer could, so you can hand the work over">

On every task, the lead agent combines the three kinds of knowledge in the diagram. What your people know is the domain knowledge and experience that used to belong only to senior engineers who had been with the system for years. On an existing project, the lead agent recovers it from the project's history and records. What AI has learned never counts as evidence on its own and gets checked first (see [Grounding sources](02-sources-and-quality.md#grounding-sources)).

Left to itself, AI tends to make do with what it has learned. The harness is what makes it look up what your people know and what's current in the world on every task (see [Record where your sources are first](06-getting-started.md#record-where-your-sources-are-first)).

Together, the three reach further than any one senior engineer could, so you can hand the work over to AI. Only what was never recorded, and can't be settled from any other source, becomes an open question for a person (see [Sorting open questions](#sorting-open-questions)).

A new project with no existing system and no past records uses GTRs the same way. The [source groups](02-sources-and-quality.md#grounding-sources) are the same. Research what exists so far (requirements, conversations where things were decided, official documentation, the wider web), and for what doesn't exist yet (a legacy system, git history) write "looked, found nothing." Then write a GTR from the very first task, so decisions and their background are kept. Years later, that first GTR is where someone will recover this knowledge from.

### How a GTR is made, who writes it, and who reads it

A GTR is not just a spec. The lead agent goes through the sources to find out who said what and when, and bases the work on those facts. It keeps the record up to date as the work goes on.

- **What counts as a task**: Anything self-contained, such as building a feature or service, changing a feature, fixing a bug, investigating a question, reviewing a change, or changing the harness itself.
- **Who writes it**: Only the lead agent, including the instructions and decisions people give in chat.
- **Who reads it**: Mostly AI. The lead agent on this task rereads it as it works. The reviewer agents review it and check the code against it. Lead agents on other tasks read it to stay aligned and to look up past decisions and the reasons for them. People read it only to check it against their intent and answer open questions.

<img src="images/gtr.svg" alt="The lead agent researches the grounding sources (everything a person would have looked at, within their access rights) in five groups: code and changes, running environments, decisions and conversations, documents, and outside knowledge. The sources include the human's own instructions, typed or dictated, which start the task. The lead agent writes the GTR, and code, tests, and design docs are built from it. When a gap turns up while building, the lead agent researches the sources again and updates the GTR, as often as needed. The GTR also holds the current status, the summary of results, and problems and how they were solved. The lead agent rereads it as it works, and the reviewer agents review it. On later tasks, AI reads it to look up past decisions and reasons. You read it when you check it against what you had in mind or answer an open question. When it helps, the GTR is turned into HTML diagrams (the GTR View, a supplement) so that you and your stakeholders, such as the PM, customers, and other developers, can see the whole picture">

### Grow your own format

What 3R defines is how a GTR is used, not how it's formatted. You build on researched facts, record decisions and the reasons behind them, and keep the GTR up to date as the work goes on. The section names, their order, and the tables in this chapter are all just examples. You can change the format, but not what gets checked and recorded. Whatever format you use, follow the key principles below and cover what the [quality sections](02-sources-and-quality.md#quality-sections) in chapter 2 ask for.

The right format depends on your role, your organization, and the size of the project. Don't try to settle on a perfect one from the start. As you use it, tell the lead agent what you want your GTRs to be like, and have it improve them. That's also why there's no ready-made harness or GTR template here: everyone's will be different, and each one has to grow with use.

## Key principles

| Principle | What it means |
|---|---|
| Ground the work in researched facts before building | Go through every source and record who said what and when, in chronological order. When sources disagree, weigh them by who made the decision and whether it was approved. When reading can't settle something, build a quick prototype to find out before the GTR is finished (see [Prototype what reading can't settle](02-sources-and-quality.md#prototype-what-reading-cant-settle)) |
| Research before asking a person | If going through the sources can settle a question, it must be settled that way and written down as fact (see [Sorting open questions](#sorting-open-questions)) |
| Consult before settling an approach that is hard to reverse | The lead agent sends the facts and options to AI from another provider, hears its opinion, then writes the approach. (A consultation never replaces a decision that belongs to a person.) A wrong approach found in review after the GTR is written means a rewrite; a consultation can catch it before anything is written (see [When to ask](03-xpr.md#when-to-ask)) |
| One Markdown file per task, written only by the lead agent | The lead agent records the instructions and decisions people give in chat (including rejected options and why), reports, and any consultations and cross-checks that shaped the work. The AI on later tasks looks up past decisions and reasons here. People read it when they check it against what they had in mind or answer an open question |
| Write it so that a new session can take over at any point | Whatever is needed to continue goes into the GTR as it happens and is never left only in the chat (see [Hand it over at any point](#hand-it-over-at-any-point)) |
| Keep it where the history is preserved and others can search it | By default, that's the same repository as the code. If the work spans several repositories, use a suitable repository or a shared folder. If GTRs stay only on your own machine, other people and their AI can't look up past decisions |
| The finished GTR is the source of truth for what gets built | XPR checks the code and its tests against the GTR. That's why people can judge the whole from the GTR without reading the code (see [Why people don't need to read the code](04-ztr.md#why-people-dont-need-to-read-the-code)). If the work turns out to need a different approach, the GTR is corrected too, so it never stays out of step with the code (see [Keep the GTR up to date while building](#keep-the-gtr-up-to-date-while-building)) |
| When you build something, always record how its quality was checked | Beyond tests, each change record keeps what was checked before building and before pushing (see [Quality sections](02-sources-and-quality.md#quality-sections)) |

## The life of a GTR, and when people read it

<img src="images/life.svg" alt="The first request is short, a sentence or two on what to build; everything else, including the detailed spec, is left to the AI. The lead agent researches every source, prototypes what reading can't settle, and writes the GTR. The person checks whether it matches what they had in mind, says so in conversation if not, and answers any blockers (open questions this task can't go ahead without). The lead agent rewrites the GTR until it matches what the person had in mind, and then the GTR is complete. Any part that can't go ahead without an answer waits for it. Everything else runs automatically from the GTR: implementation, all tests including performance tests, lint, commit, PR, and merge, with the lead agent fixing review findings itself. When the lead agent finds a gap while building, it goes back to the sources and fixes the GTR. Throughout the work, it keeps the GTR up to date with facts, plan, decisions, new findings, problems and solutions, the summary of results, what's done, and what's left, including after the merge. After the merge, only handoff notes remain, and nothing waits for a person's answer. The lead agent writes them, saying who each one is for, and sends the ones for other people through tickets or chat. Follow-up work becomes a new ticket. The lead agent consults the reviewer agents before settling the approach. Reviewer agents review at three points (XPR): when the GTR is written and each time it changes in conversation, after all tests and before the commit, and before any outgoing text is posted">

| Stage | What the person does | What the lead agent does |
|---|---|---|
| First request | Says what to build in a sentence or two, plus anything that changes from task to task, such as who approves the PR (if anyone needs to), whether to go as far as merging, and who to tell at the end | Works out the detailed spec and the implementation approach through research. Checks past GTRs and never asks again about something already decided |
| Checking the GTR | Looks at whether it matches their intent and is right for the system as a whole, not at the details. If it's off, says so in conversation | Researches further where needed and rewrites the GTR. Sometimes the scope or the approach changes entirely |
| Implementation to merge | Stays out of it, answering only what research can't settle | Starts once the GTR matches the intent. If there is a blocker (an open question this task can't go ahead without), only that part waits for the answer, and the rest goes ahead |
| Production release | Sets the conditions in advance, including who approves it | Follows them (see [When people step in depends on your share of the work](04-ztr.md#when-people-step-in-depends-on-your-share-of-the-work)) |

- **How this differs from using AI as a sounding board, or having it interview you to write a spec**: The lead agent has gone through every source before the conversation starts. The decisions and the rejected options don't vanish with the chat. They stay in the GTR, which the implementation is built from.
- **Why the first request is short**: The AI does the research and the thinking, so a person doesn't have to spell out the details. AI vendors also recommend stating the goal and leaving the thinking to the model, rather than scripting each step ([Anthropic: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), [OpenAI: Reasoning models](https://developers.openai.com/api/docs/guides/reasoning-best-practices)). Instructions on how to research and proceed reach the lead agent at the start of every task (see [Deliver rules at the moment of use](05-rules.md#deliver-rules-at-the-moment-of-use)).
- **Why so few questions reach people**: On every task, the lead agent can search every related repository, years of history, and the tickets and chat. It covers far more ground than a person can, so it can decide most things on its own (see [Results so far](../README.md#results-so-far)).
- **When judging the plan is left to AI** (a tool only you use, for example): If there are no blockers, the lead agent starts building without showing you the GTR (see [When people step in depends on your share of the work](04-ztr.md#when-people-step-in-depends-on-your-share-of-the-work)).
- **When a project is brand new**: With almost no sources, there are more questions at first, and a person may take a high-level look at the structure (see [Not even reading the code](04-ztr.md#not-even-reading-the-code)). The answers stay in the GTR and become sources for the next task, so there are fewer questions as records build up.

### Keep the GTR up to date while building

<img src="images/update.svg" alt="What happens after building starts. The lead agent builds from the GTR. When it notices a gap, a question, or a problem, it researches the sources again, which settles most of them. It corrects both the GTR and the code with what it learned, deciding for itself which comes first, and keeps building, as many times as it takes. Only when research can't settle it, or when it changes what a person decided, does it ask a person, and the answer goes into the GTR and the code. When the build is done, it writes up the results, and Review 2 (XPR) checks the code against the GTR">

The lead agent completes the GTR with the aim of settling every problem in advance. Even so, once building starts, gaps always turn up. So a "complete" GTR is one that's ready to build from, not one that's finished.

- The lead agent doesn't guess, and it doesn't change only the code. Researching the sources more closely settles most gaps.
- The lead agent decides whether to correct the GTR or the code first. The two match by the time the work goes to review.
- It asks a person only when research can't settle something, or when the answer would change something a person decided, such as the scope. Whatever depends on the answer is a blocker and has to wait, while the rest goes ahead. The answer goes into the GTR.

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

### Hand it over at any point

<img src="images/resume.svg" alt="How a new session takes over the work. Normally, one session takes the work all the way through research, build, review, and done. At every stage, it writes the status and whatever is needed to continue into the GTR as it goes: facts, decisions, and what's left while investigating, what's done and what's left while implementing, findings and fixes while in review, and the summary of results once done. When a new session has to take over, and only then (you stopped it, the AI froze or crashed, or someone else takes over), the lead agent in a new session reads the GTR and carries on from that stage. If the work is done, it can see that it's done. Even someone without a 3R harness can take the GTR and finish the work. The result depends on their own harness and how they use it. The new session doesn't need to know the earlier conversation. Reading the GTR also works after context compaction, when the conversation is replaced by a summary">

- **Why nothing stays only in the chat**: A new session doesn't see earlier conversations. Even within one session, the agent may replace older messages with a summary when the conversation gets long (context compaction), and details can be lost.
- **Handing it to someone without a 3R harness**: A GTR is plain Markdown, so anyone who can see the repositories and sources can carry on with any AI agent. It covers the researched facts, the approach, and how quality gets checked (with performance targets where they matter). But whether the code really follows it, and whether it gets reviewed, is up to the person who takes over. Neither XPR nor the hooks run on their own there, and without XPR, the work doesn't count as done in 3R (see [Stopping criteria](03-xpr.md#stopping-criteria)).
- **Splitting work to run side by side**: This isn't the same as taking over stopped work. The part that's split off gets a new GTR of its own (see [Split off work for another lead agent](04-ztr.md#split-off-work-for-another-lead-agent)).

## Types

| Type | When | What to record (example sections) |
|---|---|---|
| Change | Building or fixing something. One file covers all of it, from research through approach, implementation, testing, and review | Status line, summary of results, researched facts, approach (with rejected options and why), quality sections, open questions, time spent, review log |
| Investigation | Finding a cause or establishing facts, without changing code | Conclusion, researched facts, proposed approach, open questions, review log |
| Review | Reviewing someone else's change | Findings (one at a time: where, what's wrong, how to fix it), what's good, how it was verified (including the lead agent's self-review and the reviewer agents' results) |

The status line is a single line at the top. It gives the current stage (such as not started, investigating, deciding approach, implementing, in review, done, on hold, or canceled) and one sentence on what is finished and what comes next. Rewrite it whenever the stage changes. People and AI can then tell at a glance where things stand.

When an investigation leads to building something, don't extend the investigation record. Start a new change record and link back to it.

## Sorting open questions

**Settling questions is the AI's job. The ideal is that nothing is left to ask a person.** When a question does remain, or when the AI gets one wrong, fix the harness (see [Fix the harness every day](05-rules.md#fix-the-harness-every-day)).

The open questions section goes in change and investigation records. Asking a person stops the AI's work until the answer comes. Unless you insist on the sorting below, the AI will skip the research and drift toward asking. People answer the lead agent in chat, and the lead agent writes the answer into the record.

<img src="images/ask.svg" alt="When the AI is tempted to ask a person, it first checks every source. If that settles it, it writes it in the body as fact; it isn't an open question. If the sources don't settle it, the AI checks whether this task can go ahead without the answer. If it can't, it's a blocker: the AI asks a person and says what the answer changes. If it can, it becomes a handoff note: the AI says who it is for and goes ahead without waiting. The answer can come later, or not at all. When asking, it says what it checked and couldn't find out">

First, the lead agent checks every source. Then it sorts each question into one of these.

| Situation | What to do |
|---|---|
| Research settled it | Write it in the body as fact. It isn't an open question |
| This task can't go ahead without the answer | **Blocker**. Ask a person. Say what the answer changes, what was checked, and what is still unknown |
| Research didn't settle it, but this task can go ahead without the answer. Examples: a deployment or a retest for someone else to carry out, something that can be fixed later if it turns out wrong, or a separate problem found along the way | **Handoff note** (can wait until after the merge). Say who it is for, and go ahead without waiting. If they need to confirm something, also say what was checked and what is still unknown. If it is for someone else, the lead agent sends it through the ticket or chat. The lead agent also opens a new ticket for any follow-up work (see [Link tickets, PRs, and GTRs](04-ztr.md#link-tickets-prs-and-gtrs)) |

A question is a blocker only if **this task can't go ahead without the answer**. A question isn't a blocker just because it is related to the task. For example, while building one screen, AI often comes across a problem in another screen built in a similar way.

- **This task doesn't stop**: The AI may want to ask whether to fix the problem now, start a separate GTR, or leave it to another lead agent. On any system, large or small, that question is not a blocker.
- **Whether to fix it on the spot depends on your share of the work and on what the fix affects**: In a tool only you use, a mistake affects nobody else, so the AI can just fix it. If the fix would affect other systems or users, or needs checking with a customer, the AI leaves it alone and writes a handoff note (see [When people step in depends on your share of the work](04-ztr.md#when-people-step-in-depends-on-your-share-of-the-work)). Code with the same root cause as the bug being fixed is not a separate problem. It belongs to the root-cause sweep (see [Quality sections](02-sources-and-quality.md#quality-sections)).
- **What isn't fixed stays on record**: If the AI doesn't fix the problem, it writes a handoff note that says what it found and what it suggests doing. The person can answer later or never. When the AI on a later task searches past GTRs, it will see that the problem is still undecided.

If there are no blockers, or no handoff notes, the lead agent writes "none" for that group, so it's obvious whether work can start.

Some open questions come out of reviews. They go into the same list, in the same form as the rest. An open question doesn't say which reviewer raised it or whether the AIs disagreed, because that doesn't help the person answer and only gives them more to read.

Anything that isn't for a particular person, such as what was learned along the way or behavior that changed, goes into the summary of results, not this section. If it concerns the spec, it goes into the design docs, too.

## The review log

The review log exists so that AI can analyze it statistically: the lead agent looks across the logs of many tasks and improves the harness on its own (see [Learn from the review logs](05-rules.md#learn-from-the-review-logs)). That's why every task keeps its log in the same format. People hardly ever look at it, except maybe when the harness seems off, or to show someone else how they keep records.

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
- When a person makes a decision along the way, the lead agent records it at that point in the log with the person's name. That keeps human decisions separate from AI ones when the logs are analyzed.
- The AI names are examples; use the names of your own lead and reviewer agents. Put the model and reasoning effort on every line, so the lead agent can later compare how much each AI reviewed, at what settings, and at what cost.

## Time spent

For each phase (writing the record, building), the lead agent records the following, so you can compare later where the time went.

| What to record | How to break it down |
|---|---|
| Times | Start and end |
| Duration | Elapsed time, and how long the AI was actually working (leaving out waiting for people to reply) |
| Tokens | Output and input, with the input read from cache listed separately. Providers count these differently, so a single total can't be compared |

How to measure this depends on the agent you use, so have the lead agent build something that counts it from the session logs. If a value isn't available, write "unknown" rather than an estimate.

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

[README](../README.md) &nbsp;|&nbsp; **1. GTR** &nbsp;|&nbsp; [2. Sources and quality](02-sources-and-quality.md) &nbsp;|&nbsp; [3. XPR](03-xpr.md) &nbsp;|&nbsp; [4. ZTR](04-ztr.md) &nbsp;|&nbsp; [5. Harness](05-rules.md) &nbsp;|&nbsp; [6. Getting started](06-getting-started.md)
