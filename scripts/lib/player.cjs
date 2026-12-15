// Frame sampling shared by review and export. Only open trusted Stillpoint players.
const { chromium } = require('playwright');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');

function launch() {
  return chromium.launch({
    ...(process.env.CHROME ? { channel: 'chrome' } : {}),
    args: ['--force-color-profile=srgb', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
  });
}

async function sampler(browser, file, mode, width = 1920) {
  const height = width * 9 / 16;
  const page = await browser.newPage({viewport: {width, height}, reducedMotion: 'reduce', offline: true});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', req => {
    if (/^https?:/.test(req.url())) errors.push(req.url());
  });
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.addStyleTag({content:
    '#controls,#notes,dialog{display:none!important}#screen{top:0!important;left:0!important;transform-origin:0 0!important;transform:scale(' + width / 1600 + ')!important}'});
  const spec = await page.evaluate(async name => {
    if (name && !story.modes.includes(name)) throw Error('Unknown mode ' + name);
    if (name && name !== current) switchTo(name, false);
    go(0, true);
    await document.fonts.ready;
    return {
      mode: current, title: story.data.title, durations: story.durations,
      pauses: (story.pauses || []).map(({slide, at}) => ({slide, at})),
      entranceMs: typeof openingDuration === 'function' ? openingDuration() : (story.entranceMs ?? 1080),
      titles: story.cueTitles || story.notes.map((_, i) => 'Cue ' + (i + 1)),
    };
  }, mode);
  assert.deepEqual(errors, []);
  const session = await page.context().newCDPSession(page);
  async function capture({position, entry = 1}) {
    await page.evaluate(async ({position, entry}) => {
      active.render(position, entry);
      await document.fonts.ready;
      await Promise.all([...document.images].filter(i => i.getAttribute('src')).map(i => i.decode()));
    }, {position, entry});
    const {data} = await session.send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: true,
      clip: {x: 0, y: 0, width, height, scale: 1}, optimizeForSpeed: true,
    });
    assert.deepEqual(errors, []);
    const image = Buffer.from(data, 'base64');
    assert.equal(image.readUInt32BE(16), width);
    assert.equal(image.readUInt32BE(20), height);
    return image;
  }
  return {spec, capture};
}
module.exports = {launch, sampler};
