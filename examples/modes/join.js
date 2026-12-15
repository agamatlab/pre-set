// One continuous face seen through the changing outlines of the original marks.
register('join', (root, { count, columns, waiting = false }) => {
  if (![count, columns].every(Number.isSafeInteger) || columns < 1 || count < columns)
    throw Error('Provide at least one full row of checks');
  const rows = Math.ceil(count / columns);
  const dx = 900 / columns, dy = 560 / rows;
  root.innerHTML = `<svg width="1600" height="900" style="background:#f5f8fd">
    <defs>
      <linearGradient id="enamel" x2="90%" y2="100%">
        <stop stop-color="#4877e7"/><stop offset="1" stop-color="#153387"/>
      </linearGradient>
      <clipPath id="checks">` + '<rect/>'.repeat(count) + `</clipPath>
    </defs>
    <g transform="translate(350 170)">
      <rect width="900" height="560" fill="url(#enamel)" clip-path="url(#checks)"/>
      <path d="M330 282l78 78 162-170" fill="none" stroke="white" stroke-width="31"
        stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"/>
    </g>
  </svg>`;
  const clip = root.querySelector('clipPath'), tiles = clip.querySelectorAll('rect');
  const face = root.querySelector('g rect'), check = root.querySelector('path');
  // Only a deliberate live wait turns the indicator. Pause the rotation on
  // departure so the arc closes from its current angle without snapping back.
  if (waiting) check.insertAdjacentHTML('afterend', `
    <style>
      @keyframes inspect { to { transform: rotate(360deg) } }
      .inspection { transform-origin: 450px 280px; animation: inspect 1.2s linear infinite paused }
      #screen[data-waiting] .inspection { animation-play-state: running }
    </style>
    <circle class="inspection" cx="450" cy="280" r="82" pathLength="1" fill="none"
      stroke="white" stroke-linecap="round" stroke-width="15"/>`);
  const ring = root.querySelector('.inspection');
  tiles.forEach((tile, i) => {
    tile.setAttribute('x', (i % columns) * dx);
    tile.setAttribute('y', Math.floor(i / columns) * dy);
  });
  return p => {
    const close = smooth(p / 0.66);
    const offset = -2 * close;
    clip.setAttribute('transform', 'translate(' + offset + ' ' + offset + ')');
    // Overlap edges slightly before removing the clip. Extend only real tiles
    // above the unfinished row, keeping the number of checks exact.
    tiles.forEach((tile, i) => {
      const tail = i + columns >= count && Math.floor(i / columns) < rows - 1;
      tile.setAttribute('width', dx * mix(0.83, 1, close) + 4 * close);
      tile.setAttribute('height', dy * (mix(0.78, 1, close) + (tail ? close : 0)) + 4 * close);
      tile.setAttribute('rx', Math.min(dx, dy) * 0.11 * (1 - close));
    });
    face.setAttribute('rx', 52 * smooth((p - 0.18) / 0.54));
    face.setAttribute('clip-path', close === 1 ? 'none' : 'url(#checks)');
    if (ring) {
      const arc = smooth((p - .52) / .14) * (1 - smooth((p - .66) / .12));
      ring.setAttribute('visibility', arc ? 'visible' : 'hidden');
      ring.setAttribute('stroke-dasharray', (arc * .72) + ' 1');
      ring.setAttribute('stroke-width', 15 * arc);
    }
    const draw = waiting ? smooth((p - .77) / .23) : smooth((p - .67) / .33);
    check.setAttribute('visibility', draw ? 'visible' : 'hidden');
    check.setAttribute('stroke-dashoffset', 1 - draw);
  };
});
