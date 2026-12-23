// HELPinhex freshness engine — orchestrator
// Runs every connector; each is isolated (one failing source never kills the others).
// Run manually:  node scrapers/run-all.mjs
// Or on GitHub: the "Run workflow" button of .github/workflows/scrapers.yml. (Daily timer: planned, Phase 3.)

const scrapers = ['./hugging-face.mjs', './github.mjs', './hackernews.mjs', './producthunt.mjs', './devto.mjs', './openrouter.mjs', './events.mjs'];

for (const s of scrapers) {
  try {
    await import(s);
  } catch (e) {
    console.error(`[fresh] could not run ${s}: ${e.message}`);
  }
}

// Compile the RAG brain: catalog + fresh feeds -> knowledge.json (HEX chatbot)
try {
  await import('./knowledge-pack.mjs');
} catch (e) {
  console.error(`[knowledge] FAILED: ${e.message}`);
}
console.log('[fresh] run complete.');
