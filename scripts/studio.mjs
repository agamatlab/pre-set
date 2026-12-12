import { fontCSS } from './fonts.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(cwd + p, 'utf8');
execFileSync(process.execPath, ['scripts/build.mjs', 'examples/side-a.json', 'Side-A.html'], {
  cwd,
});
execFileSync(process.execPath, ['scripts/build.mjs', 'examples/tracking.json', 'Research.html'], {
  cwd,
});
const paper = JSON.parse(read('examples/tracking.json'));
const researchTemplate = read('Research.html').replace(
  'const story=' + JSON.stringify(paper).replaceAll('<', '\\u003c') + ';',
  'const story=__STORY__;',
);
if (!researchTemplate.includes('__STORY__')) throw Error('Missing research slot');
const sample = JSON.parse(read('examples/side-a.json'));
const start = 'const story=' + JSON.stringify(sample).replaceAll('<', '\\u003c') + ';';
const template = read('Side-A.html').replace(start, 'const story=__STORY__;');
if (!template.includes('__STORY__')) throw Error('Missing story slot');
const data =
  'const paper=' +
  JSON.stringify(paper) +
  ',researchTemplate=' +
  JSON.stringify(researchTemplate) +
  ',sample=' +
  JSON.stringify(sample) +
  ',template=' +
  JSON.stringify(template) +
  ';';
const studio = read('assets/studio.html')
  .replace('</head>', () => '<style>' + fontCSS(false) + '</style></head>')
  .replace(
    '/* studio */',
    () =>
      data.replaceAll('<', '\\u003c') +
      '\n' +
      read('assets/direction.js') +
      '\n' +
      read('assets/studio.js'),
  );
writeFileSync(cwd + 'Stillpoint.html', studio);
execFileSync(
  process.execPath,
  ['scripts/build.mjs', 'examples/invoice.json', 'research/Invoice.html'],
  { cwd },
);
