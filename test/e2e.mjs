// End-to-end browser tests.
//
// Serves the app from disk, drives it in headless Chromium, and asserts on
// what a user would actually see. Headless Chromium exposes the speech APIs
// but never delivers audio, which conveniently exercises the dead-mic paths.
//
// Run with: npm run test:e2e

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  // Refuse to serve outside the project directory.
  if (!filePath.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(filePath)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const BASE = `http://127.0.0.1:${server.address().port}`;

// Playwright may be installed globally in this environment.
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = await import('/opt/node22/lib/node_modules/playwright/index.mjs')); }


const errors = [];
const browser = await chromium.launch();
const page = await browser.newPage();
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));

const step = async (name, fn) => {
  try { await fn(); console.log('  ok  ' + name); }
  catch (e) { console.log('FAIL  ' + name + '\n      ' + e.message.split('\n')[0]); errors.push(name); }
};

await page.goto(`${BASE}/index.html`);
await page.waitForTimeout(600);

await step('app boots with empty state', async () => {
  const t = await page.textContent('#empty-state h2');
  if (!t.includes('Nothing in here yet')) throw new Error('got: ' + t);
});

await step('warns when the browser has no speech recognition', async () => {
  const ctx = await browser.newPage();
  await ctx.addInitScript(() => {
    delete window.SpeechRecognition;
    delete window.webkitSpeechRecognition;
  });
  await ctx.goto(`${BASE}/index.html`);
  await ctx.waitForTimeout(400);
  const notice = await ctx.textContent('.notice');
  if (!/not listen|no voice support/i.test(notice)) throw new Error('notice: ' + notice);
  await ctx.close();
});

await step('loads the sample deck', async () => {
  await page.click('[data-action="load-starter"]');
  await page.waitForTimeout(400);
  const title = await page.textContent('#deck-title');
  if (!title.includes('Sample')) throw new Error('got: ' + title);
  const count = await page.textContent('#card-count');
  if (!count.includes('25')) throw new Error('card count: ' + count);
});

await step('empty state disappears once a deck exists', async () => {
  await page.click('.brand');
  await page.waitForTimeout(250);
  if (await page.locator('#empty-state').isVisible()) throw new Error('empty state still showing with decks present');
  if (await page.locator('.deck-card').count() !== 1) throw new Error('expected 1 deck card');
  await page.locator('.deck-card').first().click();
  await page.waitForTimeout(250);
});

await step('offers all four study modes', async () => {
  const n = await page.locator('.mode-card').count();
  if (n !== 4) throw new Error('modes: ' + n);
  const disabled = await page.locator('.mode-card[disabled]').count();
  if (disabled !== 0) throw new Error(disabled + ' modes disabled');
});

await step('starts a quiz session', async () => {
  await page.locator('.mode-card').first().click();
  await page.waitForTimeout(400);
  const prompt = await page.textContent('#study-prompt');
  if (!prompt.trim()) throw new Error('no prompt rendered');
  const counter = await page.textContent('#study-counter');
  if (!counter.includes('/')) throw new Error('counter: ' + counter);
});

await step('the keyboard is always reachable mid-session', async () => {
  // Headless Chromium accepts the recognizer but never delivers audio, which
  // is exactly the dead-mic case the "Type instead" escape hatch exists for.
  if (await page.locator('#fallback').isVisible()) throw new Error('fallback should start hidden when a recognizer exists');
  await page.click('#type-toggle');
  await page.waitForSelector('#fallback:not([hidden])', { timeout: 2000 });
});

let firstPrompt;
await step('grades a typed answer and shows feedback', async () => {
  firstPrompt = await page.textContent('#study-prompt');
  await page.fill('#typed-answer', 'stabilization endurance strength endurance hypertrophy maximal strength power');
  await page.click('[data-action="submit-typed"]');
  await page.waitForTimeout(300);
  const result = await page.textContent('#result');
  if (!result.includes('%')) throw new Error('no score shown: ' + result);
});

await step('advances to the next card', async () => {
  await page.waitForTimeout(1400);
  const counter = await page.textContent('#study-counter');
  if (!counter.startsWith('2')) throw new Error('did not advance, counter: ' + counter);
});

await step('a wrong answer is scored low and reveals the answer', async () => {
  await page.fill('#typed-answer', 'i have absolutely no idea what this is');
  await page.click('[data-action="submit-typed"]');
  await page.waitForTimeout(300);
  const cls = await page.getAttribute('#result', 'class');
  if (!/missed|shaky/.test(cls)) throw new Error('verdict class: ' + cls);
});

await step('quits back to a session summary', async () => {
  await page.waitForTimeout(1200);
  await page.click('[data-action="quit"]');
  await page.waitForTimeout(300);
  const hero = await page.textContent('#score-hero');
  if (!hero.includes('%')) throw new Error('summary: ' + hero);
});

await step('progress screen reflects the session', async () => {
  await page.click('[data-nav="stats"]');
  await page.waitForTimeout(300);
  const stats = await page.textContent('#stat-row');
  if (!stats.includes('25')) throw new Error('stats: ' + stats);
  const sessions = await page.locator('.session').count();
  if (sessions < 1) throw new Error('no sessions recorded');
});

await step('paste flow turns text into cards', async () => {
  await page.click('[data-nav="home"]');
  await page.waitForTimeout(200);
  await page.click('[data-action="new-deck"]');
  await page.waitForTimeout(200);
  await page.fill('#paste-deck-name', 'Chapter 7 test');
  await page.fill('#paste-input', `Q: What is autogenic inhibition?
A: The process where the Golgi tendon organ signals a muscle to relax under prolonged tension.

Q: What are the three phases of stretching?
A: Static; active; dynamic`);
  await page.click('[data-action="parse"]');
  await page.waitForTimeout(300);
  const summary = await page.textContent('#review-summary');
  if (!summary.includes('2 cards')) throw new Error('review summary: ' + summary);
});

await step('saves reviewed cards into a new deck', async () => {
  await page.click('[data-action="save"]');
  await page.waitForTimeout(400);
  const title = await page.textContent('#deck-title');
  if (!title.includes('Chapter 7 test')) throw new Error('deck title: ' + title);
  const count = await page.textContent('#card-count');
  if (!count.includes('2')) throw new Error('count: ' + count);
});

await step('the deck screen restores from its URL after a reload', async () => {
  await page.reload();
  await page.waitForTimeout(500);
  const title = await page.textContent('#deck-title');
  if (!title.includes('Chapter 7 test')) throw new Error('title after reload: ' + title);
});

await step('both decks persist across the reload', async () => {
  await page.click('.brand');
  await page.waitForTimeout(300);
  const decks = await page.locator('.deck-card').count();
  if (decks !== 2) throw new Error('decks after reload: ' + decks);
});

await step('deck menu offers explicit actions and cancels cleanly', async () => {
  await page.locator('.deck-card').first().click();
  await page.waitForTimeout(250);
  await page.click('[data-action="deck-menu"]');
  await page.waitForTimeout(200);
  const labels = await page.locator('.choice-list .btn').allTextContents();
  const expected = ['Rename deck', 'Reset review progress', 'Export this deck', 'Delete deck'];
  if (JSON.stringify(labels) !== JSON.stringify(expected)) throw new Error('menu: ' + labels.join('|'));
  await page.click('.modal .row .btn');
  await page.waitForTimeout(200);
  if (await page.locator('.modal-backdrop').count() !== 0) throw new Error('cancel left the modal open');
  if (await page.locator('#deck-title').count() !== 1) throw new Error('cancel navigated away from the deck');
});

await step('reset progress clears review history but keeps cards', async () => {
  const before = await page.locator('.study-card').count();
  await page.click('[data-action="deck-menu"]');
  await page.waitForTimeout(200);
  await page.locator('.choice-list .btn', { hasText: 'Reset review progress' }).click();
  await page.waitForTimeout(200);
  await page.locator('.modal .btn-danger').click();
  await page.waitForTimeout(300);
  const after = await page.locator('.study-card').count();
  if (after !== before) throw new Error(`cards changed: ${before} -> ${after}`);
  const summary = await page.textContent('#deck-summary');
  if (!/25 cards · 25 due now/.test(summary)) throw new Error('summary: ' + summary);
});

await step('settings screen renders', async () => {
  await page.click('[data-nav="settings"]');
  await page.waitForTimeout(150);
  const ranges = await page.locator('input[type="range"]').count();
  if (ranges !== 3) throw new Error('ranges: ' + ranges);
});

await page.click('[data-nav="home"]');
await page.waitForTimeout(300);

await browser.close();
server.close();
console.log(errors.length ? '\nPROBLEMS:\n' + errors.join('\n') : '\nAll steps passed, no console errors.');
process.exit(errors.length ? 1 : 0);
