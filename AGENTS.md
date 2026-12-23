# Rules for AI coding tools (HELPinhex)

Every AI tool working in this repo follows these rules, in every session.

## 1. Read the plan first

- The plan is [`docs/PRD-TRD.md`](docs/PRD-TRD.md): what we build, how it works, and the build phases.
- At the start of each session, read its **ground rules** (top of the file) and the **current phase** in Part C before changing anything.
- If a request goes against the plan, say so and ask before doing it.

**Current phase:** Phase 0 — Own it & clean the repo. *(Update this line when a phase is done.)*

## 2. Keep changes small

- One task per change and per commit. Don't bundle unrelated fixes.
- Don't refactor, rename, or restyle code the task doesn't need.

## 3. Explain each change

After every change, say in plain words:

- **Files changed**, and why.
- **What you ran**: the commands or tests, and their real result.
- **What's left**: anything not done, skipped, or not tested.

## 4. Never claim something works without running it

- Run it (build, test, script) before saying it works, and say what you ran.
- If you couldn't run it, write "not tested". Don't guess.
- The README lists only what is live and tested. Everything else is marked "planned".

## 5. The owner writes some parts

Tasks marked **"You write"** in the plan belong to the owner: the Bobby 404 page, `docs/HOW-IT-WORKS.md`, the content validator in `load.ts`, the link checker, BM25 search, the ML notebooks, and the hidden easter egg. For these, explain and give hints only. Never write the solution.

## 6. Git (from the plan's "Git workflow")

- Never commit secrets, `.env`, or `.dev.vars`. Check `git status` before every commit.
- Never `git push --force`, never push directly to `main`, never rewrite history.
- Run the build (and tests, once they exist) before every commit, and report the result honestly.
- One feature per branch. Small commits with clear messages.
- Commit prefixes: `feat:` new feature · `fix:` bug fix · `docs:` documentation · `content:` guide/data change · `chore:` cleanup/config · `test:` tests.

## Other rules from the plan

- **Design comes last (Phase 9).** Until then the current Astro UI stays as a working shell. Build features as data + API first.
- **Free first.** Ask before adding anything that costs money or needs a card.
- **No secrets in the repo.** Keys go in `wrangler secret`, GitHub Secrets, or a gitignored `.dev.vars`.

## Commands

Run from `site/` (tested with Node 22):

```bash
npm ci          # install the exact versions in package-lock.json
npm run build   # build the static site into site/dist
npm run dev     # local dev server at http://localhost:4321
```

The build also rewrites `site/public/knowledge.json` and `functions/knowledge.json`. Don't commit those changes (Phase 0 stops tracking them).
