// A record-sleeve layout. The offset rings carry a motif from one cue to the next.
register('editorial', (root, d) => {
  const pal = paletteFor(d);
  root.style.background = pal.paper;
  root.style.color = pal.ink;
  root.innerHTML = `<svg width="1600" height="900" viewBox="0 0 1600 900" style="position:absolute;inset:0">
 <defs><pattern id="ed-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".75" fill="#372c21" opacity=".14"/></pattern></defs>
 <g class="ed-wheel">
 <circle r="334" fill="${pal.accent}"/>
 <circle r="334" fill="url(#ed-dots)"/>
 <g class="ed-lens">${Array.from({ length: 42 }, (_, i) => '<ellipse cx="' + i * 3.6 + '" rx="' + (330 - i * 3.9) + '" ry="' + (330 - 4.5 * i) + '" fill="none" stroke="' + pal.ink + '" stroke-width="3.6"  transform="rotate(' + i * 1.5 + ')"/>').join('')}</g>
 <circle r="87" fill="${pal.ink}"/><circle r="12" fill="${pal.paper}"/>
 </g>

 </svg>`;
  const q = (name) => root.querySelector('.ed-' + name);

  const copy = bindCopy(root, d, {
    x: 90,
    y: 441,
    width: 670,
    size: 180,
  });
  q('wheel').setAttribute('transform', 'translate(1165 465) rotate(-52)');
  return (p, entry = 1) => {
    const t = focusTime(p),
      i = Math.floor(t);
    q('lens').setAttribute(
      'transform',
      `rotate(${(i + smooth(t - i)) * 16 - 9 * (1 - smooth(entry))})`,
    );
    copy(p);
  };
});
