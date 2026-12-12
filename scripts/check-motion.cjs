const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      reducedMotion: 'no-preference',
    });
    const errors = [];
    page.setDefaultTimeout(6000);
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(pathToFileURL(path.resolve('Side-A.html')).href + '#explanatory');
    await page.waitForFunction(() => entry === 1);
    const center = () => page.locator('[data-wave] path').nth(4).getAttribute('d');
    const start = await center();
    await page.keyboard.press('r');
    await page.waitForFunction(() => entry < 0.5);
    assert.notEqual(await center(), start);
    await page.waitForFunction(() => entry === 1);
    assert.equal(await center(), start);
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(() => p > 0.23 && p < 0.75);
    await page.keyboard.press('ArrowLeft');
    await page.waitForFunction(() => p === 0);
    assert.equal(await center(), start);
    const result = await page.evaluate(() => {
      const paths = Array.from(document.querySelectorAll('[data-wave] path'));
      const at = (t) => {
        active.render(t);
        return paths.map((el) => [el.isConnected, el.getAttribute('d'), el.getTotalLength()]);
      };
      const forward = Array.from({ length: 101 }, (_, i) => at(i / 100));
      const reverse = Array.from({ length: 101 }, (_, i) => at((100 - i) / 100)).reverse();
      return {
        matches: JSON.stringify(forward) === JSON.stringify(reverse),
        strokes: paths.length,
        visible: forward.flat().every(([live, d, len]) => live && len > 0 && !d.includes('NaN')),
      };
    });
    assert.deepEqual(result, { matches: true, strokes: 9, visible: true });
    await page.evaluate(() => {
      window.count = 0;
      window.monitor = new MutationObserver(() => count++);
      monitor.observe(screenEl, { attributes: true, childList: true, subtree: true });
    });
    await page.waitForTimeout(350);
    assert.equal(await page.evaluate(() => count), 0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('r');
    assert.deepEqual(await page.evaluate(() => [entry, p]), [1, 1]);
    const blend = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 2;
      const c = canvas.getContext('2d');
      for (const i of [0, 1]) {
        c.fillStyle = i ? 'red' : 'blue';
        c.fillRect(0, 0, 2, 2);
        story.data.cues[i].image = canvas.toDataURL();
      }
      switchTo('cinematic', false);
      active.render(titleEnd + (1 - titleEnd) * 0.5);
      const overlay = active.root.lastElementChild;
      return [
        overlay.style.opacity,
        ...Array.from(overlay.children)
          .slice(0, 2)
          .map((el) => el.style.opacity),
      ];
    });
    assert.deepEqual(blend.slice(0, 2), ['1', '1']);
    assert.ok(Math.abs(+blend[2] - 0.5) < 0.001);
    assert.deepEqual(errors, []);
    console.log(
      'Entrance, replay, interruption, 101 forward and reverse positions, idle hold and reduced motion passed.',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
