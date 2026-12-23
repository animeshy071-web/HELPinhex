# HELPinhex — instructions for Claude Code

HELPinhex is a guide for tech beginners (India-first, free-tier, ordinary laptops): ask a goal, get tested step-by-step workflows that say what you should see and what to do when it breaks. Inspired by Bobby Singer — "the one you call when you're stuck."

The owner builds with Claude Code on weekdays and **studies the code on weekends**. He is a beginner programmer. Code must be easy for him to read and explain in an interview.

## Source of truth

- Full spec: `docs/PRD-TRD.md` (product, architecture, security, phases). Read the section for the current phase before starting work. Don't load the whole file unless needed.
- **Current phase: 0 — Own it & clean the repo** ← owner updates this line when a phase is done.
- Only build what belongs to the current phase. If a request belongs to a later phase, say so and ask.
- If the PRD and the code disagree, stop and point it out instead of guessing.

## Commands

```bash
cd site && npm install          # install
cd site && npm run build        # build (must pass before every commit)
cd site && npm run dev          # local dev server
node scrapers/run-all.mjs       # run scrapers (from repo root)
```
(Worker and tests commands get added here when they exist: `wrangler dev`, `npm test`.)

## Repo map

- `site/` Astro frontend · `site/src/lib/` logic (load, score, retrieve, openrouter-client)
- `content/` source-of-truth JSON · `content/generated/` scraper output
- `scrapers/` Node scrapers (run in GitHub Actions)
- `functions/` old Firebase chat function — to be replaced by `worker/` in Phase 6
- `docs/` PRD-TRD, BUILD-LOG, RUNBOOK, HOW-IT-WORKS (the owner writes it separately: never create or edit it, and no phase waits for it)

## How to work

1. **Small changes.** One feature per branch. Explain each change in plain language.
2. **Never claim something works without running it.** Run the build (and tests when they exist) and report the real result, including failures.
3. **Inspect before changing.** Don't rewrite working systems without a strong reason; say the reason first.
4. **Simple, readable code over clever code.** Short functions, clear names, a comment explaining *why* for anything non-obvious. No new dependency without saying why.
5. **End of every session:** append to `docs/BUILD-LOG.md`:
   - date, branch, what changed (files), tests/build run and results, what's left
   - **"Study this weekend"**: 2–4 bullets naming the files/functions the owner should understand, with one question each he should be able to answer
6. Ask before deleting files or folders, changing hosting/DNS/auth, or anything hard to undo.

## Git rules

- Claude does every Git step: pull, branch, commit, push, open the pull request, merge, delete the branch. Never ask the owner to type Git commands.
- Never push to `main`. Work on `feat/...`, `fix/...`, `content/...`, `docs/...`, `chore/...` branches; changes reach `main` only through a pull request.
- Never `git push --force`, never rewrite history, never `git reset --hard` without asking.
- Before every commit: run the build, `git status`, check no secrets / `.env` / `.dev.vars` / large files are staged.
- Commit after every working step with prefixes: `feat:` `fix:` `docs:` `content:` `chore:` `test:`.

## When to push and when to stop

- **Commit** after every small change that works. The build must pass first.
- **Push** to the working branch after every finished task and at the end of every session. Never push to `main`.
- **When a pull request is ready:** wait for the build check on GitHub.
  - It passes: Claude may squash and merge its own pull request with `gh`, delete the branch, pull `main`, and carry on with the next task.
  - It fails: fix it first. Never merge a pull request with a failing check.
- **Skip and write down** anything that deletes something the owner hasn't approved, costs money, or can't be undone.
- **At every "You write" task:** stop and only give hints.
- **At the end of a phase, stop:**
  1. Check each "Done when" item in the PRD and show proof for each one.
  2. List anything not finished.
  3. Update `docs/BUILD-LOG.md`.
  4. Ask the owner the questions he should be able to answer.
  5. Don't start the next phase until the owner says "start Phase X".

## Security rules

- **From Phase 1 on, anything touching sign-in, keys, the database or hosting needs the owner's OK before merging.** Open the pull request, explain it, and wait.
- Never read, print, or commit secrets. Secrets live in `wrangler secret`, GitHub Secrets, or gitignored `.dev.vars`.
- Never put API keys in frontend code. The browser may only see public values (Supabase anon key, Turnstile site key).
- Escape all scraped/external text. Treat every `set:html` as a risk; don't add new ones with untrusted data.
- Every Supabase table gets Row Level Security. The service-role key is used only in the Worker or Actions.
- No endpoint fetches a URL supplied by a user.
- Anything touching auth, keys, the database, or AI endpoints: explain the threat it guards against, and list the abuse test to run (spam without token, replay, oversized body, reading another user's rows).
- Follow PRD §B11 (security) for headers, rate limits, Turnstile, CORS.

## Content rules (trust is the product)

- Never invent guide facts: commands, versions, prices, button names, links, outputs.
- Anything AI-drafted is marked `"verified": false` until the owner tests it on a real machine and adds a verification record.
- Prices in ₹ with a date. Mark steps that need a credit card or big downloads.
- No affiliate links. Include "when not to use" for tools.

## Product rules

- **Frontend design comes last (Phase 9).** Until then, render new data plainly in the existing UI. Don't restyle, add animations, or redesign pages.
- Free tiers only (Cloudflare Workers, Workers AI, Vectorize, KV, Supabase, GitHub Actions). Respect limits in PRD §B2 (e.g., 10 ms CPU per Worker request → search runs in the browser).
- Bobby Singer tribute is **text-only** (e.g., 404: "Idjit, that page doesn't exist."). No show images, logos, or clips.

## Models

- Architecture, security, auth, database policies, algorithm design, unexplained bugs → strongest model (Opus), higher effort.
- Normal feature work → Sonnet. Bulk data entry/formatting → Haiku.
- If something comes out subtly wrong twice, switch up a model.
