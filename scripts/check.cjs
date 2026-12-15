// Run after npm ci and npm run browser. CHROME=1 uses installed Chrome.
const { chromium } = require('playwright'),
  fs = require('node:fs'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url'),
  assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const page = await browser.newPage({
      viewport: { width: 960, height: 540 },
      reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('request', (req) => {
      if (/^https?:/.test(req.url())) errors.push(req.url());
    });
    await page.goto(pathToFileURL(path.resolve(process.argv[2] || 'Side-A.html')).href);
    // Include the browser tab, source line, hidden controls and accessible names.
    const labels = await page.evaluate(() => [
      document.title, story.source, ...story.notes, ...(story.cueTitles || []),
      ...(story.pauses || []).flatMap(c => [c.title, c.note ?? '']),
      ...Array.from(document.querySelectorAll('#controls button'), b =>
        [b.textContent, b.title, b.getAttribute('aria-label')].join(' ')),
    ]);
    const separator = /[\u{b7}\u{2022}\u{22c5}]/u;
    assert(!labels.some(label => separator.test(label)), 'Check player copy for dot separators');
    await page.addStyleTag({ content: '#controls{display:none!important}' });
    // Capture the whole stage, even if this is a docked rehearsal file.
    if (await page.locator('#notes').isVisible()) await page.keyboard.press('h');
    const out = process.argv[3];
    if (out) fs.mkdirSync(out, { recursive: true });
    const [names, n] = await page.evaluate(() => [story.modes, story.notes.length]);
    const pauses = await page.evaluate(() => story.pauses || []);
    const before = slide => pauses.filter(c => c.slide === slide);
    const press = (k) => page.keyboard.press(k);
    for (const [i, name] of names.entries()) {
      await press('Home');
      if (i < 9) await press(String(i + 1));
      else await page.evaluate(name => switchTo(name, false), name);
      await page.evaluate(() => controls.classList.remove('show'));
      const duplicateIds = await page.evaluate(() => {
        const ids = Array.from(document.querySelectorAll('[id]'), element => element.id);
        return ids.filter((id, i) => ids.indexOf(id) !== i);
      });
      assert.deepEqual(duplicateIds, [], 'Duplicate IDs in ' + name + ': ' + duplicateIds.join(', '));
      for (let j = 0; j < n; j++) {
        for (const [index, cue] of before(j + 1).entries()) {
          await press('ArrowRight');
          assert.deepEqual(await page.evaluate(() => [p, target]), [j - 1 + cue.at, j]);
          assert.equal(await page.locator('#notes p').textContent(), cue.note ?? cue.title);
          if (out) await page.screenshot({path: path.join(out, name + '-' + j + '-pause-' + index + '.png')});
        }
        if (j) await press('ArrowRight');
        const state = await page.evaluate(() => [
          current,
          p,
          document.querySelectorAll('#screen > .stage').length,
          /NaN|undefined/.test(screenEl.textContent),
        ]);
        assert.deepEqual(state, [name, j, 1, false]);
        const text = await page.locator('#screen').textContent();
        assert.doesNotMatch(text, separator, name + ' cue ' + (j + 1));
        const publicCue = await page.evaluate(i =>
          story.audience ? (story.cueTitles?.[i] ?? 'Cue ' + (i + 1)) : null, j);
        if (publicCue !== null) {
          await press('h');
          assert.equal(await page.locator('#notes').isVisible(), true);
          assert.equal(await page.locator('#notes p').textContent(), publicCue);
          assert.equal(await page.locator('#notes #legend').textContent(), 'Current cue');
          await press('h');
        }
        if (out) await page.screenshot({ path: path.join(out, name + '-' + j + '.png') });
      }
      for (let j = n - 2; j >= 0; j--) {
        for (const cue of before(j + 2).reverse()) {
          await press('ArrowLeft');
          assert.equal(await page.evaluate(() => p), j + cue.at);
        }
        await press('ArrowLeft');
        assert.equal(await page.evaluate(() => p), j);
      }
      await page.evaluate(() => {
        for (let i = 0; i < last; i++) {
          active.render(i + 0.33);
          active.render(i + 0.66);
        }
        active.render(0);
      });
      console.log(name, n, 'holds and reverse OK');
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    await press('h');
    assert.equal(await page.locator('#notes').isVisible(), true);
    await press('h');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    if (n > 1) {
      await press('Space');
      await page.waitForTimeout(180);
      await press('ArrowLeft');
      await page.waitForFunction(() => p === 0);
      await press('Space');
      for (const cue of before(2)) {
        await page.waitForFunction(at => p === at, cue.at);
        await press('Space');
      }
      await page.waitForFunction(() => p === 1);
      await press('1');
      assert.equal(await page.evaluate(() => p), 1);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
