process.chdir(__dirname);
const { chromium } = require('playwright'),
  { pathToFileURL } = require('node:url'),
  { resolve } = require('node:path'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({
    ...(process.env.CHROME ? { channel: 'chrome' } : {}),
    // Repaint whole tiles when comparing frames reached from opposite directions.
    args: ['--disable-partial-raster'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 960, height: 540 }, reducedMotion: 'no-preference' });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push(r.url());
    });
    await p.goto(pathToFileURL(resolve('index.html')).href);
    await p.addStyleTag({ content: '#controls{display:none!important}' });
    await p.evaluate(async () => {
      go(0, true);
      await document.fonts.ready;
    });
    const moments = [
      0, 0.12, 0.19, 0.26, 0.3, 0.35, 0.51, 0.63, 0.71, 0.82, 0.9, 1, 1.16, 1.23, 1.34, 1.53, 1.73, 2, 2.27, 2.4,
      2.46, 2.51, 2.58, 2.69, 2.85, 3, 3.12, 3.18, 3.22, 3.28, 3.32, 3.39, 3.42, 3.47, 3.54, 3.6, 3.65, 3.76, 4, 4.11, 4.24, 4.51, 4.64, 4.85,
      5, 5.16, 5.28, 5.43, 5.62, 6, 6.22, 6.58, 7, 7.3, 8, 8.45, 9, 9.21, 9.36, 9.46,
      9.53, 9.66, 9.83, 10, 10.19, 10.36, 10.52, 11, 11.19, 11.32, 11.48, 11.56, 11.75, 12, 12.24, 12.61,
      13, 13.1, 13.18, 13.24, 13.3, 13.34, 13.37, 13.4, 13.46, 13.5, 13.56, 13.62, 13.68, 13.72, 13.75, 13.79,
      13.82, 13.88, 13.95, 14,
    ];
    const shot = async (t) => {
      await p.evaluate(async n => {
        go(n, true);
        // Let layout and painting finish before capturing an instantaneous seek.
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }, t);
      return p.screenshot();
    };
    const frames = [];
    for (const t of moments) frames.push(await shot(t));
    const max = await p.evaluate(() =>
      [...screenEl.querySelectorAll('svg text')]
        .filter((n) => n.getBBox().x + n.getBBox().width > 1556)
        .map((n) => n.textContent),
    );
    console.log('Right margin', max);
    const pngs = frames.map((f) => 'data:image/png;base64,' + f.toString('base64'));
    const proof = await b.newPage({ viewport: { width: 1456, height: 207 * Math.ceil(moments.length / 4) } });
    await proof.setContent(
      '<body style="margin:0;background:#aaa;display:grid;grid-template-columns:repeat(4,364px)">' +
        pngs.map((src) => '<img style="width:360px;margin:2px" src="' + src + '">').join(''),
    );
    await proof.screenshot({ path: '../proof/checkout/Sequence.png' });
    for (let i = moments.length - 1; i >= 0; i--) {
      if (Number.isInteger(moments[i])) continue;
      const now = await shot(moments[i]);
      if (now.equals(frames[i])) continue;
      const diff = await p.evaluate(
        async (src) => {
          const canvas = document.createElement('canvas');
          canvas.width = 960;
          canvas.height = 540;
          const ctx = canvas.getContext('2d');
          const [a, b] = await Promise.all(
            src.map(async (u) => {
              const im = new Image();
              im.src = u;
              await im.decode();
              ctx.drawImage(im, 0, 0);
              return ctx.getImageData(0, 0, 960, 540).data;
            }),
          );
          let changes = 0,
            delta = 0,
            max = 0;
          for (let j = 0; j < a.length; j++) {
            const d = Math.abs(a[j] - b[j]);
            if (d > 0) changes++;
            delta += d;
            max = Math.max(max, d);
          }
          return { changes, delta, max };
        },
        [pngs[i], 'data:image/png;base64,' + now.toString('base64')],
      );
      console.log(moments[i], diff);
      assert.ok(diff.delta / 960 / 540 / 3 < 0.015, 'Reverse raster drift at ' + moments[i]);
    }
    const checkout = await p.evaluate(() => {
      const get = id => document.getElementById(id);
      const rear = [get('back'), get('mid')];
      // The decorative filaments extend outside the clip. Track the visible card edges.
      const edges = rear.map(group => group.querySelector('rect'));
      const card = get('paymentFace');
      let previous = Infinity;
      for (let i = 0; i <= 40; i++) {
        go(i / 100, true);
        const bottom = Math.max(...edges.map(n => n.getBoundingClientRect().bottom));
        if (bottom > previous + 0.01 || rear.some(n => getComputedStyle(n).opacity !== '1'))
          throw new Error('Rear card reversed or faded during the exit');
        previous = bottom;
      }
      const contours = [3, 3.23, 3.43, 3.7, 4].map(t => {
        go(t, true);
        if (card !== get('paymentFace')) throw new Error('Payment face was replaced');
        for (let el = card; el instanceof SVGElement; el = el.parentElement) {
          if (getComputedStyle(el).opacity !== '1') throw new Error('Stripes faded during merge');
        }
        if ((t === 3.23 || t === 3.43) && card.getAttribute('d').split('A').length !== 5)
          throw new Error('Only the four outer corners should round during the merge');
        if (t === 3.43 && (get('payChip').getBoundingClientRect().width ||
          get('engravingWindow').width.baseVal.value || get('payStart').getAttribute('stop-color') !== 'rgb(36,74,216)'))
          throw new Error('Details appeared before the solid blue card');
        return card.getAttribute('d').split('M').length - 1;
      });
      return { bottom: previous, contours };
    });
    assert.ok(checkout.bottom < 0);
    assert.deepEqual(checkout.contours, [204, 6, 1, 1, 1]);
    const morph = await p.evaluate(() => {
      const face = document.querySelector('#endBody');
      const result = [];
      const plot = document.querySelector('#plot'), clip = document.querySelector('#curveView');
      let start, edge = 0;
      for (let i = 0; i <= 100; i++) {
        go(13 + i / 100, true);
        const box = face.getBoundingClientRect();
        if (document.querySelector('#endBody') !== face || box.width < 12 || box.height < 12)
          throw new Error('Missing endpoint on frame ' + i);
        for (let el = face; el instanceof SVGElement; el = el.parentElement) {
          if (getComputedStyle(el).opacity !== '1') throw new Error('Fading endpoint on frame ' + i);
        }
        if (i <= 40) {
          const layout = [plot, face, document.querySelector('#priceFrame'), document.querySelector('#cost')]
            .map(el => el.getBoundingClientRect().toJSON());
          if (!i) start = JSON.stringify(layout);
          if (JSON.stringify(layout) !== start) throw new Error('Chart or endpoint moved during exit');
          const x = clip.x.baseVal.value;
          if (x < edge || (i > 5 && x === edge)) throw new Error('Curve failed to shorten');
          edge = x;
        }
        if (i === 41 && (edge < 1442 || ['priceFrame', 'cost', 'endCost'].some(id =>
          document.getElementById(id).getAttribute('opacity') !== '0'))) throw new Error('Expected isolated dot');
        result.push([face.width.baseVal.value, face.height.baseVal.value]);
      }
      return result;
    });
    assert.deepEqual(morph[0], [22, 22]);
    assert.deepEqual(morph[100], [650, 410]);
    assert(morph.every(([w,h],i) => !i || w >= morph[i-1][0] && h >= morph[i-1][1]));
    const inspect = await p.evaluate(() => {
      const at = (t, id, attr) => {
        go(t, true);
        return document.getElementById(id).getAttribute(attr);
      };
      return [
        at(0.65, 'checking', 'opacity'), at(0.65, 'acceptInk', 'opacity'),
        at(0.65, 'loader', 'transform') !== at(0.78, 'loader', 'transform'),
        at(1, 'checking', 'opacity'), at(1, 'acceptInk', 'stroke-dashoffset'),
        at(1.23, 'payment', 'mask'), at(2, 'payment', 'mask'),
        at(11.21, 'missText', 'opacity'), at(11.21, 'flagCount', 'opacity'),
        at(11.35, 'priceFrame', 'opacity'), at(12, 'countTick', 'opacity'),
      ];
    });
    assert.deepEqual(inspect, ['1','0',true,'0','0','url(#checkoutLight)','none','0','1','0','1']);
    const rail = await p.evaluate(() => {
      const icons = Array.from(document.querySelectorAll('[id^=chapter]'));
      const xs = icons.map((icon) => icon.transform.baseVal.getItem(0).matrix.e);
      const widths = xs.map((_, i) => document.getElementById('elapsed' + i).getTotalLength());
      const fills = [0, 1, 2, 3, 6, 10, 12, 14].map((t) => {
        go(t, true);
        return xs.map((_, i) => 1 - Number(document.getElementById('elapsed' + i).getAttribute('stroke-dashoffset')));
      });
      return { xs, widths, fills, seconds: story.data.cueSeconds };
    });
    const step = rail.xs[1] - rail.xs[0];
    rail.xs.forEach((x, i) => assert.ok(Math.abs(x - rail.xs[0] - step * i) < 0.001));
    assert.ok(Math.max(...rail.widths) - Math.min(...rail.widths) < 0.001);
    const [a, bSec, c] = rail.seconds;
    assert.ok(Math.abs(rail.fills[1][0] - a / (a + bSec + c)) < 0.00001);
    assert.ok(Math.abs(rail.fills[2][0] - (a + bSec) / (a + bSec + c)) < 0.00001);
    rail.fills.slice(3).forEach((row, i) => row.forEach((v, j) => assert.equal(v, Number(j <= i))));
    await p.locator('#chapter1').click();
    assert.equal(await p.evaluate(() => p), 3);
    await p.locator('#pageDial').click();
    await p.getByRole('button', { name: '10', exact: true }).click({ timeout: 2000 });
    assert.equal(await p.evaluate(() => p), 9);
    assert.equal(await p.locator('#pageNo').textContent(), '10');
    await p.evaluate(() => go(0, true));
    for (let n = 1; n <= 14; n++) {
      await p.keyboard.press('ArrowRight');
      await p.waitForFunction((n) => p === n, n, { timeout: 4500 });
    }
    assert.deepEqual(errors, []);
    console.log('Live playback, offline assets and reverse frame checks passed.');
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
