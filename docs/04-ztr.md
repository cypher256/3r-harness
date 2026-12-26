[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [← 3. XPR](03-xpr.md) &nbsp;&nbsp;|&nbsp;&nbsp; [5. The harness →](05-rules.md)

# 4. ZTR (Zero-Touch Rule): hands off

**AI writes 100% of the code. It writes the tests, design docs, tickets, and PRs, too.** People don't write a single character, and they don't read the code, either.

People never touch the artifacts, and no fix is too small to count. This doesn't mean giving up responsibility. People no longer write the artifacts themselves. They decide what to build, set the conditions for a production release, and answer for the result. The writing can be left to the AI because several safeguards back each other up: researched facts ([GTR](02-gtr.md)), review by AI from other providers ([XPR](03-xpr.md)), tests and static analysis, and the conditions for a production release.

| Category | What it covers | Who handles it |
|---|---|---|
| Artifacts | Code, tests, configuration, design docs, the harness itself (rules, skills, guardrails), the [GTR](02-gtr.md) (task record) and GTR View (HTML diagrams), and the text and comments of tickets and PRs | Only the lead agent |
| Instructions and decisions | Scope, direction, answers to open questions | A person tells the lead agent in chat. The lead agent writes them into the GTR, and the person reads it only to check it against their intent and answer open questions |
| Approvals | Production releases (when the conditions call for a person's approval), any change that loosens the AI's permissions, a quality or approval gate, or the conditions for a production release, and any change to who decides what | A person, who only approves and doesn't edit the artifact. For a release, they look at the spec and the behavior, not the code |
| Messages from stakeholders | Replies from customers or users, acceptance test results | The person who receives them passes them to the lead agent word for word. The lead agent copies them unedited into the ticket and the GTR, masking only personal data (names are replaced with roles, such as "the customer's contact"). It also writes the summary, the reply, and the design doc updates |

<img src="images/ztr.svg" alt="The human gives instructions and decisions to the lead agent in chat, reads the GTR it writes only to check it against their intent and answer open questions, and never works directly with the reviewer agents or the tools. The lead agent (for example, Claude) calls the reviewer agents (for example, GPT and Gemini) and operates the editor, browser, git, database, tickets, and CI/CD">

## Why hands off

When a person writes or edits an artifact, the AI doesn't know about the change, and here is what gets lost.

| What the AI can do when it knows every change | What happens when a person edits directly |
|---|---|
| Sweep for every place with the same root cause and fix them consistently | Only the one spot the person noticed gets fixed, and the root cause stays everywhere else |
| Trace a problem back through the records to find out why it happened | The change isn't in any record, so the trail ends |
| Notice a mistake and fix the harness so it doesn't happen again | The mistake happened outside the AI, so the harness never learns from it |

When every change goes through the AI, it has the full picture. It can keep quality even across the codebase and improve things when they go wrong. A one-line manual fix teaches the next task nothing.

## Not even reading the code

People don't just stop writing code. They stop reading it. When someone asks, "Which file and line is that in?", they don't open the code. They ask the lead agent and pass on the answer. The same goes for the code in the harness, such as hooks and check scripts.

The one exception is the early days of a project, when there are few sources to research. The AI has little to base its decisions on, so a person may take a high-level look at the product to make sure the AI hasn't picked a bad structure or architecture. Even then, they don't go line by line, and they leave any fixes to the lead agent.

After that, they stop looking. No person can read every change across many parallel tasks and check each one against all the related repositories and years of history. If the process depends on people reading it all, the faster the AI builds, the sooner they wear out, miss things, and hold up the work. Review by AI from other providers ([XPR](03-xpr.md)) and a mature [GTR](02-gtr.md), backed by a deep set of sources, do that checking on every task. Human judgment goes into the GTR before building, not into the code (see [Why people don't need to read the code](01-overview.md#why-people-dont-need-to-read-the-code)).

## Make everything people see quick to judge

Once people stop touching the work, what's left for them is judgment. Hand them a wall of text, and every task running in parallel waits while they decode it. So the lead agent keeps the cognitive load low in anything a person will look at.

| What people see | How the lead agent presents it |
|---|---|
| Design docs, GTRs | Mermaid for process flows, data flows, states, and table relationships. Tables for comparisons and lists. Prose only for the reasoning that diagrams and tables can't show |
| Diagrams for the big picture | An HTML [GTR View](02-gtr.md#the-gtr-view-html-diagrams) drawn in SVG, when layout and emphasis matter more than Mermaid allows |
| Screens (UI) | A screenshot, cropped to the part that matters, with a box around it and a short label. For a fix, before and after side by side. Only test data may appear in it |
| Tickets, PRs | Only the conclusion, why it's needed, and anything to watch out for when deciding. Background, evidence, and full lists stay in the GTR, stored where the reader can open it and linked. The rules set length limits in numbers (for example, 6 lines for a ticket, 5 for a comment, about 200 words for a PR description) |

"Keep it short" and "make it clear" aren't enough; AI still tends to be wordy. Set a number, and list what to leave out: file-by-file changes, how the research went, test counts.

## What people don't touch directly

| What | What the AI does | Where the line is |
|---|---|---|
| GTR | Keeps it up to date: researched facts, instructions and decisions, reports, consultations and cross-checks that shaped the work, review results, problems and how they were solved, and the summary of results | People only read it. If something needs changing, they tell the lead agent in chat |
| Reviewer agents | The lead agent calls them to consult, cross-check, and review ([XPR](03-xpr.md)) | People don't prompt them directly, and don't act on their findings themselves. The lead agent decides which answers and findings to accept. Only what it can't settle goes into the GTR for a person to decide |
| Editor and terminal | Reads and writes files, starts the app, runs APIs and batch jobs to check them | — |
| Browser | Opens the pages it built, uses them, and checks screenshots | — |
| git | Branches, commits, brings in the latest target branch, pushes, opens PRs, merges | Releases follow the conditions a person set in advance (see [When people step in depends on your share of the work](01-overview.md#when-people-step-in-depends-on-your-share-of-the-work)). If merging deploys straight to production, the same conditions apply to the merge |
| Database | Runs a local development database from creation to disposal (see [The AI runs the whole database](#the-ai-runs-the-whole-database)), and writes migrations | Never makes unapproved changes to a database other people share, including shared development and staging. Never touches the production database directly. CI/CD applies changes once they meet the conditions for a release |
| Tickets | Creates them, comments, changes their status | People don't write in them. Customer replies and acceptance results are copied in word for word by the lead agent, with only personal data masked |
| CI/CD | Creates and edits pipelines, triggers runs, reads results, and investigates failures | A person sets the conditions for a release and the gates, and approves any change that loosens them |

### The AI runs the whole database

This isn't "the AI writes the SQL, and a person runs it and checks the results." The AI runs it and reads the results, too. Unless there's a reason to, people never even look at the SQL.

<img src="images/db.svg" alt="In a local development database, on the machine where the AI runs and shared with nobody, the AI does four things. It builds the schemas, tables, indexes, and permissions from the DDL. It generates data, hundreds of millions of rows if needed. It measures the current design and each option under the same conditions, going back to the build step for the next option. When it is done, it throws everything away. The conditions, numbers, and chosen option go into the GTR. People never build or touch the database. Shared development databases, staging, and production are never used this way">

The AI builds the database from the DDL, generates data (hundreds of millions of rows if needed), measures the current design and each option under the same conditions, and deletes the database when it's done. The conditions, the numbers, and the chosen option go into the GTR.

- When a table or index definition changes, the AI updates the ER diagram and the DDL as well.
- Performance is compared on generated data, at close to production volume. With too few rows, every option can look fast and the difference may not show.
- Only a local database that nobody else uses can be built and thrown away freely. Rebuilding a shared one, even for development, stops other people's work. Before it builds anything, and again before it deletes anything, the AI confirms that it is connected to the local database. If it can't confirm that, it does nothing.

## A single point of contact

| Role | What it does | Who directs it |
|---|---|---|
| Lead agent | Does the work, writes the GTR, decides which answers and findings to accept, makes the fixes, and operates the tools | The human, in chat |
| Reviewer agent | Returns opinions and findings when the lead agent consults it, cross-checks with it, or asks for a review. Never edits files | The lead agent |
| Human | Sets scope and direction, and approves | — |

- With several points of contact, a person has to direct each AI and reconcile their conflicting findings, and becomes the bottleneck. With one, all that is left for the person is direction and decisions.
- "One" means one per task. When several tasks run at once, each has its own lead agent, and the lead agents handle the coordination (see [Lead agents coordinate with each other](01-overview.md#lead-agents-coordinate-with-each-other)).
- Claude, GPT, or Gemini can be the lead agent; switch as the models change. The roles are fixed. Who fills them isn't.

## Common questions

| Question | Answer |
|---|---|
| Isn't it faster to fix a typo myself? | Only for that one typo. Ask the AI, and it also looks for the same typo elsewhere and leaves a record |
| What if the AI can't fix something? | Have it explain why in the GTR. Read that, then tell it in chat how to proceed. Don't fix it by hand |
| What if production is down and I can't wait for the AI? | Someone authorized to operate production may act first, on their own judgment, but only to stop the damage: roll back to the previous version, shut something down. They still don't edit code or configuration. They tell the lead agent right away what they did, and it goes into the GTR. The lead agent handles the root-cause investigation and the permanent fix |

---

[README](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [← 3. XPR](03-xpr.md) &nbsp;&nbsp;|&nbsp;&nbsp; [5. The harness →](05-rules.md)
