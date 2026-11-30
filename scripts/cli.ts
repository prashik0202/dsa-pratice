/**
 * DSA practice CLI
 *
 *   npm run solve <id|slug>      run the tests for one problem; records the date when all pass
 *   npm run watch <id|slug>      re-run tests on every save (doesn't record progress)
 *   npm run progress [topic]     show the tracker (also rewrites PROGRESS.md)
 *   npm run plan                 show the 3-week study plan (plan.json) with progress
 *   npm run next [easy|medium|hard|all]  next unsolved problem (follows the plan first)
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CATALOG = path.join(ROOT, "problems", "catalog.json");
const PROGRESS = path.join(ROOT, "progress.json");
const PROGRESS_MD = path.join(ROOT, "PROGRESS.md");
const PLAN = path.join(ROOT, "plan.json");
const VITEST = path.join(ROOT, "node_modules", ".bin", "vitest");
const STUB_MARKER = 'throw new Error("Not implemented")';

type Problem = {
  id: string;
  slug: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  path: string;
  link: string | null;
};
type Entry = { attempts: number; lastAttemptAt?: string; firstSolvedAt?: string; lastSolvedAt?: string };
type LogItem = { id: string; at: string; passed: boolean };
type Progress = { problems: Record<string, Entry>; log: LogItem[] };
type Plan = { name: string; weeks: { title: string; sections: { title: string; problems: string[]; notes?: string[] }[] }[] };

// ---------- tiny helpers ----------
const color = (code: number) => (s: string | number) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const green = color(32), red = color(31), yellow = color(33), dim = color(2), bold = color(1), cyan = color(36);

const catalog: Problem[] = JSON.parse(fs.readFileSync(CATALOG, "utf8"));
const plan: Plan | null = fs.existsSync(PLAN) ? JSON.parse(fs.readFileSync(PLAN, "utf8")) : null;
const bySlug = (slug: string) => {
  const p = catalog.find((x) => x.slug === slug);
  if (!p) throw new Error(`plan.json mentions unknown problem "${slug}"`);
  return p;
};
/** Plan problems in order, then everything else in catalog order. */
function ordered(): Problem[] {
  const inPlan = plan ? plan.weeks.flatMap((w) => w.sections.flatMap((s) => s.problems.map(bySlug))) : [];
  return [...inPlan, ...catalog.filter((p) => !inPlan.includes(p))];
}
const diffTag = (d: string) => (d === "Easy" ? green("E") : d === "Medium" ? yellow("M") : red("H"));

function loadProgress(): Progress {
  if (!fs.existsSync(PROGRESS)) return { problems: {}, log: [] };
  return JSON.parse(fs.readFileSync(PROGRESS, "utf8"));
}
function saveProgress(p: Progress) {
  fs.writeFileSync(PROGRESS, JSON.stringify(p, null, 2) + "\n");
}

const pad2 = (n: number) => String(n).padStart(2, "0");
function day(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function stamp(iso: string) {
  const d = new Date(iso);
  return `${day(iso)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function daysAgo(iso: string) {
  const ms = new Date(day(new Date().toISOString())).getTime() - new Date(day(iso)).getTime();
  const n = Math.round(ms / 86_400_000);
  return n === 0 ? "today" : n === 1 ? "yesterday" : `${n} days ago`;
}
function bar(done: number, total: number, width = 20) {
  const filled = total ? Math.round((done / total) * width) : 0;
  return "█".repeat(filled) + "░".repeat(width - filled);
}

function find(query: string | undefined): Problem {
  if (!query) {
    console.error(red("Give a problem number or name, e.g.  npm run solve 16   or   npm run solve two-sum"));
    process.exit(1);
  }
  const q = query.toLowerCase().replace(/^0+(?=\d)/, "");
  if (/^\d+$/.test(q)) {
    const p = catalog.find((x) => Number(x.id) === Number(q));
    if (p) return p;
  } else {
    const exact = catalog.find((x) => x.slug === q);
    if (exact) return exact;
    const matches = catalog.filter((x) => x.slug.includes(q) || x.title.toLowerCase().includes(q));
    if (matches.length === 1) return matches[0];
    if (matches.length > 1) {
      console.error(yellow(`"${query}" matches several problems — use the number:`));
      for (const m of matches) console.error(`  ${m.id}  ${m.title}`);
      process.exit(1);
    }
  }
  console.error(red(`No problem matches "${query}". Run  npm run progress  to see the list.`));
  process.exit(1);
}

function statusOf(e: Entry | undefined) {
  if (e?.firstSolvedAt) return "solved";
  if (e && e.attempts > 0) return "attempted";
  return "todo";
}
const icon = { solved: "✅", attempted: "🟡", todo: "⬜" } as const;

function streak(log: LogItem[]): number {
  const days = new Set(log.filter((l) => l.passed).map((l) => day(l.at)));
  const d = new Date();
  if (!days.has(day(d.toISOString()))) d.setDate(d.getDate() - 1); // streak still alive if you solved yesterday
  let n = 0;
  while (days.has(day(d.toISOString()))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function topics(): string[] {
  return [...new Set(catalog.map((p) => p.topic))];
}

// ---------- commands ----------
function solve(query: string | undefined) {
  const p = find(query);
  console.log(bold(`\n▶ ${p.id} · ${p.title} (${p.difficulty})`) + dim(`  ${p.path}/solution.ts\n`));

  const run = spawnSync(VITEST, ["run", p.path], { cwd: ROOT, stdio: "inherit" });
  const passed = run.status === 0;
  const source = fs.readFileSync(path.join(ROOT, p.path, "solution.ts"), "utf8");
  const untouched = !passed && source.includes(STUB_MARKER);

  const progress = loadProgress();
  const now = new Date().toISOString();

  if (untouched) {
    console.log(yellow(`\nℹ  solution.ts still has a "Not implemented" stub — not counted as an attempt.`));
    console.log(dim(`   Open ${p.path}/solution.ts and write your solution.\n`));
    return;
  }

  const e: Entry = (progress.problems[p.id] ??= { attempts: 0 });
  e.attempts++;
  e.lastAttemptAt = now;
  progress.log.push({ id: p.id, at: now, passed });

  if (passed) {
    const firstTime = !e.firstSolvedAt;
    e.firstSolvedAt ??= now;
    e.lastSolvedAt = now;
    saveProgress(progress);
    writeMarkdown(progress);
    const solved = Object.values(progress.problems).filter((x) => x.firstSolvedAt).length;
    console.log(
      green(bold(`\n✅ Solved ${p.id} · ${p.title}`)) +
        (firstTime ? green(` — first time, after ${e.attempts} attempt${e.attempts > 1 ? "s" : ""}!`) : dim(` — again (first solved ${stamp(e.firstSolvedAt)})`)),
    );
    console.log(`   ${solved}/${catalog.length} solved · 🔥 streak ${streak(progress.log)} day(s)`);
    if (p.link) console.log(dim(`   Want to double-check? Submit it on LeetCode: ${p.link}`));
    const nxt = nextUnsolved(progress);
    if (nxt) console.log(dim(`   Next up: npm run solve ${Number(nxt.id)}   (${nxt.title}, ${nxt.difficulty})`));
    console.log();
  } else {
    saveProgress(progress);
    writeMarkdown(progress);
    console.log(red(bold(`\n❌ Not yet — attempt #${e.attempts}.`)) + " Read the failing case above, fix, and run again.");
    console.log(dim(`   Tip: npm run watch ${Number(p.id)}  re-runs the tests every time you save.\n`));
  }
}

function watch(query: string | undefined) {
  const p = find(query);
  console.log(bold(`\n👀 Watching ${p.id} · ${p.title}`) + dim("  (press q to quit; run `npm run solve` to record progress)\n"));
  spawnSync(VITEST, [p.path], { cwd: ROOT, stdio: "inherit" });
}

function nextUnsolved(progress: Progress, difficulty?: string): Problem | undefined {
  const pool = ordered().filter((p) => !progress.problems[p.id]?.firstSolvedAt && (!difficulty || p.difficulty.toLowerCase() === difficulty));
  // prefer something you've already started
  return pool.find((p) => statusOf(progress.problems[p.id]) === "attempted") ?? pool[0];
}

function next(arg: string | undefined) {
  const progress = loadProgress();
  const d = arg?.toLowerCase();
  const p = nextUnsolved(progress, d === "all" ? undefined : d);
  if (!p) return console.log(green("🎉 Nothing left to solve here. Amazing work!"));
  const sec = plan?.weeks.flatMap((w) => w.sections.map((s) => ({ w, s }))).find(({ s }) => s.problems.includes(p.slug));
  console.log(`\nNext: ${bold(`${p.id} · ${p.title}`)} (${p.difficulty}, ${p.topic})`);
  if (sec) console.log(dim(`  Plan:  ${sec.w.title.split(":")[0]} → ${sec.s.title}`));
  console.log(`  Code:  ${p.path}/solution.ts`);
  console.log(`  Test:  npm run solve ${Number(p.id)}`);
  if (p.link) console.log(dim(`  Link:  ${p.link}`));
  console.log();
}

function showProgress(filter: string | undefined) {
  const progress = loadProgress();
  writeMarkdown(progress);
  const solvedAll = catalog.filter((p) => progress.problems[p.id]?.firstSolvedAt);
  const byDiff = (d: string) => `${solvedAll.filter((p) => p.difficulty === d).length}/${catalog.filter((p) => p.difficulty === d).length}`;

  console.log(bold(`\n📊 DSA Progress  ${solvedAll.length}/${catalog.length} solved`) + `   Easy ${byDiff("Easy")} · Medium ${byDiff("Medium")} · Hard ${byDiff("Hard")} · 🔥 streak ${streak(progress.log)} day(s)\n`);

  for (const t of topics()) {
    if (filter && !t.toLowerCase().includes(filter.toLowerCase())) continue;
    const list = catalog.filter((p) => p.topic === t);
    const done = list.filter((p) => progress.problems[p.id]?.firstSolvedAt).length;
    console.log(`${bold(t.padEnd(52))} ${done === list.length ? green(bar(done, list.length)) : cyan(bar(done, list.length))} ${done}/${list.length}`);
    for (const p of list) {
      const e = progress.problems[p.id];
      const s = statusOf(e);
      const when =
        s === "solved" ? green(`solved ${stamp(e!.firstSolvedAt!)}`) + dim(` (${daysAgo(e!.lastSolvedAt!)})`) :
        s === "attempted" ? yellow(`${e!.attempts} attempt(s), last ${daysAgo(e!.lastAttemptAt!)}`) : "";
      const diff = diffTag(p.difficulty);
      console.log(`  ${icon[s]} ${dim(p.id)} ${diff} ${p.title.padEnd(56).slice(0, 56)} ${when}`);
    }
    console.log();
  }
  console.log(dim(`Full table with links: PROGRESS.md\n`));
}

function showPlan() {
  if (!plan) return console.log(red("No plan.json found."));
  const progress = loadProgress();
  writeMarkdown(progress);
  const all = plan.weeks.flatMap((w) => w.sections.flatMap((s) => s.problems));
  const doneAll = all.filter((slug) => progress.problems[bySlug(slug).id]?.firstSolvedAt).length;
  console.log(bold(`\n🗓  ${plan.name}  ${doneAll}/${all.length} done`) + `   🔥 streak ${streak(progress.log)} day(s)\n`);
  for (const w of plan.weeks) {
    const ps = w.sections.flatMap((s) => s.problems.map(bySlug));
    const done = ps.filter((p) => progress.problems[p.id]?.firstSolvedAt).length;
    console.log(`${bold(cyan(w.title))}  ${done === ps.length ? green(bar(done, ps.length)) : cyan(bar(done, ps.length))} ${done}/${ps.length}`);
    for (const s of w.sections) {
      console.log(`  ${bold(s.title)}`);
      for (const p of s.problems.map(bySlug)) {
        const e = progress.problems[p.id];
        const st = statusOf(e);
        const when =
          st === "solved" ? green(`solved ${stamp(e!.firstSolvedAt!)}`) :
          st === "attempted" ? yellow(`${e!.attempts} attempt(s)`) : "";
        console.log(`    ${icon[st]} ${dim(p.id)} ${diffTag(p.difficulty)} ${p.title.padEnd(52).slice(0, 52)} ${when}`);
      }
      for (const n of s.notes ?? []) console.log(dim(`    📝 ${n}`));
    }
    console.log();
  }
  const nxt = nextUnsolved(progress);
  if (nxt) console.log(`Next up: ${bold(`npm run solve ${Number(nxt.id)}`)}  (${nxt.title})\n`);
}

function writeMarkdown(progress: Progress) {
  const solved = catalog.filter((p) => progress.problems[p.id]?.firstSolvedAt);
  const count = (d: string, arr: Problem[]) => arr.filter((p) => p.difficulty === d).length;
  const lines: string[] = [];
  lines.push("# DSA Progress", "", "_Auto-generated by `npm run solve` / `npm run progress` — don't edit by hand._", "");
  lines.push(
    `**${solved.length} / ${catalog.length} solved** · Easy ${count("Easy", solved)}/${count("Easy", catalog)} · Medium ${count("Medium", solved)}/${count("Medium", catalog)} · Hard ${count("Hard", solved)}/${count("Hard", catalog)} · 🔥 Streak: ${streak(progress.log)} day(s)`,
    "",
    "| Topic | Solved | Progress |",
    "|---|---|---|",
  );
  for (const t of topics()) {
    const list = catalog.filter((p) => p.topic === t);
    const done = list.filter((p) => progress.problems[p.id]?.firstSolvedAt).length;
    lines.push(`| ${t} | ${done}/${list.length} | \`${bar(done, list.length, 10)}\` |`);
  }
  if (plan) {
    lines.push("", `## ${plan.name}`, "");
    for (const w of plan.weeks) {
      const all = w.sections.flatMap((s) => s.problems.map(bySlug));
      const done = all.filter((p) => progress.problems[p.id]?.firstSolvedAt).length;
      lines.push(`### ${w.title} — ${done}/${all.length}`, "");
      for (const s of w.sections) {
        lines.push(`**${s.title}**`, "");
        for (const p of s.problems.map(bySlug)) {
          const e = progress.problems[p.id];
          lines.push(`- ${icon[statusOf(e)]} ${p.id} [${p.title}](${p.path}/solution.ts) · ${p.difficulty}${e?.firstSolvedAt ? ` · solved ${stamp(e.firstSolvedAt)}` : ""}`);
        }
        for (const n of s.notes ?? []) lines.push(`- 📝 _${n}_`);
        lines.push("");
      }
    }
    lines.push("## All problems by topic");
  }
  for (const t of topics()) {
    lines.push("", `## ${t}`, "", "| # | Problem | Level | Status | First solved | Last solved | Attempts |", "|---|---|---|---|---|---|---|");
    for (const p of catalog.filter((x) => x.topic === t)) {
      const e = progress.problems[p.id];
      const link = p.link ? ` · [LeetCode](${p.link})` : "";
      lines.push(
        `| ${p.id} | [${p.title}](${p.path}/solution.ts)${link} | ${p.difficulty} | ${icon[statusOf(e)]} | ${e?.firstSolvedAt ? stamp(e.firstSolvedAt) : ""} | ${e?.lastSolvedAt ? stamp(e.lastSolvedAt) : ""} | ${e?.attempts ?? ""} |`,
      );
    }
  }
  // activity: what was solved each day (first solves and re-solves)
  const byDay = new Map<string, Set<string>>();
  for (const l of progress.log) if (l.passed) (byDay.get(day(l.at)) ?? byDay.set(day(l.at), new Set()).get(day(l.at))!).add(l.id);
  if (byDay.size) {
    lines.push("", "## Activity", "", "| Date | Count | Problems |", "|---|---|---|");
    for (const [d, ids] of [...byDay.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1))) {
      const names = [...ids].map((id) => `${id} ${catalog.find((p) => p.id === id)?.title ?? ""}`);
      lines.push(`| ${d} | ${ids.size} | ${names.join(", ")} |`);
    }
  }
  fs.writeFileSync(PROGRESS_MD, lines.join("\n") + "\n");
}

// ---------- main ----------
const [cmd, arg] = process.argv.slice(2);
switch (cmd) {
  case "solve": solve(arg); break;
  case "watch": watch(arg); break;
  case "progress": showProgress(arg); break;
  case "next": next(arg); break;
  case "plan": showPlan(); break;
  default:
    console.log("Commands: solve <id|slug> · watch <id|slug> · progress [topic] · plan · next [easy|medium|hard|all]");
}
