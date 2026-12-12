// Render compact excerpts from the real players. Cue numbers here are one-based.
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const {join} = require('node:path');
const {launch, sampler} = require('./lib/player.cjs');
const {schedule} = require('./lib/timing.cjs');
const clips = [
  ['checkout', 'checkout/index.html', 3, 5],
  ['finale', 'checkout/index.html', 14, 15],
  ['tracking', 'Research.html', 1, 4],
  ['music', 'Side-A.html', 1, 2, 'explanatory', true],
];
const fps = 20;

async function main() {
  fs.mkdirSync('proof', {recursive: true});
  fs.mkdirSync('docs/previews', {recursive: true});
  const tmp = fs.mkdtempSync('proof/animation-');
  const browser = await launch();
  try {
    for (const [name, player, from, to, mode, intro] of clips) {
      const {spec, capture} = await sampler(browser, player, mode, 720);
      if (to > spec.titles.length) throw Error('Missing cue for ' + name);
      const {samples, total} = schedule({
        ...spec, durations: spec.durations.slice(from - 1, to - 1),
        entranceMs: intro ? spec.entranceMs : 0,
      }, fps);
      const dir = join(tmp, name);
      fs.mkdirSync(dir);
      let n = 0;
      for (const frame of samples()) {
        const png = await capture({...frame, position: from - 1 + frame.position});
        fs.writeFileSync(join(dir, n++ + '.png'), png);
      }
      // A short pause at each end lets readers see the poses around the loop.
      const out = join('docs/previews', name + '.gif');
      execFileSync('ffmpeg', [
        '-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(dir, '%d.png'),
        '-filter_complex', 'tpad=start_mode=clone:start_duration=0.4,split[a][b];' +
          '[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle',
        '-loop', '0', '-final_delay', '95', join(dir, 'clip.gif'),
      ]);
      fs.renameSync(join(dir, 'clip.gif'), out);
      console.log(out, total, 'sampled frames,', fs.statSync(out).size, 'bytes');
    }
  } finally {
    await browser.close();
    fs.rmSync(tmp, {recursive: true, force: true});
  }
}
main().catch(e => {console.error(e); process.exitCode = 1;});
