// Check that palette and text survive export, font loading, seeking and long content.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(pathToFileURL(path.resolve('Stillpoint.html')).href);
    await page.locator('#example').click();
    await page.selectOption('#palette', 'nocturne');
    await page.selectOption('#emphasis', 'plain');
    await page.frameLocator('#preview').locator('.sp-type:not([hidden]) .sp-title').waitFor();
    const out = await page.evaluate(() => html());
    assert.ok(out.includes('"palette":"nocturne"') && out.includes('"emphasis":"plain"'));
    await page.evaluate(() => (dirty = false));
    await page.goto(pathToFileURL(path.resolve('Side-A.html')).href);
    const result = await page.evaluate(async () => {
      await document.fonts.ready;
      const fonts = Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => [f.family, f.style]);
      const problems = [];
      const trials = [
        ['Side A', 'Twenty minutes'],
        ['First light', 'Track one'],
        [
          'A longer title for a live talk about listening to music together',
          'A single sentence with the detail a listener needs to make sense of the image.',
        ],
        ['A'.repeat(68), 'M'.repeat(130)],
        ['Çağdaş müzik', 'İstanbul'],
        ['Silence', ''],
      ];
      let frames = 0;
      for (const palette of Object.keys(directions)) {
        for (const mode of story.modes) {
          story.data.palette = palette;
          const original = story.data.cues;
          story.data.cues = trials.map(([headline, caption]) => ({ headline, caption, value: 45 }));
          switchTo(mode);
          await document.fonts.ready;
          for (let i = 0; i < trials.length; i++) {
            active.render(i);
            frames++;
            const title = active.root.querySelector(':scope > .sp-type:not([hidden]) .sp-title'),
              box = title.parentElement;
            const caption = box.querySelector('.sp-label');
            if (!caption.textContent && caption.offsetHeight > 0)
              problems.push([mode, i, 'empty label']);
            if (
              title.scrollWidth > box.offsetWidth + 3 ||
              caption.scrollWidth > box.offsetWidth + 3 ||
              box.offsetHeight > (mode === 'hybrid' ? 490 : 600)
            )
              problems.push([mode, i, title.scrollWidth, caption.scrollWidth, box.offsetHeight]);
          }
          story.data.cues = original;
        }
      }
      return { fonts, frames, problems };
    });
    console.log(result);
    assert.deepEqual(errors, []);
    assert.deepEqual(result.problems, []);
    for (const [family, style] of [
      ['Fraunces', 'normal'],
      ['Fraunces', 'italic'],
      ['DM Sans', 'normal'],
    ])
      assert.ok(result.fonts.some(([f, s]) => f.includes(family) && s === style));
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
