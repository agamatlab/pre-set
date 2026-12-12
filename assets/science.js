// Original, seekable SVG plates for the research player. Each pose is a function
// of the cue and the playhead. No CSS timers or independent animation loops.
function sciencePage(container, cue, pal, index) {
  const { ink, paper, accent, deep, light, shadow } = pal;
  const id = 'study' + index + '-';
  const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const TAU = Math.PI * 2;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 1600 900');
  svg.setAttribute('role', 'img');
  container.append(svg);
  const set = (node, props) => {
    for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
  };
  const find = (s) => svg.querySelector(s);
  const num = (x) => +x.toFixed(2);
  const xy = (r, a) => `${num(Math.cos(a) * r)} ${num(Math.sin(a) * r)}`;
  const pct = (t, a, b) => smooth((t - a) / (b - a));
  if (cue.layout === 'compare') return comparison();
  const shot = (c) => Math.max(0, Math.min(8, Math.floor(+c.shot || 0)));
  const cover = (s) => s === 0 || s === 6;
  const s = shot(cue);
  if (s >= 7) return trajectory();
  const showEye = cover(s);
  const desc = [
    'A detailed eye reflecting a chart',
    'The third bar is gold',
    'Eight unmarked sectors',
    'The gold sector is on the lower left',
    'A ruler shows the distance between a target and a click',
    'A participant at a desktop follows two gold marks',
    'The ring reflected in the eye',
  ];
  svg.setAttribute('aria-label', desc[s]);
  let seed = 71;
  const rnd = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const lids = 'M-416 16 Q-50 -395 413 -12 C202 176 -84 269 -416 16Z';
  function eye() {
    // Cut the radial ink strokes and catchlights against one common eyelid.
    return `<defs>
      <clipPath id="${id}lid"><path d="${lids}"/></clipPath>
      <radialGradient id="${id}iris"><stop offset=".44" stop-color="${light}"/><stop offset=".67" stop-color="${accent}"/><stop offset=".88" stop-color="${deep}"/><stop offset="1" stop-color="${ink}"/></radialGradient>
      <linearGradient id="${id}edge" x2="0" y2="1"><stop stop-color="${ink}" stop-opacity=".77"/><stop offset=".55" stop-color="${ink}" stop-opacity="0"/></linearGradient>
      <pattern id="${id}hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-27)"><path d="M0 0V6" stroke="${ink}" stroke-width="2.5"/></pattern>
    </defs>
    <g fill="none">
    ${N(24, (i) => `<path d="M${-460 + i * 4} ${8 - i * 7} Q-65 ${-452 - i * 16} ${447 + i * 7} ${-15 - i * 11}" stroke="${i < 7 ? light : accent}" stroke-width="${i < 6 ? 2.5 : 1.55}" opacity="${0.86 - i * 0.031}"/>`)}
    ${N(20, (i) => `<path d="M${-431 + i * 12} ${21 + i * 11} C-83 ${310 + i * 12} 211 ${235 + i * 14} ${434 - i * 2} ${-3 + i * 9}" stroke="${i < 5 ? light : accent}" stroke-width="${3 - i * 0.09}" opacity="${0.85 - i * 0.038}"/>`)}
    </g>
    <path d="${lids}" fill="${paper}" stroke="${ink}" stroke-width="21"/>
    <g clip-path="url(#${id}lid)">
    <path fill="url(#${id}hatch)" d="M-428 0 Q-241 -143 -142 -152 Q-309 -34 -356 29 Q-227 147 -37 167 L-324 216Z M198 -158Q284 -50 337 -22 Q304 68 120 152 L450 50V-115Z"/>
    <circle r="213" fill="${ink}"/><circle r="202" fill="url(#${id}iris)"/>
    ${N(380, (i) => {
      let a = (i * TAU) / 380,
        r = 101 + rnd() * 46,
        z = 151 + 52 * rnd();
      return `<path d="M${xy(r, a)}L${xy(z, a + 0.018)}L${xy(r + 4, a + 0.01)}Z" opacity="${0.3 + rnd() * 0.7}" fill="${i % 6 === 0 ? paper : i % 3 ? ink : light}"/>`;
    })}
    <circle r="115" fill="none" stroke="${light}" stroke-dasharray="1 4" stroke-width="22"/>
    <circle r="101" fill="${ink}" stroke="${ink}" stroke-width="10"/>
    <path fill="url(#${id}edge)" d="${lids}"/>
    <path fill="${paper}" opacity=".95" d="M-95 -119Q-62 -151 -17 -151L-24 -113Q-53 -111 -70 -89Z"/>
    <circle cx="-102" cy="-78" r="10" fill="${paper}"/>
    <circle cx="109" cy="95" r="9" fill="${light}"/>
    </g>
    <path d="M-431 23 Q-36 -437 433 -9Q-35 -364 -431 23" fill="${ink}"/>
    <path d="M-419 14Q-57 -403 416 -13" fill="none" stroke="${paper}" stroke-width="4"/>
    ${N(46, (i) => {
      const t = i / 45,
        x = -410 + 820 * t,
        y = 16 - 818 * t + 790 * t * t;
      return `<path d="M${x} ${y}q${90 * t - 53} ${-15 - 31 * Math.sin(t * Math.PI)} ${108 * t - 61} ${-36 - rnd() * 50} Q${x + 50 * t} ${y - 9} ${x + 7} ${y}" fill="${ink}"/>`;
    })}
    `;
  }
  // The eight rectangles keep their respective areas through the bend.
  const values = [11, 17, 13, 6, 19, 9, 15, 10],
    mark = 2,
    inner = 139,
    outer = 306;
  function ribbon(index, t) {
    const start = values.slice(0, index).reduce((a, b) => a + b, 0) / 100;
    const portion = values[index] / 100;
    const stack = pct(t, 0, 0.38),
      bend = pct(t, 0.38, 1);
    const length = mix(690, Math.PI * (inner + outer), bend);
    const R = length / (TAU * Math.max(0.0001, bend));
    function at(u, v) {
      const x = (index - 3.5) * 89 + (u - 0.5) * 72,
        y = 222 - (1 - v) * values[index] * 25;
      const a = start + portion * u - 0.5;
      const r = (v - 0.5) * (outer - inner);
      if (bend < 0.0001) return `${num(mix(x, length * a, stack))} ${num(mix(y, r, stack))}`;
      const theta = a * bend * TAU;
      return `${num((R + r) * Math.sin(theta))} ${num((R + r) * Math.cos(theta) - (R * (1 + Math.cos(bend * Math.PI))) / 2)}`;
    }
    return 'M' + N(29, (k) => at(k / 28, 0) + ' ') + N(29, (k) => at(1 - k / 28, 1) + ' ') + 'Z';
  }
  // SVG annotations are attached to the target, including during the push-in.
  const a = (0.11 + 0.17 + 0.065 - 0.5) * TAU;
  const tx = num(222.5 * Math.sin(a)),
    ty = num(222.5 * Math.cos(a));
  function measure() {
    return `<g class="measure" font-family="DM Sans" font-size="31" font-weight="650" fill="${paper}">
      <g transform="translate(${tx} ${ty})">
      <circle r="8" fill="${ink}"/><circle r="17" stroke="${ink}" stroke-width="2.5" fill="none"/>
      <g class="dist"><path d="M0 86H160M0 78V94M160 78V94" stroke="${ink}" stroke-width="6"/>
      <path d="M0 22V96M160 22V96" stroke="${paper}" stroke-dasharray="4 4" stroke-width="1.6"/>
      <path d="M0 86H160M0 78V94M160 78V94" stroke="${light}" stroke-width="3"/>
      ${N(15, (i) => `<path d="M${(i + 1) * 10} 86v${i % 5 === 4 ? -11 : -5}" stroke="${light}" stroke-width="2"/>`)}
      <text x="80" y="126" fill="${light}" text-anchor="middle" font-size="26">160 px</text>
      </g>
      <g class="cursor" transform="translate(160 0)">
      <circle r="10" fill="${accent}"/><circle r="19" stroke="${paper}" stroke-width="1.5" fill="none"/>
      <path d="M2 1L7 55 21 42 35 68 48 60 33 35 51 31Z" stroke="${ink}" stroke-width="3" fill="${paper}"/>
      <text x="1" y="-37" text-anchor="middle" font-size="24">Click</text></g>
      <text x="0" y="-37" text-anchor="middle" fill="${ink}" font-size="23">Target</text>
      </g></g>`;
  }
  function lab() {
    return `<g transform="translate(693 97)">
      <path d="M-50 677L993 533V760L-50 706Z" fill="${shadow}"/>
      <path d="M65 671L876 563 865 574 119 678Z" fill="${light}" opacity=".63"/>
      <g transform="matrix(1 -.065 0 1 27 97)">
        <path d="M247 416L348 416 365 537 462 561 334 582 167 550 245 538Z" fill="${shadow}" stroke="${paper}" stroke-width="4"/>
        <path d="M247 416H347L355 493 242 511Z" fill="${ink}"/>
        <path d="M245 507L246 539 340 558 348 505Z" fill="${accent}"/>
        <rect x="13" y="10" width="620" height="442" rx="24" fill="${deep}" stroke="${ink}" stroke-width="5"/>
        <rect width="620" height="442" rx="22" fill="${shadow}" stroke="${paper}" stroke-width="6"/>
        <rect x="21" y="22" width="576" height="376" rx="6" fill="${ink}" stroke="${ink}" stroke-width="5"/>
        <path d="M22 21H597V58H22Z" fill="${paper}"/>
        ${N(3, (i) => `<circle cx="${44 + 20 * i}" cy="39" r="5" fill="${i ? ink : accent}"/>`)}
        <circle cx="310" cy="420" r="7" fill="${light}"/>
        <g stroke="${paper}" opacity=".17">${N(7, (i) => `<path d="M61 ${97 + i * 43}h485"/>`)}${N(12, (i) => `<path d="M${61 + i * 44} 97v258"/>`)}</g>
        <path d="M61 97V355H550" stroke="${paper}" stroke-width="3" fill="none"/>
        ${[
          [105, 304],
          [129, 210],
          [187, 236],
          [202, 321],
          [254, 173],
          [281, 282],
          [310, 206],
          [346, 235],
          [373, 138],
          [406, 180],
          [465, 135],
          [488, 212],
          [520, 160],
          [147, 279],
          [308, 125],
          [223, 268],
        ]
          .map(
            ([x, y], j) =>
              `<g transform="translate(${x} ${y})" fill="${[2, 9].includes(j) ? light : paper}"><circle r="10"/>${[2, 9].includes(j) ? `<circle r="24" fill="none" stroke="${light}" stroke-width="4"/>` : ''}</g>`,
          )
          .join('')}
      </g>
      <g transform="matrix(.96 -.1 .68 .43 190 655)">
        <rect width="478" height="119" rx="12" fill="${paper}"/>
        ${N(4, (r) => N(16, (i) => `<rect x="${11 + i * 29}" y="${10 + r * 26}" width="25" height="22" rx="4" fill="${shadow}"/>`))}
      </g>
      <path d="M486 803 Q447 767 432 698 Q404 672 436 637 L513 594 Q540 580 567 603 L610 652 L696 735Z" fill="${accent}" stroke="${ink}" stroke-width="8"/>
      <path d="M439 678Q420 653 468 630L514 608M457 696Q433 667 506 645M492 704Q480 684 526 666" fill="none" stroke="${deep}" stroke-width="7"/>
      <path d="M428 685Q410 665 446 638L523 591" stroke="${light}" stroke-width="8" fill="none"/>
      <path d="M626 798Q585 655 705 514L784 459 722 306Q658 321 621 294L644 233Q602 145 697 71Q790 -17 935 60L1033 440V803Z" fill="${ink}"/>
      <path d="M682 115Q630 141 649 223L614 290 650 299 653 325 665 331 656 344Q671 395 708 389L748 382 763 470 721 504 860 609 936 396 903 232 815 132Z" fill="${accent}"/>
      <path d="M679 143Q651 173 657 232L626 284 654 293 650 303 609 293 642 221Q632 168 679 143M657 344L689 347 665 355Q670 383 717 383Q657 403 657 344" fill="${light}"/>
      <path d="M748 383L824 337 759 441Z" fill="${deep}"/>
      <path d="M653 326L690 319 669 333Z" fill="${ink}"/>
      <path d="M648 196Q689 163 719 196L681 189Z" fill="${ink}"/>
      <path d="M656 220Q672 204 694 222Q671 233 656 220" fill="${paper}"/><circle cx="669" cy="218" r="7" fill="${ink}"/>
      <path d="M780 223Q771 161 701 151Q576 151 620 76Q680 4 809 9Q972 -4 1005 145L997 435 872 441 820 310 784 316Z" fill="${shadow}" stroke="${ink}" stroke-width="8"/>
      <path d="M625 95Q669 26 808 22L854 22Q685 40 660 117L625 109Z" fill="${light}"/>
      ${N(14, (i) => `<path d="M${625 + i * 11} ${121 + i * 3}q${30 + i * 5} -105 ${191 + i * 4} ${i * 10 - 93}" fill="none" stroke="${i < 5 ? accent : ink}" stroke-width="${i < 6 ? 4 : 6}"/>`)}
      <path d="M762 234Q812 178 842 241Q857 292 790 320L774 303" fill="${accent}" stroke="${ink}" stroke-width="7"/>
      <path d="M786 253Q813 220 820 257Q812 294 791 284" fill="none" stroke="${deep}" stroke-width="8"/>
      <path d="M617 200L630 252Q650 266 681 253L703 208Z" fill="${light}" fill-opacity=".2" stroke="${ink}" stroke-width="9"/>
      <path d="M701 207L793 211 810 221" stroke="${ink}" stroke-width="12" fill="none"/>
      <path d="M623 204L632 238M645 210L654 240" stroke="${paper}" stroke-width="4"/>
      <path d="M496 803Q527 674 704 519L761 466 885 422Q1000 460 1026 688V803Z" fill="${shadow}" stroke="${ink}" stroke-width="9"/>
      <path d="M519 776Q559 630 708 521L762 462 898 410 928 451 763 520 702 562Q562 668 519 776Z" fill="${paper}"/>
      <path d="M704 554L771 510 864 498 726 595 676 734 627 803 582 803Z" fill="${ink}"/>
      ${N(11, (i) => `<path d="M${550 + i * 7} 803Q${582 + i * 5} 674 ${676 + i * 11} ${614 + i * 3}" stroke="${accent}" stroke-width="3" fill="none" opacity=".8"/>`)}
    </g>`;
  }
  const hasRing = s !== 5;
  svg.innerHTML = `<defs>
    <radialGradient id="${id}aura" cx=".715" cy=".48" r=".52"><stop stop-color="${shadow}"/><stop offset="1" stop-color="${ink}"/></radialGradient>
    <pattern id="${id}dot" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="${paper}" opacity=".14"/></pattern>
    <linearGradient id="${id}bar" x1="0" y1="0" x2=".13" y2="1"><stop stop-color="${paper}"/><stop offset="1" stop-color="${paper}" stop-opacity=".69"/></linearGradient>
    <linearGradient id="${id}gold" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${light}"/><stop offset=".7" stop-color="${light}"/><stop offset="1" stop-color="${accent}"/></linearGradient>
    <linearGradient id="${id}fade"><stop stop-color="black" offset=".364"/><stop stop-color="white" offset=".45"/></linearGradient>
    <mask id="${id}right" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900"><rect width="1600" height="900" fill="url(#${id}fade)"/></mask>
    </defs>
    <rect width="1600" height="900" fill="url(#${id}aura)"/>
    <path d="M0 0H1600V900H0Z" fill="url(#${id}dot)" opacity=".45"/>
    ${
      s === 5
        ? lab()
        : `<g mask="url(#${id}right)">
      ${showEye ? `<g class="ocular">${eye()}</g>` : ''}
      <g class="dial" fill="none" stroke="${paper}">
        <circle r="356" stroke-opacity=".24"/><circle r="337" stroke-opacity=".14"/>
        ${N(120, (i) => `<path d="M${xy(i % 5 ? 346 : 337, (i * TAU) / 120)}L${xy(356, (i * TAU) / 120)}" opacity="${i % 5 ? 0.32 : 0.76}" stroke-width="${i % 5 ? 1.5 : 2.5}"/>`)}
      </g>
      <g class="plot">
        <g class="grid" stroke="${paper}">
          ${N(6, (i) => `<path d="M-356 ${222 - 100 * i}H356" opacity="${i ? 0.2 : 0.85}" stroke-width="${i ? 1 : 3}" stroke-dasharray="${i ? '5 6' : 'none'}"/>`)}
        </g>
        <g stroke="${ink}" stroke-width="5" stroke-linejoin="round" class="pieces">
          ${N(8, () => '<path/>')}
        </g>
        <g class="marker" fill="${light}"><path d="M-145 -163h23l-11.5 15Z"/><path d="M-133.5 -170v-52" stroke="${light}" stroke-width="3"/></g>
        <g class="result"><circle r="86" fill="${ink}"/><text text-anchor="middle" fill="${paper}" font-family="Fraunces" font-weight="540" font-size="82" y="25">13%</text></g>
        ${measure()}
      </g></g>`
    }`;
  if (!hasRing) return () => {};
  const [ocular, plot, dial, grid, marker, result, ruler, cursor, dist] = [
    'ocular',
    'plot',
    'dial',
    'grid',
    'marker',
    'result',
    'measure',
    'cursor',
    'dist',
  ].map((k) => find('.' + k));
  const pieces = [...find('.pieces').children];
  // Interpolate named shots, so seeking backwards always restores the same lens.
  return (c, b, t, entry = 1) => {
    const dest = shot(b),
      v = pct(t, 0.04, 0.96);
    const weight = (n) => mix(+(s === n), +(dest === n), v);
    const opening = weight(0) + weight(6);
    const zoom = weight(4);
    const move = s === 1 && dest === 2;
    const bend = move ? pct(t, 0.12, 0.92) : mix(+(s >= 2), +(dest >= 2), v);
    const ok = weight(3);
    const cut = move ? 1 - pct(t, 0, 0.1) : weight(1) + weight(0);
    const scale = mix(1 + 0.88 * zoom, 0.202, pct(opening, 0, 0.94));
    const x = 1137 + 174 * zoom,
      y = 438 - 195 * zoom;
    if (ocular) {
      set(ocular, {
        transform: `translate(1137 438) scale(${(1 + 1.32 * (1 - opening)) * (0.96 + 0.04 * smooth(entry))})`,
        opacity: pct(opening, 0.46, 1),
      });
    }
    set(plot, { transform: `translate(${x} ${y}) scale(${scale})` });
    set(dial, { opacity: (1 - opening) * bend * (1 - zoom), transform: 'translate(1137 438)' });
    set(grid, { opacity: (1 - opening) * (1 - pct(bend, 0, 0.35)) });
    set(marker, { opacity: cut * (1 - opening) });
    set(result, { opacity: ok });
    set(ruler, { opacity: pct(zoom, 0.62, 1) });
    set(cursor, {
      transform: `translate(${mix(195, 160, pct(zoom, 0.62, 0.91))} ${mix(38, 0, pct(zoom, 0.62, 0.91))})`,
    });
    set(dist, { opacity: pct(zoom, 0.89, 1) });
    pieces.forEach((node, k) => {
      const hot = k === mark;
      const highlight = cut + ok + zoom + weight(6);
      const alpha = hot ? 1 : 1 - 0.68 * (ok + zoom) - 0.32 * cut;
      const d = ribbon(k, bend);
      set(node, { d, opacity: alpha, fill: `url(#${id}bar)` });
      // Keep the same sector visible under a fading layer of gold.
      if (hot) {
        let overlay = find('.gold');
        if (!overlay) {
          overlay = node.cloneNode();
          set(overlay, { class: 'gold', fill: `url(#${id}gold)` });
          node.after(overlay);
        }

        set(overlay, { d, opacity: highlight });
      }
    });
  };

  function comparison() {
    const data = parseComparison(cue.series);
    if (!data) return () => {};
    const { names, rows } = data,
      n = rows.length;
    const phase = (c) => (c.phase === 0 ? 0 : c.phase === 2 ? 2 : 1);
    const full = phase(cue);
    const peak = (vals) => {
      const max = Math.max(0.00001, ...vals);
      const base = 10 ** Math.floor(Math.log10(max / 4));
      return (
        [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12].find((k) => 4 * k * base >= max) * 4 * base
      );
    };
    const fmt = (v) => String(+v.toPrecision(5));
    const x0 = 513,
      W = 873;
    const bottom = Math.max(n - 2, 0);
    const study = cue.original === cue.series && n === 8;
    const wh = (i, j) => (study ? cue.whiskers?.[i]?.[j] || 0 : 0);
    const wide = peak(rows.flatMap((r, i) => [r[1] + wh(i, 0), r[2] + wh(i, 1)]));
    const narrow = peak(
      rows.slice(bottom).flatMap((r, i) => [r[2] + wh(bottom + i, 1), r[3] + wh(bottom + i, 2)]),
    );
    // Tiny transition diagrams let the viewer identify chart types across rows.
    function glyph(i) {
      const bars = `<path d="M0 14v-18m11 18v-29m11 29V4" stroke-width="7"/>`;
      const pts = `<path d="M0 9h.1m7 -19h.1m7 12h.1m11 -14h.1m-1 23h.1" stroke-width="7" stroke-linecap="round"/>`;
      const end =
        i < 2
          ? `<circle cx="13" r="13" stroke-width="7"/><path d="M13 -18v12M19 5l8 7" stroke="${paper}" stroke-width="3"/>`
          : i === 2
            ? bars
            : i < 5
              ? '<path d="M0 14V4m11 10v-18m11 18v-29" stroke-width="7"/>'
              : i === 5
                ? bars
                : i === 6
                  ? '<circle r="12" cx="10" cy="-4" stroke-width="4"/><path d="M19 5l12 12" stroke-width="6"/>'
                  : '<path d="M0 12h.1m12 -12h.1m12 -13h.1" stroke-width="8" stroke-linecap="round"/>';
      return `<g fill="none" stroke="${ink}" transform="translate(84 0)">${i < 5 ? bars : pts}<path d="M37 0h17l-6 -6M54 0l-6 6" stroke-width="2.6"/><g stroke="${deep}" transform="translate(69 0)">${end}</g></g>`;
    }
    svg.innerHTML = `<g fill="${ink}" font-weight="560" font-size="29">
      <text class="metric" x="78" y="243" font-size="30" font-weight="700"/>
      ${N(3, (i) => `<g class="key" transform="translate(${[1030, 699, 1030][i]} 233)"><rect y="-11" width="34" height="22" fill="${[shadow, deep, ink][i]}"/><text x="48" y="10"/></g>`)}
      ${N(5, (i) => `<g transform="translate(${x0 + (i * W) / 4} 0)"><path d="M0 277V748" stroke="${ink}" stroke-width="${i ? 1.7 : 3}" stroke-opacity="${i ? 0.19 : 0.67}" stroke-dasharray="${i ? '4 5' : 'none'}"/><text class="tick" y="787" font-size="26" text-anchor="middle"/></g>`)}
      ${N(
        n,
        (i) => `<g class="pair">
        <g class="what">${study ? glyph(i) : ''}<text x="${study ? 204 : 78}" y="10"/></g>
        ${N(
          3,
          (j) => `<g class="datum"><rect x="${x0}" fill="${[shadow, deep, ink][j]}"/>
        <path stroke="${paper}" stroke-width="5" fill="none"/><path stroke="${ink}" stroke-width="2" fill="none"/>
        <text font-variant="tabular-nums" font-weight="720" fill="${[shadow, deep, ink][j]}"/></g>`,
        )}
      </g>`,
      )}
    </g>`;
    const all = (sel) => [...svg.querySelectorAll(sel)];
    const pairs = all('.pair'),
      keys = all('.key'),
      ticks = all('.tick');
    const labels = [];
    const label = (node, text, w) => {
      node.textContent = text;
      labels.push([node, w]);
    };
    label(find('.metric'), names[0], 580);
    keys.forEach((g, j) => label(g.lastElementChild, names[j + 1], j === 1 ? 265 : 429));
    pairs.forEach((p, i) => {
      label(p.firstElementChild.lastElementChild, rows[i][0], study ? 289 : 405);
      [...p.querySelectorAll('.datum')].forEach((g, j) =>
        label(g.lastElementChild, String(rows[i][j + 1]), 103),
      );
    });
    const fit = () => {
      for (const [el, w] of labels) {
        el.removeAttribute('textLength');
        if (el.getComputedTextLength() > w)
          set(el, { textLength: w, lengthAdjust: 'spacingAndGlyphs' });
      }
    };
    fit();
    document.fonts.ready.then(fit);
    svg.setAttribute(
      'aria-label',
      names.join(', ') + '. ' + rows.map((r) => r.join(', ')).join('. '),
    );
    return (c, b, t) => {
      const step = mix(full, phase(b), t);
      const reveal = pct(step, 0.02, 0.95);
      const detail = pct(step, 1.19, 1.73),
        fade = 1 - pct(step, 1, 1.2),
        enter = pct(step, 1.73, 1.99);
      const max = mix(wide, narrow, detail);
      const size = 471 / n;
      keys.forEach((g, j) => set(g, { opacity: [fade, reveal, enter][j] }));
      ticks.forEach((e, i) => {
        e.textContent = fmt(((detail > 0.5 ? narrow : wide) * i) / 4);
        set(e, { opacity: i ? 1 - 4 * detail * (1 - detail) : 1 });
      });
      pairs.forEach((g, i) => {
        const y = mix(
          277 + size * (i + 0.5),
          277 + (471 / Math.min(n, 2)) * (i - bottom + 0.5),
          detail,
        );
        set(g, { transform: `translate(0 ${y})`, opacity: i < bottom ? fade : 1 });
        const h = Math.min(33, size * 0.55);
        [...g.querySelectorAll('.datum')].forEach((datum, j) => {
          const [rect, halo, line, text] = datum.children;
          const values = rows[i];
          const height = mix(mix(h, h * 0.56, reveal), 54, detail);
          const width = (W * values[j + 1]) / max;
          const u = [1, pct(step, 0.025 + (0.21 * i) / n, 0.74 + (0.21 * i) / n), enter][j];
          const x = x0 + width * u;
          const dY = [-h * 0.34 * reveal, mix(h * 0.34 * reveal, -34, detail), 34][j];
          set(datum, { transform: `translate(0 ${dY})`, opacity: [fade, 1, enter][j] });
          set(rect, { y: -height / 2, width: width * u, height });
          const dx = (W * wh(i, j)) / max;
          const d = dx ? `M${x - dx} 0H${x + dx}M${x - dx} -6v12M${x + dx} -6v12` : '';
          for (const p of [halo, line]) set(p, { d, opacity: pct(u, 0.85, 1) });
          const fs = mix(mix(30, 25, reveal), 39, detail);
          set(text, { x: x + dx + 13, y: fs * 0.34, 'font-size': fs, opacity: pct(u, 0.8, 1) });
        });
      });
    };
  }

  function trajectory() {
    // Traces are in screen space. Doubling both axes halves the offset
    // from the origin. The start and end pixels are shared by both paths.
    const start = [305, -504],
      mid = [152.5, -252],
      end = [645, -342];
    const length = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    const L = length(start, mid) / (length(start, mid) + length(mid, end));
    svg.setAttribute(
      'aria-label',
      'Two routes between the same points. Rescaling first takes the point toward the origin before it turns toward the destination.',
    );
    svg.innerHTML = `<defs>
    <radialGradient id="${id}flare"><stop stop-color="${light}" stop-opacity=".42"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
    <pattern id="${id}grid" width="36" height="30" patternUnits="userSpaceOnUse"><circle r="1.8" cx="1.8" cy="1.8" fill="${paper}" opacity=".25"/></pattern>
    </defs><rect width="1600" height="900" fill="${ink}"/>
    <g transform="translate(737 734)" font-size="31" font-weight="590" fill="${paper}">
      <rect x="0" y="-600" width="721" height="600" fill="url(#${id}grid)"/>
      <g fill="none" stroke="${paper}">${N(6, (i) => `<path opacity=".17" d="M0 -${i * 120}H720M${i * 144} 0V-600"/>`)}
      <path d="M0 -607V0H735" stroke-width="3"/>
      ${N(21, (i) => `<path d="M-${i % 4 ? 6 : 14} -${i * 30}H0M${i * 36} 0v${i % 4 ? 6 : 14}" stroke-width="2.5"/>`)}
      </g>
      <text x="5" y="50" opacity=".7">Origin</text>
      <g class="shortcut" stroke="${paper}" fill="none" opacity=".49" stroke-width="4" stroke-dasharray="7 8"><path d="M${start}L${end}"/></g>
      <g class="route" stroke-linejoin="round" fill="none" stroke-linecap="round">
        <path stroke="${light}" stroke-width="30" opacity=".09"/>
        <path stroke="${light}" stroke-width="7"/>
      </g>
      <g class="turn" transform="translate(${mid})">
        <circle r="15" fill="${ink}" stroke="${light}" stroke-width="6"/>
        <text x="0" y="61" fill="${light}" text-anchor="middle">After rescaling</text>
      </g>
      <text x="305" y="-555" text-anchor="middle">Start</text>
      <text x="645" y="-274" text-anchor="middle">Finish</text>
      <circle cx="305" cy="-504" r="15" fill="${paper}"/>
      <circle cx="645" cy="-342" r="35" fill="none" stroke="${paper}" stroke-width="2.5"/>
      <g class="bead">
        <circle r="86" fill="url(#${id}flare)"/>
        <circle r="22" fill="${light}" stroke="${ink}" stroke-width="4"/>
        <circle r="7" fill="${ink}"/>
      </g>
    </g>`;
    const bead = find('.bead'),
      trace = [...find('.route').children],
      turn = find('.turn'),
      shortcut = find('.shortcut');
    return (c, b, t, entry = 1) => {
      const stage = mix(+(s === 8), +(shot(b) === 8), t);
      const split = stage > 0.19;
      const u = split ? pct(stage, 0.19, 0.98) : smooth(entry);
      const corner = split && u > L;
      const v = split ? (corner ? (u - L) / (1 - L) : u / L) : u;
      const xy = (corner ? mid : start).map((a, i) => mix(a, (split && !corner ? mid : end)[i], v));
      const d = `M${start}${corner ? 'L' + mid : ''}L${xy}`;
      for (const line of trace)
        set(line, {
          d,
          opacity: (line === trace[0] ? 0.09 : 1) * (split ? 1 : 1 - pct(stage, 0, 0.19)),
        });
      set(shortcut, { opacity: 0.52 * pct(stage, 0, 0.19) });
      set(bead, {
        transform: `translate(${xy})`,
        opacity: split ? pct(stage, 0.19, 0.26) : 1 - pct(stage, 0.04, 0.19),
      });
      set(turn, { opacity: split ? pct(u, L - 0.06, L + 0.05) : 0 });
    };
  }
}
