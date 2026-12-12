register('cinematic', (root, d) => {
  const pal = paletteFor(d);
  const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  let seed = 313;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  root.innerHTML = `<style>
    .cinematic {color:${pal.paper};background:${pal.ink};font-family:"DM Sans",sans-serif}
    .cinematic .ci-plane,.cinematic .ci-overlay{position:absolute;inset:0}
    .cinematic .ci-mist{position:absolute;inset:-600px;background:radial-gradient(ellipse at 65% 45%, ${pal.accent} 0%, ${pal.shadow} 17%, ${pal.ink} 32%, ${pal.ink} 56%)}
    .cinematic .ci-device{position:absolute;left:725px;top:-12px;width:940px;height:940px;transform-style:preserve-3d}
    .cinematic .ci-disc{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(from 10deg,#100f0f,#252122 28deg,#524944 40deg,#c9c0ac 49deg,#3f3934 59deg,#181410 80deg,#1d1b20 112deg,${pal.shadow} 139deg,${pal.light} 143deg,#3d3632 149deg,#100f0f 180deg);box-shadow:0 0 0 3px #acbcbd,0 0 0 7px #030912,0 0 0 15px #35302a,0 0 0 20px #796d5f,0 10px 0 20px #081919,0 14px 0 21px #849493,0 37px 0 20px #101920,0 40px 0 19px #73989f,0 80px 80px 18px #01040caa}
    .cinematic .ci-device svg{position:absolute;inset:0;overflow:visible}
    .cinematic .ci-shade{background:linear-gradient(90deg,${pal.ink} 0%,${pal.ink}a6 32%,transparent 57%),radial-gradient(ellipse at 69% 46%,transparent 23%,${pal.ink}90 74%,${pal.ink} 100%)}
    .cinematic .ci-dust{position:absolute;inset:-500px;filter:blur(3px)}
    .cinematic .ci-arm{transform:translateZ(32px);filter:drop-shadow(-12px 28px 12px #0009)}
  </style>
  <div class="ci-plane"><div class="ci-mist"></div></div>
  <div class="ci-plane"><div class="ci-device">
    <div class="ci-disc"></div>
    <svg width="940" height="940" viewBox="-470 -470 940 940">
      <g fill="none">
        ${range(87, (i) => `<circle r="${173 + i * 3.32}" stroke="#01030a" stroke-width="${i % 19 === 0 ? 3 : 1.7}" opacity="${0.42 + rand() * 0.4}"/>`)}
        ${range(5, (i) => `<circle r="${170 + i * 60}" stroke="#fffbf7" stroke-width="1.7" opacity=".21"/>`)}
        <circle r="161" stroke="#060e10" stroke-width="6"/>
      </g>
      <g class="ci-label">
        <circle r="155" fill="${pal.accent}"/>
        <path d="M-155 0 A155 155 0 0 1 155 0Z" fill="${pal.light}"/>
        <path d="M-155 0 A77.5 77.5 0 0 1 0 0 A77.5 77.5 0 0 0 155 0" fill="${pal.paper}"/>
        ${range(6, (i) => `<circle r="${119 + i * 5}" stroke="#611c13" fill="none" stroke-width="1" opacity=".45"/>`)}
        <circle r="52" fill="${pal.deep}" stroke="#ffd8a2" stroke-width="2"/>
        <circle r="47" fill="${pal.accent}"/>
      </g>
      <defs><radialGradient id="ci-pin" cx=".24" cy=".23"><stop stop-color="#fff"/><stop offset=".45" stop-color="#d1e6f1"/><stop offset=".9" stop-color="#67624f"/><stop offset="1" stop-color="#272931"/></radialGradient></defs>
      <circle r="16" fill="#0b1315"/><circle cy="-4" r="12" fill="url(#ci-pin)"/>
    </svg>
    <svg class="ci-arm" width="940" height="940" viewBox="-470 -470 940 940">
      <defs>
        <linearGradient id="ci-chrome"><stop stop-color="#435464"/><stop offset=".18" stop-color="#ffd398"/><stop offset=".25" stop-color="#fffae6"/><stop offset=".37" stop-color="#8f8772"/><stop offset=".58" stop-color="#1a2527"/><stop offset=".8" stop-color="#829c9c"/><stop offset="1" stop-color="#e7f8ff"/></linearGradient>
      </defs>
      <g transform="translate(252 120) rotate(24)">
        <rect x="-15" y="-905" width="30" height="841" fill="url(#ci-chrome)"/>
        <rect x="-23" y="-148" width="46" height="86" rx="6" fill="#0d1314"/>
        <rect x="-24" y="-132" width="48" height="43" rx="3" fill="url(#ci-chrome)"/>
        <rect x="-28" y="-88" width="56" height="89" rx="3" fill="${pal.accent}"/>
        <path d="M-34 -90L-26 -109H26L34 -90V-12H-34Z" fill="#1d272d" stroke="#5a7579" stroke-width="2"/>
        <rect x="31" y="-45" width="97" height="9" fill="#9ba5a1" rx="4"/>
        <rect x="-21" y="-89" width="42" height="27" rx="3" fill="#0d1517"/>
        <circle cx="-15" cy="-35" r="7" fill="url(#ci-pin)"/><circle cx="15" cy="-35" r="7" fill="url(#ci-pin)"/>
        <path d="M-4 1L0 12L4 1" fill="#ffe9d1"/>
      </g>
    </svg>
  </div></div>
  <div class="ci-plane"><div class="ci-dust">${range(110, () => `<i style="position:absolute;border-radius:50%;width:${3 + rand() ** 6 * 48}px;aspect-ratio:1;background:${rand() > 0.5 ? pal.light : pal.paper};opacity:${rand() * 0.26};left:${100 * rand()}%;top:${100 * rand()}%"></i>`)}</div></div>
  <div class="ci-overlay ci-shade"></div>
  <canvas class="ci-overlay" width="1600" height="900" style="opacity:.064"></canvas>`;
  const find = (selector) => root.querySelector(selector);
  const ctx = find('canvas').getContext('2d');
  const grit = ctx.createImageData(1600, 900);
  for (let j = 0; j < grit.data.length; j += 4) {
    grit.data[j] = grit.data[j + 1] = grit.data[j + 2] = rand() * 255;
    grit.data[j + 3] = 255;
  }
  ctx.putImageData(grit, 0, 0);
  const planes = Array.from(root.querySelectorAll('.ci-plane'), (el, i) => [el, [-780, 0, 560][i]]);
  const device = find('.ci-device'),
    label = find('.ci-label'),
    disc = find('.ci-disc');
  const copy = bindCopy(root, d, {
    x: 100,
    y: 450,
    width: 670,
    size: 178,
    className: 'ci-copy',
  });
  // Lock the camera and grain. Only the center label turns.
  cinematicCamera(planes, 5, -7, 120);
  device.style.transform = 'perspective(2000px) rotateZ(-22deg) rotateX(35deg) rotateY(-23deg)';
  disc.style.transform = 'rotate(15.4deg)';
  return (p, entry = 1) => {
    const t = focusTime(p),
      i = Math.floor(t);
    label.setAttribute(
      'transform',
      `rotate(${(i + smooth(t - i)) * 36 - 18 * (1 - smooth(entry))})`,
    );
    copy(p);
  };
});
