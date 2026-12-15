// Usage: node scripts/sheet.cjs story.json proof-directory output.png
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const fs = require('node:fs');
const [source, dir, out] = process.argv.slice(2);
const { modes, notes, pauses = [] } = JSON.parse(fs.readFileSync(source, 'utf8'));
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { channel: 'chrome' } : {});
  try {
    const columns = Math.min(notes.length + pauses.length, Number(process.argv[5]) || 5);
    const width = columns <= 3 ? 448 : 320;
    const page = await browser.newPage({
      viewport: { width: columns * (width + 8) + 32, height: 100 },
    });
    const rows = modes.map((name) => ({
      name,
      images: notes.flatMap((_, j) => {
        const base = name + '-' + j;
        const extra = pauses.filter(c => c.slide === j + 1).map((_, k) => base + '-pause-' + k);
        return [...extra, base].map(file => pathToFileURL(resolve(dir, file + '.png')).href);
      }),
    }));
    const html =
      '<!doctype html><meta charset="utf-8"><style>body{margin:16px;background:#181b20;color:#f5f0e8;font:14px system-ui}h2{font:500 14px system-ui;letter-spacing:2px;margin:18px 4px 10px}section{display:flex;flex-wrap:wrap}img{width:' +
      width +
      'px;margin:4px}</style>' +
      rows
        .map(
          ({ name, images }, i) =>
            '<h2>0' +
            (i + 1) +
            '　' +
            name.toUpperCase().replaceAll('<', '&lt;') +
            '</h2><section>' +
            images.map((url) => '<img src="' + url + '">').join('') +
            '</section>',
        )
        .join('');
    const temp = fs.mkdtempSync(resolve(dir, 'preview-'));
    const file = resolve(temp, 'sheet.html');
    try {
      fs.writeFileSync(file, html);
      await page.goto(pathToFileURL(file).href);
      await page.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())));
      await page.screenshot({ path: out, fullPage: true });
    } finally {
      fs.unlinkSync(file);
      fs.rmdirSync(temp);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
