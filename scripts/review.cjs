// One review per run. Keep past evidence and decisions intact.
const fs = require('node:fs');
const {join, resolve} = require('node:path');
const {createHash} = require('node:crypto');
const {launch, sampler} = require('./lib/player.cjs');
const [file, folder, mode] = process.argv.slice(2);

async function review() {
  if (!file || !folder) throw Error('Usage: node scripts/review.cjs player.html new-folder [mode]');
  const hash = createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  const out = resolve(folder);
  fs.mkdirSync(require('node:path').dirname(out), {recursive: true});
  fs.mkdirSync(out);
  const browser = await launch();
  try {
    const {spec, capture} = await sampler(browser, file, mode, 480);
    const rows = [];
    if (spec.entranceMs) rows.push(['Opening', spec.entranceMs, entry => ({position: 0, entry})]);
    // Give each press a complete strip, including the exact resting pose.
    spec.durations.forEach((ms, i) => {
      const points = spec.pauses.filter(c => c.slide === i + 2).map(c => c.at);
      let from = 0;
      for (const [k, to] of [...points, 1].entries()) {
        const start = from;
        const label = points.length ? 'Slide ' + (i+2) + ' step ' + (k+1) : (i+1) + ' → ' + (i+2);
        rows.push([label, Math.round(ms * to) - Math.round(ms * start),
          t => ({position: i + (t === 1 ? to : start + t * (to - start))})]);
        from = to;
      }
    });
    if (!rows.length) rows.push(['Rest', 0, () => ({position: 0})]);
    const page = await browser.newPage({viewport: {width: 1700, height: 900}});
    const notes = ['# Review of ' + spec.title, '', 'Treatment **' + spec.mode + '**',
      '', 'Player SHA-256 ' + hash, '', 'Chromium ' + browser.version(), '',
      'Record who reviewed this, the audience, viewing conditions and the question to answer.',
      'Each strip runs from left to right at 0%, 25%, 50%, 75% and 100% of the move. Each manual step gets its own row. Durations exclude waiting for the speaker.', '',
      '| Move | Time | Evidence | Intended focus and observed distraction | Keep, adapt, drop or retest and why |',
      '| --- | --- | --- | --- | --- |'];
    // Paginate so the sheet stays readable even on a long talk.
    for (let start = 0; start < rows.length; start += 5) {
      const name = 'strip-' + (1 + start/5) + '.png';
      let html = '<style>body{margin:0;background:#e9ebef;font:500 21px system-ui;color:#253149}section{display:flex;align-items:center;gap:4px;padding:4px}b{width:90px;text-align:center}img{width:320px;height:180px}</style>';
      for (const [label, ms, job] of rows.slice(start, start+5)) {
        html += '<section><b>' + label + '</b>';
        for (const t of [0, .25, .5, .75, 1]) {
          const image = await capture(job(t));
          html += '<img src="data:image/png;base64,' + image.toString('base64') + '">';
        }
        html += '</section>';
        notes.push('| ' + label + ' | ' + ms + ' ms | [strip](' + name + ') | | |');
      }
      await page.setContent(html);
      await page.setViewportSize({width: 1720, height: Math.min(rows.length - start, 5) * 188});
      await page.screenshot({path: join(out, name)});
    }
    notes.push('', '## Decision record', '',
      '- What did the speaker want the audience to see or infer?',
      '- Which suggestion did we try? What changed in a comparable pair of frames?',
      '- Can a viewer name the unit, comparison, denominator and limitation at rest?',
      '- During live playback, what happens on exit, reversal and interruption? With reduced motion?',
      '- What is verified, what remains untested, and what would overturn this decision?',
      '- Which lesson belongs to this scene, this deck or the shared skill? Link the change or test.', '');
    fs.writeFileSync(join(out, 'review.md'), notes.join('\n'));
    console.log(join(out, 'review.md'));
  } finally {
    await browser.close();
  }
}
review().catch(e => {console.error(e); process.exitCode = 1;});
