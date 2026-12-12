// Optional integration check. Use after npm run build, with FFmpeg and ffprobe on PATH.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {join} = require('node:path');
const {execFileSync} = require('node:child_process');
const {video} = require('./video.cjs');

async function check() {
  fs.mkdirSync('proof', {recursive:true});
  const dir = fs.mkdtempSync('proof/movie-');
  try {
    const file = join(dir, 'Checkout.mp4');
    await video('checkout/index.html', file);
    const result = JSON.parse(execFileSync('ffprobe', [
      '-v', 'error', '-show_streams', '-show_chapters', '-of', 'json', file,
    ]));
    const stream = result.streams.find(s => s.codec_type === 'video');
    assert.deepEqual([stream.width, stream.height, stream.r_frame_rate, Number(stream.nb_frames)],
      [1920, 1080, '60/1', 1441]);
    assert.equal(result.streams.some(s => s.codec_type === 'audio'), false);
    const titles = require('../checkout/talk.json').map(([title]) => title);
    assert.deepEqual(result.chapters.map(c => c.tags.title), titles);
    let end = 0;
    for (const chapter of result.chapters) {
      assert.equal(Number(chapter.start_time), end);
      end = Number(chapter.end_time);
    }
    assert(Math.abs(end - 1441 / 60) < .001);
    console.log('Checkout video passed. 1,441 frames, 15 contiguous chapters, public titles and no audio.');
  } finally {
    fs.rmSync(dir, {recursive:true, force:true});
  }
}
check().catch(error => {console.error(error); process.exitCode = 1;});
