// Optional SVG navigation for custom scenes. Use trusted, local SVG paths.
// One rail per chapter. The final arrival completes the final rail.
function createNavigation(root, chapters, weights = story.notes.map(() => 1)) {
  const svg = root.querySelector('svg');
  if (!svg || !chapters.length || chapters[0][0] !== 0 ||
      chapters.some(([n, label, path], i) => !Number.isInteger(n) || !label || !path ||
        n >= weights.length || (i && n <= chapters[i - 1][0])) ||
      weights.length !== story.notes.length || weights.some(w => !Number.isFinite(w) || w <= 0))
    throw Error('Navigation needs an SVG, ascending chapter starts from zero and one positive weight per cue');
  const stroke = (path, color, width, more = '') =>
    `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
  const g = (id, body, attrs = '') => `<g id="${id}" ${attrs}>${body}</g>`;
  // Equal spans on screen. Each advance accounts for the cue just delivered.
  const railStep = (1482 - 110 + 27) / chapters.length;
  const lastSlide = story.notes.length - 1;
  const cumulative = [0];
  for (const seconds of weights) cumulative.push(cumulative.at(-1) + seconds);
  const progress = g(
    'progress',
    chapters
      .map(([, , path], i) => {
        const x = 110 + i * railStep,
          end = x + railStep - 27;
        const line = `M${x + 27} 853H${end}`;
        return (
          stroke(line, '#d6dce7', 1.65) +
          stroke(line, '#8392aa', 1.9, `id="elapsed${i}" pathLength="1" stroke-dasharray="1"`) +
          g(
            'chapter' + i,
            '<rect x="-34" y="-32" width="68" height="64" fill="transparent"/>' +
              stroke(path, 'currentColor', 2.45, 'transform="scale(.85)"'),
            `transform="translate(${x} 853)" role="button" tabindex="0" style="cursor:pointer"`,
          )
        );
      })
      .join('') +
      g(
        'pageDial',
        dot(1518, 74, 32, '#fbfcff', 'stroke="#dee4ef" stroke-width="2.6"') +
          dot(
            1518,
            74,
            32,
            'none',
            `id="arc" stroke="#8396be" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-width="2.7" transform="rotate(-90 1518 74)"`,
          ) +
          '<text id="pageNo" x="1518" y="84" font-size="29" font-weight="590" fill="#4b607a" text-anchor="middle">1</text>',
        'tabindex="0" style="cursor:pointer" role="button" aria-label="Go to slide"',
      ),
  );
  svg.insertAdjacentHTML('beforeend', progress);
  const parts = new Map(Array.from(svg.querySelectorAll('#progress [id]'), el => [el.id, el]));
  const node = id => parts.get(id);
  function attr(id, key, value) {
    if (node(id).getAttribute(key) !== String(value)) node(id).setAttribute(key, value);
  }
  const alpha = (id, value) => attr(id, 'opacity', value);
  chapters.forEach(([, label], k) => attr('chapter' + k, 'aria-label', label));
  function bindJump(id, action) {
    const button = node(id);
    button.onclick = (ev) => {
      ev.stopPropagation();
      action();
    };
    button.onkeydown = (ev) => {
      if ([' ', 'Enter'].includes(ev.key)) {
        ev.preventDefault();
        ev.stopPropagation();
        action();
      }
    };
  }
  chapters.forEach(([i], k) => bindJump('chapter' + k, () => go(i, true)));
  const picker = document.createElement('dialog');
  picker.setAttribute('aria-label', 'Go to slide');
  picker.style.cssText =
    'padding:18px;border:0;background:#f8faff;box-shadow:0 12px 64px #11295836;border-radius:18px;max-width:92vw;color:#121d37';
  picker.innerHTML =
    '<style>dialog::backdrop{background:#111e3940}#controls{top:8px;bottom:auto;background:#121d37;pointer-events:none}#controls.show,#controls:focus-within{pointer-events:auto}dialog button{background:#e4ecff;color:#193473;font:600 clamp(15px,2vw,23px) "DM Sans";margin:4px;width:clamp(34px,8vw,60px);padding:9px 0}dialog button:hover,dialog button:focus{background:#244ad8;color:white}</style><strong>Go to slide</strong>';
  for (let k = 0; k < story.notes.length; k++) {
    if (k % 5 === 0) picker.append(document.createElement('br'));
    const b = document.createElement('button');
    b.textContent = k + 1;
    b.onclick = () => {
      picker.close();
      go(k, true);
    };
    picker.append(b);
  }
  root.append(picker);
  picker.onclick = (ev) => {
    ev.stopPropagation();
    if (ev.target === picker) picker.close();
  };
  picker.onkeydown = (ev) => ev.stopPropagation();
  bindJump('pageDial', () => {
    picker.showModal();
    picker.querySelectorAll('button')[Math.round(target)].focus();
  });
  return function drawNavigation(playhead) {
    const currentPage = pauseAt.has(playhead) ? Math.ceil(playhead) : Math.round(playhead);
    const cue = Math.floor(playhead);
    const elapsed = cumulative[cue] + weights[cue] * smooth(playhead % 1);
    chapters.forEach(([first], i) => {
      const next = chapters[i + 1]?.[0] ?? lastSlide;
      const amount = next === first ? Number(playhead >= first) : clamp((elapsed - cumulative[first]) / (cumulative[next] - cumulative[first]));
      const active =
        smooth((playhead - first + 0.7) / 0.4) * (i === chapters.length - 1 ? 1 : 1 - smooth((playhead - next + 0.7) / 0.4));
      attr('elapsed' + i, 'stroke-dashoffset', 1 - amount);
      alpha('elapsed' + i, amount > 0 ? 0.84 : 0);
      attr('chapter' + i, 'color', active > 0.5 ? '#596d90' : '#8191ab');
      alpha('chapter' + i, 0.49 + 0.44 * active);
    });
    node('pageNo').textContent = String(currentPage + 1);
    attr('arc', 'stroke-dashoffset', 1 - (playhead + 1) / story.notes.length);
  };
}
