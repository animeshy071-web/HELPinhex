# HELPinhex

**A guide for tech beginners: say what you want to do, and get the steps in order.** Free-first, made for ordinary laptops, India-first.

> **Status: in development. There is no public site yet.** It runs on your own computer (see below). The plan is in [docs/PRD-TRD.md](./docs/PRD-TRD.md); we are in Phase 0, cleaning up.

## What works today

Checked on 23 Dec 2026 by building the site and using it in Microsoft Edge on Windows 11.

- **Ask:** type a goal and get a matching workflow with its tools, costs and times (21 workflows). If nothing matches, it searches the site.
- **Search:** `Ctrl K` finds tools, models, guides, paths and terms.
- **Jargon decoder:** hover a dotted word to see what it means (29 terms).
- **Catalog:** 15 tools, 7 model families, 6 guides and 3 learning paths.
- **Laptop checker:** pick your RAM and see which local AI models fit.
- **Cost calculator:** estimates what an AI model would cost you per month, from OpenRouter prices.
- **My page:** learning-path progress and saved tools stay in your browser. No account.
- **Offline:** a page you've already visited opens without internet.
- **Scrapers:** collect new items from GitHub, Hacker News, Product Hunt and DEV.to, and model prices from OpenRouter. Started by hand, on your computer or with a button on GitHub. The site shows the date of the last run.

## What doesn't work yet

- **The guides and workflows have no test records yet.** From Phase 2, each one will say who tested it, when, and on what computer.
- **Hugging Face and hackathon scrapers:** run, but find nothing right now.
- **Chat with HEX, Ask HEX+ and the API playground:** built, but not tested. They need your own OpenRouter key.

## Planned

In this order. None of it exists yet.

1. Public site on Cloudflare
2. Workflows where every step says what you should see and what to do if it fails, each tested on a real computer
3. Daily scrapers that warn when a guide may be out of date
4. Feedback on every step
5. Better search, including Hinglish, and routes that fit your laptop and budget
6. HEX, an AI helper that answers only from our tested content
7. Optional accounts, then a full redesign

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.23.4 or newer.

```bash
git clone https://github.com/animeshy071-web/HELPinhex.git
cd HELPinhex/site
npm ci
npm run build
npm run preview
```

Then open http://localhost:4321.

To refresh the scraped data, run this from the main folder and build again:

```bash
node scrapers/run-all.mjs
```

## What's in this repo

| Folder | What it holds |
|---|---|
| `site/` | The website (Astro) |
| `content/` | The guides, tools, workflows and terms, as JSON files |
| `content/generated/` | What the scrapers collected |
| `scrapers/` | The scrapers |
| `functions/` | Old chat server for Firebase. Not in use; will be replaced |
| `docs/` | The plan, build log and notes |
| `.github/workflows/` | The build check, and the button that runs the scrapers |

[PLAN.md](./PLAN.md), [docs/DEPLOY.md](./docs/DEPLOY.md) and [docs/MODEL-GUIDE.md](./docs/MODEL-GUIDE.md) are from the first version of the project. Where they disagree with the PRD, the PRD is right.

## License

MIT — see [LICENSE](./LICENSE).
