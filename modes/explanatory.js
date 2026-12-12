// A fixed denominator, a moving boundary. Each cell is one percentage point.
register('explanatory', (root, d) => {
  const pal = paletteFor(d);
  const signal = pal.light;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 1600 900');
  svg.style.cssText = `width:100%;height:100%;background:radial-gradient(ellipse at 72% 42%,${pal.shadow},${pal.ink} 66%);font-family:"DM Sans",sans-serif`;
  root.append(svg);
  function attr(el, props) {
    for (const [k, v] of Object.entries(props)) el.setAttribute(k, v);
    return el;
  }
  function draw(tag, props = {}, parent = svg) {
    const el = document.createElementNS(svg.namespaceURI, tag);
    parent.appendChild(el);
    return attr(el, props);
  }
  const lattice = draw('g');
  for (let i = 0; i < 34; i++)
    for (let j = 0; j < 18; j++) {
      if (i % 2 || j % 2) continue;
      draw(
        'circle',
        { cx: 32 + 48 * i, cy: 66 + 48 * j, r: 1.55, fill: pal.light, opacity: 0.26 },
        lattice,
      );
    }
  const orbits = draw('g');
  for (let j = 0; j < 24; j++) {
    draw(
      'ellipse',
      {
        cx: 1151,
        cy: 442,
        rx: 365,
        ry: 126 + 1.9 * j,
        fill: 'none',
        stroke: signal,
        'stroke-width': 1.3,
        opacity: 0.13 + 0.008 * j,
        transform: 'rotate(' + j * 7.5 + ' 1151 442)',
      },
      orbits,
    );
  }
  // Keep all nine strokes alive. Their centers travel out of the aperture and
  // their ends meet to make a rule beneath the measured value.
  const waveform = draw('g', {
    'data-wave': '',
    fill: 'none',
    'stroke-linecap': 'round',
    stroke: pal.accent,
  });
  const bars = [16, 34, 48, 29, 65, 40, 21, 35, 12].map((height, i) => ({
    height,
    offset: i - 4,
    el: draw('path', {}, waveform),
  }));
  function conduct(phase, entry) {
    const travel = smooth(phase / 0.63);
    for (const { height, offset: j, el } of bars) {
      const rise = smooth((entry - 0.07 * Math.abs(j)) / 0.68);
      const h = mix(6, height, rise);
      const x = 1151 + j * mix(16, 61.5, travel);
      const y = mix(442, 180, travel);
      const dx = 29 * travel,
        dy = h * (1 - travel);
      attr(el, {
        d: `M${x - dx} ${y - dy}L${x + dx} ${y + dy}`,
        'stroke-width': mix(9, 4, travel),
      });
    }
    attr(orbits, { opacity: 1 - smooth((phase - 0.08) / 0.45) });
  }
  // The dots stay in their orbit. No individual trajectories across the chart.
  for (let i = 0; i < 100; i++) {
    const a = i * 2.3999632,
      r = 99 + 24 * Math.sqrt(i);
    draw(
      'circle',
      {
        cx: 1151 + Math.cos(a) * r,
        cy: 442 + Math.sin(a) * r,
        r: 3.8,
        fill: signal,
        opacity: 0.68,
      },
      orbits,
    );
  }
  const chart = draw('g', { 'data-grid': '' });
  const cells = Array.from({ length: 100 }, (_, i) => {
    const shape = {
      x: 873 + (i % 10) * 57,
      y: 206 + Math.floor(i / 10) * 57,
      width: 44,
      height: 44,
    };
    draw('rect', { ...shape, fill: pal.shadow, stroke: pal.deep, 'stroke-width': 1.3 }, chart);
    return draw('rect', { ...shape, fill: signal }, chart);
  });
  svg.append(waveform);
  const number = draw('text', {
    x: 1151,
    y: 159,
    'font-size': 104,
    'font-weight': 710,
    'letter-spacing': -5,
    fill: signal,
    'text-anchor': 'middle',
  });
  const measure = draw('text', {
    x: 1151,
    y: 832,
    'font-size': 33,
    'font-weight': 520,
    'text-anchor': 'middle',
    fill: pal.paper,
  });
  measure.textContent = typeof d.measure === 'string' ? d.measure.slice(0, 32) : '';
  const update = bindCopy(root, d, {
    x: 100,
    y: 450,
    width: 670,
    size: 169,
    className: 'ex-copy',
  });
  return (p, entry = 1) => {
    update(p);
    const t = focusTime(p),
      i = Math.floor(t),
      u = t - i;
    const before = d.cues[i].value,
      after = d.cues[Math.min(i + 1, d.cues.length - 1)].value;
    conduct(t, entry);
    // First the waveform arrives, then the already assembled chart resolves.
    const visible = smooth((t - 0.63) / 0.37);
    attr(chart, { opacity: visible });
    attr(measure, { opacity: visible });
    const value = i === 0 ? after : mix(before, after, smooth(u / 0.78));
    cells.forEach((cell, j) => attr(cell, { width: 44 * clamp(value - j) }));
    const shown = i === 0 || u >= 0.78 ? after : before;
    number.textContent = Number(shown.toPrecision(6)) + '%';
    attr(number, { opacity: i === 0 ? visible : 1 - smooth(u / 0.18) + smooth((u - 0.78) / 0.22) });
  };
});
