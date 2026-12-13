// A complete custom treatment for an arbitrary number of cues on a 60-minute dial.
register('feature', (root, d) => {
  const [ink, paper, accent] = d.colors;
  const make = (tag, props) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(props)) el.setAttribute(k, v);
    return el;
  };
  root.style.background = ink;
  const frame = make('svg', { width: 1600, height: 900 });
  root.append(frame);
  const hand = make('path', {
    d: 'M1140 450V220',
    stroke: accent,
    'stroke-width': 7,
    'stroke-linecap': 'round',
  });
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const el = make('path', {
      d: 'M1140 160v' + (i % 5 ? 24 : 52),
      stroke: paper,
      'stroke-width': i % 5 ? 6 : 11,
      transform: 'rotate(' + 6 * i + ' 1140 450)',
    });
    frame.append(el);
    return el;
  });
  frame.append(hand, make('circle', { cx: 1140, cy: 450, r: 16, fill: accent }));
  const title = make('text', {
    x: 92,
    y: 472,
    fill: paper,
    'font-size': 124,
    'letter-spacing': -6,
  });
  const subtitle = make('text', { x: 99, y: 548, fill: accent, 'font-size': 44 });
  const clip = make('clipPath', { id: 'clockLabel' });
  const edge = make('rect', { x: 0, y: 0, width: 850 });
  const label = make('g', { 'clip-path': 'url(#clockLabel)' });
  clip.append(edge);
  label.append(title, subtitle);
  frame.append(clip, label);
  let selected = -1;
  return (p) => {
    const i = Math.floor(p),
      j = Math.min(i + 1, d.cues.length - 1),
      t = smooth((p - i - 0.18) / 0.64);
    const value = mix(d.cues[i].value, d.cues[j].value, t);
    ticks.forEach((el, k) => {
      el.setAttribute('stroke', value > k ? accent : paper);
      el.setAttribute('opacity', 0.3 + 0.7 * clamp(value - k));
    });
    hand.setAttribute('transform', 'rotate(' + value * 6 + ' 1140 450)');
    const next = Math.round(p);
    if (next !== selected) {
      selected = next;
      [title, subtitle].forEach((el, k) => {
        el.textContent = d.cues[next][k ? 'caption' : 'headline'];
        el.setAttribute('font-size', k ? 44 : 124);
        const width = el.getComputedTextLength();
        if (width > 708) el.setAttribute('font-size', ((k ? 44 : 124) * 708) / width);
      });
    }
    // Swap copy only while the edge covers it. Keep the clock in view.
    const remaining = smooth(1 - Math.abs(p - next) / 0.32);
    edge.setAttribute('height', 310 * remaining);
    edge.setAttribute('y', 300 + (p > next ? 310 * (1 - remaining) : 0));
  };
});
