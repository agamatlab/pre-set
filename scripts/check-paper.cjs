const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const p = await browser.newPage({
        viewport: { width: 1440, height: 900 },
        reducedMotion: 'reduce',
      }),
      errors = [];
    p.setDefaultTimeout(4500);
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('dialog', (d) => d.accept());
    await p.goto(pathToFileURL(path.resolve('Stillpoint.html')).href);
    const click = (id) => p.locator('#' + id).click();
    const [speaker] = await Promise.all([p.waitForEvent('popup'), click('outline')]);
    await click('present');
    await p.waitForTimeout(400);
    const frame = p.frameLocator('#presenter iframe');
    await frame.locator('#screen').click({ position: { x: 930, y: 400 } });
    await speaker.getByText('Follow the gold bar.').waitFor();
    assert.ok(await frame.locator('#notes').isHidden());
    await click('leave');
    await click('new');
    await p.selectOption('#layout', 'figure');
    await p.locator('#image').setInputFiles(path.resolve('Proof.png'));
    await p.waitForFunction(() => deck.data.cues[0].image?.startsWith('data:'));
    await click('duplicate');
    await p.fill('#headline', 'Look here');
    await p.locator('#zoom').fill('1.6');
    await p.check('#spot');
    await p.waitForTimeout(500);
    const state = await p.evaluate(() => {
      const w = document.querySelector('#preview').contentWindow;
      return [0, 0.5, 1, 0.5, 0].map((t) => {
        w.go(t, true);
        return w.document.querySelector('.photo img').style.transform;
      });
    });
    assert.equal(state[0], state[4]);
    assert.equal(state[1], state[3]);
    assert.notEqual(state[0], state[1]);
    await click('add');
    await p.selectOption('#layout', 'rows');
    await p.fill('#cell0', 'Baseline');
    await p.fill('#cell1', 'Observed');
    await p.waitForTimeout(500);
    await p.frameLocator('#preview').getByText('Observed').waitFor();
    await p.selectOption('#layout', 'compare');
    const data = 'Time in seconds,Cut,Direct,Staged\nOne,77,43,56\nTwo,16,32,37';
    await p.fill('#series', data.replaceAll(',', '\t'));
    await p.waitForFunction(() => cue().series.includes('Time in seconds,Cut'));
    await p.waitForTimeout(420);
    await p
      .frameLocator('#preview')
      .getByText('Time in seconds', { exact: true })
      .last()
      .waitFor({ state: 'attached' });
    await p.fill('#series', 'Invalid');
    assert.equal(await p.evaluate(() => cue().series), data);
    await p.fill('#series', data);
    await click('duplicate');
    await p.selectOption('#phase', '2');
    await p.waitForTimeout(480);
    const graph = await p.evaluate(() => {
      const w = $('preview').contentWindow;
      const snap = (t) => {
        w.go(t, true);
        const plate = [...w.document.querySelectorAll('.compare .plate')].find(
          (n) =>
            w.getComputedStyle(n).visibility === 'visible' &&
            +w.getComputedStyle(n.parentNode).opacity === 1,
        );
        const rect = plate.querySelectorAll('.datum rect')[2];
        return Number(rect.getAttribute('width'));
      };
      return [index - 1, index - 0.11, index, index - 0.11, index - 1].map(snap);
    });
    assert.equal(graph[0], graph[4]);
    assert.equal(graph[1], graph[3]);
    assert.ok(graph[2] > graph[1] && graph[1] > graph[0]);
    const out = await p.evaluate(() => html());
    const exported = await browser.newPage({ reducedMotion: 'reduce' });
    exported.on('pageerror', (e) => errors.push(e.message));
    exported.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push(r.url());
    });
    await exported.setContent(out);
    await exported.keyboard.press('End');
    await exported
      .locator('.compare:visible')
      .last()
      .getByText('Time in seconds', { exact: true })
      .waitFor();
    assert.deepEqual(errors, []);
    console.log(
      'Notes sync, audience view, figure camera reversal, evidence editing, graph data and offline export passed.',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
