const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const path = require('path');
const PAGE_URL = 'file://' + path.join(__dirname, '..', 'index.html');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 430, height: 900 } });

  const errors = [];
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });

  let fail = 0;
  const ok = (c, m) => { console.log((c ? '  ok   ' : '  FAIL ') + m); if (!c) fail++; };

  await page.goto(PAGE_URL);
  await page.waitForSelector('.deck-row');

  /* ---- home ---- */
  const decks = await page.locator('.deck-row').count();
  ok(decks === 9, `home lists 9 decks (got ${decks})`);
  const dueText = await page.locator('#global-stats .stat').first().innerText();
  ok(/218/.test(dueText), `all 218 cards start due (got "${dueText.replace(/\n/g,' ')}")`);
  ok(await page.locator('.mode-card').count() === 4, '4 modes offered');

  /* ---- setup ---- */
  await page.locator('.mode-card[data-mode="drill"]').click();
  await page.waitForSelector('#btn-start');
  ok(/20 cards in this session/.test(await page.locator('#setup-count').innerText()), 'default session is 20 cards');

  // narrow to one deck, verify the count tracks
  await page.locator('#setup-decks .chip[data-deck="st-upper"]').click();  // deselect-all-but is not a thing; toggles off
  await page.locator('#setup-decks .chip').first().click();                // "All decks"
  await page.locator('#setup-scope .chip[data-scope="new"]').click();
  ok(/available/.test(await page.locator('#setup-count').innerText()), 'scope change recomputes count');
  await page.locator('#setup-len .chip[data-len="10"]').click();
  ok(/10 cards in this session/.test(await page.locator('#setup-count').innerText()), 'length chip applies');

  /* ---- drill: typing fallback (no SpeechRecognition in headless) ---- */
  await page.locator('#btn-start').click();
  await page.waitForSelector('#q-text');
  ok((await page.locator('#q-text').innerText()).length > 10, 'question rendered');
  ok(/Card 1 of 10/.test(await page.locator('#drill-counter').innerText()), 'counter shows 1 of 10');
  // Headless Chromium constructs a recogniser that never fires an event, which is
  // exactly the dead-service case the watchdog exists for: it must give up and
  // fall back to typing rather than hang on "Listening...".
  const t0 = Date.now();
  await page.locator('#btn-mic').click();
  await page.waitForSelector('#typed', { timeout: 12000 });
  const waited = Date.now() - t0;
  ok(waited < 10000, `dead speech service falls back to typing in ${waited}ms`);
  ok(/unavailable/i.test(await page.locator('#mic-label').innerText()), 'mic label explains speech is unavailable');

  // Answer with the card's own model answer -> should score 100%
  const modelAnswer = await page.evaluate(() => {
    const q = document.getElementById('q-text').textContent;
    for (const d of window.DECKS) for (const c of d.cards) if (c.q === q || c.teach === q) return c.a;
    return '';
  });
  ok(modelAnswer.length > 0, 'located the model answer for the shown card');
  await page.locator('#typed').fill(modelAnswer);
  await page.locator('#btn-submit-typed').click();
  await page.waitForSelector('#result:not([hidden])');
  const pct = await page.locator('#result .pct').innerText();
  ok(pct === '100%', `model answer scores 100% in the UI (got ${pct})`);
  ok(await page.locator('.term.miss').count() === 0, 'no missed terms shown');
  ok(await page.locator('.term.hit').count() > 0, 'hit terms shown');
  ok(/full answer/i.test(await page.locator('#result').innerText()), 'full answer revealed');

  await page.locator('#btn-next').click();
  await page.waitForFunction(() => /Card 2 of 10/.test(document.getElementById('drill-counter').textContent));
  ok(true, 'next advances to card 2');

  // A deliberately poor answer should band weak
  await page.locator('#btn-mic').click();
  await page.locator('#typed').fill('um I am not really sure about this one');
  await page.locator('#btn-submit-typed').click();
  await page.waitForSelector('#result:not([hidden])');
  ok(await page.locator('#result.weak').count() === 1, 'poor answer bands as weak');

  /* ---- skip through the rest, land on summary ---- */
  await page.locator('#btn-next').click();
  for (let i = 0; i < 8; i++) {
    await page.waitForSelector('#btn-skip');
    await page.locator('#btn-skip').click();
  }
  await page.waitForSelector('#score-ring');
  ok(true, 'session ends on the summary screen');
  ok(await page.locator('.miss-item').count() >= 9, 'misses listed for review');
  ok(/answered/.test(await page.locator('#summary-stats').innerText()), 'summary stats rendered');

  /* ---- progress persisted ---- */
  await page.locator('#btn-done').click();
  await page.waitForSelector('.deck-row');
  const seen = await page.evaluate(() => SRS.globalStats().seen);
  ok(seen === 10, `progress saved for all 10 cards (got ${seen})`);
  const stillDue = await page.evaluate(() => SRS.globalStats().due);
  ok(stillDue < 218, `answered cards left the due pool (due now ${stillDue})`);

  /* ---- flashcards ---- */
  await page.locator('.mode-card[data-mode="cards"]').click();
  await page.waitForSelector('#btn-start');
  await page.locator('#setup-len .chip[data-len="10"]').click();
  await page.locator('#btn-start').click();
  await page.waitForSelector('#flip-card');
  ok((await page.locator('#card-front').innerText()).length > 10, 'flashcard front renders');
  ok(await page.locator('#grade-row').isHidden(), 'grade buttons hidden before flip');
  await page.locator('#flip-card').click();
  await page.waitForSelector('#grade-row:not([hidden])');
  ok(await page.locator('.flip-card.flipped').count() === 1, 'card flips');
  await page.locator('.grade-btn.good').click();
  await page.waitForFunction(() => /Card 2 of/.test(document.getElementById('drill-counter').textContent));
  ok(true, 'grading advances the flashcard deck');

  /* ---- settings + export ---- */
  await page.locator('#btn-settings').click();
  await page.waitForSelector('#set-rate');
  ok(/cards have progress saved/.test(await page.locator('#data-summary').innerText()), 'settings shows saved-progress summary');
  const dl = page.waitForEvent('download');
  await page.locator('#btn-export').click();
  const file = await dl;
  ok(file.suggestedFilename() === 'pt-study-progress.json', 'export produces a JSON download');

  /* ---- reload: progress survives ---- */
  await page.goto(PAGE_URL);
  await page.waitForSelector('.deck-row');
  const afterReload = await page.evaluate(() => SRS.globalStats().seen);
  ok(afterReload === 11, `progress survives reload (got ${afterReload})`);

  /* ---- responsive: no horizontal scroll ---- */
  for (const w of [320, 430, 768, 1280]) {
    await page.setViewportSize({ width: w, height: 900 });
    const over = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    ok(!over, `no horizontal overflow at ${w}px`);
  }

  await page.screenshot({ path: '/tmp/pt-study-home.png', fullPage: true });

  console.log(errors.length ? '\nJS errors:\n' + errors.join('\n') : '\nno JS errors');
  if (errors.length) fail += errors.length;
  console.log(fail ? `\n${fail} UI FAILURE(S)` : '\nUI: all checks passed');
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
