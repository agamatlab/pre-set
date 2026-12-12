// One persistent scene. No DOM replacements, timers, frame counters or random sampling.
register('research', (root, d) => {
  const ink = '#121d37',
    blue = '#244ad8',
    slate = '#4b607a',
    pale = '#cedaf1',
    red = '#b04728',
    line = '#b9c7de',
    sheet = '#f8faff';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const fmt = (v) => v.toLocaleString('en-US');
  const { N, F, L, limit, goal, cases, blocks, curve, maximum } = d;
  const [[f0, l0], [f1, l1], [fa, la], [f2, l2]] = cases;
  const recall = ((f2 / F) * 100).toFixed(2),
    rate = ((100 * l2) / L).toFixed(3);
  const T = (x, y, str, size = 34, w = 500, color = ink, anchor = 'start', extra = '') =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${color}" text-anchor="${anchor}" letter-spacing="${size >= 66 ? -0.016 * size : size > 30 ? -0.005 * size : 0}" ${extra}>${str}</text>`;
  const stroke = (path, color = line, width = 2, more = '') =>
    `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const rect = (x, y, w, h, r, color, attrs = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" ${attrs}/>`;
  const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
  const g = (id, body, attrs = '') => `<g id="${id}" ${attrs}>${body}</g>`;
  const heading = (a, b) =>
    '<g class="heading">' + T(88, 144, a, 68, 670) + T(91, 206, b, 32, 460, slate) + '</g>';
  const ring = (x, y, icon) => `<g transform="translate(${x} ${y})">${dot(0, 0, 43, blue)}${icon}</g>`;

  const mini = (x, y, c) =>
    `<g transform="translate(${x} ${y})">${rect(-22, -14, 44, 28, 5, c)}${rect(-16, -5, 9, 8, 1.7, 'white', 'opacity=".83"')}${stroke('M-15 7H0', 'white', 1.6, 'opacity=".55"')}</g>`;
  const grad = (name, a, b, c) =>
    `<linearGradient id="${name}" x1=".08" y1="0" x2=".94" y2="1"><stop stop-color="${a}"/><stop offset=".54" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const defs = `<defs>
${grad('cerulean', '#5987ff', '#254de7', '#112a95')}
${grad('porcelain', '#ffffff', '#edf3ff', '#bfcbec')}
${grad('indigo', '#345082', '#14264a', '#0a1535')}
${grad('steel', '#f6f7ff', '#aabbdd', '#eef6ff')}
${grad('sun', '#fff7d7', '#ce9d54', '#fff4ce')}
<linearGradient id="glass" x2=".96" y2=".3"><stop stop-color="#fff" stop-opacity=".04"/><stop offset=".34" stop-color="#fff" stop-opacity=".17"/><stop offset=".58" stop-color="#fff" stop-opacity=".01"/></linearGradient>
<radialGradient id="air"><stop stop-color="#c9dafc"/><stop offset="1" stop-color="#dee8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="shade"><stop stop-color="#112358" stop-opacity=".25"/><stop offset="1" stop-color="#223d83" stop-opacity="0"/></radialGradient>
<linearGradient id="pass" gradientUnits="userSpaceOnUse" x1="-125" x2="125" y1="0" y2="0">
  <stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
</linearGradient>
<mask id="checkoutLight" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900">
  <rect width="1600" height="900" fill="url(#pass)"/>
</mask>
<clipPath id="curveWindow"><rect id="curveView" x="0" y="0" width="1600" height="900"/></clipPath>
<clipPath id="rateWindow"><rect id="rateView" x="0" y="0" width="1600" height="900"/></clipPath>
<linearGradient id="paymentBlue" x1=".08" y1="0" x2=".94" y2="1">
 <stop id="payStart"/><stop id="payMiddle" offset=".54"/><stop id="payEnd" offset="1"/>
</linearGradient>
<clipPath id="engravingSlot"><rect id="engravingWindow" x="0" y="0" width="0" height="410"/></clipPath>
<linearGradient id="returnBlue" x1=".08" y1="0" x2=".94" y2="1">
 <stop id="colorStart"/><stop id="colorMiddle" offset=".54"/><stop id="colorEnd" offset="1"/>
</linearGradient>
<clipPath id="returnSilhouette"><use href="#endBody"/></clipPath>
<clipPath id="headlineSlot"><rect x="50" y="170" width="766" height="273"/></clipPath>
<clipPath id="summarySlot"><rect x="50" y="475" width="766" height="194"/></clipPath>
<clipPath id="etchSlot"><rect id="etchWindow" x="325" y="0" width="0" height="410"/></clipPath>
<clipPath id="receiptSlot"><rect x="850" y="359" width="724" height="470"/></clipPath>
<clipPath id="readGlass">${rect(940, 326, 372, 155, 27, 'white')}</clipPath>
<linearGradient id="blueGlass" x1="0" y1=".8" x2="1" y2=".2">
  <stop stop-color="#122759"/><stop offset=".53" stop-color="#1a46c6"/><stop offset="1" stop-color="#112655"/>
</linearGradient>
<radialGradient id="glint">
  <stop stop-color="#93caff" stop-opacity=".85"/><stop offset="1" stop-color="#649bff" stop-opacity="0"/>
</radialGradient>
<clipPath id="plastic"><rect width="650" height="410" rx="34"/></clipPath>
<g id="chip">
 ${rect(0, 0, 92, 72, 13, 'url(#sun)', 'stroke="#ffe9b0" stroke-width="2"')}
 ${stroke('M0 20H23L37 8H52L66 20H92M0 52H23L37 64H52L66 52H92M0 36H24V20M24 36V52M92 36H66V20M66 36V52M36 9V0M52 8V0M37 64V72M52 64V72M36 20H55V52H36Z', '#8e641e', 1.6)}
</g>
<g id="radio">${range(4, (i) => stroke(`M${10 * i} ${-7 - i * 6}q${10 + i * 6} ${7 + i * 6} 0 ${14 + i * 12}`, '#fff', 4))}</g>
<g id="filaments" fill="none" stroke="#fff">${range(49, (i) => `<path d="M-80 ${375 + i * 4}C160 ${175 + i * 8} 342 ${620 - i * 11} 477 ${189 - i * 2.9}S730 ${-95 + i * 6} 780 ${150 + i * 4}" opacity="${0.52 - i * 0.006}" stroke-width="1.6"/>`)}</g>
<g id="cardface">
 ${rect(1, 4, 650, 410, 34, '#132c91')}
 <g clip-path="url(#plastic)">
 ${rect(0, 0, 650, 410, 34, 'url(#cerulean)')}<use href="#filaments"/>
 <path id="reflection" d="M378 0L105 410H255L545 0Z" fill="url(#glass)" opacity=".4"/>
 <use href="#chip" x="57" y="155"/><use href="#radio" x="174" y="191"/>
 <path id="emblem" d="M52 82L78 39H96L70 82ZM80 82L106 39H124L98 82ZM108 82L134 39H152L126 82Z" fill="#fff"/>
 <g id="digits">${range(12, (i) => dot(64 + i * 18 + Math.floor(i / 4) * 20, 291, 5.6, 'white', 'opacity=".83"'))}
 ${T(343, 302, '4450', 34, 550, 'white', 'start', 'style="letter-spacing:4px"')}
 </g><g id="twins">${dot(531, 339, 33, '#fff', 'opacity=".85"') + dot(570, 339, 33, '#d7e6ff', 'opacity=".6"')}
 </g></g>
 ${rect(1, 1, 648, 408, 34, 'none', 'stroke="#fff" stroke-width="2.3" opacity=".41"')}
</g></defs>`;
  const fan = g(
    'bank',
    g(
      'back',
      rect(0, 3, 650, 410, 34, 'url(#indigo)') +
        '<use href="#filaments" clip-path="url(#plastic)" opacity=".45"/>' +
        rect(0, 53, 650, 73, 0, '#0a1330'),
    ) +
      g(
        'mid',
        rect(0, 3, 650, 410, 34, '#9cb0dd') +
          rect(0, 0, 650, 410, 34, 'url(#porcelain)', 'stroke="white" stroke-width="2"') +
          '<use href="#chip" x="57" y="155"/>' +
          stroke('M48 62H210M48 82H124', '#9dafdb', 6),
      ) +
      g('front', `<use href="#cardface"/>
        <g clip-path="url(#plastic)"><ellipse id="edgeLight" cx="300" cy="433" rx="340" ry="86" fill="url(#glint)"/></g>`),
  );
  const reader = g(
    'reader',
    `<ellipse cx="1125" cy="705" rx="350" ry="66" fill="url(#shade)"/>
 <g transform="translate(907 296)">
 ${rect(0, 20, 438, 392, 54, ink)}${rect(0, 0, 438, 398, 54, 'url(#steel)') + rect(8, 6, 422, 382, 48, '#fdfefe')}
 ${rect(33, 30, 372, 155, 27, ink)}
 ${range(3, (r) => range(4, (i) => rect(40 + i * 93, 203 + r * 54, 78, 42, 12, i === 3 && r === 2 ? blue : '#dce4f3') + stroke(`M${69 + i * 93} ${224 + r * 54}h19`, i === 3 && r === 2 ? 'white' : '#7786ab', 4)))}
 ${rect(169, 374, 100, 6, 3, '#b1bfdb')}
 </g>
 <g clip-path="url(#readGlass)">
   ${rect(940, 326, 372, 155, 0, 'url(#blueGlass)', 'id="glassLight"')}
   <g transform="translate(1126 413)">
     <ellipse id="signalLight" rx="147" ry="94" fill="url(#glint)"/>
     <g id="checking">
       ${dot(0, 0, 32, 'none', 'stroke="#d7e7ff" stroke-opacity=".22" stroke-width="5"')}
       ${dot(0, 0, 32, 'none', 'id="loader" pathLength="1" stroke="white" stroke-width="5" stroke-linecap="round"')}
     </g>
     ${stroke('M-30 0L-10 21 31 -22', 'white', 9, 'id="acceptInk" pathLength="1" stroke-dasharray="1"')}
   </g>
 </g>`,
  );
  const cover = g(
    'cover',
    T(79, 356, 'Fraud at', 145, 470) +
      T(76, 494, 'checkout', 145, 760, blue) +
      T(90, 586, 'How much fraud can we flag', 40, 460, slate) +
      T(90, 638, 'before a payment goes through?', 40, 460, slate),
  );
  const action = g(
    'action',
    g('askApprove', T(86, 348, 'Approve', 96, 580)) +
      g('askVerify', T(86, 448, 'or verify?', 96, 710, blue)) +
      g('askTiming', T(91, 546, 'Decide before the next', 37, 470, slate) +
        T(91, 596, 'payment arrives.', 37, 470, slate)),
  );
  // A raking reflection reveals the ticks in place, ordered by their position
  // across the glass rather than by angle around the circle.
  const cuts = [];
  const dials = g(
    'dials',
    range(2, (i) => {
      const ticks = range(100, (j) => {
        const angle = 2 * Math.PI * ((j + 0.5) / 100 - 0.5);
        const sx = Math.sin(angle), sy = Math.cos(angle);
        const at = (r) => (r * sx).toFixed(2) + ' ' + (r * sy).toFixed(2);
        const id = 'cut' + i + '-' + j;
        const color = j === 99 ? (i ? red : line) : (i ? line : blue);
        cuts.push({ id, start: 1.155 + (1 - i) * 0.298 + 0.136 * (1 - sx) + 0.028 * sy });
        return stroke('M' + at(164) + 'L' + at(190), color, 7.2, `id="${id}"`);
      });
      return g('scale' + i, ticks);
    }),
    'style="will-change:transform;isolation:isolate"',
  );
  const targets = g(
    'targets',
    T(89, 146, 'Two targets for one decision', 70, 660) +
      g(
        'fraudGoal',
        T(446, 392, 'At least', 32, 530, slate, 'middle') +
          T(446, 498, '99%', 105, 670, blue, 'middle') +
          T(446, 697, 'Frauds flagged', 43, 610, ink, 'middle') +
          T(446, 752, 'At least 155 of 156', 32, 460, slate, 'middle'),
      ) +
      g(
        'legitGoal',
        T(1154, 392, 'Below', 32, 530, slate, 'middle') +
          T(1154, 498, '1%', 105, 670, ink, 'middle') +
          T(1154, 697, 'Legitimate payments paused', 41, 610, ink, 'middle') +
          T(1154, 752, 'At most 1,119 of 111,966', 32, 460, slate, 'middle'),
      ),
  );
  // All six groups and the example payment are one compound path, in card
  // coordinates. Only the four outside corners bend as the gaps close.
  const volume = blocks.map((b, i) => b[3] + [35, 18, 17, 26, 44, 16][i]);
  if (volume.reduce((sum, n) => sum + n, 0) !== N) throw Error('Replay totals disagree');
  const bundleX = 1090, bundleY = 421, bundleScale = 0.86;
  const heights = volume.map(v => 320 * v / Math.max(...volume));
  const token = g('token',
    rect(-12, -12, 674, 434, 43, 'white', 'id="paperEdge"') +
    rect(1, 4, 650, 410, 34, '#132c91', 'id="cardDepth"') +
    '<path id="paymentFace" fill="url(#paymentBlue)"/>' +
    '<g clip-path="url(#plastic)">' +
      g('engraving', '<use href="#filaments"/><use href="#reflection"/>', 'clip-path="url(#engravingSlot)"') +
      g('payMark', '<use href="#emblem"/>') +
      g('payChip', '<use href="#chip" x="57" y="155"/>') +
      g('payRadio', '<use href="#radio" x="174" y="191"/>') +
      g('payDigits', '<use href="#digits"/>') +
      g('paySeal', '<use href="#twins"/>') +
    '</g>' +
    rect(1, 1, 648, 408, 34, 'none', 'id="payRim" stroke="#fff" opacity=".41"'),
  );
  const volumes = g('volumes', token);
  const panel = (x, y, width, height, left, right) => {
    const end = x + width, bottom = y + height;
    const arc = (r, toX, toY) => r ? `A${r} ${r} 0 0 1 ${toX} ${toY}` : '';
    return `M${x + left} ${y}H${end - right}` + arc(right, end, y + right) +
      `V${bottom - right}` + arc(right, end - right, bottom) +
      `H${x + left}` + arc(left, x, bottom - left) +
      `V${y + left}` + arc(left, x + left, y) + 'Z';
  };
  const makeBars = (join, open, radius) => {
    if (join === 1) return panel(0, 0, 650, 410, radius, radius);
    // Close fine gaps before the group boundaries. Once the slits reach zero
    // use a single contour per group so antialiasing cannot introduce seams.
    const stripes = 34;
    const groupWidth = mix(211.25 / bundleScale, 650 / volume.length, join);
    const gap = (206 / (stripes - 1) - 5.25) / bundleScale * (1 - smooth(join / 0.39));
    const spacing = (groupWidth + gap) / stripes;
    const width = spacing - gap;
    const bottom = mix(205 + (655 - bundleY) / bundleScale, 410, join);
    return heights.map((height, i) => {
      const pair = Math.abs(i - 2.5) - 0.5;
      const rise = open[pair];
      if (!rise) return '';
      const span = mix(height / bundleScale, 410, join) * rise;
      const start = mix(325 + (104.375 + 236 * i - bundleX) / bundleScale, i * 650 / volume.length, join);
      if (gap === 0) {
        return panel(start, bottom - span, groupWidth, span,
          i === 0 ? radius : 0, i === heights.length - 1 ? radius : 0);
      }
      return range(stripes, j => {
        const x = start + j * spacing;
        return `M${x.toFixed(3)} ${bottom.toFixed(3)}v-${span.toFixed(3)}h${width.toFixed(3)}V${bottom.toFixed(3)}Z`;
      });
    }).join('');
  };
  const time = g(
    'time',
    T(
      800,
      184,
      `<tspan fill="${blue}" font-weight="730">${fmt(N)}</tspan> payments in 24 hours`,
      80,
      485,
      ink,
      'middle',
    ) +
      g(
        'hours',
        range(
          6,
          (i) =>
            T(210 + 236 * i, 720, 4 * i + '–' + (4 * i + 4) + ' h', 31, 490, slate, 'middle') +
            T(
              210 + 236 * i,
              625 - (320 * volume[i]) / Math.max(...volume),
              fmt(volume[i]),
              34,
              620,
              ink,
              'middle',
            ),
        ),
      ),
  );
  // The approved transaction stays in frame as its report is issued.
  const delay = g(
    'delay',
    T(88, 327, 'The report', 99, 540) +
      T(86, 429, 'comes later.', 102, 730, blue) +
      T(90, 520, 'We assumed a two-hour delay.', 37, 470, slate),
  );
  const ticket = g(
    'receipt',
    `<g transform="translate(962 360)">
    <ellipse id="paperShadow" cx="248" cy="352" rx="316" ry="46" fill="url(#shade)"/>
    <path d="M0 0H496V328${range(16, () => 'l-15.5 11 -15.5 -11')}Z" fill="white" stroke="#c2cfe5" stroke-width="2"/>
    ${rect(20, 16, 456, 5, 2, pale)}
    ${T(40, 71, 'Example purchase', 29, 590, slate)}
    ${stroke('M40 101H456', pale, 2)}
    ${T(40, 163, '10:00', 35, 560, slate)}
    ${T(453, 163, 'Approved', 36, 640, ink, 'end')}
    <g id="reported">
      ${rect(23, 199, 450, 84, 10, '#fff2eb')}
      ${T(40, 253, '12:00', 35, 560, red)}
      ${T(453, 253, 'Fraud reported', 35, 690, red, 'end')}
    </g>
   </g>`,
  );
  const signal = g(
    'signal',
    heading(
      'Six scores inform each decision',
      'If only the first tree flags a payment, the last tree checks it.',
    ) +
      g(
        'branch',
        range(6, (i) => {
          const yy = 300 + 74 * i;
          return (
            stroke(
              `M326 473C442 473 406 ${yy} 552 ${yy}H898C1010 ${yy} 961 473 1108 473`,
              i === 0 || i === 5 ? blue : '#a5b8dd',
              i === 0 || i === 5 ? 4 : 2.7,
              `id="wire${i}" pathLength="1" stroke-dasharray="1" style="stroke-linecap:butt"`,
            ) +
            g(
              'model' + i,
              rect(518, yy - 26, 413, 52, 25, i === 0 || i === 5 ? blue : '#e3eafb', 'id="pill' + i + '"') +
                T(
                  725,
                  yy + 10,
                  [
                    'Original tree',
                    'Logistic regression',
                    'Updated tree',
                    'Masked features',
                    'Eight-model average',
                    'Tree with pattern features',
                  ][i],
                  28,
                  580,
                  i === 0 || i === 5 ? 'white' : ink,
                  'middle',
                  'id="modelName' + i + '"',
                ),
            )
          );
        }),
      ) +
      g(
        'routes',
        g('hub', dot(1110, 473, 10, ink)) +
          stroke(
            'M1110 473C1204 473 1143 362 1247 362',
            ink,
            3,
            'id="approveLine" pathLength="1" stroke-dasharray="1"',
          ) +
          stroke(
            'M1110 473C1204 473 1143 584 1247 584',
            ink,
            3,
            'id="verifyLine" pathLength="1" stroke-dasharray="1"',
          ) +
          g(
            'approveEnd',
            ring(
              1256,
              362,
              stroke(
                'M-19 0l13 14 27 -31',
                'white',
                7,
                'id="approveInk" pathLength="1" stroke-dasharray="1"',
              ),
            ) + T(1323, 375, 'Approve', 38, 630),
          ) +
          g(
            'verifyEnd',
            ring(
              1256,
              584,
              stroke(
                'M0 -23L22 -14V1Q21 18 0 27Q-21 18 -22 1V-14Z',
                'white',
                4,
                'id="verifyInk" pathLength="1" stroke-dasharray="1"',
              ),
            ) + T(1323, 597, 'Verify', 38, 630),
          ),
      ),
  );

  // Independent measures: bar length is legitimate interruptions only.
  const x0 = 443,
    width = 755,
    scale = width / 1200;
  const labels = ['Six scores', 'Rechecked flags', 'With activity', 'With agreement'];
  const compare = g(
    'compare',
    g('before', heading('What did six scores catch?', 'We tested the same 112,122 payments each time.')) +
      g('after', heading('274 fewer interruptions', 'Rechecking the scores kept all 142 fraud flags.')) +
      g(
        'plus',
        heading(
          'One more fraud flagged',
          'Checking for bursts of similar activity interrupted 108 more legitimate payments.',
        ),
      ) +
      g(
        'lastRow',
        heading(
          'Two more frauds than the baseline',
          'Logistic regression and CatBoost agreed on one extra fraud and 121 more legitimate payments.',
        ),
      ) +
      g(
        'comparisonMarks',
        T(x0, 310, 'Legitimate payments interrupted', 31, 600, slate) +
          T(1393, 310, 'Frauds flagged', 31, 600, slate, 'middle') +
          stroke(`M${x0} 351V717`, line, 2, 'id="scoreAxis"') +
          range(4, (i) => {
            const y = 387 + 98 * i;
            return g(
              'row' + i,
              T(93, y + 12, labels[i], 34, 580) +
                g(
                  'bar' + i,
                  rect(
                    x0,
                    y - 27,
                    scale * cases[i][1],
                    54,
                    5,
                    i === 0 ? '#687fa9' : i === 1 ? '#4263be' : i === 2 ? blue : '#16348f',
                  ),
                ) +
                g(
                  'value' + i,
                  T(x0 + scale * cases[i][1] - 17, y + 12, fmt(cases[i][1]), 36, 700, 'white', 'end') +
                    T(1393, y + 18, String(cases[i][0]), 58, 650, i === 0 ? ink : blue, 'middle'),
                ),
            );
          }),
      ),
  );
  const h = 365,
    zero = 695;
  const rateY = (r) => zero - (r * h) / 1.5;
  const timeChart = g(
    'rates',
    heading(
      'The average hid an early spike',
      'Overall, 943 of 111,966 legitimate payments went to verification (' + rate + '%).',
    ) +
      g(
        'hourMarks',
        T(94, 295, 'Legitimate payments interrupted', 31, 590, slate) +
          stroke('M175 695H1509', line, 2) +
          T(145, 704, '0%', 26, 530, slate, 'end') +
          range(6, (i) => {
            const [hour, _, v, total] = blocks[i],
              value = (v / total) * 100,
              x = 282 + i * 222,
              y = rateY(value);
            return (
              g(
                'period' + i,
                rect(x - 68, y, 136, zero - y, 5, i === 0 ? red : blue) +
                  T(x, y + 49, value.toFixed(3) + '%', 27, 660, 'white', 'middle', 'id="rateValue' + i + '"'),
              ) + T(x, 747, hour - 24 + '–' + (hour - 20) + ' h', 29, 520, slate, 'middle')
            );
          }) +
          g('callout', T(282, 372, '89 of 7,284', 30, 620, red, 'middle')),
      ),
  );
  const count = g('flagCount', T(0, 0, String(f2), 157, 710, blue, 'middle'));
  const miss = g(
    'miss',
    g('missText', T(86, 226, 'Of 156 frauds,', 50, 540) +
      T(90, 445, 'were flagged.', 68, 600) +
      T(93, 558, 'We missed 12.', 40, 610, red) +
      T(93, 618, 'To meet the target, we', 36, 450, slate) +
      T(93, 664, 'needed 11 more flags.', 36, 450, slate)) +
      g(
        'matrix',
        range(12, (r) =>
          g(
            'cards' + r,
            range(13, (j) => {
              const x = 773 + 58 * j,
                y = 191 + r * 43;
              return r * 13 + j < f2
                ? mini(x, y, blue)
                : rect(x - 22, y - 14, 44, 28, 4, '#fff5ef', `stroke="${red}" stroke-width="3"`) +
                    stroke(`M${x - 5} ${y - 5}l10 10m0 -10l-10 10`, red, 2.2);
            }),
          ),
        ),
      ) +
      g(
        'matrixLegend',
        mini(774, 748, blue) +
          T(815, 758, 'Flagged', 30, 550) +
          rect(1084, 734, 44, 28, 4, 'none', `stroke="${red}" stroke-width="3"`) +
          stroke('M1101 743l10 10m0 -10l-10 10', red, 2) +
          T(1142, 758, 'Missed', 30, 550),
      ),
  );
  const start = 142,
    end = goal;
  const X = (f) => 194 + (f - start) * 96,
    Y = (v) => 692 - v * 0.125;
  const trace = Array.from({ length: end - start + 1 }, (_, i) => [X(i + start), Y(curve[i + start])]);
  const points = (i, j) =>
    'M' +
    trace
      .slice(i, j + 1)
      .map((t) => t.join(' '))
      .join('L');
  const price = g(
    'price',
    g('bound', heading('How far could seven scores go?', '')) +
      g('cost', heading('What would it take to flag 155?', '')) +
      g('priceFrame', T(91, 284, 'Minimum legitimate interruptions', 30, 570, slate) +
      [0, 1000, 2000, 3000]
        .map((y) => stroke(`M194 ${Y(y)}H1488`, line, 1.4) + T(163, Y(y) + 9, fmt(y), 26, 520, slate, 'end'))
        .join('') +
      T(823, 789, 'Frauds flagged', 30, 590, slate, 'middle') +
      range(end - start + 1, (i) =>
        T(
          X(i + start),
          737,
          String(i + start),
          27,
          i === 7 || i === 13 ? 740 : 510,
          i === 7 ? blue : i === 13 ? red : slate,
          'middle',
          i + start === f2 ? 'id="countTick"' : '',
        ),
      ) +
      stroke(`M194 ${Y(limit)}H1488`, red, 2.4, 'stroke-dasharray="8 7"') +
      T(213, Y(limit) - 17, 'Limit 1,119', 27, 640, red)) +
      g('plot', stroke(points(0, 7), blue, 7, 'id="under" pathLength="1" stroke-dasharray="1"') +
      stroke(points(7, 13), red, 7, 'id="over" pathLength="1" stroke-dasharray="1"') +
      range(13, (i) =>
        g(
          'pt' + i,
          dot(
            ...trace[i],
            i === 7 ? 11 : 7,
            i > 7 ? red : blue,
            'stroke="white" stroke-width="2"',
          ),
        ),
      ), 'clip-path="url(#curveWindow)"') +
      g(
        'pivot',
        stroke(`M866 ${Y(949) - 15}V433H802`, ink, 2, 'id="leader" pathLength="1" stroke-dasharray="1"') +
          T(782, 424, '149 frauds', 38, 650, blue, 'end') +
          T(782, 462, '949 interruptions', 28, 480, slate, 'end'),
      ) +
      g('endCost', T(1442, 280, '3,047', 43, 730, red, 'middle')),
  );
  // The last data point and the closing card share one surface. Coordinates
  // inside it match the card in the opening scene, centered at (325, 205).
  const returnFace = g(
    'pt13',
    rect(1, 4, 650, 410, 34, '#132c91', 'id="returnEdge"') +
      rect(314, 194, 22, 22, 11, 'url(#returnBlue)', 'id="endBody" stroke="white" stroke-width="2"') +
      '<g clip-path="url(#returnSilhouette)">' +
      g('etch', '<use href="#filaments"/><use href="#reflection"/>', 'clip-path="url(#etchSlot)"') +
      g('mark', '<use href="#emblem"/>') +
      g('gold', '<use href="#chip" x="57" y="155"/>') +
      g('waves', '<use href="#radio" x="174" y="191"/>') +
      g('emboss', '<use href="#digits"/>') +
      g('seal', '<use href="#twins"/>') +
      '</g>' +
      rect(1, 1, 648, 408, 34, 'none', 'id="rim" stroke="#fff" stroke-width="2.3" opacity=".41"'),
  );
  const close = g(
    'close',
    g('headlineWindow', g('closingTitle',
      T(80, 308, 'Eleven flags', 109, 560) +
      T(82, 421, 'short.', 120, 730, blue)),
      'clip-path="url(#headlineSlot)"') +
    g('summaryWindow', g('closingSummary',
      T(90, 532, 'We flagged ' + recall + '% of frauds.', 39, 570) +
      T(90, 592, 'Next, test a fixed policy', 35, 460, slate) +
      T(90, 639, 'on unseen payments.', 35, 460, slate)),
      'clip-path="url(#summarySlot)"'),
  );

  // The cap contracts to a bead, then grows from that point on the new axis.
  const anchor = x0 + limit * scale,
    level = rateY(1);
  const reference = g(
    'reference',
    stroke('M0 0', red, 3, 'id="capStem" stroke-dasharray="6 8"') +
      g('capText', T(anchor, 753, 'Limit 1,119', 28, 610, red, 'middle')) +
      g('rateRule',
        stroke(`M${anchor} ${level}H175`, red, 2.6, 'id="leftRef" stroke-dasharray="8 8"') +
        stroke(`M${anchor} ${level}H1509`, red, 2.6, 'id="rightRef" stroke-dasharray="8 8"'),
        'clip-path="url(#rateWindow)" style="will-change:transform;isolation:isolate"',
      ) +
      g('refText', T(145, level + 10, '1%', 29, 640, red, 'end')) +
      dot(anchor, level, 0, red, 'id="bead"'),
  );
  const chapters = [
    [0, 'Checkout', 'M-15 -10h30v20h-30z M-14 -3h28 M-9 4h5'],
    [3, 'Method', 'M0 -14a14 14 0 1 0 .1 0 M0 -9v10l6 4'],
    [6, 'Results', 'M-13 12v-9h6v9z M-3 12V-5h6v17z M7 12V-13h6v25z'],
    [10, 'Errors', 'M6 6l7 7 M7 -3a10 10 0 1 0 -20 0a10 10 0 1 0 20 0 M-3 -8v6 M-3 2v.3'],
    [12, 'Limits', 'M-10 14V-12C-1 -17 2 -6 13 -12V4C2 10 -1 -1 -10 4'],
  ];
  root.innerHTML = `<svg viewBox="0 0 1600 900" role="group" style="display:block;font-family:'DM Sans',sans-serif;font-variant-numeric:tabular-nums">
${defs}${rect(0, 0, 1600, 900, 0, sheet)}
<rect id="tint" width="1600" height="900" fill="#edf3ff"/>
<ellipse id="aura" cx="1143" cy="428" rx="633" ry="600" fill="url(#air)"/>
<ellipse id="shadow" cx="1134" cy="743" rx="418" ry="61" fill="url(#shade)"/>
${g('payment', reader + fan) + cover + action + dials + targets + time + delay + signal + volumes + g('paper', ticket) + compare + reference + timeChart + miss + price + count + returnFace + close}
</svg>`;

  const cache = new Map();
  attr('paper', 'clip-path', 'url(#receiptSlot)');
  const exitTitles = ['signal', 'lastRow', 'rates'].map((n, i) => [
    root.querySelector('#' + n + ' .heading'),
    [4, 7, 8][i],
  ]);
  function node(key) {
    if (!cache.has(key)) cache.set(key, root.querySelector('#' + key));
    return cache.get(key);
  }
  function attr(id, k, v) {
    const el = node(id);
    if (el.getAttribute(k) !== String(v)) el.setAttribute(k, v);
  }
  function alpha(id, x) {
    attr(id, 'opacity', clamp(x));
  }
  function tr(id, t) {
    attr(id, 'transform', t);
  }
  function scaleAt(key, x, y, z, v = z) {
    tr(key, `translate(${x} ${y}) scale(${z} ${v}) translate(${-x} ${-y})`);
  }
  function pose(key, x, y, s, a) {
    tr(key, `translate(${x} ${y}) rotate(${a}) scale(${s}) translate(-325 -205)`);
  }
  const drawNavigation = createNavigation(root, chapters, d.cueSeconds);
  function finishBlue(prefix, base, finish) {
    for (const [suffix, shade] of [['Start', '#5987ff'], ['Middle', '#254de7'], ['End', '#112a95']]) {
      const rgb = [1, 3, 5].map(k =>
        Math.round(mix(parseInt(base.slice(k, k + 2), 16), parseInt(shade.slice(k, k + 2), 16), finish)));
      attr(prefix + suffix, 'stop-color', 'rgb(' + rgb.join(',') + ')');
    }
  }
  let lastLight, lastBars;
  return (playhead, entry = 1) => {
    const time = playhead < 3 ? playhead : Math.max(3, playhead - 1);
    const wait = (a, b) => smooth((playhead - 3 - a) / (b - a));
    const p = time < 7 ? time : Math.max(7, time - 1);
    const fourth = (a, b) => smooth((time - 7 - a) / (b - a));
    // Each transition has a single source of time. Easing windows are symmetric on reversal.
    const e = (lo, hi) => smooth((p - lo) / (hi - lo));
    const section = (a, b = a) => e(a - 0.73, a - 0.41) * (1 - e(b + 0.21, b + 0.57));
    const layer = (id, value, ox = 800, oy = 450, depth = 0.028) => {
      alpha(id, value);
      scaleAt(id, ox, oy, 1 - depth * (1 - value));
    };
    // Paired captions clear just ahead of the new heading, leaving the data in place.
    const lift = (id, amount, dy = 24) => tr(id, `translate(0 ${-dy * amount})`);
    for (const [title, k] of exitTitles) {
      const off = e(k + 0.01, k + 0.28);
      title.setAttribute('transform', `translate(0 ${-24 * off})`);
      title.setAttribute('opacity', 1 - off);
    }
    const into = e(0.105, 0.53),
      out = e(1.44, 1.51),
      opening = e(11.47, 11.805),
      rise = smooth(entry);
    // A single light pass clears the terminal immediately ahead of the dial ticks.
    const clearing = p > 1 && p < 1.52;
    attr('payment', 'mask', clearing ? 'url(#checkoutLight)' : 'none');
    const edge = 1154 - 1640 * (p - 1.236);
    if (clearing) attr('pass', 'gradientTransform', `matrix(1 0 .31 1 ${edge} 433)`);
    const hero = 1 - e(1.04, 1.45) + opening;
    alpha('aura', hero * 0.85);
    alpha('tint', 0.45 * section(3) + 0.68 * section(9) + 0.6 * section(12));
    alpha('shadow', (1 - into + opening) * 0.65);
    alpha('bank', p > 10 ? 1 : 1 - out);
    alpha('front', p > 10 ? 0 : 1);
    const scale = mix(1, 0.61, into);
    const cx = 1138 - 13 * into;
    const tap = e(0.51, 0.635) * (1 - e(0.635, 0.815));
    const liftCard = e(1.01, 1.31) * (1 - out);
    const cy = 490 - 274 * into + (1 - rise) * 40 + 22 * tap - 83 * liftCard;
    const z = scale * (0.92 + 0.08 * rise);
    if (p <= 10) {
      // The two rear cards slide out through the top at full opacity.
      // Leave their angles and size alone while the front card approaches the reader.
      const liftRear = clamp((p - 0.005) / 0.295);
      const liftMiddle = clamp((p - 0.057) / 0.31);
      const entryY = 40 * (1 - rise), entryZ = 0.92 + 0.08 * rise;
      pose('back', 1186, 350 + entryY - 730 * liftRear ** 2, entryZ, 7);
      pose('mid', 1127, 416 + entryY - 780 * liftMiddle ** 2, entryZ, -5);
    } else {
      // Start below the face, then pull the other two cards into the fan.
      const fanOut = e(11.76, 11.98);
      const size = 0.97 * e(11.68, 11.805);
      pose('back', 1156 + 48 * fanOut, 449 - 140 * fanOut, size, 11 - 4 * fanOut);
      pose('mid', 1156 - 11 * fanOut, 449 - 74 * fanOut, size, 11 - 16 * fanOut);
    }
    pose('front', cx, cy, z, -14 * (1 - into) - 9 * into + 2.8 * tap);
    alpha('reader', e(0.12, 0.46) * (1 - out));
    tr('reader', `translate(0 ${51 * (1 - e(0.12, 0.51))})`);
    const lit = e(0.475, 0.6) * (1 - e(1.26, 1.43));
    alpha('edgeLight', lit * (0.23 + 0.72 * tap));
    alpha('glassLight', lit);
    alpha('signalLight', lit * (0.37 + 0.17 * tap));
    tr('signalLight', `translate(${mix(-42, 0, e(0.5, 0.68)) - 160 * e(1.1, 1.34)} 0)`);
    // The pending state lasts until the payment is approved. No idle loop on hold.
    const checking = clamp((p - 0.495) / 0.35);
    alpha('checking', e(0.49, 0.56) * (1 - e(0.808, 0.87)));
    tr('loader', `rotate(${-95 + 525 * checking})`);
    attr('loader', 'stroke-dasharray', `${0.115 + 0.52 * Math.sin(Math.PI * checking) ** 2} 1`);
    alpha('acceptInk', e(0.846, 0.88));
    attr('acceptInk', 'stroke-dashoffset', 1 - e(0.847, 0.99));
    lift('cover', e(0.01, 0.198), 32);
    lift('action', e(1.015, 1.225));
    alpha('cover', 1 - e(0.01, 0.198));
    alpha('action', 1 - e(1.015, 1.225));
    alpha('askApprove', e(0.204, 0.36));
    alpha('askVerify', e(0.265, 0.45));
    alpha('askTiming', e(0.35, 0.52));
    // Pull the dials into one focal area. The middle pair of bars takes over there.
    if (p >= 1.14 && p <= 2.54) {
      const light = Math.min(p, 1.89);
      if (light !== lastLight) {
        for (const {id, start} of cuts) {
          const face = e(start, start + 0.136);
          attr(id, 'stroke-width', 7.2 * face);
          alpha(id, e(start, start + 0.07));
        }
        lastLight = light;
      }
    }
    const retreat = e(2.08, 2.54);
    alpha('dials', e(1.14, 1.195) * (1 - e(2.37, 2.5)));
    for (let i = 0; i < 2; i++) {
      const x = mix(i ? 1154 : 446, 800, retreat);
      const y = mix(433, 485, retreat);
      const s = 1 - 0.94 * retreat;
      tr('scale' + i, `translate(${x} ${y}) scale(${s})`);
    }
    alpha('targets', e(1.36, 1.58) * (1 - e(2.01, 2.2)));
    alpha('legitGoal', e(1.4, 1.6));
    alpha('fraudGoal', e(1.735, 1.98));
    // Close the gutters and the fine gaps together, then finish the solid card.
    const bundle = wait(0.045, 0.392);
    const round = wait(0.193, 0.412);
    const open = [1, e(2.482, 2.77), e(2.544, 2.88)];
    const geometry = [bundle, round, ...open].join('/');
    if (geometry !== lastBars) {
      attr('paymentFace', 'd', makeBars(bundle, open, 34 * round));
      lastBars = geometry;
    }
    alpha('volumes', e(2.406, 2.484) * (1 - e(4.22, 4.33)));
    const zoom = 0.055 + 0.945 * (1 - (1 - e(2.4, 2.95)) ** 2);
    scaleAt('volumes', 800, 485, zoom);
    finishBlue('pay', blue, wait(0.463, 0.64));
    const trim = wait(0.475, 0.62);
    scaleAt('paperEdge', 325, 205, trim);
    scaleAt('cardDepth', 325, 205, trim);
    attr('payRim', 'stroke-width', 2.3 * trim);
    attr('engravingWindow', 'width', 650 * wait(0.47, 0.688));
    scaleAt('payMark', 102, 61, wait(0.493, 0.586));
    scaleAt('payChip', 103, 191, wait(0.50, 0.614));
    scaleAt('payRadio', 174, 191, wait(0.536, 0.63));
    scaleAt('payDigits', 251, 293, wait(0.555, 0.658));
    scaleAt('paySeal', 550, 339, wait(0.587, 0.68));
    lift('time', wait(0, 0.16));
    alpha('time', e(2.58, 2.85) * (1 - wait(0, 0.155)));
    alpha('hours', e(2.8, 3));
    const travel = e(3.19, 3.59),
      leave = e(4.02, 4.32),
      pick = wait(0.368, 0.688);
    const ticketOut = wait(0.605, 0.857) * (1 - e(3, 3.24));
    pose(
      'token',
      mix(bundleX, 205, travel) + leave * 201,
      mix(bundleY - 105 * ticketOut, 473, travel) + 27 * leave,
      mix(bundleScale, 0.93, pick) * (1 - 0.613 * travel) * (1 - leave * 0.96),
      -9 * pick * (1 - travel),
    );
    alpha('delay', wait(0.605, 0.804) * (1 - e(3.02, 3.25)));
    lift('delay', e(3.02, 3.25));
    alpha('receipt', wait(0.645, 0.683) * (1 - e(3.17, 3.25)));
    alpha('paperShadow', wait(0.68, 0.8) * (1 - e(3.05, 3.17)));
    tr('receipt', `translate(0 ${-405 * (1 - wait(0.64, 0.861)) - 405 * e(3.02, 3.235)})`);
    layer('reported', wait(0.831, 1), 1210, 600, 0.06);
    // The six model nodes collect along the zero axis of the comparison.
    const disconnect = e(4.01, 4.26);
    const collect = e(4.105, 4.475);
    alpha('signal', e(3.43, 3.63) * (1 - e(4.45, 4.57)));
    for (let i = 0; i < 6; i++) {
      const t = 3.5 + i * 0.04;
      const start = e(t + 0.03, t + 0.125);
      alpha('wire' + i, e(t, t + 0.025) * (1 - e(4.1, 4.31)));
      attr('wire' + i, 'stroke-dashoffset', 1 - e(t, t + 0.165) + e(4.02, 4.31));
      const y = 300 + 74 * i;
      const width = mix(413, 52, e(4.09, 4.295));
      attr('pill' + i, 'x', 724.5 - width / 2);
      attr('pill' + i, 'width', width);
      alpha('modelName' + i, 1 - e(4, 4.115));
      alpha('model' + i, start);
      const x = mix(724.5, x0, collect);
      const sy = mix(y, 351 + 366 * i / 5, collect);
      const size = (0.83 + 0.17 * start) * (1 - 0.82 * e(4.165, 4.45));
      tr('model' + i, 'translate(' + x + ' ' + sy + ') scale(' + size + ') translate(-724.5 ' + -y + ')');
    }
    layer('hub', e(3.77, 3.855) * (1 - disconnect), 1110, 473, 0.8);
    for (const [k, name] of ['approve', 'verify'].entries()) {
      const t = 3.765 + k * 0.1;
      alpha(name + 'Line', e(t, t + 0.02) * (1 - disconnect));
      attr(name + 'Line', 'stroke-dashoffset', 1 - e(t, t + 0.075) + disconnect);
      layer(name + 'End', e(t + 0.045, t + 0.135) * (1 - e(4, 4.15)), 1256, k ? 584 : 362, 0.29);
      attr(name + 'Ink', 'stroke-dashoffset', 1 - e(t + 0.065, t + 0.135));
    }
    alpha('compare', section(5, 7));
    alpha('comparisonMarks', e(4.39, 4.54) * (1 - e(7.12, 7.45)));
    scaleAt('scoreAxis', x0, 534, 1, e(4.385, 4.565) * (1 - e(7.24, 7.445)));
    alpha('hourMarks', e(7.47, 7.7) * (1 - e(8.23, 8.49)));
    alpha('before', 1 - e(5, 5.21));
    alpha('after', e(5.2, 5.5) * (1 - e(6, 6.2)));
    alpha('plus', e(6.2, 6.49) * (1 - fourth(0, 0.2)));
    alpha('lastRow', fourth(0.2, 0.49));
    lift('before', e(5, 5.21), 18);
    lift('after', e(6, 6.2) - (1 - e(5.2, 5.5)), 18);
    lift('plus', fourth(0, 0.2) - (1 - e(6.2, 6.49)), 18);
    lift('lastRow', fourth(0.2, 0.49) - 1, 18);
    for (let i = 0; i < 4; i++) {
      const t = 4 + i,
        phase = (a, b) => smooth((time - t - a) / (b - a));
      const move = e(5.12, 5.62) + e(6.12, 6.62) + fourth(0.12, 0.62);
      const dy = 49 * (3 - move);
      tr('row' + i, 'translate(0 ' + dy + ')');
      alpha('row' + i, phase(0.38, 0.63));
      scaleAt('bar' + i, x0, 404, phase(0.49, 0.97) * (1 - e(7.095, 7.415)), 1);
      alpha('value' + i, phase(0.79, 1) * (1 - e(7, 7.115)));
    }
    alpha('rates', section(8));
    // No geometry crosses a bar. Only the small marker remains while the axes change.
    const gather = e(7.04, 7.44),
      spread = e(7.48, 7.83) * (1 - e(8.015, 8.305));
    alpha('reference', e(4.45, 4.77) * (1 - e(8.14, 8.46)));
    const capSize = e(4.45, 4.89) * (1 - gather);
    attr('capStem', 'd', `M${anchor} ${mix(level, 347, capSize)}V${mix(level, 711, capSize)}`);
    alpha('capStem', 1 - gather);
    alpha('capText', e(4.72, 4.96) * (1 - e(7, 7.18)));
    attr('bead', 'r', 8 * e(7.05, 7.37) * (1 - e(7.62, 7.9)));
    attr('rateView', 'x', mix(anchor, 173, spread));
    attr('rateView', 'width', (1511 - 173) * spread);
    alpha('refText', e(7.76, 7.9) * (1 - e(8, 8.1)));
    // Fold the rates down to their baseline. Cards count a different population.
    for (let i = 0; i < 6; i++) {
      const rise = e(7.73 + 0.014 * i, 7.93 + 0.014 * i);
      const lower = e(8.055 + 0.018 * i, 8.325 + 0.018 * i);
      scaleAt('period' + i, 0, zero, 1, rise * (1 - lower));
      alpha('rateValue' + i, smooth((rise - 0.73) / 0.27) * (1 - e(8, 8.09)));
    }
    alpha('callout', e(7.84, 8) * (1 - e(8, 8.1)));
    alpha('miss', e(8.33, 8.57) * (1 - e(9.085, 9.415)));
    alpha('missText', 1 - e(9.01, 9.16));
    for (let i = 0; i < 12; i++) {
      const reveal = e(8.4 + i * 0.033, 8.63 + i * 0.033);
      const stow = e(9.015 + i * 0.014, 9.21 + i * 0.014);
      const size = 0.89 + 0.11 * reveal;
      alpha('cards' + i, reveal * (1 - stow));
      scaleAt('cards' + i, 1121, 191 + i * 43, size, size * (1 - stow));
    }
    alpha('matrixLegend', e(8.77, 9) * (1 - e(9, 9.15)));
    // Carry the observed count into the x-axis, not onto the hypothetical series.
    const settle = e(9.15, 9.535);
    const handoff = e(9.535, 9.61);
    tr('flagCount', 'translate(' + mix(198.4, X(f2), settle) + ' ' + mix(370, 737, settle) + ') scale(' + mix(1, 27 / 157, settle) + ')');
    alpha('flagCount', e(8.33, 8.57) * (1 - handoff));
    alpha('countTick', handoff);
    // The chart stays registered. Fade the labels and axes in place and trim the
    // curve from its left edge. The final marker lives outside this clip.
    const [tipX, tipY] = trace[13];
    alpha('price', e(9.26, 9.51));
    alpha('priceFrame', e(9.445, 9.6) * (1 - e(11.015, 11.188)));
    alpha('endCost', e(10.82, 11) * (1 - e(11.23, 11.375)));
    const drawOff = e(11.045, 11.405);
    attr('curveView', 'x', mix(trace[0][0] - 14, tipX + 6, drawOff));
    alpha('bound', 1 - e(10, 10.24));
    lift('bound', e(10, 10.24));
    lift('cost', e(10.24, 10.54) - 1);
    alpha('cost', e(10.24, 10.54) * (1 - e(11.01, 11.18)));
    const below = e(9.555, 9.895),
      above = e(10.36, 10.89);
    attr('under', 'stroke-dashoffset', 1 - below);
    attr('over', 'stroke-dashoffset', 1 - above);
    for (let i = 0; i < 13; i++) {
      const a = i <= 7 ? 7 * below - i : 6 * above - (i - 7);
      layer('pt' + i, smooth((a + 0.31) / 0.31) * e(9.49, 9.58), ...trace[i], 0.65);
    }
    alpha('pivot', e(9.82, 10) * (1 - e(10.045, 10.325)));
    attr('leader', 'stroke-dashoffset', 1 - e(9.83, 9.985) + e(10.055, 10.31));
    // The endpoint stays opaque. Its radius grows, the warm fill cools to
    // cobalt and the same rounded rectangle unfolds into a full-size card.
    const tip = smooth((6 * above - 6 + 0.31) / 0.31);
    const roll = e(11.425, 11.80);
    const angle = 11 * e(11.58, 11.83);
    pose('pt13', mix(tipX, 1156, roll), mix(tipY, 449, roll), tip * mix(1, 0.97, opening), angle);
    const diameter = 22 + 21 * e(11.40, 11.49);
    const w = mix(diameter, 650, opening);
    const faceHeight = mix(diameter, 410, e(11.49, 11.78));
    attr('endBody', 'x', (650 - w) / 2);
    attr('endBody', 'y', (410 - faceHeight) / 2);
    attr('endBody', 'width', w);
    attr('endBody', 'height', faceHeight);
    attr('endBody', 'rx', mix(diameter / 2, 34, opening));
    attr('endBody', 'stroke-width', 2 * (1 - e(11.4, 11.49)));
    const cool = e(11.42, 11.545);
    finishBlue('color', red, cool);
    scaleAt('returnEdge', 325, 205, e(11.665, 11.805));
    attr('rim', 'x', (650 - w) / 2 + 1);
    attr('rim', 'y', (410 - faceHeight) / 2 + 1);
    attr('rim', 'width', w - 2);
    attr('rim', 'height', faceHeight - 2);
    attr('rim', 'rx', mix(diameter / 2, 34, opening));
    attr('rim', 'stroke-width', 2.3 * opening);
    const engrave = e(11.57, 11.77);
    attr('etchWindow', 'x', 325 * (1 - engrave));
    attr('etchWindow', 'width', 650 * engrave);
    scaleAt('mark', 102, 61, e(11.678, 11.79));
    scaleAt('gold', 103, 191, e(11.675, 11.795));
    scaleAt('waves', 174, 191, e(11.70, 11.815));
    scaleAt('emboss', 251, 293, e(11.71, 11.825));
    scaleAt('seal', 550, 339, e(11.73, 11.835));
    lift('closingTitle', e(11.737, 11.919) - 1, 259);
    lift('closingSummary', e(11.842, 12) - 1, 192);
    drawNavigation(playhead);
    root.querySelector('svg').setAttribute('aria-label', story.notes[Math.round(playhead)]);
  };
});
