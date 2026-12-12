const modes = new Map();
function register(name, factory) {
  if (modes.has(name)) throw Error('Duplicate mode ' + name);
  modes.set(name, factory);
}
const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(x) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}
const mix = (a, b, t) => a + (b - a) * t;
function mount(parent, name, data) {
  const root = document.createElement('div');
  root.className = 'stage ' + name;
  parent.append(root);
  const render = modes.get(name)(root, data);
  if (name === 'research' || parent.id !== 'screen' || !data.cues?.some((c) => c.image))
    return { root, render };
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:absolute;inset:0;overflow:hidden;z-index:15;background:#111';
  // The incoming photograph covers a fully opaque outgoing photograph.
  // Each slot owns its own two depth planes, including on reverse playback.
  const slots = Array.from({ length: 2 }, () => {
    const plane = document.createElement('div'),
      back = new Image(),
      front = new Image();
    plane.style.cssText = 'position:absolute;inset:0;overflow:hidden;background:#151312';
    for (const img of [back, front])
      img.style.cssText = 'position:absolute;inset:-8%;width:116%;height:116%;object-fit:cover';
    plane.append(back, front);
    overlay.append(plane);
    return { plane, back, front, index: -1 };
  });
  const shade = document.createElement('div');
  shade.style.cssText =
    'position:absolute;inset:0;z-index:2;background:linear-gradient(90deg,#120f0deb,#120f0db0 35%,transparent 85%)';
  overlay.append(shade);
  root.append(overlay);
  const update = bindCopy(overlay, data, { look: name });
  return {
    root,
    render(p, entry = 1) {
      render(p, entry);
      const i = Math.floor(p),
        u = smooth((p - i - titleEnd) / (1 - titleEnd));
      const first = data.cues[i].image,
        second = data.cues[i + 1]?.image;
      overlay.hidden = !first && !second;
      if (overlay.hidden) return;
      overlay.style.opacity = first ? (second ? 1 : 1 - u) : u;
      for (const j of [i, i + 1]) {
        const slot = slots[j % 2],
          { plane, back, front } = slot,
          cue = data.cues[j];
        plane.hidden = !cue?.image;
        if (plane.hidden) continue;
        plane.style.zIndex = j === i ? '0' : '1';
        plane.style.opacity = j === i || !first ? 1 : u;
        if (j !== slot.index) {
          back.src = cue.image;
          front.hidden = !cue.foreground;
          if (cue.foreground) front.src = cue.foreground;
          slot.index = j;
        }
        // Keep the frame stable through a dissolve.
        back.style.transform = 'scale(1.03)';
        front.style.transform = 'scale(1.06)';
      }
      update(p);
    },
  };
}

// Apply one camera displacement to planes at different depths. The shot
// coordinates are in stage pixels, with zero depth at the reference plane.
function cinematicCamera(planes, x, y, z, focal = 1750) {
  for (const [layer, depth] of planes) {
    const scale = focal / (focal - depth - z);
    layer.style.transform = `translate(${-x * scale}px,${-y * scale}px) scale(${scale})`;
  }
}

// Poses are [world center x, world center y, magnification].
// At t=.5 we can frame both places. Hold the pan at the ends only.
function spatialCamera(start, end, t, wide, entranceScale = 1) {
  const u = smooth(t);
  const [x, y, k] = start.map((v, i) => {
    const a = i === 2 ? Math.log(v) : v;
    const b = i === 2 ? Math.log(end[i]) : end[i];
    const m = wide ? (i === 2 ? Math.log(wide[i]) : wide[i]) : (a + b) / 2;
    const x = mix(a, b, u) + 4 * u * (1 - u) * (m - (a + b) / 2);
    return i === 2 ? Math.exp(x) : x;
  });
  return 'translate(800 450) scale(' + k * entranceScale + ') translate(' + -x + ' ' + -y + ')';
}

// First change the wording in place. Reserve the remaining time for one visual.
const titleEnd = 0.24;
function focusTime(p) {
  const i = Math.floor(p);
  return i + clamp((p - i - titleEnd) / (1 - titleEnd));
}
function bindCopy(root, d, opts = {}) {
  const layer = textLayer(root, d, opts);
  return (p) => {
    const i = Math.floor(p),
      u = clamp((p - i) / titleEnd);
    const next = u >= 0.5 && i + 1 < d.cues.length;
    layer.render(next ? i + 1 : i);
    layer.group.style.opacity = smooth(Math.abs(2 * u - 1));
  };
}
function textLayer(root, d, opts) {
  const look = opts.look || root.classList[1] || 'cinematic',
    pal = paletteFor(d);
  const { x = 100, y = 450, width = 660, size = 165, className = 'copy' } = opts;
  const light = look === 'editorial' && root.classList.contains('stage');
  const group = document.createElement('div'),
    title = document.createElement('div'),
    caption = document.createElement('div');
  group.className = 'sp-type ' + className;
  group.dataset.look = look;
  Object.assign(group.style, {
    left: x + 'px',
    top: y + 'px',
    width: width + 'px',
    color: light ? pal.ink : pal.paper,
  });
  group.style.setProperty('--highlight', light ? pal.deep : pal.light);
  group.style.setProperty('--mark', light ? pal.deep : pal.accent);
  title.className = 'sp-title';
  caption.className = 'sp-label';
  group.append(caption, title);
  root.append(group);
  let previous = -1;
  function fit() {
    if (!group.isConnected || previous < 0) return;
    if (!group.offsetWidth) {
      previous = -1;
      return;
    }
    const maxHeight = look === 'hybrid' ? 471 : 580;
    const capLimit = look === 'hybrid' ? 120 : 172;
    const first = previous === 0;
    const entry = d.cues[previous];
    const single = entry.headline.trim().length <= 7;
    const initial = Math.round(size * (first && single ? 1.18 : 1));
    if (!group.classList.contains('short')) {
      caption.style.fontSize = '39px';
      for (let n = 38; caption.offsetHeight > capLimit && n >= 25; n--)
        caption.style.fontSize = n + 'px';
    } else caption.style.fontSize = '';
    const length = entry.headline.trim().length;
    const lines = single ? 1 : length <= 25 ? 2 : 3;
    function fits(n) {
      title.style.fontSize = n + 'px';
      return (
        title.scrollWidth <= width + 2 &&
        title.offsetHeight <= n * (lines + 0.12) &&
        group.offsetHeight <= maxHeight
      );
    }
    let lo = 32,
      hi = initial;
    while (lo < hi) {
      const m = Math.ceil((lo + hi) / 2);
      if (fits(m)) lo = m;
      else hi = m - 1;
    }
    title.style.fontSize = lo + 'px';
  }
  // Caption and title arrive separately, and stay still until the next cue.
  function render(p) {
    const index = Math.round(p),
      cue = d.cues[index];
    if (index !== previous) {
      previous = index;
      const h = cue.headline.trim(),
        split = h.lastIndexOf(' ');
      const emphasize = d.emphasis === 'last' && split > 0 && h.length <= 40;
      title.textContent = emphasize ? h.slice(0, split) : h;
      if (emphasize) {
        const end = document.createElement('em');
        end.textContent = h.slice(split + 1);
        const stack = h.length > 7 && h.length < 18 && h.split(/\s+/).length === 2;
        title.append(stack ? document.createElement('br') : ' ', end);
      }
      caption.textContent = cue.caption.trim();
      caption.hidden = !caption.textContent;
      group.classList.toggle(
        'short',
        caption.textContent.length <= 24 && !caption.textContent.includes('\n'),
      );
      fit();
    }
  }
  document.fonts.ready.then(fit);
  Promise.all(
    ['650 120px Fraunces', 'italic 400 120px Fraunces', '600 32px "DM Sans"'].map((name) =>
      document.fonts.load(name),
    ),
  ).then(fit);
  return { group, render };
}
