// A paper is a sequence of arguments. Each cue owns a layout and a source.
register('research', (root, d) => {
  const pal = paletteFor(d),
    cues = d.cues;
  root.innerHTML = `<style>
 .research{background:${pal.ink};color:${pal.paper}}
 .research .page{inset:0;position:absolute;overflow:hidden;font-family:'DM Sans',sans-serif;overflow-wrap:anywhere}
 .research .page.light{color:${pal.ink};background:${pal.paper}}
 .research .page.dark{background:radial-gradient(ellipse at 76% 46%,${pal.shadow},${pal.ink} 68%)}
 .research .credit{position:absolute;left:98px;width:1404px;bottom:48px;font-size:24px;line-height:1.22;opacity:.79}
 .research .copy{position:absolute;left:94px;top:78px;width:1410px}
 .research .title{letter-spacing:-.034em;line-height:1.04;font-weight:680;text-wrap:balance}
 .research .caption{font-size:39px;line-height:1.23;letter-spacing:-.014em;margin:24px 0 0 4px;text-wrap:balance}
 .research .track .copy{top:414px;transform:translateY(-50%);width:675px}
 .research .track .title,.research .claim .title,.research .finding .title{font-family:Fraunces,Georgia,serif;font-weight:570;letter-spacing:-.022em;font-variation-settings:"opsz" 80,"WONK" 0}
 .research .track .caption{color:${pal.light};margin-top:38px}
 .research .chart{position:absolute;inset:0}
 .research .claim .copy,.research .finding .copy{top:409px;transform:translateY(-50%);width:1360px}
 .research .claim .caption,.research .finding .caption{max-width:1180px;font-size:49px;margin-top:40px}
 .research .finding .title{color:${pal.light};font-weight:700}
 .research .table{position:absolute;left:100px;right:100px;top:318px;height:410px;display:flex;flex-direction:column;justify-content:center}
 .research .item{display:grid;grid-template-columns:39% 1fr;align-items:center;column-gap:2%;border-top:2px solid currentColor;height:33%;padding:10px 12px;color:${pal.ink};line-height:1.12;letter-spacing:-.027em}
 .research .item strong{color:${pal.deep};font-weight:700}
 .research .item span{font-weight:470;white-space:pre-wrap}
 .research .photo{position:absolute;top:282px;left:100px;width:1400px;height:474px;overflow:hidden}
 .research .photo img{width:100%;height:100%;object-fit:contain}
 .research .shade{position:absolute;inset:0;pointer-events:none}

 .research .plate{position:absolute;inset:0;z-index:0}
 .research .plate svg{display:block}
 .research .optics .copy,.research .compare .copy,.research .credit{z-index:1}
 .research .optics .copy{top:426px;transform:translateY(-50%);width:565px;left:82px}
 .research .optics .title{font-family:Fraunces,Georgia,serif;font-weight:570;letter-spacing:-.019em;word-spacing:.033em;line-height:1.03;text-wrap:balance;font-variation-settings:"opsz" 108,"SOFT" 8,"WONK" 0}
 .research .optics .title em{color:${pal.light}; font-weight:420}
 .research .optics .caption{font-size:37px;margin-top:36px;max-width:552px;line-height:1.2}
 .research .optics .credit{left:85px;width:938px;font-size:23px}
 .research .compare .copy{top:48px;left:75px;width:1460px}
 .research .compare .caption{margin-top:16px;font-weight:480;color:${pal.deep};line-height:1.15}
 .research .compare .credit{left:78px;width:1450px;bottom:36px}
 .research .optics .caption:empty,.research .compare .caption:empty{display:none}
 .research .optics .edition{font-size:24px;font-weight:730;letter-spacing:.13em;text-transform:uppercase;color:${pal.light};margin:0 0 38px 5px}
 </style>`;
  const el = (parent, cls, content = '') => {
    const a = document.createElement('div');
    a.className = cls;
    a.textContent = content;
    parent.append(a);
    return a;
  };
  function fit(node, max, h) {
    if (!node.offsetWidth) return;
    let n = max;
    node.style.fontSize = n + 'px';
    while ((node.scrollHeight > h + 1 || node.scrollWidth > node.clientWidth + 2) && n > 18) {
      n -= 2;
      node.style.fontSize = n + 'px';
    }
  }
  const pages = new Map();
  function create(index) {
    if (pages.has(index)) return pages.get(index);
    const c = cues[index],
      layout = ['optics', 'compare', 'track', 'claim', 'finding', 'rows', 'figure'].includes(
        c.layout,
      )
        ? c.layout
        : 'claim';
    const page = el(
      root,
      'page ' + layout + (['compare', 'rows', 'figure'].includes(layout) ? ' light' : ' dark'),
    );
    const copy = el(page, 'copy'),
      title = el(copy, 'title', c.headline),
      caption = el(copy, 'caption', c.caption);
    const credit = el(page, 'credit', c.citation || '');
    let plate, paint;
    if (layout === 'optics' || layout === 'compare') {
      plate = el(page, 'plate');
      paint = sciencePage(plate, c, pal, index);
      if (layout === 'optics') {
        const words = c.headline.trim().split(/\s+/);
        const last = words.splice(c.emphasisWords === 2 ? -2 : -1).join(' ');
        title.textContent = words.join(' ') + ' ';
        const end = document.createElement('em');
        end.textContent = last;
        title.append(end);
      }
    }
    let table,
      items = [],
      photo,
      shade,
      chart;
    if (layout === 'track') chart = el(page, 'chart');
    if (layout === 'rows') {
      table = el(page, 'table');
      for (const row of (c.rows || []).slice(0, 3)) {
        const item = el(table, 'item');
        for (const [k, tag] of ['strong', 'span'].entries()) {
          const text = document.createElement(tag);
          text.textContent = row[k];
          item.append(text);
        }
        items.push(item);
      }
    }
    if (layout === 'figure') {
      const frame = el(page, 'photo');
      if (c.image) {
        photo = new Image();
        photo.alt = c.caption;
        photo.src = c.image;
        frame.append(photo);
        shade = el(frame, 'shade');
      }
    }
    function typeset() {
      if (!page.isConnected) return;
      if (layout === 'optics') {
        fit(title, [0, 6].includes(c.shot) ? 125 : 101, c.caption ? 403 : 484);
        fit(caption, 37, 190);
        fit(credit, 23, 57);
        return;
      }
      if (layout === 'compare') {
        fit(title, 72, 84);
        fit(caption, 35, 64);
        fit(credit, 24, 56);
        return;
      }
      const large = layout === 'claim' || layout === 'finding';
      fit(
        title,
        layout === 'track' ? 123 : layout === 'finding' ? 240 : large ? 125 : 78,
        large ? 328 : layout === 'track' ? 362 : 164,
      );
      fit(
        caption,
        large ? 49 : layout === 'track' ? 40 : 36,
        large || layout === 'track' ? 205 : 88,
      );
      fit(credit, 24, 60);
      for (const item of items) for (const node of item.children) fit(node, 42, 112);
    }
    typeset();
    document.fonts.ready.then(typeset);
    const state = { plate, paint, page, copy, credit, table, items, chart, photo, shade, layout };
    pages.set(index, state);
    return state;
  }
  // The illustration deliberately keeps eleven landmarks fixed.
  const field = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  field.setAttribute('viewBox', '0 0 1600 900');
  field.innerHTML = `<defs><pattern id="ra-grain" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1" fill="${pal.paper}" opacity=".18"/></pattern></defs>
 <circle cx="1150" cy="413" r="340" fill="url(#ra-grain)"/>
 ${[142, 224, 320].map((r) => `<circle cx="1150" cy="413" r="${r}" fill="none" stroke="${pal.paper}" opacity=".16"/>`).join('')}
 <g class="landmarks">${[
   [928, 400],
   [1047, 235],
   [1100, 540],
   [1250, 222],
   [1390, 390],
   [1325, 571],
   [1015, 645],
   [1106, 340],
   [1222, 442],
   [1207, 663],
   [974, 299],
 ]
   .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${pal.paper}"/>`)
   .join('')}</g>
 <g class="target"><circle r="18" class="point"/><circle class="ring" r="38" fill="none" stroke-width="4" stroke="${pal.light}"/></g>`;
  const point = field.querySelector('.point'),
    ring = field.querySelector('.ring'),
    target = field.querySelector('.target'),
    landmarks = field.querySelector('.landmarks');
  function track(page, step) {
    if (field.parentNode !== page.chart) page.chart.append(field);
    const u = smooth((step - 1.18) / 0.79),
      reveal = smooth(step - 2);
    const x = mix(941, 1303, u),
      y = mix(508, 324, u) - 90 * Math.sin(Math.PI * u);
    const lit = 1 - smooth((step - 1) / 0.16) + reveal;
    target.setAttribute('transform', `translate(${x} ${y})`);
    point.setAttribute('fill', lit > 0.5 ? pal.accent : pal.paper);
    ring.setAttribute('opacity', lit);
    landmarks.setAttribute('opacity', 1 - 0.7 * reveal);
    // A modest lens push leads into the task. The camera then locks.
    field.style.transformOrigin = '1150px 413px';
    field.style.transform = 'scale(' + mix(0.91, 1, smooth(step)) + ')';
  }
  function light(page, from, to, t) {
    page.items.forEach((item, j) => {
      const level = (n) => (!n || n === j + 1 ? 1 : 0.32);
      item.style.opacity = mix(level(from), level(to), t);
    });
  }
  function lens(page, a, b, t) {
    if (!page.photo) return;
    const zoom = (c) => Math.max(1, Math.min(2.8, Number(c.zoom) || 1));
    const z = mix(zoom(a), zoom(b), t);
    const pos = (key) => mix(clamp((a[key] ?? 50) / 100), clamp((b[key] ?? 50) / 100), t) * 100;
    const x = pos('focusX'),
      y = pos('focusY');
    page.photo.style.transformOrigin = x + '% ' + y + '%';
    page.photo.style.transform = 'scale(' + z + ')';
    page.shade.style.background = `radial-gradient(ellipse at ${x}% ${y}%, transparent 24%,rgba(18,15,13,${mix(a.spot ? 0.48 : 0, b.spot ? 0.48 : 0, t)}) 84%)`;
  }
  let previous = [];
  return (p, entry = 1) => {
    const i = Math.floor(p),
      j = Math.min(i + 1, cues.length - 1),
      u = p - i;
    const a = cues[i],
      b = cues[j],
      first = create(i),
      second = create(j);
    const sameArt =
      first.layout === second.layout &&
      ((first.layout === 'optics' &&
        (a.shot === b.shot ||
          (a.shot >= 7 && b.shot >= 7) ||
          (a.shot < 5 && b.shot < 5 && (a.shot === 0 || b.shot !== 0)))) ||
        (first.layout === 'compare' && a.series === b.series && a.original === b.original));
    const shared =
      i !== j &&
      first.layout === second.layout &&
      (sameArt ||
        first.chart ||
        (first.table && JSON.stringify(a.rows) === JSON.stringify(b.rows)) ||
        (first.photo && a.image === b.image));
    for (const page of previous)
      if (page !== first && page !== second) page.page.style.visibility = 'hidden';
    previous = [first, second];
    for (const page of new Set(previous)) {
      page.page.style.visibility = 'visible';
      page.page.style.opacity = 1;
      page.copy.style.opacity = 1;
      page.credit.style.opacity = 1;
      for (const e of [page.plate, page.table, page.chart, page.photo?.parentElement])
        if (e) e.style.visibility = 'inherit';
      if (page.paint && !shared) {
        const cue = page === first ? a : b;
        const arrival = page === second && cue.shot === 7 && i !== j;
        page.paint(cue, cue, 0, arrival ? clamp((u - 0.25) / 0.75) : entry);
      }
      if (page.table) light(page, page === first ? a.focus : b.focus, 0, 0);
      if (page.photo) lens(page, page === first ? a : b, b, 0);
      if (page.chart && !shared) track(page, page === first ? a.step : b.step);
    }
    if (shared) {
      const t = smooth((u - 0.28) / 0.72);
      if (first !== second) {
        second.page.style.background = 'transparent';
        second.page.style.zIndex = 2;
        first.page.style.zIndex = 1;
        first.page.style.background = '';
        for (const e of [second.plate, second.table, second.chart, second.photo?.parentElement])
          if (e) e.style.visibility = 'hidden';
        first.copy.style.opacity = first.credit.style.opacity = 1 - smooth(u / 0.14);
        second.copy.style.opacity = second.credit.style.opacity = smooth((u - 0.14) / 0.14);
      }
      if (sameArt) {
        // Keep the prompt still during the tracking task. Reveal the
        // question only after all sectors have reached their destinations.
        const after = a.layout === 'optics' && a.shot === 1 && b.shot === 2;
        const m = after ? clamp((u - 0.82) / 0.18) : clamp(u / 0.25);
        first.copy.style.opacity = 1 - smooth(m * 2);
        second.copy.style.opacity = smooth(m * 2 - 1);
        if (a.citation === b.citation) {
          first.credit.style.opacity = 1;
          second.credit.style.opacity = 0;
        } else {
          first.credit.style.opacity = first.copy.style.opacity;
          second.credit.style.opacity = second.copy.style.opacity;
        }
        first.paint(a, b, after ? clamp(u / 0.84) : clamp((u - 0.22) / 0.78), entry);
      }
      if (first.chart) track(first, mix(a.step, b.step, clamp((u - 0.28) / 0.72)));
      if (first.table) light(first, a.focus, b.focus, t);
      if (first.photo) lens(first, a, b, t);
    } else {
      first.page.style.background = '';
      second.page.style.background = '';
      first.page.style.zIndex = 1;
      second.page.style.zIndex = 2;
      second.page.style.opacity = i === j ? 1 : smooth(b.shot === 7 ? u / 0.25 : u);
    }
  };
});
