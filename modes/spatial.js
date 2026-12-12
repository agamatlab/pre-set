// One fixed constellation. Each waypoint has its own harmonic signature.
register('spatial', (root, d) => {
  const pal = paletteFor(d);
  const palette = [pal.light, pal.paper, pal.accent];
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const poses = d.cues.map((_, i) => [i % 2 ? 120 : -120, -i * 430, 1.97]);
  const station = ([x, y], i) => {
    const color = palette[i % palette.length];
    const petals = 3 + ((i * 2) % 7);
    const phase = i * 23;
    return `
    <g transform="translate(${x} ${y})" color="${color}" stroke="currentColor" fill="none" data-node="">
      <circle r="257" fill="url(#sp-glow-${i % palette.length})" stroke="none"/>
      <circle r="171" stroke-width=".65" opacity=".48"/>
      <circle r="163" stroke-dasharray="1 4" opacity=".7"/>
      <circle r="151" fill="${pal.ink}" stroke-width=".8"/>
      <circle r="143" stroke-width="1" opacity=".35"/>
      <use href="#sp-ticks"/>
      <circle r="121" stroke-width="5" opacity=".17"/>
      <circle data-arc="" r="121" stroke-width="5" pathLength="100" transform="rotate(-90)"/>
      <g data-marker=""><circle cy="-121" r="6" fill="${pal.ink}" stroke-width="2"/><circle cy="-121" r="2.5" fill="currentColor"/></g>
      <g transform="rotate(${phase})">
        ${repeat(petals, (j) => `<use href="#sp-petal" transform="rotate(${(360 * j) / petals})"/>`)}
      </g>
      <circle r="4" fill="currentColor" stroke="none"/>
    </g>`;
  };
  const path = ([x, y], i) => {
    const [toX, toY] = poses[i + 1];
    return `
      <g transform="translate(${(x + toX) / 2} ${(y + toY) / 2}) rotate(${(Math.atan2(toY - y, toX - x) * 180) / Math.PI})" fill="none" stroke="${pal.light}">
        <ellipse rx="455" ry="215" opacity=".6" stroke-dasharray="2 6"/>
        <path d="M-247 0H247" stroke-width="1.4" stroke="${pal.paper}"/>
        <circle r="4" fill="#fff"/><circle r="10"/>
        <circle cx="284" cy="168" r="6" fill="${pal.paper}"/>
        <circle cx="-339" cy="-143" r="3" fill="${pal.paper}"/>
      </g>`;
  };
  root.innerHTML = `
    <style>
      .spatial .sp-map {position:absolute;inset:0;background:radial-gradient(ellipse at 73% 42%,${pal.shadow},${pal.ink} 69%,${pal.ink})}
    </style>
    <svg class="sp-map" width="1600" height="900" viewBox="0 0 1600 900" aria-hidden="true">
      <defs>
        ${palette.map((c, i) => `<radialGradient id="sp-glow-${i}"><stop offset=".55" stop-color="${c}" stop-opacity=".18"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}
        <pattern id="sp-stars" width="317" height="231" patternUnits="userSpaceOnUse">
          ${repeat(34, (i) => `<circle cx="${(i * 139) % 317}" cy="${(i * i * 23) % 231}" r="${i % 8 === 0 ? 1.25 : 0.6}" fill="${pal.paper}" opacity="${0.18 + (i % 6) * 0.08}"/>`)}
        </pattern>
        <linearGradient id="sp-shade">
          <stop offset="0" stop-color="${pal.ink}" stop-opacity=".98"/>
          <stop offset=".4" stop-color="${pal.ink}" stop-opacity=".86"/>
          <stop offset=".57" stop-color="${pal.ink}" stop-opacity="0"/>
        </linearGradient>
        <g id="sp-ticks" opacity=".84">
          ${repeat(100, (i) => `<path transform="rotate(${3.6 * i})" d="M0 -143 v${i % 5 === 0 ? 9 : 4}" stroke-width="${i % 5 === 0 ? 1.3 : 0.7}"/>`)}
        </g>
        <g id="sp-petal" stroke-width=".65">
          ${repeat(14, (i) => `<ellipse cy="-45" rx="${7 + 2.14 * i}" ry="${61 - i * 0.8}" transform="rotate(${i * 1.8})" opacity="${0.8 - i * 0.027}"/>`)}
        </g>
        <pattern id="sp-orbit" x="-445" y="-430" width="890" height="860" patternUnits="userSpaceOnUse">
          <g transform="translate(445 430) rotate(-43)" fill="none" stroke="${pal.light}" stroke-width=".65">
            ${repeat(15, (i) => `<ellipse rx="${250 + i * 17}" ry="${197 + i * 13}" opacity="${0.34 - i * 0.019}"/>`)}
          </g>
        </pattern>
      </defs>
      <g transform="translate(375 0)">
        <g data-world="">
          ${['sp-stars', 'sp-orbit'].map((id) => `<rect x="-2000" y="${-poses.length * 430 - 900}" width="4000" height="${poses.length * 430 + 1800}" fill="url(#${id})"/>`).join('')}
          ${poses.slice(0, -1).map(path).join('')}
          ${poses.map(station).join('')}
        </g>
      </g>
      <rect width="1600" height="900" fill="url(#sp-shade)"/>
    </svg>`;
  const world = root.querySelector('[data-world]');
  const nodes = Array.from(root.querySelectorAll('[data-node]'), (node, i) => {
    const value = d.cues[i].value;
    const arc = node.querySelector('[data-arc]');
    const marker = node.querySelector('[data-marker]');
    if (!Number.isFinite(value)) {
      arc.remove();
      marker.remove();
      return;
    }
    return (p) => {
      const amount = value * smooth((p - i + 0.65) / 0.65);
      arc.setAttribute('stroke-dasharray', amount + ' 101');
      marker.setAttribute('transform', 'rotate(' + amount * 3.6 + ')');
    };
  });
  const copy = bindCopy(root, d, {
    x: 100,
    y: 450,
    width: 670,
    size: 160,
    className: 'sp-copy',
  });
  return (p, entry = 1) => {
    const t = focusTime(p),
      i = Math.min(Math.floor(t), poses.length - 1);
    const from = poses[i],
      to = poses[i + 1] || from;
    const wide = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 1.58];
    world.setAttribute('transform', spatialCamera(from, to, t - i, wide));
    // Only the local neighborhood can enter the viewport, even on a direct seek.
    for (let j = Math.max(i - 2, 0); j <= Math.min(i + 3, nodes.length - 1); j++) nodes[j]?.(t);
    copy(p);
  };
});
