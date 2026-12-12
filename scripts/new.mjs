// Start a story in a new folder, keeping the installed skill read-only.
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
const folder = process.argv[2];
if (!folder) throw Error('Pass the path of a new directory');
mkdirSync(folder);
mkdirSync(join(folder, 'modes'));
copyFileSync(new URL('../assets/starter.js', import.meta.url), join(folder, 'modes', 'feature.js'));
const story = {
  data: {
    title: 'An extra hour',
    colors: ['#081c2b', '#ffebcc', '#ff9653'],
    cues: [
      { headline: 'An extra hour', caption: 'A scheduling exercise', value: 0 },
      { headline: '15 minutes', caption: 'saved each day', value: 15 },
      { headline: 'One hour', caption: 'over four days', value: 60 },
    ],
  },
  source: 'Illustrative arithmetic · four days at fifteen minutes each',
  modes: ['feature'],
  entranceMs: 0,
  replay: 'transition',
  cueTitles: ['The question', 'Daily saving', 'Four days'],
  durations: [1000, 1300],
  notes: [
    'What could you do with an extra hour?',
    'Imagine shortening a daily meeting by fifteen minutes.',
    'Over four working days, that makes one hour.',
  ],
};
writeFileSync(join(folder, 'story.json'), JSON.stringify(story, null, 2) + '\n');
console.log('Edit ' + join(folder, 'story.json') + ' and ' + join(folder, 'modes', 'feature.js'));
