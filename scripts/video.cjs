// Render a self-contained player at deterministic subframes, without speaker holds.
const { launch, sampler } = require('./lib/player.cjs');
const { schedule } = require('./lib/timing.cjs');
const { spawn, execFileSync } = require('node:child_process');
const { once } = require('node:events');
const { join, dirname, resolve } = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');

async function video(file, destination, mode) {
  if (!file || !destination?.endsWith('.mp4'))
    throw Error('Usage: node scripts/video.cjs player.html output.mp4 [mode]');
  execFileSync('ffmpeg', ['-version'], {stdio:'ignore'});
  const output = resolve(destination);
  fs.mkdirSync(dirname(output), {recursive:true});
  const temp = fs.mkdtempSync(join(dirname(output), '.render-'));
  const movie = join(temp, 'out.mp4'), info = join(temp, 'cues.ffmeta'), fps = 60;
  let ff, browser;
  try {
    browser = await launch();
    const workers = await Promise.all(Array.from({length: 4}, () => sampler(browser, file, mode)));
    const {total, samples, metadata} = schedule(workers[0].spec, fps);
    fs.writeFileSync(info, metadata);
    ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-nostdin','-f','image2pipe','-framerate',String(fps),'-vcodec','png','-i','pipe:0',
      '-f','ffmetadata','-i',info,'-map','0:v:0','-map_metadata','1','-map_chapters','1','-an',
      '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
      '-c:v','libx264','-crf','14','-preset','fast','-threads','8','-g','120','-movflags','+faststart',movie],{stdio:['pipe','ignore','inherit']});
    const done=once(ff,'close');
    let written = 0, pipeError;
    ff.stdin.on('error', err => {pipeError = err;});
    const stream = samples();
    console.log('Rendering', total, 'frames');
    while (written < total) {
      const images = await Promise.all(workers.slice(0, total - written)
        .map(worker => worker.capture(stream.next().value)));
      for (const image of images) {
        if (pipeError || ff.exitCode !== null) throw pipeError || Error('FFmpeg exited early');
        if (!ff.stdin.write(image)) await once(ff.stdin, 'drain');
        if (++written % 300 === 0) console.log(written, 'of', total);
      }
    }
    ff.stdin.end();
    const [code] = await done;
    assert.equal(code, 0);
    assert.equal(written, total);
    fs.renameSync(movie, output);
    console.log(output);
  } finally {
    if (ff && ff.exitCode === null) ff.kill('SIGKILL');
    await browser?.close();
    fs.rmSync(temp, {recursive:true, force:true});
  }
}
module.exports = {video};
if (require.main === module)
  video(...process.argv.slice(2)).catch(e => {console.error(e); process.exitCode = 1;});
