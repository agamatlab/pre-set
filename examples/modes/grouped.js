// A controlled comparison. Both modes use one drawing and identical end poses.
register('grouped', (root, data) => {
  const {n, counts, stagger} = data;
  if (n !== 40 || counts.length !== 2 || counts.some(x => !Number.isInteger(x) || x < 0 || x > n))
    throw Error('Calibration expects two failure counts from 40 samples each');
  function row(i, y) {
    const failed = counts[i];
    const wells = Array.from({length: n}, (_, k) =>
      `<circle cx="${14 + 36 * (k % 20)}" cy="${14 + 36 * Math.floor(k / 20)}"
        r="12" fill="${k < failed ? '#ae2f19' : '#c3cfdf'}"/>`).join('');
    return `<g transform="translate(100 ${y})">
      <text font-size="48" y="49">${i ? 'After' : 'Before'}</text>
      <g transform="translate(240 0)">${wells}</g>
      <text x="1020" y="48" font-size="40">${failed} of ${n}</text>
      <text x="1390" y="55" text-anchor="end" font-size="72" font-weight="700" fill="#ae2f19">${100 * failed / n}%</text>
    </g>`;
  }
  root.innerHTML = `<svg width="1600" height="900" style="background:#f5f8fd;fill:#102546">
    <text x="100" y="112" font-size="34">Illustrative lab data  ·  Calibration</text>
    <text x="95" y="232" font-size="94" font-weight="700">Sample failures</text>
    ${row(0, 345)}${row(1, 520)}
    <g font-size="49"><text x="100" y="750" font-weight="700">No control group</text>
      <text x="610" y="750">What else might have changed?</text></g>
  </svg>`;
  const [, after, caveat] = root.querySelectorAll('svg > g');
  return p => {
    [after, caveat].forEach((group, i) => {
      Array.from(group.children).forEach((child, k) => {
        const t = stagger ? smooth((p - i - k * .18) / .46) : smooth(p - i);
        child.setAttribute('opacity', t);
      });
    });
  };
});
