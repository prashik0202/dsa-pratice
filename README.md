# DSA Practice (TypeScript)

96 commonly asked interview problems (mostly easy–medium), each with a ready-to-fill
`solution.ts`, a test file that checks your answer, and a tracker that records
**when** you solved each one.

## Setup

```bash
npm install
```

## Daily workflow

```bash
npm run plan              # the 3-week study plan with your progress
npm run next              # what should I do next? (follows the plan, then the rest)
                          #   npm run next easy  → only Easy ones

# open the file it prints, e.g. problems/01-arrays/001-.../solution.ts
npm run watch 1           # optional: re-runs the tests every time you save
npm run solve 1           # run the tests and record the result
npm run progress          # see the tracker   (npm run progress stack  → just one topic)
```

You can use a number (`1`, `001`) or part of the name (`npm run solve two-sum`).

- **All tests pass** → the problem is marked ✅ with the date and time, and added to the
  activity log in `PROGRESS.md`.
- **A test fails** → you get the input, the expected output and what you returned. It counts
  as an attempt (🟡). Untouched stubs aren't counted.
- Solving a problem again later (good for revision) updates "Last solved" but keeps "First solved".

`PROGRESS.md` is the full tracker table (open it in VS Code's Markdown preview, or on
GitHub). The raw data lives in `progress.json`. Both update automatically, so don't edit them by hand.

## 3-week study plan

`plan.json` holds a 3-week plan (48 problems): Week 1 covers Arrays, Strings and Hashing,
Week 2 covers Searching, Sorting and Stack, and Week 3 covers Linked List and Recursion.
`npm run plan` shows it week by week with ✅ and solve dates, and `PROGRESS.md` has the same view
at the top. `npm run next` picks the next unsolved plan problem first. Edit `plan.json`
(problem slugs = folder names without the number) to change the plan.

## What's inside each problem

```
problems/03-hashing/016-two-sum/
├── solution.ts        ← problem statement, examples, hint, and the function to fill in
└── solution.test.ts   ← test cases (you don't need to edit this)
```

Each statement has a LeetCode link. Once your local tests pass, submitting there
runs the full hidden test suite.

## Topics

| # | Topic | Problems | Easy | Medium |
|---|---|---|---|---|
| 001–008 | Arrays | 8 | 4 | 4 |
| 009–015 | Strings | 7 | 5 | 2 |
| 016–023 | Hashing (HashMap / HashSet) | 8 | 5 | 3 |
| 024–031 | Two Pointers | 8 | 4 | 4 |
| 032–040 | Sliding Window | 9 | 2 | 6 (+1 Hard) |
| 041–047 | Array Techniques (Prefix Sum, Kadane, Intervals) | 7 | 3 | 4 |
| 048–055 | Searching (Binary Search) | 8 | 3 | 5 |
| 056–061 | Sorting | 6 | 1 | 5 |
| 062–071 | Stack | 10 | 5 | 5 |
| 072–081 | Linked List | 10 | 7 | 3 |
| 082–088 | Recursion | 7 | 3 | 4 |
| 089–096 | Backtracking | 8 | 0 | 8 |

**Suggested path if you don't want to do everything:** do all the Easy problems first
(`npm run next easy`), then 2–3 Mediums per topic. Or just follow `npm run plan`.

## Notes

- **Linked lists:** `ListNode` is in `lib/list-node.ts` (same shape as LeetCode). The tests turn
  arrays into lists for you, so `[1,2,3]` means `1 → 2 → 3`.
- **Class problems** (Min Stack, Queue using Stacks, Range Sum Query): you implement the class.
  The tests call its methods in order, the way LeetCode does.
- **Any-order answers** (Subsets, 3Sum, Group Anagrams, …) are sorted before comparing, so the
  order of your output doesn't matter.
- `npm test` runs every problem at once. `npm run typecheck` type-checks everything.
