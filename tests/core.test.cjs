const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {resolve, join} = require('node:path');
const {pathToFileURL} = require('node:url');
const {execFileSync} = require('node:child_process');
const {schedule} = require('../scripts/lib/timing.cjs');
const {launch, sampler} = require('../scripts/lib/player.cjs');

test('authored copy uses words and layout instead of dot separators', () => {
  // Scan project sources without requiring a Git checkout or a previous build.
  const divider = /[\u00b7\u2022\u22c5]|&(?:middot|centerdot|bullet|#0*183|#x0*b7);|\\(?:u0*|x)b7\b/iu;
  const files = fs.readdirSync('.').filter(name => name.endsWith('.md'));
  for (const dir of ['agents', 'assets', 'checkout', 'examples', 'modes', 'research', 'scripts']) {
    for (const name of fs.readdirSync(dir, {recursive:true})) {
      if (name.startsWith('.') || !/\.(md|[cm]?js|css|json|svg|yaml|html)$/.test(name)) continue;
      if (dir !== 'assets' && name.endsWith('.html')) continue;
      if (dir === 'checkout' && ['story.json', 'audience.json', 'Rehearsal.md'].includes(name)) continue;
      files.push(join(dir, name));
    }
  }
  const errors = [];
  for (const file of files) {
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (divider.test(line)) errors.push(file + ':' + (i + 1));
    });
  }
  assert.deepEqual(errors, []);
});

function fixture(t) {
  const parent = resolve('proof');
  fs.mkdirSync(parent, {recursive:true});
  const dir = fs.mkdtempSync(join(parent, 'test-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const run = (...args) => execFileSync(process.execPath, args, {stdio: 'pipe'});
  const folder = join(dir, 'example');
  run('scripts/new.mjs', folder);
  const input = join(folder, 'story.json');
  const story = JSON.parse(fs.readFileSync(input));
  story.notes[0] = 'DO_NOT_PUBLISH';
  const build = (audience = true) => {
    const file = join(folder, audience ? 'audience.html' : 'speaker.html');
    fs.writeFileSync(input, JSON.stringify(story));
    run('scripts/build.mjs', input, file, ...(audience ? ['--audience'] : []));
    return file;
  };
  return {folder, story, build};
}

test('starter stays editable, bundles local pictures and separates notes from titles', async t => {
  const {folder, story, build} = fixture(t);
  story.images = {sample: 'sample.png'};
  fs.copyFileSync('Proof.png', join(folder, 'sample.png'));
  assert.match(fs.readFileSync(build(false), 'utf8'), /DO_NOT_PUBLISH/);
  const file = build();
  const contents = fs.readFileSync(file, 'utf8');
  assert.doesNotMatch(contents, /DO_NOT_PUBLISH/);
  assert.match(contents, /data:image\/png;base64,/);
  const browser = await launch();
  t.after(() => browser.close());
  const player = await sampler(browser, file, 'feature', 480);
  assert.equal(player.spec.entranceMs, 0);
  const before = await player.capture({position: .4});
  await player.capture({position: 1.7});
  assert.deepEqual(await player.capture({position: .4}), before);
  delete story.cueTitles;
  const fallback = await sampler(browser, build(), undefined, 480);
  assert.deepEqual(fallback.spec.titles, ['Cue 1', 'Cue 2', 'Cue 3']);
});

test('builder explains invalid cue counts, timings, mode and public metadata', t => {
  const {story, build} = fixture(t);
  for (const [key, value, message] of [
    ['durations', [44], /one duration/], ['durations', [0, 50], /one duration/],
    ['modes', ['../x'], /mode names/], ['start', 'other', /starting mode/],
    ['cueTitles', ['only one'], /public title/], ['replay', 'loop', /Invalid replay/],
    ['entranceMs', -1, /Invalid entrance/],
  ]) {
    const original = story[key];
    story[key] = value;
    assert.throws(build, message);
    story[key] = original;
  }
});

test('local renderer, weighted rail, last-cue chapter, deep links and keyboard jumps', async t => {
  const {folder, build, story} = fixture(t);
  story.modes = ['research']; // Deliberately shadow the packaged research mode.
  fs.writeFileSync(join(folder, 'modes', 'research.js'), [
    "register('research', root => {",
    '  root.innerHTML = \'<svg width="1600" height="900"></svg>\';',
    "  return createNavigation(root, [[0,'Start','M0 0h10'],[2,'End','M0 0v10']], [2,6,3]);",
    '});',
  ].join('\n'));
  const browser = await launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  page.setDefaultTimeout(4000);
  await page.goto(pathToFileURL(build()).href + '#slide-2');
  const state = () => page.evaluate(() => [p, ...[0,1].map(i =>
    document.querySelector('#elapsed' + i).getAttribute('stroke-dashoffset'))]);
  assert.deepEqual(await state(), [1,'0.75','1']);
  await page.locator('#chapter1').press('Enter');
  assert.deepEqual(await state(), [2,'0','0']);
  await page.locator('#pageDial').press('Space');
  await page.getByRole('dialog').getByText('1', {exact:true}).click();
  assert.deepEqual(await state(), [0,'1','1']);
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(() => p > 0 && p < 1);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(() => p === 1);
  assert.deepEqual(await state(), [1,'0.75','1']);
});

test('continuous timeline includes final pose once, passes one minute and escapes chapters', () => {
  const spec = {title:'A\nB', entranceMs:1000, durations:[500,60000], titles:['one','two#','a;b=c']};
  const {samples, total, metadata} = schedule(spec);
  const frames = [...samples()];
  assert.equal(total, 3691);
  assert.equal(frames.length, total);
  assert.deepEqual(frames[60], {position:0, entry:1});
  assert.deepEqual(frames[90], {position:1, entry:1});
  assert.equal(frames.at(-1).position, 2);
  assert(frames.every((x,i) => i === 0 || x.position > frames[i-1].position || x.entry > frames[i-1].entry));
  assert(metadata.includes('title=A B'));
  assert(metadata.includes('title=a\\;b\\=c'));
  assert.equal(schedule({...spec, entranceMs:0, durations:[1]}).total, 2);
  assert.equal(schedule({...spec, entranceMs:0, durations:[]}).total, 1);
});

test('a short row joins the same opaque surface without a jump or extra tiles', async t => {
  const {folder} = fixture(t);
  const file = join(folder, 'join.html');
  execFileSync(process.execPath, ['scripts/build.mjs', 'examples/join.json', file, '--audience']);
  const browser = await launch();
  t.after(() => browser.close());
  const page = await browser.newPage({reducedMotion:'reduce', offline:true});
  await page.goto(pathToFileURL(file).href);
  await page.addStyleTag({content:'#controls{display:none!important}'});
  const count = require('../examples/join.json').data.count;
  assert.equal(await page.locator('#checks rect').count(), count);
  const reversible = await page.evaluate(() => {
    const face = document.querySelector('#screen g rect');
    const sample = value => {
      active.render(value);
      if (face !== document.querySelector('#screen g rect') || getComputedStyle(face).opacity !== '1')
        throw Error('Lost the face at ' + value);
      return face.ownerSVGElement.outerHTML;
    };
    const times = [0, .26, .47, .6599, .66, .8, 1];
    const frames = times.map(sample);
    return [6, 5, 4, 3, 2, 1, 0, 5, 1, 3].every(i => sample(times[i]) === frames[i]);
  });
  assert(reversible);
  for (const width of [960, 1600]) {
    await page.setViewportSize({width, height:width * 9 / 16});
    await page.evaluate(() => active.render(.6599));
    const face = page.locator('#screen g rect');
    assert.equal(await face.getAttribute('clip-path'), 'url(#checks)');
    const joined = await page.screenshot();
    await face.evaluate(el => el.setAttribute('clip-path', 'none'));
    // Allow minor antialiasing differences, but catch even a one-pixel hole.
    const peak = await page.evaluate(async urls => {
      const [a, b] = await Promise.all(urls.map(async src => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        return ctx.getImageData(0, 0, img.width, img.height).data;
      }));
      let max = 0;
      for (let i = 0; i < a.length; i++) max = Math.max(max, Math.abs(a[i] - b[i]));
      return max;
    }, [joined, await page.screenshot()].map(buf => 'data:image/png;base64,' + buf.toString('base64')));
    assert(peak <= 8, 'Seam at width ' + width + ' with peak channel difference ' + peak);
  }
});

test('live pauses keep their slide number, reverse, replay and allow instant jumps', async t => {
  const {story, build} = fixture(t);
  story.pauses = [
    {slide:2, at:.35, title:'Predict', note:'PRIVATE_PREDICTION'},
    {slide:2, at:.72, title:'Compare', note:'PRIVATE_COMPARISON'},
    {slide:3, at:.52, title:'Observe', note:'PRIVATE_OBSERVATION'},
  ];
  const audience = build(), speaker = build(false);
  assert.doesNotMatch(fs.readFileSync(audience, 'utf8'), /PRIVATE_|DO_NOT_PUBLISH/);
  const browser = await launch();
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true, reducedMotion:'no-preference'});
  page.setDefaultTimeout(4000);
  const press = key => page.keyboard.press(key);
  const at = pos => page.waitForFunction(x => p === x, pos);
  const state = () => page.evaluate(() => [target, p, notes.querySelector('p').textContent]);
  await page.goto(pathToFileURL(audience).href);
  await press('Space');
  await at(.35);
  await page.waitForTimeout(180);
  assert.deepEqual(await state(), [1,.35,'Predict']);
  await press('1');
  assert.deepEqual(await state(), [1,.35,'Predict']);
  await page.getByRole('button', {name:'Next', exact:true}).click();
  await at(.72);
  await press('r');
  await page.waitForFunction(() => p > .35 && p < .72);
  await at(.72);
  await press('ArrowLeft');
  await at(.35);
  await press('Shift+ArrowRight');
  assert.deepEqual(await state(), [2,2,story.cueTitles[2]]);
  await press('ArrowLeft');
  await page.waitForFunction(() => p > 1.52 && p < 2);
  await press('Shift+ArrowLeft');
  assert.deepEqual(await state(), [1,1,story.cueTitles[1]]);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(pathToFileURL(speaker).href + '#slide-2');
  assert.deepEqual(await state(), [1,1,story.notes[1]]);
  await press('ArrowLeft');
  assert.deepEqual(await state(), [1,.72,'PRIVATE_COMPARISON']);
  await press('ArrowLeft');
  assert.deepEqual(await state(), [1,.35,'PRIVATE_PREDICTION']);
  await press('ArrowLeft');
  assert.deepEqual(await state(), [0,0,story.notes[0]]);
  await press('Shift+ArrowRight');
  assert.deepEqual(await state(), [1,1,story.notes[1]]);
  await press('ArrowRight');
  assert.deepEqual(await state(), [2,1.52,'PRIVATE_OBSERVATION']);
});

test('invalid pauses fail before writing a player', t => {
  const {story, build} = fixture(t);
  const cue = {slide:2, at:.5, note:'Wait', title:'Question'};
  for (const pauses of [null, [null], [cue,cue], [{...cue, at:1}], [{...cue, slide:1}],
    [{...cue, at:0}], [{...cue, title:''}], [{...cue, slide:4}], [cue, {...cue, at:.2}]]) {
    story.pauses = pauses;
    assert.throws(build, /pause/i);
  }
});

test('inspection waits for a press and exports the same continuous timeline', async t => {
  const {folder} = fixture(t);
  const file = join(folder, 'inspection.html');
  execFileSync(process.execPath, ['scripts/build.mjs', 'examples/inspection.json', file, '--audience']);
  const browser = await launch();
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true, reducedMotion:'no-preference'});
  await page.goto(pathToFileURL(file).href);
  const ring = page.locator('.inspection');
  const pose = () => ring.evaluate(n => [getComputedStyle(n).animationPlayState, getComputedStyle(n).transform]);
  await page.keyboard.press('ArrowRight');
  await page.waitForSelector('#screen[data-waiting]', {timeout:4000});
  const [state, start] = await pose();
  assert.equal(state, 'running');
  await page.waitForTimeout(260);
  assert.notEqual((await pose())[1], start);
  assert.equal(await page.evaluate(() => p), .66);
  assert.equal(await page.locator('#screen g path').isVisible(), false);
  await page.keyboard.press('ArrowRight');
  assert.equal((await pose())[0], 'paused');
  await page.waitForFunction(() => p === 1);
  assert.equal(await ring.isVisible(), false);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.keyboard.press('ArrowLeft');
  assert.equal(await ring.isVisible(), true);
  assert.equal((await pose())[0], 'paused');
  const player = await sampler(browser, file, 'join', 480);
  assert.equal(schedule(player.spec).total, 127);
  assert.deepEqual(player.spec.pauses, [{slide:2, at:.66}]);
  const review = join(folder, 'review');
  execFileSync(process.execPath, ['scripts/review.cjs',file,review]);
  const sheet = fs.readFileSync(join(review, 'review.md'), 'utf8');
  assert(sheet.includes('Slide 2 step 1 | 1386 ms'));
  assert(sheet.includes('Slide 2 step 2 | 714 ms'));
  const waiting = await player.capture({position:.66});
  await player.capture({position:1});
  assert.deepEqual(await player.capture({position:.66}), waiting);
});

test('rehearsal dock fits on both sides and never enters the public build', async t => {
  const {folder} = fixture(t);
  const file = join(folder, 'practice.html');
  const build = (...args) => execFileSync(process.execPath,
    ['scripts/build.mjs','examples/inspection.json',file,...args], {stdio:'pipe'});
  assert.throws(() => build('--rehearse','--audience'), /either/);
  build('--rehearse');
  const browser = await launch();
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true,reducedMotion:'reduce'});
  await page.goto(pathToFileURL(file).href);
  const press = key => page.keyboard.press(key);
  const fits = () => page.evaluate(() => {
    const s = screenEl.getBoundingClientRect(), n = notes.getBoundingClientRect();
    return s.left >= -.1 && s.top >= -.1 && s.right <= innerWidth + .1 && s.bottom <= innerHeight + .1 &&
      (s.right <= n.left + .1 || s.left >= n.right - .1 || s.top >= n.bottom - .1 || s.bottom <= n.top + .1);
  });
  const panel = page.locator('#notes');
  assert(await panel.isVisible());
  assert(await fits());
  await page.locator('#screen').click();
  assert.match(await panel.innerText(), /Can we release/);
  assert.doesNotMatch(await panel.innerText(), /checks passed/);
  await press('x');
  assert(await fits());
  await press('d');
  assert(!(await fits()));
  await panel.getByText('Dock', {exact:true}).click();
  await page.setViewportSize({width:390,height:844});
  await page.waitForFunction(() => screenEl.getBoundingClientRect().top >= notes.offsetHeight - .1);
  assert(await fits());
  await press('x');
  assert(await fits());
  await press('s');
  assert(!await panel.isVisible());
  await press('Space');
  await press('s');
  assert.match(await panel.innerText(), /checks passed/);
  build('--audience');
  await page.reload();
  assert(!await panel.isVisible());
  await press('s');
  assert(!await panel.isVisible());
  assert.equal(await panel.locator('footer').count(),0);
  assert.doesNotMatch(fs.readFileSync(file,'utf8'), /Can we release|All 143 checks passed/);
});
