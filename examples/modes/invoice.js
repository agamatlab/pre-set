// A single cut-paper set. The copies separate before the light moves.
register('invoice', (root, d) => {
  const black = '#11121c',
    red = '#ec4928',
    snow = '#ffedcb',
    gold = '#ffb348',
    blue = '#32334a';
  const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const copy = (last, label) => `<g stroke="none">
 <rect x="8" y="9" width="444" height="575" fill="${black}" opacity=".48"/>
 <path d="M0 0H444V567${repeat(18, (i) => 'l-12.333 11 -12.333 -11')}Z" fill="${snow}"/>
 <g fill="${black}" font-size="26" font-weight="540">
 <path fill="${red}" d="M34 92V39L59 67 85 39V92H72V70L59 84 47 70V92Z"/>
 <text x="99" y="78" font-weight="830" font-size="32" letter-spacing="2">MERROW</text>
 <path stroke="${black}" stroke-width="2" d="M34 114H410M34 220H410M34 335H410M34 454H410"/>
 <text x="34" y="184">Invoice</text><text x="407" y="184" text-anchor="end" font-weight="710">0817</text>
 <text x="34" y="286">Total</text><text x="407" y="286" font-size="45" font-weight="730" text-anchor="end">$4,820</text>
 <g class="bank"><rect x="22" y="348" width="400" height="92" fill="${gold}" opacity="0"/>
 <text x="34" y="407">Account</text><text x="407" y="407" text-anchor="end" font-size="42" font-weight="780">${last}</text>
 <g fill="${blue}">${repeat(4, (i) => `<circle cx="${229 + i * 15}" cy="394" r="4.5"/>`)}</g></g>
 <text x="34" y="521" fill="${blue}" font-weight="750">${label}</text>
 ${repeat(24, (i) => `<path d="M${273 + i * 5.8} 488v39" stroke="${black}" stroke-width="${1 + ((i * 7) % 5)}"/>`)}
 </g>
 <g class="dim" opacity="0" fill="${black}"><path d="M0 0H444V346H0ZM0 442H444V578H0Z"/></g>
 </g>`;
  root.innerHTML = `<svg viewBox="0 0 1600 900" role="img" aria-label="A shadowed figure holds two versions of the same invoice. The original account ends in 4816. The second ends in 7312.">
 <defs>
 <pattern id="press" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M1 0V6" stroke="${black}" stroke-width="2"/></pattern>
 <radialGradient id="street"><stop stop-color="${gold}"/><stop offset=".66" stop-color="${red}"/><stop offset="1" stop-color="#a52925"/></radialGradient>
 </defs>
 <rect width="1600" height="900" fill="${black}"/>
 <g class="stranger">
 <circle cx="1127" cy="477" r="466" fill="url(#street)"/>
 <path d="M630 390L1600 8V66L630 448ZM630 514L1600 132V190L630 572ZM630 638L1600 256V314L630 696ZM630 762L1600 380V438L630 820Z" fill="url(#press)"/>
 <path d="M551 900Q610 656 876 568L744 413 957 432 940 186 1304 180 1320 394 1491 297 1427 556 1614 707V900Z" fill="${black}"/>
 <path d="M774 433L870 448 1011 637 671 764 865 597Z" fill="${blue}"/>
 <path d="M1448 337L1362 541 1310 545Z" fill="${blue}"/>
 <path d="M801 467L869 480 990 629 874 548Z" fill="url(#press)"/>
 <path d="M915 275L1004 403 1078 434 1191 423 1281 333 1255 250Z" fill="${blue}"/>
 <path d="M928 288L1101 335 1279 236 1239 339 1084 378 960 351Z" fill="${black}"/>
 <path d="M976 300Q1009 331 1068 315Q1014 300 976 300M1121 313Q1180 328 1216 270Z" fill="${snow}"/>
 <circle cx="1020" cy="307" r="10" fill="${black}"/><circle cx="1164" cy="298" r="13" fill="${black}"/>
 <path d="M1087 312L1052 381 1105 373 1084 361Z" fill="${red}"/>
 <path d="M954 333L1006 378 1044 389 979 380Z" fill="${gold}"/>
 <path d="M878 219L917 102Q922 57 980 72L1044 93 1182 25Q1234 4 1260 52L1324 159Q1472 148 1504 188Q1337 212 1163 263Q887 351 697 298Q754 251 878 219Z" fill="${black}"/>
 <path d="M912 184L936 111 1041 118 1198 45 1240 54 1273 130 1053 208Z" fill="${blue}"/>
 <path d="M929 148L935 104 1040 116 1201 40 1240 54 1047 139Z" fill="${black}"/>
 <path d="M898 208Q1049 223 1303 131L1316 158Q1038 250 884 243Z" fill="${red}"/>
 <path d="M891 241Q742 274 709 296Q890 254 1078 247Z" fill="${gold}"/>
 </g>
 <g class="old">${copy('4816', 'Original')}</g><g class="fresh">${copy('7312', 'Second copy')}</g>
 <g class="hand" stroke="${black}" stroke-width="7">
 <path fill="${blue}" d="M1493 952L1323 851 1280 725 1282 620 1300 566 1423 563 1502 619 1595 950Z"/>
 ${repeat(4, (i) => `<path transform="translate(${16 * i} ${i * 58}) rotate(${-6 + i * 3} 1300 570)" d="M1437 578L1298 551Q1233 529 1231 580Q1232 605 1265 608L1398 635" fill="${blue}"/>`)}
 <path d="M1254 559Q1274 548 1323 570M1264 611Q1287 600 1328 620M1286 671Q1302 658 1343 676M1303 724Q1318 716 1365 737" stroke="${red}" fill="none"/>
 <path d="M1462 706L1580 844 1595 710 1484 587Z" fill="url(#press)" stroke="none"/>
 </g>
 <g class="mark" opacity="0"><path d="M811 591H1002M1299 591H1490" stroke="${red}" stroke-width="6"/></g>
 </svg>
 <div class="invoiceCopy" style="position:absolute;left:78px;width:485px;top:426px;transform:translateY(-50%);color:${snow}">
 <div style="font:580 100px/1.02 Fraunces;letter-spacing:-.03em"></div>
 <div style="font:460 36px/1.22 DM Sans;margin-top:34px;text-wrap:balance"></div></div>
 <div style="position:absolute;bottom:55px;left:82px;font-size:24px;color:${snow}">A fictional case of invoice fraud</div>`;
  const q = (s) => root.querySelector('.' + s);
  const [head, caption] = q('invoiceCopy').children;
  const set = (key, t) => q(key).setAttribute('transform', t);
  let shown = -1;
  return (p) => {
    const i = Math.floor(p),
      u = p - i,
      idx = i + +(u > 0.115);
    if (idx !== shown) {
      const h = d.cues[idx].headline.split(' '),
        em = document.createElement('em');
      em.style.color = gold;
      em.textContent = h.pop();
      head.textContent = h.join(' ') + ' ';
      head.append(em);
      caption.textContent = d.cues[idx].caption;
      shown = idx;
    }
    q('invoiceCopy').style.opacity = smooth(Math.abs(u / 0.115 - 1));
    const t = smooth((p - 0.32) / 0.64),
      bright = smooth((p - 1.24) / 0.56);
    const fade = smooth((p - 0.18) / 0.32);
    q('stranger').style.opacity = 1 - fade;
    set('hand', `translate(${360 * fade} ${140 * fade})`);
    set('old', `translate(${mix(805, 596, t)} ${mix(449, 166, t)}) rotate(${mix(-8, 0, t)})`);
    set('fresh', `translate(${mix(847, 1084, t)} ${mix(405, 166, t)}) rotate(${mix(4, 0, t)})`);
    for (const g of root.querySelectorAll('.dim')) g.style.opacity = bright * 0.66;
    for (const r of root.querySelectorAll('.bank rect')) r.style.opacity = bright;
    q('mark').style.opacity = smooth((p - 1.73) / 0.27);
  };
});
