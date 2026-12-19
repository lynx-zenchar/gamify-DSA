# DSA Addiction

A local React + Vite study app for Python coding assessments. Start a notebook lesson, write and trace on paper, code in your own editor, then record the result. Study and review can pause. A timed set continues while closed. All results are self-reported.

## Run

Use Node 24 and npm. Run `npm ci` on a fresh checkout, then `npm run dev`. Open [DSA Addiction](http://localhost:8050). Development and preview listen on all IPv4 interfaces on port 8050. On another device on the same trusted network, open the Network URL printed by Vite. Export progress before switching devices or addresses.

`npm run build` creates the Vite site and a self-contained `dist/DSA Addiction.html`. External problem links need internet access. The standalone packager expects one JS and one CSS bundle.

## Progress

Settings lets you adjust dates and export or restore JSON. Export before moving between origins or renaming an offline file. A new file URL may have a separate storage area. Keep the old copy until you have checked your progress.

Restore also accepts the original JSON array from the old browser storage key. The first load on the original origin converts valid `ascent-v1` drill records to `ascent-v2` without deleting the original. Notebook coverage only counts completed lessons. Review intervals are 1, 3, 7, 14, and 30 days. Assisted attempts add retries at one and seven days. Study days and independent credit are tracked separately. A green scheduled result earns 50 XP once per item per local day.

## Content and verification

- `sections.json` contains the extracted lessons from pages 3–44 of DSA_Handwritten_Notebook_Guide.pdf. The code uses shared imports and node definitions from sections 02, 15, and 23. Some snippets illustrate operations.
- `prompts.js` adds closed-book challenges, related LeetCode paths and mock questions. `study.js` retains the original drills and legacy scoring helpers.
- `domain.js` handles local dates, scheduling, storage, and grading. `Session.jsx` and `main.jsx` render sessions and the dashboard.
- `npm test` runs the Node checks. `python verify.py` runs the trusted notebook code with 42 fixtures on Python 3.9+. Do not run this script on untrusted content.
- After building, `python browser_test.py` uses Python Playwright with installed Chrome in a temporary profile. It exercises the offline app. The browser test fixes the local study date to the first Monday of the default plan.


## Correcting a session

Back revisits the previous step. Reset step clears the current recall, reflection or timed answers. Revealed hints remain recorded, and going back after submitting a timed set keeps its clock stopped. Close or Escape saves your place. Cancel session discards the unfinished session after confirmation.

Use Undo completion on the summary or open Progress and choose Undo activity. Undoing a timed set removes both questions together. Later reviews of those items are recalculated. Original legacy records remain intact.

## Moving the schedule

Choose Edit dates beside a notebook week, or open Settings and select any of the eleven weeks. Every start is seven days after the previous one. Changing a date moves Week 1 and the rest of the plan together. The seventh day of each week is reserved for review. Clear Move target with the weeks before changing dates to keep a fixed deadline. Save dates applies the preview without moving past attempts or their review deadlines.
