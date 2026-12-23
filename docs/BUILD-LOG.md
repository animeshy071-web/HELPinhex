# Build log

One entry per work session: what changed, what was run, what's left, and what to study.

## 2026-12-18 — Setup before Phase 0

**Branch:** `claude/gracious-franklin-6hbn8h`

**What changed**
- `docs/PRD-TRD.md`: added the plan (PRD + TRD), then replaced it with the updated version (security hardening, working rhythm, git workflow).
- `AGENTS.md`: first draft of the rules for AI tools. It now repeats `CLAUDE.md` (see "What's left").
- `CLAUDE.md`: the owner's instructions for Claude Code. Replaced the first draft, which only pointed to `AGENTS.md`.
- `.claude/settings.json`: Claude Code permissions (deny / ask lists) and a Stop hook that runs the build when files changed.
- `docs/BUILD-LOG.md`: this log.

**What was run, and the results**
- `npm ci` and `npm run build` in `site/` (Node 22.23.5): passed, 51 pages built. Run again before every commit: passed every time.
- PRD, `CLAUDE.md` and `settings.json` copies checked byte for byte against the uploaded files: identical.
- The Stop hook command, run by hand: clean tree → exit 0, no build. Changed files → build ran, exit 0. Failing build (simulated with a missing npm script) → exit 2.
- Permission rules in `.claude/settings.json`: not tested.
- `npm audit`: 10 known vulnerabilities (2 critical: astro, vite; 3 high: sharp, zod, zod-to-ts). Not fixed yet. Most fixes need Astro 5 → 7.

**Notes**
- Commits `6bad40d` and `c1e38a0` have garbled titles (a shell quoting mistake). Their contents are correct. History was not rewritten, because the rules forbid it. Use "Squash and merge" for a clean history on `main`.
- This cloud session has to use the branch `claude/gracious-franklin-6hbn8h`, so it doesn't follow the `feat/...` naming.
- Every build rewrites two tracked files, `site/public/knowledge.json` and `functions/knowledge.json`. They were put back after each build. Phase 0 stops tracking them.

**What's left**
- Owner: turn on 2FA on GitHub, create a Cloudflare account, claim the `.me` domain (Student Pack), run the build on your laptop.
- Merge this branch into `main` with a pull request.
- Decide what happens to `AGENTS.md`, since `CLAUDE.md` now covers it.
- Optional: make the Stop hook check `stop_hook_active`, so a build Claude can't fix doesn't keep sending it back to work.
- Phase 0 tasks (PRD Part C).

**Study this weekend**
- `.claude/settings.json`, the Stop hook: what happens when Claude ends a turn with uncommitted changes and the build fails?
- `.claude/settings.json`, `deny` vs `ask`: what's the difference, and why is every `git push` on the ask list?
- `site/package.json` (`prebuild`) and `scrapers/knowledge-pack.mjs`: why does every build change `site/public/knowledge.json`?
- `CLAUDE.md`, "How to work" rule 6: which actions must Claude ask you about before doing them?

## 2026-12-23 — Moved to the laptop, setup ready to merge

**Branch:** `claude/gracious-franklin-6hbn8h`

**What changed**
- `CLAUDE.md`: new section "When to push and when to stop".
- `docs/BUILD-LOG.md`: this entry.

**What was run, and the results**
- `npm ci` and `npm run build` in `site/` on the owner's laptop (Windows 11, Node 24.20.0): passed, 51 pages built.
- `npm audit` (run in the cloud session): 14 known vulnerabilities, 2 critical. Not fixed yet.

**Decisions by the owner**
- Phase 0 deletes `.agents/`, `skills-lock.json` and `AGENTS.md` (it repeats `CLAUDE.md`).
- The scraper workflow gets only a manual "run" button for now. The daily timer comes in Phase 3.
- The name is spelled **HELPinhex** everywhere.

**What's left**
- Owner: merge the setup pull request with "Squash and merge", then delete the branch.
- Owner: 2FA on GitHub, Cloudflare account, `.me` domain.
- Then the Phase 0 cleanup starts, on a new branch.

**Study this weekend**
- `CLAUDE.md`, "When to push and when to stop": what must happen before Phase 1 is allowed to start?
- `workflows/freshness.yml`: why does GitHub not run this file where it is now?

## 2026-12-23 — Phase 0, cleanup 1: unused and generated files

**Branch:** `chore/clean-repo`

**What changed**
- Deleted `.agents/`, `skills-lock.json` and `AGENTS.md`: 45 files, about 36,400 lines. Nothing in the project used them.
- `.gitignore`: now ignores `site/public/knowledge.json` and `functions/knowledge.json`, and Git no longer tracks them.

**What was run, and the results**
- `npm run build` before each commit: passed, 51 pages.
- Fresh-clone test: deleted both `knowledge.json` files, then built. The build recreated both (212 entries), and `git status` no longer lists them.

**What's left in Phase 0**
- `ci.yml` and the scraper workflow (manual button only).
- README: only true claims, and the name HELPinhex everywhere.
- Dependabot and branch protection on `main`.
- Owner: Bobby 404 page, `docs/HOW-IT-WORKS.md`.

**Study this weekend**
- `scrapers/knowledge-pack.mjs`: which files go in, and what comes out?
- `.gitignore`: why did adding the two files there not stop Git from tracking them by itself?

## 2026-12-23 — Phase 0, cleanup 2: automation

**Branch:** `chore/automation`

**What changed**
- `.github/workflows/ci.yml` (new): installs and builds the site on every push and pull request.
- `.github/workflows/scrapers.yml`: moved from `workflows/freshness.yml`. Timer removed, manual button only. Results go to a `content/scraped-…` branch, never to `main`.
- `.gitignore`: now ignores `.dev.vars` (Cloudflare's local secrets file).
- `docs/DEPLOY.md`, `scrapers/README.md`, `scrapers/run-all.mjs`: describe the manual button instead of the 6-hour timer.

**What was run, and the results**
- `npm run build` before each commit: passed, 51 pages.
- CI on GitHub: passed, 51 pages.
- The scraper workflow's commands, run by hand in a throwaway copy: data landed on a new branch, `main` untouched, a run with no changes exits cleanly.
- Not tested: the real "Run workflow" button. It only appears once the file is on `main`.

**Problems found, not fixed yet**
- All 7 scrapers overwrite old data with an empty list when they find nothing. Hugging Face and MLH events find 0 items today. Phase 3.
- `site/src/pages/chat.astro` says the data is "scraped every 6 hours". That isn't true. Next pull request.
- `npm audit` isn't in CI yet, because it would fail until Astro is upgraded.

**What's left in Phase 0**
- README and site claims, and the name HELPinhex everywhere.
- Dependabot and branch protection on `main`.
- Owner: Bobby 404 page, `docs/HOW-IT-WORKS.md`.

**Study this weekend**
- `.github/workflows/ci.yml`: why does this job get only `contents: read`?
- `.github/workflows/scrapers.yml`: why does it push to a new branch instead of `main`?

## 2026-12-23 — Phase 0, cleanup 3: honest claims

**Branch:** `docs/honest-claims`

**What changed**
- The name is spelled HELPinhex everywhere (78 lines in 55 files). Nothing else changed in that commit.
- Site text: removed claims that the scrapers run every 6 hours, daily or hourly, that prices are "live", and that scraped items are "verified". The Ask box no longer stamps workflows "verified" with the current year.
- `README.md`: rewritten as "works today", "doesn't work yet" and "planned".

**What was run, and the results**
- `npm run build` before each commit: passed, 51 pages.
- The built site, used in Microsoft Edge by a script: Ask, Ctrl K search, jargon hover, laptop checker, path progress after a reload, My Kit, offline page, 404 page and all internal links work.
- Not tested: Chat with HEX, Ask HEX+ and the playground (they need an OpenRouter key), and the scraper button on GitHub.

**Problems found, not fixed yet**
- Cost calculator: 7 of its 30 paid models show a negative cost. OpenRouter sends `-1` for "price varies", and `scrapers/openrouter.mjs` treats it as a real price.
- "Verified" labels: tool, model and guide pages, the 21 workflows and the prompts say "verified" or "tested", but there are no records of who tested them. The owner must decide.

**What's left in Phase 0**
- Dependabot and branch protection on `main`.
- Owner: Bobby 404 page, `docs/HOW-IT-WORKS.md`.

**Study this weekend**
- `scrapers/openrouter.mjs`, `toPerM`: what goes in, what comes out, and what does it do with `-1`?
- `site/src/components/AskBox.astro`: what does it show when no workflow matches?

## 2026-12-23 — Phase 0 cleanup finished

**In simple words: what changed, and why**
- **Deleted about 36,400 lines nobody used** (`.agents/`, `skills-lock.json`, `AGENTS.md`), so the repo only holds things you need to understand.
- **GitHub now builds the site on every push and pull request**, so a broken change is caught before it reaches `main`.
- **`main` is locked:** changes only come in through pull requests, the build check must pass, and nobody can force-push. No approvals are needed.
- **The scrapers have a button on GitHub.** The new data goes to its own branch first, because a scraper that finds nothing can wipe the old data.
- **The site and README stopped claiming things that aren't true**, like "scraped every 6 hours". Trust is the product.
- **The name is HELPinhex everywhere.**
- **Fixed the cost calculator.** OpenRouter sends `-1` when a price varies, and the site showed that as $-24000 a day.
- **Turned on Dependabot**, which warns about security problems in the packages we use. Secret scanning and push protection were already on.

**What was run, and the results**
- The build passed on GitHub for every merged pull request.
- The scraper button was run for real: it finished without errors, and `main` was not touched.
- The site was used in Microsoft Edge with the new data: no negative prices, no page errors.
- Not tested: Chat with HEX, Ask HEX+ and the playground. They need an OpenRouter key.

**Phase 0 "Done when" check**
- CI is green: **yes**.
- README has no claim we can't show: **yes**.
- You can explain the four pieces out loud: **not yet**, this one is yours.

**Skipped and written down**
- Pull request #5 (new merge rules, and no question before each push) is still open. Claude Code's auto mode blocked Claude from merging it, because it loosens Claude's own limits.
- Five Dependabot pull requests (#6, #8, #9, #10, #11). Three of them jump from Astro 5 to 7, a big upgrade that needs its own careful test before the site goes public.
- "Verified" and "tested" labels on the tools, models, guides, workflows and prompts. There is no record of who checked them.
- All 7 scrapers can still overwrite good data with an empty list, and Hugging Face and MLH events find nothing. Phase 3.

**What's left in Phase 0**
- Owner: the Bobby 404 page and `docs/HOW-IT-WORKS.md`.

**4 study questions**
1. `site/src/lib/load.ts`: what happens to the site if a file in `content/` has a mistake in it?
2. `scrapers/github.mjs`: what does it save if GitHub refuses one of its searches?
3. `site/src/lib/score.ts` and `retrieve.ts`: why does a question with the word "latest" give different results?
4. `functions/index.js` and `site/src/lib/openrouter-client.ts`: where is the OpenRouter key kept in each one, and which is safer for visitors?

## 2026-12-23 — Labels removed, Astro 5 to 7

**What changed, and why**
- **"Verified" and "tested" labels are gone** (#15), because nobody has tested that content yet. Tools and models now say `"verified": false`.
- **New rule in `CLAUDE.md`** (#16): from Phase 1 on, anything touching sign-in, keys, the database or hosting needs the owner's OK before merging.
- **Astro went from 5.18.2 to 7.5.3** (#17), which brings the security fixes for astro, vite, esbuild and sharp. `compressHTML: true` was added in `site/astro.config.mjs`, because Astro 7 removes the space between some words by default.

**What was run, and the results**
- `npm run build`: passed, 51 pages. The check on GitHub passed too.
- The Astro 5 and Astro 7 builds were compared in Microsoft Edge: same text on all 51 pages, same results for every feature tried, no errors, and identical screenshots of the main pages.
- Not tested: real AI answers in Chat with HEX, Ask HEX+ and the playground. They need an OpenRouter key.

**Found, not fixed**
- Security alerts went from 31 to 9 (2 high, 7 medium). All 9 come from `svgo`, a package Astro uses. Its newest version still needs the old packages, so we wait for an update.
- On a phone-sized screen, `/ask/` and `/chat/` scroll sideways. They did before the upgrade too. Design is Phase 9.

**What's left in Phase 0**
- Owner: the Bobby 404 page and `docs/HOW-IT-WORKS.md`, and merging pull request #5, which is still open.

**Study this weekend**
- `site/astro.config.mjs`: what would visitors see if `compressHTML: true` was removed?
- `site/package.json` and `site/package-lock.json`: why do we need both?

## 2026-12-23 — Bobby 404 page, plan changes, Phase 0 check

**What changed, and why**
- **The Bobby 404 page is written** (#19): "Idjit, that page doesn't exist.", with links to the home page and Ask. Text only, same design. The owner decided that Claude writes it.
- **`docs/HOW-IT-WORKS.md` isn't needed to finish a phase.** The owner writes it separately. `CLAUDE.md` and the PRD now say so.
- **Claude may merge its own pull requests** once the build check passes. The owner merged that rule (#5).
- **README:** you need Node.js 22.23.4 or newer, because Astro 7 does.

**What was run, and the results**
- `npm run build`: passed, 51 pages.
- In Microsoft Edge: a missing page returns 404 with the new text, both links work, and it fits a phone screen. Visited pages still open with the server stopped and the network off.

**Phase 0 "Done when" check**
- CI is green: **yes**. The build check passes on `main`.
- README has no claim we can't show: **yes**. Every feature listed as working was used in Edge on 23 Dec, and the counts match the files in `content/`.
- Explaining the four pieces out loud: **not done, and no longer needed**. The owner took it out of the Phase 0 check, and the PRD now says so.

**Phase 0 is done.** Phase 1 starts when the owner says "start Phase 1". The 4 study questions in the entry "Phase 0 cleanup finished" are still good practice.

**Study this weekend**
- `site/src/pages/404.astro`: when does a visitor see this page, and what does `Base` add around it?
- `.github/workflows/ci.yml`: what stops a broken change from reaching `main`?
