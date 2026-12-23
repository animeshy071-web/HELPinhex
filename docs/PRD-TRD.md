# HELPinhex — Product & Technical Requirements (PRD + TRD)

> **Version:** 1.0 · **Date:** 18 Dec 2026 · **Owner:** Animesh (repo: `animeshy071-web/HELPinhex`)
> **Status:** Approved direction. Build starts 19 Dec 2026. Phases are ordered; durations are deliberately not fixed — only effort estimates.
> **Who this is for:** anyone (you, a teammate, an interviewer, an AI coding assistant) who needs to understand what HELPinhex is, how it works, and how it gets built.

---

## How to read this document

| Part | What's inside | Read if you want to know… |
|---|---|---|
| **A. Product (PRD)** | Vision, audience, USPs, every feature, success metrics | *what* we're building and *why* |
| **B. Technical (TRD)** | Architecture, hosting, data, APIs, algorithms, scrapers, AI/LLM, security, networking | *how* it works |
| **C. Build plan** | Phases 0–11, effort estimates, which AI model to use per phase | *in what order* we build |
| **D. Reference** | Website launch checklist, costs, risks, decisions log, glossary, sources | the details |

**Ground rules that override everything below**

1. **Nothing ships that the owner can't explain.** Every phase includes "parts you write yourself."
2. **Never claim something works without testing it.** The README only lists what is live and tested.
3. **Frontend design comes last (Phase 9).** Until then the current Astro UI stays as a working shell; all new features are built as data + API first, with a fixed "UI contract" (JSON shapes) so the frontend can be built on top later without rework.
4. **Free first.** Everything runs on free tiers. The only likely cost is renewing the domain after year one (see §D2).
5. **Small changes, explained.** Every change lists files changed, tests run, what's left.

---

# PART A — PRODUCT REQUIREMENTS (PRD)

## A1. Vision

**One line:** *HELPinhex is the person you call when you're stuck on tech. Say what you want to do, and get tested steps that tell you what you'll see and what to do when it breaks — free-first, built for an ordinary laptop.*

**The idea behind it:** Bobby Singer (Supernatural) — the one person everyone calls when they're stuck. HELPinhex aims to be that for beginners in tech. (Tribute is text-only — no show images, logos, or clips, which are copyrighted.)

**Why it can win against ChatGPT/Claude:** a general chatbot gives a plausible paragraph. HELPinhex gives *tested, dated, step-by-step* guides that tell you what you should see, what to do when you don't, and warn you when a guide may have gone stale. Trust and depth, not answering.

## A2. Audience

- **Primary:** beginners in India — students first — on a free-tier budget, an ordinary laptop (4–16 GB RAM, often no GPU), sometimes mobile data, often **without a credit card**.
- **Secondary:** any beginner worldwide; college clubs running workshops.
- **Not for:** experienced developers looking for news or advanced docs.

### Personas

| Persona | Situation | What they need |
|---|---|---|
| **Riya, 1st-year BTech** | 8 GB laptop, no card, wants to "do AI" | First win fast, ₹0 routes, no jargon |
| **Arjun, hackathon in 48 h** | Knows a bit of Python, panicking | Exact steps, error fixes, nothing extra |
| **Meera, creator** | Wants faceless YouTube videos | Tool chain in order, costs in ₹ |
| **Club lead** | Running a workshop for 40 people | One guide everyone can follow, see where people get stuck |

## A3. Problems we solve

1. Beginners get lost **between steps** ("the screen looks different").
2. Guides online go **stale** silently.
3. "Free" tools often **need a card** or a **big download**.
4. Errors are scary and generic answers don't say **which step went wrong**.
5. Jargon blocks understanding.

## A4. USPs (final)

| # | USP | Proof it's real |
|---|---|---|
| 1 | **Gold steps** — every step says what you should see, what to do if you don't, and when you're done | Content schema enforces it at build time |
| 2 | **Tested & dated** — "ran this on 22 Dec, Windows 11, free tier" | Verification records on every guide |
| 3 | **Guides that watch themselves** — confidence score drops when the tool changes, a link breaks, or users report failures | Watchdog scrapers + score shown on page |
| 4 | **Built around your laptop & budget** — routes change for your RAM, OS, ₹ budget, card/no-card | Workflow composer + laptop-fit estimator |
| 5 | **Error rescue** — paste an error, get the fix and the step you went wrong at | Error library + matcher |
| 6 | **Measured in public** — completion rates, search accuracy, failure rates shown openly | Public accuracy & stats page |
| 7 | **India-first** — ₹ prices, no-card filter, download sizes, Hinglish search, phone-friendly | Filters + INR feed + synonyms |
| 8 | **Honest by design** — no affiliate links, "when not to use this," scam warnings | Content rules |

## A5. Feature catalogue (everything we decided)

Legend — **Phase** = build phase in Part C. ★ = signature feature.

### A5.1 Paths (the core)

| Feature | Description | Phase |
|---|---|---|
| ★ Gold-step format | Each step: goal, exact actions, expected result, failure fixes, checkpoint, cost, time, download size, card needed?, why, verified record | 2 |
| Gold workflows (6) | 1) VS Code + terminal + Git → push first project 2) Get an API key & make first AI call 3) Run first model free on Colab 4) Local model with Ollama 5) Faceless YouTube Short (free tools) 6) First chatbot, no code | 2 (1–3), 5+ (4–6) |
| OS tabs | Windows / Mac / Linux variants per command with copy buttons | 2 data, 9 UI |
| Outcome preview + first win <10 min | Shown at top of every workflow | 2 |
| ★ "Gather before you start" | Accounts needed, downloads, card requirement upfront | 2 |
| ★ No-card filter | Steps flagged ⚠ when a card is needed; no-card route beside it | 2 |
| ★ Download-size warnings | "This step downloads 4 GB" + lighter option | 2 |
| Three budgets side by side | ₹0 / ₹500 / ₹2,000 per month routes | 5 |
| Branches | Auto-picked by profile (e.g., no GPU → Colab) | 5 |
| ★ Real time estimates | Median completion time from real users | 4 data, 9 UI |
| Checkpoint mini-quiz | One question per section | 6 |
| Honest "don't do this" | Guide says when a route isn't worth it for you | 2 |
| Version pinning | "Tested with Ollama 0.x" + warn on mismatch | 3 |
| Visible guide changelog | "Changed step 3 on 2 Jan because…" | 2 |
| Resume where you left off | Progress saved locally; synced if signed in | 7 |
| Offline / printable | PWA + print stylesheet | 9 |

### A5.2 Rescue (when stuck)

| Feature | Description | Phase |
|---|---|---|
| "I'm stuck here" per step | Opens that step's known failures first, then chat | 2 data, 9 UI |
| ★ Error paste box | Matches error text → fix + likely step | 5 (rules), 6 (AI fallback), 8 (classifier) |
| ★ Output checker | Paste terminal output → "✓ looks right" or what it means | 5 (patterns), 6 (AI fallback) |
| HEX chat | Answers only from site content, cites sources, says "I don't know," replies as steps | 6 |
| ★ Status banner | "Hugging Face is having problems right now — not your fault" | 3 |
| ★ Panic Room (Bobby nod) | "I'm overwhelmed" mode → one next step only | 9 |
| ★ API key safety coach | Detects pasted keys, redacts, explains revoke + `.env` | 6 |
| "Why did this happen?" | Concept paragraph on every error fix | 2 |

### A5.3 Map (reference knowledge)

| Feature | Description | Phase |
|---|---|---|
| Tool pages | With "when not to use" and free alternatives (exists, to verify) | 2 |
| Model pages | Good at, ₹ price, runs on your laptop? | 5 |
| Jargon decoder | Hover term → plain meaning + example (exists) | — |
| ★ Command explainer | Hover `pip install -r requirements.txt` → each part explained | 5 (rules), 9 (UI) |
| ★ Error encyclopedia | One page per common error (brings search traffic) | 5 |
| ★ Salvage Yard (Bobby nod) | Dead-tools page renamed: why it died, what replaced it | 3 data, 9 UI |
| Free stuff tracker | Student packs, credits, free tiers with expiry | 3 |
| What's new (optional) | Repo Radar / HN / Product Hunt / DEV — demoted, hidden by default | 3 |

### A5.4 You (personal)

| Feature | Description | Phase |
|---|---|---|
| 3-question profile | Laptop, budget, goal (+ OS, card yes/no) — stored locally | 5 |
| Auto-detect setup | Browser reads OS and approximate memory (approximate, capped in some browsers) | 5 |
| My Kit + progress | Exists; connect to workflows | 7 |
| ★ Next best workflow | Recommendation from what you finished + goal | 7 |
| Depth toggle | ELI5 / Builder / Dev (exists) | — |
| Export "my stack" | As image or text | 9 |
| Optional account | Sync progress across devices (GitHub/Google sign-in) | 7 |

### A5.5 Trust & community

| Feature | Description | Phase |
|---|---|---|
| "Did this work?" per step | Yes/no + optional reason | 4 |
| "This is wrong" report | Per step | 4 |
| Verification records | Who tested, when, OS, result | 2 |
| Community re-tests | Others add verification results | 11 |
| Contributor PRs | Workflows submitted as GitHub PRs; build rejects incomplete ones | 11 |
| Scam warnings | Fake AI courses, "earn ₹50K with AI," paid wrappers of free tools | 2 |
| Public stats page | Accuracy, completion, failure rates | 5 |

### A5.6 Learning

| Feature | Description | Phase |
|---|---|---|
| ★ Teach-back | After finishing, explain in one line; HEX corrects | 6 |
| Jargon flashcards | Spaced repetition of hovered terms | 9 |

### A5.7 Distribution & growth

| Feature | Description | Phase |
|---|---|---|
| ★ Pinterest/Instagram cards | Auto-generated per workflow (owner has existing Pinterest reach) | 10 |
| Share card per workflow | OG image per page | 10 |
| ★ Proof-of-done card | Shareable "I built X" card with repo link | 10 |
| Open JSON feed | `/api/workflows` public, documented | 4 |
| Embeddable steps widget | For blogs/clubs | 11 |
| Error-page SEO | Exact error messages as page titles | 5, 10 |
| Workshop mode | Organiser sees where a room gets stuck, live | 11 |

### A5.8 Bobby layer (text nods only)

- 404: *"Idjit, that page doesn't exist."*
- Panic Room, Salvage Yard (names), HEX's voice: gruff, short, kind when it matters.
- One hidden easter egg — **designed and built by the owner** (first code contribution, Phase 0).

### A5.9 Later / backlog (Phase 11)

Hinglish UI toggle, WhatsApp/Telegram HEX bot, "explain my screenshot" (vision model), accessibility extras (dyslexia font), fake terminal sandbox, accounts community, weekly digest, regional languages.

### A5.10 Explicitly hidden now (code kept, unlinked from nav)

Today feed, Repo Radar, Events, Opportunities, Prompt library, Collections, Cost calculator, Compare. Each returns only after its content is checked by the owner.

## A6. Success metrics

| Metric | Definition | Target (first public month) |
|---|---|---|
| Gold workflows verified | Count with a verification record ≤ 60 days old | ≥ 3, then 6 |
| Workflow completion rate | Finished / started | ≥ 40% |
| Time to first win | Median minutes to first checkpoint | ≤ 10 min |
| Step failure rate | "Didn't work" / attempts, per step | Flag > 20% for rewrite |
| Search success (eval) | Correct workflow in top 3 on the eval set | ≥ 80% |
| Chat grounded rate | Answers with ≥ 1 valid citation | ≥ 95% |
| Guide confidence avg | Mean confidence score | ≥ 80 |
| Real users | Unique visitors (cookie-less analytics) | Honest number, whatever it is |

## A7. Non-goals (for now)

No native mobile app. No paid plans or ads. No user-generated public posts. No news-site ambitions. No training a model from scratch.

---

# PART B — TECHNICAL REQUIREMENTS (TRD)

## B1. Architecture overview

```
                         ┌──────────────────────────── Cloudflare (edge) ────────────────────────────┐
 User browser ──HTTPS──▶ │ DNS · TLS · DDoS/WAF · Cache                                              │
                         │      │                                                                     │
                         │      ▼                                                                     │
                         │  Worker "helpinhex" (one deployment)                                       │
                         │   ├─ static assets (Astro build: HTML/CSS/JS, search index JSON)           │
                         │   └─ /api/* routes ──┬─▶ Workers AI (LLM + embeddings)                     │
                         │                      ├─▶ Vectorize (content embeddings)                    │
                         │                      ├─▶ KV (status cache, INR rate, flags)                │
                         │                      ├─▶ Rate Limiting binding · Turnstile verify          │
                         │                      └─▶ Supabase (HTTPS) ──────────────┐                  │
                         │  Worker "helpinhex-cron" (Cron Triggers: status, INR)   │                  │
                         └─────────────────────────────────────────────────────────┼──────────────────┘
                                                                                   ▼
                                                           Supabase: Postgres + Auth (user data only)

 GitHub repo ──▶ GitHub Actions (CI tests · scrapers on cron · weekly backup) ──▶ commits content/generated/*.json
            └──▶ Cloudflare Workers Builds (auto-deploy on push to main; preview per branch)
```

**Key design decisions**

1. **Content lives in Git, not the database.** Workflows, tools, terms, errors are JSON files reviewed by PR, versioned, and validated at build. Public, rebuildable, diffable. (Interview story: "content as code.")
2. **The database holds only user-generated and telemetry data** (feedback, progress, reports, search logs). If Supabase pauses, the site and chat still work.
3. **Search runs in the browser.** The search index ships as static JSON; ranking runs client-side. Reason: Workers Free allows only ~10 ms CPU per request, so server-side search would be fragile; client-side is free and instant.
4. **The server is only for things that need secrets or shared state**: chat (LLM key/binding), feedback writes, status banner, sign-in.
5. **Scrapers run in GitHub Actions**, not Workers (no CPU limits, free for public repos, output is committed and reviewable). Only tiny periodic jobs (status, INR) run as Worker Cron Triggers.

## B2. Hosting decisions (where everything lives)

| Piece | Host | Why | Free-tier limits that matter |
|---|---|---|---|
| Website (static) | **Cloudflare Workers — static assets** | Cloudflare now recommends Workers static assets over Pages for new projects; one deploy for site + API. *(Pages still works — if you prefer Pages, use Pages + Pages Functions; nothing else in this doc changes.)* | Static asset requests are free |
| API (`/api/*`) | Same Worker | Same origin → no CORS headaches, one deploy | 100,000 requests/day; 10 ms CPU/request; 50 subrequests/request; 128 MB memory |
| Cron jobs (status, INR) | Worker `helpinhex-cron` with Cron Triggers | Small, frequent, writes to KV | KV: 1,000 writes/day, 100,000 reads/day |
| LLM + embeddings | **Workers AI** (primary), **OpenRouter `:free`** (fallback) | Binding, no key in code; free daily allocation | Workers AI: 10,000 neurons/day. OpenRouter free: 20 req/min, 50 req/day (1,000/day after a one-time $10 credit purchase) |
| Vector search (content) | **Cloudflare Vectorize** | Lives next to the Worker; content is small | 5M stored dimensions, 30M queried dimensions/month |
| User data + auth | **Supabase** (Postgres + Auth) | Real SQL, Row Level Security, OAuth built in | 500 MB DB, 50,000 MAU, 5 GB egress, 2 active projects, **pauses after 1 week of inactivity**, no automatic backups on free |
| Scrapers, CI, backups | **GitHub Actions** | Free for public repos, logs, secrets | Keep jobs short; respect API rate limits |
| Domain | **GitHub Student Pack** registrar → DNS on **Cloudflare** | Free first year | Renewal after year 1 is paid (see §D2) |
| Analytics | **Cloudflare Web Analytics** | Cookie-less, free, no consent banner needed | — |
| Uptime monitor | A free external uptime checker (e.g., UptimeRobot-style) hitting `/api/health` | Know when the site is down | — |

**Supabase pause mitigation:** the daily scraper workflow also calls a tiny `/api/health?deep=1` which does one real DB read, so the project stays active. If it ever pauses, user features degrade gracefully ("sync unavailable") — content and chat are unaffected.

## B3. Domain, DNS & networking

### B3.1 Domain choice (GitHub Student Pack)

Options in the Pack (each one year free): **Namecheap `.me`**, **`.tech`**, **Name.com** (various extensions). Decision:

- **Pick `helpinhex.me` via Namecheap** — cheapest renewal of the three. `.tech` renewals are several times higher. Claim takes minutes; use real contact details (ICANN rule).
- **Fallback forever-free address:** `helpinhex.<account>.workers.dev`. If the domain isn't renewed, the site keeps working there.

### B3.2 DNS setup (step by step)

1. Create a Cloudflare account → "Add a site" → enter the domain → Free plan.
2. Cloudflare shows two nameservers → set them at Namecheap ("Custom DNS") → wait for activation.
3. In the Worker settings, add **Custom Domain** `helpinhex.me` and `www.helpinhex.me` (Cloudflare creates the DNS records and the TLS certificate).
4. Redirect `www` → apex (a redirect rule).
5. **Enable DNSSEC** in Cloudflare, then add the DS record at Namecheap.
6. **Email anti-spoofing** (even though we don't send mail from the root domain):
   - `MX` → none, plus a "null MX" (`0 .`) so the root never receives mail
   - `TXT  @  "v=spf1 -all"` (nobody may send as @helpinhex.me)
   - `TXT  _dmarc  "v=DMARC1; p=reject; adkim=s; aspf=s"`
   - If magic-link emails are added later (Phase 7+), send from a **subdomain** like `mail.helpinhex.me` with its own SPF/DKIM from the email provider.
7. Turn on: **Always Use HTTPS**, **HSTS** (after everything works; start `max-age=300`, then raise to 1 year), **Minimum TLS 1.2**, **Automatic HTTPS Rewrites**.

### B3.3 Request flow & caching

| Request | Path | Cache |
|---|---|---|
| Page (`/guides/x/`) | Edge → static asset | HTML: short (`max-age=300`, revalidate) |
| JS/CSS/fonts with hashed names | Edge → static asset | `max-age=31536000, immutable` |
| Search index `search.json` | Static asset | `max-age=3600` |
| `/api/status` | Worker → KV | `max-age=60` |
| `/api/ask`, `/api/feedback` | Worker → AI/DB | `no-store` |
| `/api/workflows` (public feed) | Worker → static JSON | `max-age=3600` |

### B3.4 Environments

| Env | Where | Data | Secrets |
|---|---|---|---|
| Local | `wrangler dev` + `supabase start` (local Docker) | Seed data | `.dev.vars` (gitignored) |
| Preview | Per-branch preview URL from Workers Builds | Separate Supabase project ("helpinhex-staging") | Preview secrets |
| Production | `helpinhex.me` | Production Supabase project | `wrangler secret` |

(Supabase free allows 2 active projects → exactly staging + production.)

## B4. Repository structure (target)

```
/site          Astro app (frontend). Static output → /site/dist
/worker        Cloudflare Worker: router, /api handlers, cron handlers, wrangler.jsonc
/content       Source-of-truth JSON (workflows, steps, tools, models, terms, errors, …)
  /generated   Scraper output (committed by Actions)
  /schema      JSON Schemas / Zod schemas for every content type
/scrapers      Node scrapers (run in GitHub Actions)
/supabase      migrations/*.sql, RLS policies, seed.sql
/ml            notebooks, eval sets, training scripts, model cards
/tests         unit (score, composer, matchers), scraper fixtures, API tests
/docs          this PRD/TRD, HOW-IT-WORKS.md (owner's own words, written separately), ADRs, runbook
/.github/workflows   ci.yml, scrapers.yml, backup.yml
```

Cleanup required before anything else: delete `/.agents/` (~36,000 lines of AI tooling, not app code); move `workflows/freshness.yml` → `.github/workflows/`; stop committing build artifacts (`site/public/knowledge.json`, `functions/knowledge.json`); retire `/functions` (Firebase) after the Worker replaces it.

## B5. Data model

### B5.1 Content (Git JSON, validated at build)

| Entity | Key fields |
|---|---|
| **Workflow** | id, slug, title, goal, level, outcomePreview, firstWinStepId, totalCost{inr,usd}, totalTime, needsCard(bool), totalDownloadMB, gatherFirst[], steps[] (ordered refs + branches), budgets{zero,mid,high}, questionPatterns[], verifications[], changelog[] |
| **Step** (reusable) | id, title, goal, requires[] (facts), produces[] (facts), actions{windows,mac,linux}, expected{text, patterns[]}, failures[{symptom, fix, why, errorIds[]}], checkpoint, cost{inr}, timeMin, downloadMB, needsCard, cardFreeAlternative, why, termIds[], toolIds[], testedVersion{tool,version}, docsUrls[] |
| **Verification** | date, by, os, osVersion, ramGB, tier(free/paid), result(pass/partial/fail), notes |
| **Tool** | id, name, category, freeTier, needsCard, pricing{inr}, whatItIs, whenNotToUse, alternatives[], githubRepo, packageName{npm,pypi}, statusPageUrl, docsUrls[], status(alive/dying/dead) |
| **Model** | id, name, params(B), quantizations[], context, license, access, priceInr, bestFor |
| **Term** | id, word, plain, example, related[], hinglish[] |
| **Error** | id, title, patterns[] (regex), keywords[], fix, why, stepIds[], os[] |
| **Command** | id, pattern, parts[{token, meaning}] |

**Validation rule (build fails if broken):** every workflow step must have `expected`, ≥ 1 `failure`, `checkpoint`, `cost`, `timeMin`, and the workflow must have ≥ 1 verification. This fixes today's weakness where `load.ts` trusts JSON with `as T` without checking.

### B5.2 Database (Supabase Postgres)

| Table | Columns | Who can read/write (RLS) |
|---|---|---|
| `profiles` | user_id (PK, = auth.uid), display_name, os, ram_gb, budget, has_card, goal, created_at | Owner only |
| `progress` | user_id, workflow_id, step_id, status, updated_at | Owner only |
| `feedback_events` | id, workflow_id, step_id, worked(bool), reason, session_hash, user_id(nullable), created_at | Insert: anyone via Worker (service role); read: admin only |
| `step_reports` | id, workflow_id, step_id, message (≤ 1,000 chars), status(open/fixed/rejected), session_hash, created_at | Insert via Worker; read: admin |
| `search_logs` | id, query_normalized, result_count, top_id, created_at | Insert via Worker; read: admin |
| `chat_logs` (opt-in sampling) | id, question_redacted, cited_ids[], refused(bool), model, latency_ms, created_at | Insert via Worker; read: admin |
| `completion_times` | workflow_id, minutes, created_at | Insert via Worker; read: public aggregate view only |
| `heartbeat` | id, at | Worker only |

**Privacy rules:** no raw IPs stored. `session_hash = SHA-256(ip + user-agent + daily_salt)` — rotates daily, can't be reversed to a person. Chat logs are **redacted** (emails, keys, phone numbers removed) and sampled only. Users can delete everything via `DELETE /api/me`.

## B6. API specification (Worker)

All responses JSON. All write endpoints: rate-limited, Turnstile-verified (except signed-in users), body size ≤ 8 KB, validated with Zod.

| Method & path | Auth | Purpose |
|---|---|---|
| `GET /api/health` | none | `{ok, version}`; `?deep=1` also pings DB |
| `GET /api/status` | none | Cached service statuses from KV |
| `GET /api/rates` | none | Cached INR rate + date |
| `GET /api/workflows` · `/api/workflows/:id` | none | Public open feed |
| `POST /api/ask` | Turnstile | HEX chat (RAG). Body: `{question, depth, profile?}` → `{answer, citations[], refused, model}` |
| `POST /api/error-match` | Turnstile | `{text}` → `{matches[{errorId, score, stepIds}]}`; AI fallback if no rule match |
| `POST /api/check-output` | Turnstile | `{stepId, output}` → `{verdict: ok/explain/unknown, message}` |
| `POST /api/feedback` | Turnstile | `{workflowId, stepId, worked, reason?}` |
| `POST /api/report` | Turnstile | `{workflowId, stepId, message}` |
| `POST /api/search-log` | none (sampled, rate-limited) | `{query, resultCount, topId}` |
| `POST /api/teachback` | Turnstile | `{workflowId, explanation}` → `{feedback}` |
| `GET/PUT /api/me/progress` | Supabase JWT | Sync progress |
| `GET/PUT /api/me/profile` | Supabase JWT | Profile |
| `DELETE /api/me` | Supabase JWT | Delete account + data |

**Error format:** `{error: {code, message}}` with correct status codes (400 validation, 401 auth, 429 rate limit with `Retry-After`, 503 budget exhausted).

## B7. Algorithms (each is an interview story)

### B7.1 Search ranking (client-side)
- **Now:** hand-written keyword + synonym + intent scoring (`site/src/lib/score.ts`).
- **Target:** **BM25** over fields with weights (title 3×, questionPatterns 2.5×, keywords 2×, body 1×) + synonym expansion + **typo tolerance** (Damerau–Levenshtein ≤ 1 for words ≥ 5 letters) + **Hinglish synonyms** (`kaise→how`, `free mein→free`, `laptop pe→laptop`, `chalana→run`) + intent boosts (free, latest, tool).
- **Later (optional):** hybrid with embeddings — final = 0.6·BM25_norm + 0.4·cosine.
- **Measured by** the eval set (§B12): top-3 accuracy, MRR.

### B7.2 Workflow composer
Steps declare `requires` and `produces` facts (e.g., requires `python_installed`, produces `api_key`). Given the user's known facts (profile + completed steps):
1. Skip steps whose `produces` are already known.
2. At branch points, pick the variant matching OS / RAM / budget / card.
3. Order remaining steps by **topological sort** on the requires→produces graph; detect cycles at build time (build fails).

### B7.3 Laptop-fit estimator
`memory_needed_GB ≈ params_B × bytes_per_param × 1.2 + context_overhead`
bytes_per_param: FP16 = 2, 8-bit = 1, 4-bit ≈ 0.5. Compare with RAM (CPU inference) or VRAM (GPU):
- ≤ 70% of available → **runs well**; 70–100% → **runs slowly**; > 100% → **won't run** (suggest Colab or smaller quantization).

### B7.4 Guide confidence score (0–100)
Starts at 100 on verification, then:
- −1 per week since verification (time decay)
- −25 when a watched tool releases a new **major/minor** version after `testedVersion`
- −15 per broken link in the guide's steps
- −20 when a linked docs page's content hash changes
- −(failure_rate − 0.2) × 100 when step failure rate > 20% (min 30 responses)
- Status: ≥ 80 **Fresh**, 50–79 **Re-check soon**, < 50 **May be outdated** (badge + owner review queue)

### B7.5 Error matcher
1. **Normalize:** lowercase, strip file paths, line numbers, hex addresses, usernames, version numbers → tokens.
2. **Exact pass:** run each Error's regex `patterns` → hits score 1.0.
3. **Fuzzy pass:** Jaccard similarity of token sets vs each Error's keywords; keep ≥ 0.35.
4. **Classifier pass** (Phase 8): trained model gives a category + probability.
5. **AI fallback** (Phase 6): if nothing ≥ 0.35, LLM explains with retrieved context and says it's a guess.
Return top 3 with the steps they map to.

### B7.6 Output checker
Each step's `expected.patterns` (regex) are matched against pasted output; failure patterns map to fixes. Unknown → AI fallback, clearly labelled.

### B7.7 Step health
`failure_rate = not_worked / (worked + not_worked)` per step (min 30). Steps over 20% get a "most people get stuck here" warning and go to the rewrite queue.

### B7.8 Feed ranking (optional "What's new")
`score = (points − 1) / (age_hours + 2)^1.8` (Hacker News style), filtered by beginner relevance (free tier, laptop-fit), duplicates removed by normalized URL + title similarity ≥ 0.8.

### B7.9 Chat retrieval (RAG)
Chunk content (one chunk per step / term / error / tool section, ~150–400 tokens) → embed → Vectorize. At query time: embed question → top-8 → drop chunks below similarity threshold (tuned on eval set) → if none left, **refuse politely and suggest search**. Otherwise answer only from chunks, cite each claim with chunk IDs, format as steps.

### B7.10 Content-gap finder
`search_logs` where `result_count = 0` or chat refused → normalized, grouped, ranked by frequency → "write next" list for the owner.

### B7.11 Next-best workflow
Score each unfinished workflow: `goal_match × 3 + prerequisites_met × 2 + popularity × 1 − difficulty_gap`. Show top 1–3.

## B8. Scrapers & feeds

**Rule for every scraper:** respect the site's terms and rate limits; send a clear User-Agent; fail gracefully and keep previous data; save a sample response as a test fixture; log what changed; answer "does this help someone finish a workflow or trust a page?"

| # | Scraper | Source | Runs | Writes | Feeds |
|---|---|---|---|---|---|
| 1 | ★ **Release watchdog** | GitHub Releases API, npm registry, PyPI JSON | Daily (Actions) | `generated/versions.json` | Confidence score, version pinning |
| 2 | ★ **Docs-change detector** | Docs pages linked from steps (hash of main text) | Weekly (Actions) | `generated/docs-hashes.json` | Confidence score |
| 3 | **Link checker** | All URLs in `/content` (HEAD, then GET fallback) | Daily (Actions) | `generated/links.json` | Confidence score, CI warning |
| 4 | ★ **Status banner** | Public status JSON feeds of services used (e.g., Statuspage-style `/api/v2/status.json` where offered) | Every 10 min (Worker cron) | KV `status` | Status banner |
| 5 | **Price & free-tier tracker** | OpenRouter models API (exists) + change detection | Daily | `generated/prices.json`, `price-changes.json` | Model pages, ₹ costs |
| 6 | **Free models list** | OpenRouter `:free` models | Daily | in `prices.json` | Chat fallback list, guides |
| 7 | **Laptop-fit model feed** | Hugging Face API (filter by size, GGUF availability — check API fields first) | Daily | `generated/fit-models.json` | Model pages, Ollama guide |
| 8 | **INR rate** | A free FX source (e.g., Frankfurter/ECB — verify before use) | Daily (Worker cron) | KV `inr` | All ₹ prices (dated) |
| 9 | **Hackathons & events** | MLH (exists); Indian platforms only after checking terms | Daily | `generated/events.json` | Events (hidden until verified) |
| 10 | **Student freebies** | Manually curated + link checker | Weekly review | `content/freebies.json` | Free stuff tracker |
| 11 | ★ **Dead-tool detector** | GitHub repo `archived`, last commit age, domain reachability | Weekly | `generated/tool-health.json` | Salvage Yard |
| 12 | ★ **Error demand mining** | Stack Exchange API (public; content CC BY-SA → attribute) | Monthly | `ml/data/errors-raw.jsonl` | Which error fixes to write; classifier training data |
| 13 | **Provider changelogs** | Official changelog/RSS feeds of tools used | Daily | `generated/changelogs.json` | Watchdog review queue (AI summarizes beginner-impacting changes) |
| 14 | **Card-requirement check** | Manual checklist per free tier (pages too unstable to scrape) | Monthly | `content/tools.json` (`needsCard`) | No-card filter |
| 15 | **Internal feeds** | Supabase: no-result searches, failures, completion times | Nightly aggregate | `generated/stats.json` | Public stats page, gap finder |
| — | Kept but demoted | Repo Radar (GitHub), HN, Product Hunt, DEV.to | Daily | existing files | Optional "What's new" page |
| — | Kept | `knowledge-pack.mjs` → replaced by chunker + embedder (Phase 6) | On deploy | Vectorize | Chat |

**Scraper → site loop:** Actions run scrapers → commit `content/generated/*.json` → push triggers Workers Builds → site rebuilds with fresh data. (This finally makes the "living" claim true.)

## B9. AI / LLM features

### B9.1 Runtime models (in the product)

| Job | Model choice | Notes |
|---|---|---|
| Chat answers (HEX) | **Workers AI** open model in the ~20B class (e.g., `gpt-oss-20b` if still listed) | Free 10,000 neurons/day |
| Fallback | **OpenRouter `:free`** model (auto-picked from free list, non-Gemini as today) | 50 req/day without credits |
| Embeddings | **Workers AI `bge` family** — `bge-small-en` (384-dim) or `bge-m3` (multilingual, better for Hinglish) — pick by eval | Cheap; rebuild on deploy |
| Error/output AI fallback | Same as chat, short prompts | Labelled "AI guess" |
| Teach-back grader | Same as chat, rubric prompt | |
| Internal: changelog summarizer, step drafting | Same, or a stronger model via OpenRouter, run in Actions | Human verifies everything |
| Later: screenshot explainer | A vision-capable model | Phase 11 |

**Budget math (free tier):** a typical RAG answer ≈ 1,500 input + 400 output tokens. At rates like `gpt-oss-20b` on Workers AI (~18,182 neurons per M input, ~27,273 per M output), that's ≈ 27 + 11 = **~38 neurons → ~260 answers/day** free. Model names and rates change — recompute when choosing.

**Budget protection:**
- Global daily counter in KV; at 90% → switch to OpenRouter fallback; at 100% → friendly "HEX is resting, here's search" (HTTP 503).
- **Answer cache:** identical normalized questions served from KV for 24 h.
- Pre-generated answers for the top 50 questions (static, free).

### B9.2 Prompting rules (system prompt summary)
- You are HEX, a gruff but kind mentor for beginners. Short. Steps, not essays.
- Answer **only** from the provided context chunks; cite chunk IDs after each step.
- If context doesn't contain the answer, say "I don't know that one yet" and suggest search or the report button.
- Never ask for or repeat secrets; if a key appears, warn and stop.
- Never invent commands, versions, prices, or links.
- Depth modes: ELI5 / Builder / Dev change vocabulary, not facts.

### B9.3 AI safety & guardrails
- **Prompt injection:** only curated, owner-verified content is embedded — never raw scraped text. Retrieved chunks are wrapped as quoted data; the model has no tools and can't take actions.
- **Output handling:** model output rendered as sanitized Markdown (no raw HTML), links allowed only to domains present in the cited chunks.
- **Input limits:** question ≤ 1,000 chars; max output tokens capped; history ≤ 4 turns.
- **Secret redaction before logging:** regexes for common key formats (`sk-…`, `hf_…`, `ghp_…`, AWS-style), emails, phone numbers.
- **Citation check:** server verifies every cited ID exists in the retrieved set; otherwise flags `refused=true`.
- **Eval before every model/prompt change** (see §B12).

## B10. Model training plan (decided)

**Principle:** we never train an LLM from scratch, and we don't fine-tune until the eval set proves prompting + retrieval isn't enough. Training is done where it adds measurable value *and* teaches ML fundamentals relevant to the AIML honors track.

| ID | What | Train? | Data | Compute & time | Deploy | Phase | Verdict |
|---|---|---|---|---|---|---|---|
| **M0** | HEX chat | **No** — RAG + prompt | Verified content | — | Workers AI | 6 | Do |
| **M1** | Embedding model selection | **No training** — compare `bge-small-en` vs `bge-m3` on the eval set | 30–100 labelled queries | Minutes (API calls) | Workers AI | 5–6 | Do |
| **M2** | **Intent → workflow router** (small classifier) | **Yes** — logistic regression on frozen embeddings (scikit-learn) | 600–1,500 labelled queries (real search logs + owner-written paraphrases incl. Hinglish) | Seconds–minutes on a laptop CPU | Weights exported as JSON; scored in browser or Worker (dot products, tiny CPU) | 8 | **Do** — best learning value per hour |
| **M3** | **Error classifier** | **Yes** — TF-IDF + linear SVM / logistic regression | Stack Exchange error posts (attributed) + owner-labelled; 2,000–5,000 samples | Minutes on CPU | Exported weights or vocabulary + coefficients JSON | 8 | **Do** |
| **M4** | Fine-tuned embedding model | Only if retrieval top-3 < 80% after tuning | Query–chunk pairs (2,000+) | ~20–60 min on free Colab T4 (small ~30M-param model) | Workers AI doesn't host custom embedding models → would need browser ONNX or another host | 8 (optional) | **Probably skip** |
| **M5** | LoRA fine-tune of a small LLM for HEX style/format | Only if prompt-only fails style/format eval | 1,000–3,000 verified Q&A pairs, no user data | 2B-class model: ~1–3 h on free Colab T4; 7B-class: rent a GPU for a few hours | Workers AI supports LoRA adapters on specific base models (open beta; non-quantized, size/rank limits — check current list) | 8 (optional) | **Last, optional** |

**Training rules:** dataset card + model card in `/ml`; train/validation/test split; report before/after metrics; never train on raw user data; keep notebooks reproducible (fixed seeds).

## B11. Security (cybersecurity)

### B11.1 Threat model (what could go wrong)

| Threat | Example | Control |
|---|---|---|
| Bill shock / abuse of AI endpoint | Script spams `/api/ask` | Rate limit binding (per session_hash: 10/min, 100/day), Turnstile, daily global budget breaker |
| Bot spam on feedback/reports | Fake reports | Turnstile, rate limit, length limits, admin review |
| XSS | Scraped title containing `<script>` | Escape all scraped text; **audit every `set:html` in Astro** (currently used with `linkTerms`); sanitize Markdown; strict CSP |
| Prompt injection | Malicious text in content | Embed only curated content; no tools; output sanitized |
| Secret leak | Key committed to Git | Secrets only via `wrangler secret` / GitHub Secrets; **GitHub secret scanning + push protection on**; `.dev.vars` gitignored |
| Data leak from DB | Reading others' progress | **RLS on every table**; `anon` key public is OK only with RLS; `service_role` key only in Worker/Actions |
| Account takeover | Weak auth | OAuth only (GitHub/Google) at first; no passwords stored by us |
| Supply chain | Malicious npm package | Dependabot, `npm audit` in CI, lockfile committed, minimal dependencies |
| Domain hijack | DNS change | Registrar lock, 2FA on registrar + Cloudflare + GitHub + Supabase, DNSSEC |
| DDoS | Traffic flood | Cloudflare edge protection (included) |
| Scraper misuse/legal | Breaking a site's ToS | Use official APIs/feeds, respect robots/terms, attribute licensed content |

### B11.2 HTTP security headers (set by the Worker for all responses)

```
Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://<project>.supabase.co https://cloudflareinsights.com; frame-src https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
Strict-Transport-Security: max-age=31536000; includeSubDomains   (after testing)
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Cross-Origin-Opener-Policy: same-origin
```
(Adjust CSP as features are added; test with browser console + an online header checker.)

### B11.3 CORS
API is same-origin. Only `GET /api/workflows*` and `GET /api/status` send `Access-Control-Allow-Origin: *` (public read-only feed). Everything else: no CORS headers.

### B11.4 Authentication & authorization
- **Phase 0–6:** no accounts. Everything personal is in `localStorage`.
- **Phase 7:** Supabase Auth with **GitHub OAuth** and **Google OAuth** (no email sending needed). Magic links later, only with a proper SMTP provider on a mail subdomain.
- Browser gets a Supabase session (JWT). For `/api/me/*`, the Worker verifies the JWT signature against Supabase's JWKS, checks `exp`, `aud`, and uses `sub` as user_id. Database access for user tables goes through RLS (`user_id = auth.uid()`).
- Admin = the owner's user_id in a Worker secret `ADMIN_IDS`; admin views are read-only dashboards.

### B11.5 Secrets inventory

| Secret | Lives in | Used by |
|---|---|---|
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Public config (safe with RLS) | Browser |
| `SUPABASE_SERVICE_ROLE_KEY` | `wrangler secret`, GitHub Secret | Worker writes, backups |
| `OPENROUTER_KEY` | `wrangler secret` | Chat fallback |
| `TURNSTILE_SECRET` | `wrangler secret` | Worker verify |
| `SESSION_SALT` (rotates daily, derived from date + secret) | `wrangler secret` | session_hash |
| `GITHUB_TOKEN` | Actions built-in | Scrapers (higher API limits) |
| Cloudflare API token (deploy, scoped) | GitHub Secret (only if deploying from Actions) | CI |

Rotate any secret immediately if it appears in logs, chat, or a commit.

### B11.6 Privacy & legal
- Cookie-less analytics → no consent banner needed for analytics. Supabase auth uses storage only after sign-in.
- **Privacy policy page** (plain language): what's collected, why, retention (feedback 12 months, logs 90 days), how to delete.
- India's **DPDP Act 2023** applies to personal data of Indian users — keep data minimal, state purpose, honor deletion. (Not legal advice; read the basics before launching accounts.)
- Attribution page for CC BY-SA content (Stack Exchange) and data sources.
- **Terms:** guides are provided as-is; check costs before paying anything.

### B11.7 Hardening additions (API misuse, fraud, CI, admin)

**Honest baseline:** no system is unhackable. The goal is to make realistic attacks hard, make abuse pointless, detect it fast, and limit damage.

**1. Stop people using HEX as a free AI proxy**
- **Grounded-only answers make abuse pointless:** HEX refuses anything not covered by site content, so it's useless as a general chatbot.
- **Turnstile → short session token:** first request passes Turnstile; the Worker verifies the token server-side (checks `success`, `hostname = helpinhex.me`, single use) and issues a short-lived HMAC-signed token (15 min, tied to session_hash). Every `/api/ask` call must carry a valid token. Scripts without a browser can't easily get one.
- **Limits:** per-session (10/min, 100/day), per-endpoint max body size, max output tokens, global daily budget breaker (already in §B9.1).
- **Origin/Referer check** on write endpoints (reject other origins). Not real security on its own, but blocks casual cross-site use.
- **No streaming without a token**; no endpoint returns raw model output for arbitrary prompts.

**2. Cloudflare edge settings (free)**
- Enable **Bot Fight Mode** and the **free managed WAF rules**.
- Use the free zone-level **rate limiting rule** on `/api/*` as a second layer behind the Worker binding.
- **Cloudflare Access (Zero Trust free tier)** in front of any `/admin` pages — login required before the request even reaches the Worker.

**3. Fake feedback & rating fraud** (protects the confidence score)
- Count at most one "worked / didn't work" vote per step per session_hash per day.
- Ignore steps with < 30 votes; cap any single day's influence on the score.
- **Spike detection:** if votes on a step jump > 5× its daily average, freeze the score for that step and alert the owner.
- Signed-in votes weigh more than anonymous ones (Phase 7+).
- Reports are never published automatically; owner reviews them.

**4. Anti-phishing & impersonation**
- Site-wide statement: *"HEX never asks for your passwords, API keys, or payment details."*
- DMARC `p=reject` (already) stops email spoofing of the domain.
- Key safety coach redacts any pasted key and tells the user to revoke it.

**5. No server-side fetching of user input (SSRF prevention)**
- No endpoint ever fetches a URL supplied by a user. Scrapers fetch only URLs from the repo's own config/content.

**6. Supabase hardening**
- RLS **enabled on every table by default**; `anon` role gets **no insert/update/delete** on feedback/report/log tables (writes only via the Worker with the service key).
- Expose only the `public` schema through the Data API; keep admin views in a separate schema.
- Auth: only GitHub + Google providers enabled; **allowed redirect URLs** limited to `https://helpinhex.me/*` and preview domains (prevents open redirects); sensible JWT expiry.
- API uses `Authorization: Bearer <JWT>` (not cookies) → CSRF doesn't apply. If cookies are ever used: `HttpOnly; Secure; SameSite=Lax` + CSRF token.

**7. CI/CD & GitHub Actions security**
- Workflow `permissions:` set to the minimum per job (read-only by default; `contents: write` only for the scraper commit job).
- **Pin third-party actions to a commit SHA**, not a tag.
- Never use `pull_request_target` with secrets; pull requests from forks get no secrets.
- `npm ci` with committed lockfile; Dependabot alerts on; `npm audit --audit-level=high` fails CI.
- Scraper output is **schema-validated and escaped** before it's committed or rendered (scraped data is untrusted).
- Cloudflare API token (if used in CI) scoped to one account, Workers deploy only.

**8. Detection & alerts**
- Alert (email/Discord webhook) when: AI budget breaker trips, 429s spike, Turnstile failures spike, Supabase errors spike, uptime check fails.
- Review Workers logs weekly during weekend study.

**9. Security testing**
- **OWASP ZAP baseline scan** (free) against the preview deploy in CI before major releases.
- Headers check with Mozilla Observatory / securityheaders-style tools after each deploy change.
- Manual abuse tests each phase: spam `/api/ask` without a token, replay a token, send oversized bodies, try reading another user's rows.

**10. Disclosure & incident response**
- Publish `/.well-known/security.txt` with a contact email for responsible disclosure.
- Incident steps (in RUNBOOK): 1) contain (disable endpoint via feature flag in KV, rotate keys) 2) assess (logs) 3) fix 4) tell affected users if personal data was involved 5) write a short post-mortem.

### B11.8 Backups & recovery
- Content: Git is the backup.
- DB: Supabase free has **no automatic backups** → weekly GitHub Action runs `pg_dump` of non-sensitive tables, **encrypted** (e.g., `age`) and stored as a private artifact with 30-day retention. Test a restore once per phase.
- Runbook in `/docs/RUNBOOK.md`: site down, Supabase paused, AI budget exhausted, secret leaked, bad deploy (roll back to previous Worker version).

## B12. Testing & quality

| Layer | What | Tool |
|---|---|---|
| Content | Schema validation, required fields, cycle check, broken refs | Zod/JSON Schema in build |
| Unit | `score.ts`, BM25, composer, laptop-fit, confidence, error matcher | Vitest |
| Scrapers | Parsing against saved fixtures (offline) | Vitest |
| API | Each endpoint: happy path, validation error, rate limit, auth | Vitest + Miniflare / `wrangler dev` |
| DB | RLS policies (user A can't read user B) | SQL tests via Supabase CLI |
| Search eval | 30 → 100 questions with expected workflow | Script → `generated/eval.json` → public accuracy page |
| Chat eval | 50 questions: grounded? correct? refused when it should? | Script + manual review |
| E2E | Open site, search, follow a workflow, give feedback | Playwright (Phase 9) |
| Performance | Lighthouse ≥ 90 performance, ≥ 95 accessibility | Lighthouse CI |
| Security | Headers check, dependency audit, secret scan | CI + GitHub settings |

**CI (`.github/workflows/ci.yml`) on every push/PR:** install → content validation → unit tests → build → (on PR) preview deploy link.

## B13. Observability

- **Workers Logs** (free tier retention is short) for errors and latency; structured JSON logs with request ID; never log secrets or raw questions (redacted only).
- **Cloudflare Web Analytics** for visits.
- **Supabase dashboard** for DB health.
- **Uptime monitor** on `/api/health`.
- **Nightly stats job** writes `generated/stats.json` (completion, failure, search success) → public stats page.

## B14. Performance & accessibility budgets

- Page weight ≤ 300 KB (excluding images) on guide pages; JS only where interactive (Astro islands).
- Search index ≤ 300 KB gzipped (split per type if bigger).
- **Low-data mode:** no animations, no images, text only.
- WCAG 2.2 AA: contrast, keyboard navigation, focus states, alt text, `prefers-reduced-motion` respected (GSAP/Lenis disabled).
- Works on a 4 GB RAM Android phone over 3G-like conditions.

---

# PART C — BUILD PLAN (PHASES)

### Which AI coding model to use

Tiers (use whichever brand you have access to; examples given):

| Tier | Use for | Examples |
|---|---|---|
| **Deep** | Architecture, security, schemas, algorithm design, unexplained bugs, reviewing your own code | Claude Opus 5.5 · GLM-5.3 (thinking) |
| **Balanced** | Implementing a clear spec, tests, refactors, code review | Claude Sonnet 5.5 · GLM-5.3 |
| **Fast** | Bulk JSON entry, formatting, docs, repetitive edits | Claude Haiku 5.5 · GLM-5.3 Flash |
| **Tutor mode** | Parts **you** write: ask for hints and explanations only, never the full solution | Any tier, instructed "hints only" |

Rule: if the fast tier gets something subtly wrong twice → move up a tier. Anything touching secrets, auth, or security for the first time → Deep tier, and you review it line by line.

### Working rhythm

- **Weekdays (5 days): build** with an AI coding assistant, one or two features per week.
- **Weekends: study** what was built — explain it out loud, make one small change by hand. `docs/HOW-IT-WORKS.md` is written separately; no phase waits for it.
- **Weekly gate:** next week's build starts only when last week's work can be explained (input → output → what breaks → why).

### Git workflow (every session)

Pushing to `main` deploys to the live site, so day-to-day work happens on branches.

**Start of a session**
```bash
git checkout main
git pull                                   # get the latest
git checkout -b feat/short-name            # new branch per feature (or reuse yesterday's)
```

**During the session — commit after every change that works**
```bash
npm run build                              # (in /site) must pass before committing
git status                                 # check: no .env, .dev.vars, keys, or big files
git diff                                   # read what changed
git add -A
git commit -m "feat: add link checker scraper"   # small, specific message
```
Commit often: every working step, at least every ~30–60 minutes. Small commits make it easy to undo one mistake and to study the week later.

**End of every session — always push (this is your backup and gives a preview URL)**
```bash
git push -u origin feat/short-name         # first push of a branch
git push                                   # later pushes
```

**When a feature is done and CI is green**
1. Open a Pull Request on GitHub → read the diff → check the preview deploy.
2. Merge into `main` → production deploys automatically.
3. Delete the branch.

**Friday (before weekend study) — tag the week**
```bash
git checkout main && git pull
git tag week-01 && git push origin week-01    # fixed snapshot to study
```
Compare weeks later with `git diff week-01 week-02 --stat`.

**Commit message prefixes:** `feat:` new feature · `fix:` bug fix · `docs:` documentation · `content:` guide/data change · `chore:` cleanup/config · `test:` tests.

**Rules for the AI assistant (paste into its instructions)**
- Never commit secrets, `.env`, or `.dev.vars`; check `git status` before every commit.
- Never `git push --force`, never push directly to `main`, never rewrite history.
- Run the build (and tests, once they exist) before every commit; report the result honestly.
- One feature per branch; small commits with clear messages.

**If something goes wrong**
- Undo uncommitted changes to a file: `git restore <file>`
- Undo the last commit but keep the changes: `git reset --soft HEAD~1`
- Bad deploy on `main`: revert the merge (`git revert <commit>`) and push, or roll back to the previous version in the Cloudflare dashboard.
- Secret committed by mistake: **rotate the secret immediately** (removing it from Git is not enough), then clean history with help.

### Phase overview

| Phase | Name | Effort estimate | Builder model | Runtime AI used |
|---|---|---|---|---|
| 0 | Own it & clean the repo | 15–25 h | Tutor + Deep (review) | — |
| 1 | Infrastructure & first deploy | 8–14 h | Deep (security/DNS), Balanced | — |
| 2 | Content system & gold workflows | 25–40 h | Deep (schema), Fast (data entry) | — |
| 3 | Scrapers v2 & freshness loop | 20–35 h | Deep (design), Balanced (fetchers) | — |
| 4 | Backend API & database | 20–30 h | Deep (RLS, auth design), Balanced | — |
| 5 | Search & algorithms | 25–40 h | Deep (algorithms), Tutor (you write BM25) | Workers AI embeddings (eval only) |
| 6 | AI layer (HEX) | 25–40 h | Deep (prompts, guardrails), Balanced | Workers AI LLM + embeddings, OpenRouter fallback |
| 7 | Accounts & personalisation | 15–25 h | Deep (auth), Balanced | — |
| 8 | ML training | 10–25 h (+15–30 h optional) | Tutor (you write notebooks), Deep (review) | Colab free GPU only if M4/M5 |
| 9 | Frontend & design (last) | 30–50 h | Balanced (UI), Fast (styling), Deep (a11y/perf review) | — |
| 10 | Launch & growth | 10–20 h | Balanced, Fast | — |
| 11 | Scale (backlog) | open | as needed | vision model etc. |

Total core (Phases 0–10, excluding optional training): roughly **200–340 hours**. That is why it's phased: every phase ends in something live and explainable.

---

## Phase 0 — Own it & clean the repo

**Goal:** the repo is honest and clean, and you've started learning the existing machine.

**Tasks**
1. Learn the four pieces (mechanic method: input → output → what breaks → why): `site/src/lib/load.ts`; `scrapers/github.mjs`; `site/src/lib/score.ts` + `retrieve.ts`; `functions/index.js` + `site/src/lib/openrouter-client.ts`. (`docs/HOW-IT-WORKS.md` is the owner's separate work and isn't needed to finish a phase. Explaining the four pieces isn't needed to finish Phase 0.)
2. Delete `/.agents/`. Move `workflows/freshness.yml` → `.github/workflows/scrapers.yml`.
3. Stop committing build artifacts (`knowledge.json` ×2) → `.gitignore`.
4. Turn on GitHub secret scanning + push protection, Dependabot, branch protection on `main`.
5. Add `ci.yml` (install → build).
6. Write the Bobby 404 page (Claude writes it): text only, *"Idjit, that page doesn't exist."*, links to the home page and Ask.
7. Fix README: only true claims; mark everything else "planned."

**Done when:** CI is green; README has no claim you can't show.

## Phase 1 — Infrastructure & first deploy

**Goal:** the current site is live on your domain with security basics.

**Tasks**
1. Claim domain (Namecheap `.me` via Student Pack) → Cloudflare nameservers → DNSSEC → email anti-spoofing records (§B3.2).
2. Create `/worker` with `wrangler.jsonc`: static assets from `site/dist`, `/api/health` route, security headers.
3. Connect repo to **Workers Builds** (auto-deploy on `main`, previews on branches).
4. Custom domain + `www` redirect; Always HTTPS; TLS ≥ 1.2; HSTS (short, then long).
5. Cloudflare Web Analytics; uptime monitor on `/api/health`.
6. Hide unverified pages from nav (§A5.10).
7. Create Supabase **staging** and **production** projects (empty for now); enable 2FA everywhere.

**Done when:** `https://helpinhex.me` serves the site; headers check passes; deploy is automatic; you can explain the request path from browser to Worker.

## Phase 2 — Content system & gold workflows

**Goal:** the gold-step format exists, is enforced, and 3 workflows are tested by you.

**Tasks**
1. Write schemas (`/content/schema`) for Workflow, Step, Verification, Tool, Term, Error, Command.
2. **You write:** the validator in `load.ts` (replace `as T` with real checks) — build fails on bad content.
3. Migrate existing workflow data into the new shape (Fast tier for bulk, you check).
4. Write & physically test gold workflows 1–3 on your laptop (and Colab): expected results, failures, checkpoints, card/no-card, download sizes, ₹ costs, verification record.
5. Error library v1: ~15 common beginner errors with fixes + "why."
6. Guide changelog + scam warnings + "when not to use" on tools used by the 3 workflows.
7. Minimal rendering of new fields in the existing UI (plain, unstyled — design comes in Phase 9).

**Done when:** 3 workflows pass validation, each has a verification you performed, and a friend can complete workflow 1 without asking you anything.

## Phase 3 — Scrapers v2 & freshness loop

**Goal:** the site keeps itself honest.

**Tasks**
1. Shared scraper helper (fetch with timeout/retry/backoff, User-Agent, keep-previous-on-fail, fixture saving).
2. **You write:** link checker (first scraper you build).
3. Release watchdog (GitHub releases, npm, PyPI) + docs-change detector.
4. Worker cron: status banner (KV) + INR rate (KV).
5. Dead-tool detector → Salvage Yard data. Laptop-fit model feed (after checking HF API fields).
6. Demote Repo Radar/HN/PH/DEV to optional "What's new" (hidden).
7. Actions schedule: daily scrapers → commit → auto-deploy. Fixture tests for every scraper.

**Done when:** a version bump of a watched tool changes a guide's data on the live site with no manual work; all scrapers have fixture tests.

## Phase 4 — Backend API & database

**Goal:** the Worker API and Supabase are live, secure, and tested.

**Tasks**
1. Supabase migrations: tables in §B5.2, **RLS on every table**, aggregate views for public stats.
2. Worker router + Zod validation + error format + request IDs.
3. Endpoints: `/api/status`, `/api/rates`, `/api/workflows`, `/api/feedback`, `/api/report`, `/api/search-log`.
4. Turnstile on write endpoints; Rate Limiting binding; session_hash with daily salt.
5. Heartbeat keep-alive; weekly encrypted backup Action; RUNBOOK v1.
6. API tests + RLS tests.

**Done when:** feedback from the live site lands in Supabase; RLS test proves isolation; spam test gets 429s.

## Phase 5 — Search & algorithms

**Goal:** search is measurably good; routes adapt to the user.

**Tasks**
1. **You write:** BM25 with field weights (replace/extend `score.ts`) + typo tolerance + Hinglish synonyms.
2. Eval set (start 30, grow to 100) → script → public accuracy page.
3. Workflow composer (requires/produces + topo sort + branches).
4. Laptop-fit estimator; 3-question profile + auto-detect (local only).
5. Confidence score computed at build from watchdog + links + feedback.
6. Error matcher (rules + fuzzy), output checker (patterns), command explainer (rules for ~30 commands).
7. Error encyclopedia pages; content-gap finder report; three-budgets view data.

**Done when:** eval top-3 ≥ 80%; you can explain BM25 and the composer on a whiteboard.

## Phase 6 — AI layer (HEX)

**Goal:** a grounded, safe, budget-protected AI helper.

**Tasks**
1. Chunker + embedder (Workers AI) → Vectorize, rebuilt on deploy (replaces `knowledge-pack.mjs`).
2. `/api/ask` on the Worker (replaces Firebase `functions/index.js`): retrieve → threshold → answer with citations → citation check.
3. Budget breaker + KV answer cache + OpenRouter fallback.
4. Guardrails (§B9.3): input limits, secret redaction, sanitized output, refusal path.
5. AI fallbacks for error match & output checker; key safety coach; teach-back; checkpoint quiz generation (reviewed by you before publishing).
6. Chat eval (50 questions) + embedding model comparison (M1).

**Done when:** chat eval ≥ 95% grounded, refuses correctly on out-of-scope questions, survives a spam test without exceeding budget.

## Phase 7 — Accounts & personalisation

**Goal:** optional sign-in that syncs progress; recommendations.

**Tasks**
1. Supabase Auth: GitHub + Google OAuth (staging first).
2. Worker JWT verification (JWKS); `/api/me/*` endpoints; `DELETE /api/me`.
3. Local → cloud progress merge on first sign-in.
4. Next-best workflow recommender; real time estimates from `completion_times`.
5. Privacy policy, data retention jobs.

**Done when:** sign in on laptop, finish a step, see it on phone; delete account removes all rows (tested).

## Phase 8 — ML training

**Goal:** two small trained models with measured improvement; optional advanced training.

**Tasks**
1. **You write (notebooks):** M2 intent router — data labelling, train/val/test split, logistic regression on embeddings, confusion matrix, export weights.
2. **You write:** M3 error classifier — TF-IDF + linear model, evaluation, export.
3. Integrate both behind the existing rules (rules first, model second, AI last).
4. Model cards + dataset cards in `/ml`.
5. *(Optional)* M4/M5 only if Phase 5/6 evals show a gap.

**Done when:** each model beats the rules-only baseline on a held-out test set, and you can explain precision/recall for it.

## Phase 9 — Frontend & design (last)

**Goal:** a beautiful, fast, accessible UI on top of stable data and APIs.

**Tasks**
1. Design direction (type, colour, layout) — decide with mockups first.
2. Gold-step UI: OS tabs, copy buttons, expected-result blocks, "I'm stuck" drawers, checkpoints, progress bar.
3. Status banner, confidence badges, no-card/download chips, three-budgets view.
4. HEX chat UI with citations; error paste box; output checker; command explainer hover.
5. Panic Room, Salvage Yard, Bobby easter egg (yours), flashcards, export "my stack."
6. Low-data mode, `prefers-reduced-motion`, keyboard nav, WCAG 2.2 AA, Lighthouse CI.
7. Playwright E2E for the main journey.

**Done when:** Lighthouse ≥ 90/95; E2E green; 3 beginners complete workflow 1 on phones without help.

## Phase 10 — Launch & growth

**Tasks:** OG/share cards per workflow; Pinterest/Instagram card generator; proof-of-done card; SEO (sitemap, structured data, error pages); final README with real metrics; launch to college groups, r/developersIndia, Pinterest; collect numbers for the resume (users, completion rate, eval scores).

**Done when:** real users, real numbers, README shows them.

## Phase 11 — Scale (backlog)

Community re-tests & contributor PRs, workshop mode, embeddable widget, Hinglish UI, WhatsApp/Telegram bot, screenshot explainer (vision), more gold workflows, regional languages.

---

# PART D — REFERENCE

## D1. Website launch checklist (everything a real site needs)

**Domain & DNS**
- [ ] Domain claimed, registrar lock on, 2FA on registrar
- [ ] Nameservers → Cloudflare; DNSSEC on
- [ ] Apex + `www` (redirect); null MX, SPF `-all`, DMARC `p=reject`

**Hosting & delivery**
- [ ] Worker static assets deploy; custom domain; HTTPS only; TLS ≥ 1.2; HSTS
- [ ] Cache rules per §B3.3; compression on (default)
- [ ] Preview deploys per branch; production on `main` only; one-click rollback known
- [ ] Git routine followed: feature branches, frequent commits, push every session, weekly tags

**Backend**
- [ ] API validation, error format, request IDs
- [ ] Rate limiting + Turnstile on writes
- [ ] Supabase RLS on every table; service key server-only
- [ ] Health endpoint; keep-alive; backups + tested restore

**Security**
- [ ] Security headers + CSP; CORS minimal
- [ ] No secrets in repo; secret scanning + push protection; Dependabot; `npm audit`
- [ ] XSS audit of all `set:html`; sanitized Markdown
- [ ] AI guardrails + budget breaker
- [ ] 2FA on GitHub, Cloudflare, Supabase, registrar, OpenRouter
- [ ] Turnstile → signed session token on `/api/ask`; Origin check on writes
- [ ] Bot Fight Mode, free WAF rules, zone rate-limit rule on `/api/*`
- [ ] Cloudflare Access in front of `/admin`
- [ ] Vote-fraud limits + spike detection on feedback
- [ ] Actions pinned to SHAs, minimal permissions, no secrets for fork PRs
- [ ] Supabase: anon has no write grants; redirect URLs locked; only `public` schema exposed
- [ ] Alerts on budget/429/Turnstile/DB spikes; `security.txt` published; ZAP baseline scan passed

**Frontend & UX**
- [ ] Mobile-first, low-data mode, reduced motion
- [ ] WCAG 2.2 AA; keyboard; focus; alt text
- [ ] 404 (Bobby), 500, offline page; loading and empty states
- [ ] PWA manifest + service worker (exists — re-test)

**SEO & sharing**
- [ ] Titles/descriptions per page; canonical URLs; sitemap.xml; robots.txt
- [ ] Structured data (HowTo for workflows, FAQ where honest)
- [ ] OG images per workflow

**Observability**
- [ ] Analytics (cookie-less); Workers logs; uptime monitor; stats page

**Legal & trust**
- [ ] Privacy policy, terms, attributions (CC BY-SA), no-affiliate statement
- [ ] Data deletion works

**Docs**
- [ ] README (honest), HOW-IT-WORKS (your words), RUNBOOK, CONTRIBUTING, LICENSE (MIT exists)

## D2. Cost table

| Item | Cost |
|---|---|
| Cloudflare (Workers, KV, Vectorize, Workers AI allocation, Turnstile, DNS, Analytics) | ₹0 within free limits |
| Supabase (2 projects) | ₹0 within free limits |
| GitHub (repo, Actions on public repo) | ₹0 |
| Domain year 1 | ₹0 (Student Pack) |
| Domain year 2+ | Paid renewal (`.me` is the cheapest of the Pack options; check current price) — or fall back to free `*.workers.dev` |
| OpenRouter | ₹0 (50 free req/day). Optional one-time $10 credit raises free limit to 1,000/day |
| Colab (training) | ₹0 (free GPU, time-limited sessions); renting a GPU only for optional M5 |

## D3. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Scope is far bigger than available time | Phases end live; cut from the bottom; frontend last |
| Free-tier limits change | Limits recorded with dates (§D6); re-check before each phase |
| Supabase pauses | Heartbeat; user features degrade gracefully |
| AI budget exhausted | Cache, pre-generated answers, fallback, friendly 503 |
| Stale or wrong guides | Watchdog + confidence + reports + re-verification queue |
| Owner can't explain code (interview risk) | "You write" tasks each phase; HOW-IT-WORKS doc; teach-back sessions |
| Copyright (Bobby tribute) | Text nods only; no images/logos/clips |
| Scraping legal issues | Official APIs/feeds only; respect terms; attribution |

## D4. Decisions log (ADRs)

| # | Decision | Why | Alternatives rejected |
|---|---|---|---|
| 1 | Cloudflare Workers static assets for hosting | Cloudflare's current recommendation for new projects; one deploy for site + API | Pages (still fine), Firebase (needs paid Blaze plan for functions) |
| 2 | Content in Git, user data in Supabase | Reviewable, versioned content; DB outage doesn't break the site | All in DB |
| 3 | Client-side search | Free, instant, avoids 10 ms CPU limit | Server search |
| 4 | Vectorize for embeddings | Same platform as Worker; independent of Supabase pause | pgvector in Supabase |
| 5 | Scrapers in GitHub Actions | No CPU limits, reviewable commits | Worker cron for everything |
| 6 | OAuth-only accounts first | No passwords, no email infra | Email/password, magic links |
| 7 | No fine-tuning until eval proves the need | Cheapest path to quality; explainable | Fine-tune first |
| 8 | Frontend redesign last | Stable APIs first; UI built once | Design-first |
| 9 | `.me` domain via Namecheap | Cheapest renewal among Pack options | `.tech` (expensive renewal) |
| 10 | Claude writes the 404 page; HOW-IT-WORKS isn't needed to finish a phase (23 Dec 2026) | Owner's decision; the owner writes HOW-IT-WORKS separately | Both as "You write" tasks in Phase 0 |
| 11 | Explaining the four pieces isn't needed to finish Phase 0 (23 Dec 2026) | Owner's decision | Keeping it in Phase 0's "Done when" |

## D5. Glossary (plain language)

| Term | Meaning |
|---|---|
| **PRD / TRD** | Product / Technical Requirements Document — what to build / how to build it |
| **Worker** | Small program that runs on Cloudflare's servers worldwide, handles web requests |
| **Static assets** | Pre-built files (HTML, CSS, JS) served as-is |
| **KV** | Simple key→value storage on Cloudflare (good for small cached data) |
| **Vectorize** | Database for embeddings (number lists that capture meaning) |
| **Embedding** | Turning text into numbers so similar meanings are close together |
| **RAG** | Retrieval-Augmented Generation — fetch relevant content first, then let the AI answer only from it |
| **Neuron (Workers AI)** | Cloudflare's unit for measuring AI compute |
| **Supabase** | Hosted Postgres database + sign-in system |
| **RLS** | Row Level Security — database rules so each user sees only their own rows |
| **JWT** | Signed token proving who a signed-in user is |
| **OAuth** | "Sign in with GitHub/Google" |
| **Turnstile** | Cloudflare's free, mostly invisible bot check (like CAPTCHA) |
| **CSP** | Content Security Policy — browser rule about which scripts/sources are allowed |
| **HSTS** | Tells browsers to always use HTTPS for your domain |
| **DNSSEC** | Signs DNS records so they can't be faked |
| **SPF / DMARC** | DNS records that stop others sending email pretending to be your domain |
| **BM25** | Standard formula for ranking text search results |
| **Topological sort** | Ordering tasks so every task comes after what it depends on |
| **LoRA** | Cheap fine-tuning method that trains a small add-on instead of the whole model |
| **Eval set** | Fixed list of test questions with known right answers, used to measure quality |
| **CI** | Continuous Integration — automatic tests on every push |
| **Fixture** | Saved sample data used in tests |

## D6. Sources for platform limits (checked 18 Dec 2026 — re-check before each phase)

- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits
- Cloudflare Workers pricing (KV, logs): https://developers.cloudflare.com/workers/platform/pricing/
- Workers AI pricing (10,000 neurons/day free): https://developers.cloudflare.com/workers-ai/platform/pricing/
- Workers AI LoRA adapters: https://developers.cloudflare.com/workers-ai/features/fine-tunes/loras/
- Vectorize pricing/limits: https://developers.cloudflare.com/vectorize/platform/pricing/ · https://developers.cloudflare.com/vectorize/platform/limits
- Workers static assets vs Pages: https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/ · https://blog.cloudflare.com/full-stack-development-on-cloudflare-workers/
- Workers Rate Limiting binding: https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- Turnstile plans: https://developers.cloudflare.com/turnstile/plans
- Supabase pricing & pausing: https://supabase.com/pricing · https://supabase.com/kb/faqs/platform/free-project-pausing
- OpenRouter limits: https://openrouter.ai/docs/api/reference/limits
- GitHub Student Developer Pack: https://education.github.com/pack · https://name.com/partner/github-students

---

*End of document. Next step: when the owner says "make the plan," Phase 0 is broken into day-by-day tasks.*
