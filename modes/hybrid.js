// Animate the picture inside a printed sleeve. Keep typography on the paper plane.
register('hybrid', (root, d) => {
  const pal = paletteFor(d);
  root.style.background = pal.ink;
  const plate = mount(root, 'cinematic', d);
  root.insertAdjacentHTML(
    'beforeend',
    `<style>.hybrid .ci-copy{display:none}.hybrid .hy-panel{position:absolute;inset:0;background:linear-gradient(90deg,${pal.ink} 26%,${pal.ink}ce 40%,transparent 70%)}</style>
 <div class="hy-panel"></div>
 <div class="hy-paper" style="position:absolute;width:810px;left:62px;top:60px;bottom:60px;background:${pal.paper};box-shadow:12px 15px 38px #00162177">
 <div style="display:flex;position:absolute;bottom:65px;left:52px;gap:6px;align-items:end;height:90px">${Array.from({ length: 64 }, () => '<i style="width:5px"></i>').join('')}</div></div>`,
  );
  const card = root.querySelector('.hy-paper'),
    strips = card.querySelectorAll('i');

  const copy = bindCopy(root, d, {
    x: 110,
    y: 446,
    width: 691,
    size: 157,
    className: 'hy-type',
  });
  const texts = root.querySelectorAll('.hy-type');
  plate.render(0);
  // Only the liner notes change. The record and the printed pattern stay put.
  strips.forEach((s, j) => {
    s.style.height = 16 + 54 * Math.abs(Math.sin(0.32 * j) * Math.cos(0.65 * j)) + 'px';
    s.style.background = j < 22 ? pal.accent : pal.ink;
  });
  return (p) => {
    const n = d.cues.length,
      i = Math.floor(p),
      u = clamp((p - i) / titleEnd);
    const inside = (k) => k > 0 && k < n - 1;
    const ink = inside(i + (u >= 0.5 ? 1 : 0));
    card.style.opacity = mix(+inside(i), +inside(i + 1), smooth(u));
    for (const text of texts) {
      text.style.color = ink ? pal.ink : pal.paper;
      text.style.setProperty('--highlight', ink ? pal.deep : pal.light);
      text.style.setProperty('--mark', ink ? pal.deep : pal.accent);
    }
    copy(p);
  };
});
