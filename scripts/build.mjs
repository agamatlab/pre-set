import { fontCSS } from './fonts.mjs';
// node scripts/build.mjs [story.json] [output.html] [mode]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
const base = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const audience = args.includes('--audience');
const rehearse = args.includes('--rehearse');
if (audience && rehearse) throw Error('Choose either --rehearse or --audience');
const [input = join(base, 'examples/side-a.json'), output = 'Presentation.html', mode] =
  args.filter(arg => arg !== '--audience' && arg !== '--rehearse');
const read = (path) => readFileSync(path, 'utf8');
const story = JSON.parse(read(input));
const check = (pass, msg) => {
  if (!pass) throw Error(msg);
};
check(
  Array.isArray(story.modes) && story.modes.length &&
    new Set(story.modes).size === story.modes.length &&
    story.modes.every((m) => /^[a-z][a-z0-9-]*$/.test(m)),
  'Provide unique mode names',
);
check(
  Array.isArray(story.notes) && story.notes.length > 0 &&
    story.notes.every((n) => typeof n === 'string') &&
    Array.isArray(story.durations) && story.durations.length === story.notes.length - 1 &&
    story.durations.every((n) => Number.isFinite(n) && n > 0),
  'Need one note per checkpoint and one duration in ms per transition',
);
check(
  typeof story.data?.title === 'string' && typeof story.source === 'string',
  'Need a title and source field',
);
if (story.cueTitles !== undefined)
  check(Array.isArray(story.cueTitles) && story.cueTitles.length === story.notes.length &&
    story.cueTitles.every(t => typeof t === 'string' && t.trim()), 'Need one public title per cue');
if (story.entranceMs !== undefined)
  check(Number.isFinite(story.entranceMs) && story.entranceMs >= 0, 'Invalid entranceMs');
if (story.replay !== undefined)
  check(['transition', 'entrance'].includes(story.replay), 'Invalid replay');
if (story.pauses !== undefined) {
  check(Array.isArray(story.pauses), 'Expected an array of pauses');
  let previous = 0;
  story.pauses = story.pauses.map(pause => {
    const { slide, at, note, title } = pause ?? {};
    const position = slide - 2 + at;
    check(Number.isInteger(slide) && slide >= 2 && slide <= story.notes.length &&
      Number.isFinite(at) && position > previous && position > slide - 2 && position < slide - 1,
      'Order pauses by slide and fraction within its incoming transition');
    check(typeof note === 'string' && note.trim() && typeof title === 'string' && title.trim(),
      'Each pause needs a private note and a public title');
    previous = position;
    return audience ? {slide, at, title} : {slide, at, title, note};
  });
}
if (audience) {
  story.notes = story.cueTitles || story.notes.map((_, i) => 'Cue ' + (i + 1));
  story.audience = true;
}
story.start = mode || story.start || story.modes[0];
check(story.modes.includes(story.start), 'Unknown starting mode');
if (story.images) {
  const mime = {
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    avif: 'image/avif',
  };
  story.data.images = {};
  for (const [key, file] of Object.entries(story.images)) {
    const ext = file.split('.').pop().toLowerCase();
    check(Object.hasOwn(mime, ext), 'Unsupported image type');
    const bytes = readFileSync(resolve(dirname(input), file));
    story.data.images[key] = 'data:' + mime[ext] + ';base64,' + bytes.toString('base64');
  }
  delete story.images;
}
const modules = story.modes.map((m) => {
  const local = join(dirname(resolve(input)), 'modes', m + '.js');
  const path = existsSync(local) ? local : join(base, 'modes', m + '.js');
  if (!existsSync(local)) {
    check(
      story.data.cues?.length === story.notes.length &&
        story.data.cues.every(
          (c) =>
            typeof c.headline === 'string' &&
            typeof c.caption === 'string' &&
            Number.isFinite(c.value) &&
            c.value >= 0 &&
            c.value <= 100,
        ),
      'Each built-in cue needs a headline, caption and percentage from 0 to 100',
    );
  }
  const extra = m === 'research' && !existsSync(local) ? read(join(base, 'assets/science.js')) : '';
  return '(()=>{\n' + extra + '\n' + read(path) + '\n})();';
});
check(
  !story.modes.includes('hybrid') ||
    story.modes.includes('cinematic') ||
    existsSync(join(dirname(resolve(input)), 'modes', 'hybrid.js')),
  'Hybrid needs its source treatments',
);
const payload =
  'const story=' +
  JSON.stringify(story).replaceAll('<', '\\u003c') +
  ';\n' +
  read(join(base, 'assets/direction.js')) +
  '\n' +
  read(join(base, 'assets/motion.js')) +
  '\n' +
  read(join(base, 'assets/navigation.js')) +
  '\n' +
  modules.join('\n') +
  '\n' +
  read(join(base, 'assets/player.js'));
check(!/<\/script/i.test(payload), 'Unexpected closing script tag');
check(resolve(output) !== resolve(input) && output.endsWith('.html'), 'Choose an HTML output file');
const rehearsalStyle = rehearse ? read(join(base, 'assets/rehearsal.css')) : '';
writeFileSync(
  output,
  read(join(base, 'assets/player.html'))
    .replace(
      '</head>',
      () => '<style>' + fontCSS() + read(join(base, 'assets/type.css')) + rehearsalStyle + '</style></head>',
    )
    .replace('<body>', rehearse ? '<body class="rehearsal">' : '<body>')
    .replace('/* bundle */', () => payload),
);
console.log('Built ' + resolve(output));
