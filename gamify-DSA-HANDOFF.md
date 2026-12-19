# gamify-DSA | Implementation handoff

Snapshot 2026-12-14 · Ascent is the prototype name. The repository is gamify-DSA.

## Start here

Continue the existing React + Vite app. The next milestone is a complete notebook-driven study session with saved progress. Start with section 01 and a returning learner’s review, then populate and verify all 42 sections. Preserve the 12 existing practice drills. Do not start over or add a server just to store local progress.

**Evidence order** — latest user directions, current repository and saved data for actual behavior, notebook for curriculum, then proposals below. The user requested a highly engaging web app, React + Vite, FastAPI if necessary, and the D: repository. The guide is a previous planning deliverable. Dates, XP rules, feature ideas and architecture below are adjustable design choices unless explicitly identified as user constraints.

## Learner and purpose

The learner completed undergraduate Data Structures and Design and Analysis of Algorithms. They recognize many terms but lack confidence implementing them independently. Tries were specifically unfamiliar. Teach from first principles without assuming that recognizing a name demonstrates competence. They learn best by physically writing concepts, approaches and code. Paper is part of the workflow. Avoid requiring notebook uploads or duplicating handwritten notes in a form.

The immediate deadline is **March 2027 at the latest** for software engineering coding assessments. Prioritize independent Python implementation, choosing patterns on unfamiliar inputs, tracing, complexity, testing and speed. System design was part of the original discussion, but is outside this first release. The user wanted the repeat engagement of social apps. Optimize for returning to practice and measurable skill gains. Keep feedback immediate, goals finite and stopping points clear. Do not promise dopamine effects or mastery by a date.

## Inputs and environment

- Windows PowerShell. Intended repository — `D:\Documents_D\Github_Repos\gamify-DSA`. The initial session could only read that location. At handoff it contains all eight matching prototype files plus README.md, package-lock.json and node_modules. No further extraction is necessary there. Check status and permissions again before editing. Preserve newer changes and the lockfile. Do not globally disable Git ownership checks.
- Earlier build location — `C:\Users\matte\Documents\ChatGPT\DSA Addiction\gamify-DSA`. Prefer the actual repository if writable. If restricted, work in a separate writable copy and deliver a patch or archive, identifying what remains unapplied.
- [Notebook guide, 46 pages](https://chatgpt.com/library?file_id=libfile_f3b4a5287304819195d6a6f13c610b7a&account_id=personal) — pages 1–2 schedule and method, 3–44 lessons, 45–46 transfer and readiness. Section n is on page n + 2. If inaccessible, use the index below and label any original replacement content. Never claim exact transcription without verifying the guide.
- [Prototype source ZIP](https://chatgpt.com/library?file_id=libfile_78720d4c05488191a9f244dd7b00986b&account_id=personal) and [standalone HTML](https://chatgpt.com/library?file_id=libfile_ce44eeeca73c8191b8796bb131f693ce&account_id=personal) are fallback snapshots. The ZIP omits dependencies and lockfile. Attach the PDF and ZIP separately if the receiving model cannot access private links.
- Conversation trail — “LeetCode Vs System Design” established the deadline and handwriting method. “Recall LeetCode Conversation” established the gamified app, stack and repository. “Proceed with gamify-DSA app creation” produced the prototype. Keep communication professional, concise and emoji-free.

~~~powershell
Set-Location 'D:\Documents_D\Github_Repos\gamify-DSA'
git status --short
node --version
# If dependencies are missing, use npm ci with a valid lockfile, otherwise npm install.
npm test
npm run build
npm run dev
~~~

The earlier build used Node 24.14.1 and locally available packages because npm DNS failed. The production build and two Node tests passed in the build workspace. No browser verification or D: build was confirmed. Check the running UI before claiming completion.

## Current behavior and code map

| File | Responsibility |
| --- | --- |
| package.json, index.html | React 19, Vite 8, react-icons 5, plain JavaScript and JSX. Scripts for dev, test and build. |
| main.jsx | App state, local date polling, SVG summit, path/reviews/progress tabs, daily goal, level, weekly activity and modal. |
| study.js | 12 positional lesson tuples, local calendar-day number, record and stats functions. |
| style.css | Dark purple mountain theme, responsive layout. |
| inline.js | After Vite, inlines one JS and one CSS bundle into dist/Ascent.html. Assumes one of each. |
| test.js | Retry and duplicate credit, review intervals and streak rollover. |

Learner writes from memory, reveals an explanation, opens LeetCode, then self-reports independent success or need for practice. No code execution, automatic grading, handwriting recognition, account, API or cloud sync. Closing a dialog loses the current step. The header initials are static.

Local storage key `ascent-v1` contains an array of `{id, day, pass, rank, due}`. ID is the zero-based lesson index. Day and due are integer local civil dates represented by UTC midnight divided by 86,400,000. Pass earns 50 XP once per drill per day, including a successful retry. Later records that day are ignored after success. Failure resets rank to zero and is immediately due. Success raises rank to a maximum of five and schedules 1, 3, 7, 14 or 30 days out. The current UI allows early credit on later days even before due. Rank five keeps repeating at 30 days. Cleared means latest result passed. Level = 1 + floor(XP / 250). Streak counts consecutive passing days ending today or yesterday. The next suggestion is earliest due, then first unseen. Two passes fill the daily goal. These are prototype rules, not proof of mastery.

## Target learning experience

### Today and the physical notebook

Use the existing summit as the current action. Show the scheduled section, due reviews, remaining time estimate and date target. One click starts or resumes the exact step. Make the two daily objectives **recall and one lesson**, not two new lessons. Separate completion of the routine from independent mastery. A difficult day with honest mistakes still counts as study.

| Minutes | Action | Evidence |
| --- | --- | --- |
| 0–10 | Recall yesterday and one older item closed-book. On day one use a short diagnostic. | Mark each attempted or skipped. |
| 10–30 | Read and handwrite both concept paragraphs, invariant and recognition cues. | Confirm paper notes. |
| 30–50 | Handwrite canonical Python, make an original trace, hide the reference and type from memory in an editor. | Record whether the skeleton was reproduced. |
| 50–80 | Solve one related drill or external problem and run tests. | Record independent, hinted, solution viewed or incomplete. |
| 80–90 | Explain complexity and limitations, log one mistake or mark none, schedule review. | Show next review date and earned credit. |

Study mode permits reference material. Review mode hides explanations and code until an attempt. Mock mode hides pattern names, hints and solutions until submission or explicit exit. Show an accessible timer with a clear end state. Do not auto-submit to another website. Link out to LeetCode or HackerRank and label results self-reported.

**Stuck flow.** Trace for five minutes, then derive brute force for five. Offer a conceptual hint at 15 minutes without an approach. At 20 minutes without progress offer a worked solution, followed by closed-book reimplementation. Queue retries tomorrow and seven days after the assisted attempt. Never silently convert assisted work to independent success.

**Rubric.** Ask whether the learner can explain in two sentences, reproduce the skeleton, trace a small input, give complexity and a limitation, and adapt to a changed example. Red means the skeleton failed. Yellow means any other missing criterion or assistance. Green requires all criteria independently. Show text alongside color. Track first exposure, successful recalls and mock performance separately.

### Calendar and curriculum

The guide uses Python 3.9+ syntax. Shared imports and node definitions appear in 02, 15 and 23. Some examples are illustrations, not standalone programs. Preserve indentation and validate snippets with explicit fixtures. Prefer Python collections. Defer advanced balanced trees, segment trees, specialized string algorithms and advanced DP.

One numbered section Monday through Saturday for seven weeks, 90 minutes each. Sunday review only, with 20 minutes rewriting weak templates, 25 minutes mixed practice and 15 minutes planning. Begin short timed sets in week 3. Finish new material January 30 and consolidate January 31. Budget about 70 hours through January and 40 in February. Holidays may move. If behind, defer extensions before core lessons. Show missed work without automatically doubling the next day. Offer editable start and target dates. Preserve history when rescheduling and flag an infeasible pace.

| ID | Original date | Priority | Notebook section |
| --- | --- | --- | --- |
| 01 | 2026-12-14 | core | Complexity and invariants |
| 02 | 2026-12-15 | core | Arrays, strings and Python operations |
| 03 | 2026-12-16 | core | Hash tables: sets and frequency maps |
| 04 | 2026-12-17 | core | Linear scans and running state |
| 05 | 2026-12-18 | core | Hash complement lookup |
| 06 | 2026-12-19 | core | Hash grouping and consecutive runs |
| 07 | 2026-12-21 | core | Two pointers: opposite ends |
| 08 | 2026-12-22 | core | Two pointers: read/write and partition |
| 09 | 2026-12-23 | core | Fixed-size sliding window |
| 10 | 2026-12-24 | core | Variable-size sliding window |
| 11 | 2026-12-25 | core | Prefix sums and prefix complements |
| 12 | 2026-12-26 | core | Kadane's algorithm |
| 13 | 2026-12-28 | core | Binary search: exact and boundary |
| 14 | 2026-12-29 | core | Binary search on the answer |
| 15 | 2026-12-30 | core | Linked lists and dummy nodes |
| 16 | 2026-12-31 | core | Linked list reversal and merge |
| 17 | 2027-01-01 | core | Fast/slow and fixed-gap pointers |
| 18 | 2027-01-02 | core | Stacks and nested structures |
| 19 | 2027-01-04 | core | Monotonic stack |
| 20 | 2027-01-05 | core | Queues and monotonic deques |
| 21 | 2027-01-06 | core | Binary heaps and priority queues |
| 22 | 2027-01-07 | core | Recursion and call stack |
| 23 | 2027-01-08 | core | Binary trees: DFS traversal |
| 24 | 2027-01-09 | core | Tree aggregation and level-order BFS |
| 25 | 2027-01-11 | core | Binary search trees |
| 26 | 2027-01-12 | core | Tries (prefix trees) |
| 27 | 2027-01-13 | core | Graphs: representation, DFS, components |
| 28 | 2027-01-14 | core | Graph BFS and shortest unweighted path |
| 29 | 2027-01-15 | core | Grid traversal and flood fill |
| 30 | 2027-01-16 | core | Topological sort and cycle detection |
| 31 | 2027-01-18 | extension | Union-find (disjoint sets) |
| 32 | 2027-01-19 | extension | Dijkstra's shortest path |
| 33 | 2027-01-20 | core | Merge sort and divide-and-conquer |
| 34 | 2027-01-21 | core | Quicksort, partition and quickselect |
| 35 | 2027-01-22 | core | Intervals and greedy scheduling |
| 36 | 2027-01-23 | extension | Sweep line and concurrent events |
| 37 | 2027-01-25 | core | Backtracking: subsets and combinations |
| 38 | 2027-01-26 | core | Backtracking: permutations and constraints |
| 39 | 2027-01-27 | core | Dynamic programming: states and memoization |
| 40 | 2027-01-28 | core | Knapsack, subset sum and coin change |
| 41 | 2027-01-29 | core | Grid DP and subsequence DP |
| 42 | 2027-01-30 | extension | Bit manipulation |

**February plan.** Feb 1–7 mixed recognition and diagnostics, 8–14 timed work and weak topics, 15–21 simulations and review, 22–28 final readiness. Schedule two 60–90 minute timed sessions per week and review every error. For unfamiliar tasks capture input and objective, brute force, technique, correctness, example trace, complexity and boundary tests. Include duplicates, negatives, empty or singleton cases where allowed and disconnected graphs. Target unfamiliar easy problems in 10–15 minutes, standard mediums in 25–35, and several multi-question mocks. These are planning benchmarks. Adapt to actual employer formats.

## Proposed architecture

Keep a single local-first React application. Use React state or a reducer with pure domain functions and a thin persistence adapter. Keep content independent of progress. No additional framework is necessary.

| Boundary | Proposed modules | Rule |
| --- | --- | --- |
| Content | src/content/sections, drills, manifest | Static versioned data. Stable IDs, explicit prerequisite links, source page, title, priority, cues, invariant, explanation, Python, trace, prompt, hint, solution, complexity, pitfalls, test cases and practice URLs. |
| Domain | src/domain/calendar, scheduler, grading, rewards, selectors | Pure functions. Inject today and settings. Derive queues, rank, streak and XP from events. Never award points while rendering. |
| Storage | src/storage/local, migrations, backup | Validate versioned JSON, export/import, surface errors and avoid destructive fallback. |
| UI | src/features/today, session, path, reviews, mocks, progress, settings | Components display selectors and dispatch actions. Keep the summit, responsive cards and keyboard navigation. |
| Tests | tests/domain, fixtures, browser | Extend the test script to discover new tests. Test date boundaries, migration and actual user flows. |

Suggested persisted shape, with illustrative values only:

~~~json
{
  "schemaVersion": 2,
  "contentVersion": "notebook-1",
  "settings": {"startDate":"2026-12-14","targetDate":"2027-02-28","dailyMinutes":90,"sound":false},
  "activeSession": {"id":"s1","sectionId":"nb-01","mode":"learn","step":"trace","elapsedSeconds":1800},
  "attempts": [{
    "id":"a1","sessionId":"s0","sectionId":"nb-05","drillId":"two-sum",
    "localDate":"2026-12-18","finishedAt":"2026-12-18T20:00:00Z",
    "mode":"practice","assistance":"hint","grade":"yellow","durationSeconds":1200,
    "checks":{"explain":true,"skeleton":true,"trace":true,"complexity":false,"transfer":false},
    "mistake":"Looked up the complement after inserting the current value."
  }]
}
~~~

Persist a session checkpoint after each transition. On finish, write the attempt and clear the checkpoint together. Use a unique attempt ID and an idempotent completion action. Store calendar dates separately from timestamps. Compute day differences with civil dates across daylight saving changes. Re-evaluate at resume and midnight. Use a finite-state flow from recall through notes, trace, solve, reflection and summary. A refresh must not issue credit twice.

**Migration is the first dependency.** Never insert 42 lessons into the positional v1 array. Freeze this crosswalk. The destination indicates a related section, not completion of the full notebook lesson.

| v1 ID | Drill | Related section |
| --- | --- | --- |
| 0 | Two Sum | 05 |
| 1 | Valid Palindrome | 07 |
| 2 | Longest Substring Without Repeating Characters | 10 |
| 3 | Valid Parentheses | 18 |
| 4 | Binary Search | 13 |
| 5 | Reverse Linked List | 16 |
| 6 | Maximum Depth of Binary Tree | 24 |
| 7 | Kth Largest Element in an Array | 21 |
| 8 | Implement Trie | 26 |
| 9 | Number of Islands | 29 |
| 10 | Subsets | 37 |
| 11 | Climbing Stairs | 39 |

Read v2 first. If absent, validate v1, preserve the raw original, convert in order using deterministic legacy IDs and retain original due dates, rank, credit and pass history. Mark unobserved rubric fields unknown. Keep unmapped records for recovery. Verify totals after writing `ascent-v2`. Never overwrite a corrupt save with an empty one. Provide validated JSON export/import with preview and confirmation before replacement. Browser profiles, ports and standalone file URLs may have separate storage. Export before changing origins.

**Scheduling proposal.** Show overdue weak items first, then other due work, then the next scheduled section. Bound the daily recall block and leave overflow visible. A red or yellow result offers immediate practice and resets the independent interval to one day. Keep both assisted retry dates even if the next day succeeds, merging same-day duplicates. A green scheduled attempt advances the existing interval ladder. Early practice does not move due dates or award extra XP. Keep 50 XP for independent scheduled success, once per item per local day, and 250 XP per level. Keep historical XP intact. Label study streak and independent success separately. Sunday review and mocks count toward routine completion. Show section coverage, overdue count, independent success rate, time by difficulty and recurring error categories with sample sizes.

**Engagement backlog.** Earlier ideas drew on Duolingo, Anki, LeetCode and RPGs. Start with visible progress, quick feedback, a skill tree, milestone badges, a heatmap and weekly timed challenges framed as boss battles. Later consider optional streak freezes, adaptive difficulty, cosmetic bonuses, reduced-motion celebrations and opt-in sound. Avoid punitive resets, misleading urgency and rewards for repeated answer reveals. Provide an explicit finished-for-today state. These are proposals, not accepted scope.

**Backend decision.** Keep local storage and backups for the single-user release. Add FastAPI only for a concrete need such as cross-device sync. Suggested first contract — versioned endpoints for authenticated attempt batch upsert, changes since cursor and settings. Use SQLite for a personal instance, unique user and attempt IDs, server-side validation, transactional writes and retry-safe sync. Keep secrets out of Vite. Do not execute arbitrary Python in the API process. Automated grading and live platform integration are separate projects. No credentials are needed for the current flow.

## Delivery order and acceptance checks

1. **Baseline and recovery.** Run existing tests and build. Inspect desktop and mobile. Implement export, stable IDs and migration tests before replacing the data model. Verify a legacy streak, failure, retry, review and duplicate import.
2. **One complete session.** Implement 01 with the notebook open, then closed recall. For n = 16, demonstrate four halvings. Ask why an advancing inner pointer may still be linear. Require a fresh trace and a changed input. Refresh midway, resume, finish and verify exactly one event. Test a returning user with a due Two Sum drill.
3. **Curriculum.** Populate all 42 verified lessons. Test unique IDs, 38 core and four extensions, valid references, nonempty prompts and hidden answers. Validate Python indentation, imports and example outputs. Test Sunday, week 3, January 30–31, February transition and overdue plans.
4. **Practice and mocks.** Test assisted retries at +1 and +7, rank cap, early practice, midnight, daylight saving, repeated clicks, no due items, mock timeout and post-mock review. Show missed questions and their next actions.
5. **Polish and release.** Check keyboard focus, dialog escape, contrast, reduced motion, narrow screens and storage failures. Build and open dist/Ascent.html offline. If code splitting or external assets are introduced, replace the single-bundle assumption or explicitly document that standalone delivery changed. Report tests actually run, unresolved issues and exact working path.

The first useful delivery is a trustworthy daily session and recoverable history. A learner should be able to open the app, know exactly what to put on paper, practice without seeing the answer, and return tomorrow to the right review.

