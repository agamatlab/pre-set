const { chromium } = require('playwright'),
  { pathToFileURL } = require('node:url'),
  path = require('node:path'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
(async () => {
  const temp = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'studio-check-'));
  const b = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const p = await b.newPage({ viewport: { width: 1380, height: 860 }, reducedMotion: 'reduce' }),
      errors = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    p.on('dialog', (d) => d.accept());
    p.setDefaultTimeout(4000);
    await p.goto(pathToFileURL(path.resolve('Stillpoint.html')).href);
    await p.waitForTimeout(480);
    if (process.argv[2]) await p.screenshot({ path: process.argv[2] });
    const click = (id) => p.locator('#' + id).click();
    await click('example');
    await click('next');
    assert.equal(await p.inputValue('#headline'), 'First light');
    await click('new');
    await p.fill('#title', 'Rehearsal');
    await p.fill('#headline', 'Opening');
    await click('add');
    await p.fill('#headline', 'Second cue');
    await p.fill('#value', '55');
    await click('duplicate');
    await click('up');
    await click('remove');
    await p.locator('#styles button').nth(2).click();
    await p.waitForTimeout(500);
    await p.frameLocator('#preview').getByText('55%').waitFor();
    await p.locator('#image').setInputFiles(path.resolve('Proof.png'));
    await p.waitForFunction(() => document.querySelector('#front').disabled === false);
    await p.waitForTimeout(300);
    await click('present');
    await p.waitForTimeout(400);
    await p.keyboard.press('Escape');
    await p.locator('#presenter').waitFor({ state: 'hidden' });
    async function download(id, name) {
      const [d] = await Promise.all([p.waitForEvent('download'), click(id)]);
      const file = path.join(temp, name);
      await d.saveAs(file);
      return file;
    }
    const project = await download('save', 'studio.json'),
      html = await download('export', 'talk.html');
    await click('example');
    await p.locator('#upload').setInputFiles(project);
    await p.waitForFunction(() => document.querySelector('#title').value === 'Rehearsal');
    await p.goto(pathToFileURL(html).href);
    await p.keyboard.press('ArrowRight');
    await p.waitForFunction(
      () => p === 1 && Array.from(document.images).some((img) => img.naturalWidth > 0),
    );
    assert.deepEqual(errors, []);
    console.log('Studio edit, present, image, save, open and export checks passed');
  } finally {
    await b.close();
    fs.rmSync(temp, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
