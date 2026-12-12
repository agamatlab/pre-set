import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const dir = fileURLToPath(new URL('.', import.meta.url));
const read = (name) => JSON.parse(readFileSync(dir + name, 'utf8'));
const data = read('results.json'),
  talk = read('talk.json');
const durations = [2270, 1550, 1490, 2250, 2250, 1660, 880, 1050, 1050, 1640, 1560, 1710, 1170, 2380];
assert.equal(durations.length + 1, talk.length);
const story = {
  data: { title: 'Fraud at checkout', ...data, cueSeconds: talk.map(([, sec]) => sec) },
  modes: ['research'],
  start: 'research',
  cueTitles: talk.map(([title]) => title),
  entranceMs: 1080,
  replay: 'transition',
  durations,
  source: 'ULB development replay  ·  ECE 445  ·  December 2026',
  notes: talk.map(([title, sec, text]) => text),
};
writeFileSync(dir + 'story.json', JSON.stringify(story, null, 2) + '\n');
execFileSync(process.execPath, ['../scripts/build.mjs', 'story.json', 'Checkout.html'], { cwd: dir });
const stamp = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
let clock = 0;
const guide = talk
  .map(([title, sec, text], i) => {
    const start = stamp(clock);
    clock += sec + (durations[i] || 0) / 1000;
    return '## ' + start + '　' + title + '\n\n' + text;
  })
  .join('\n\n');
console.log(talk.length + ' cues, ' + stamp(clock) + ' with transitions');
writeFileSync(
  dir + 'Rehearsal.md',
  '# Fraud at checkout\n\nThe estimated running time is ' +
    stamp(clock) +
    ' including transitions. Leave the remaining time for pauses.\n\n' +
    guide +
    '\n',
);

// The public page uses brief accessible descriptions only.
const audience = structuredClone(story);
audience.notes = audience.cueTitles;
for (const key of ['hashes', 'stability']) delete audience.data[key];
audience.source = 'ULB development replay  ·  ECE 445  ·  December 2026';
writeFileSync(dir + 'audience.json', JSON.stringify(audience));
execFileSync(process.execPath, ['../scripts/build.mjs', 'audience.json', 'index.html', '--audience'], { cwd: dir });
const html = readFileSync(dir + 'index.html', 'utf8');
assert(!talk.some(([, , n]) => html.includes(n)));
writeFileSync(
  dir + 'index.html',
  html
    .replace(
      '<head>',
      '<head><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width, initial-scale=1">',
    )
    .replaceAll('Speaker notes', 'Presentation source')
    .replace('Notes and controls (H)', 'Cue and source (H)'),
);
