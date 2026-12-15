const screenEl = document.getElementById('screen'),
  controls = document.getElementById('controls'),
  notes = document.getElementById('notes');
document.title = story.data.title;
const last = story.notes.length - 1;
// Slide numbers stay integral. A pause adds a speaking position inside a move.
const pauseAt = new Map((story.pauses || []).map(cue => [cue.slide - 2 + cue.at, cue]));
const stops = [...story.notes.keys(), ...pauseAt.keys()].sort((a, b) => a - b);
let pause = null;
function requestedPosition() {
  return pause ? pause.slide - 2 + pause.at : target;
}
function advance(direction, instant = false) {
  if (instant || !pauseAt.size) return go(target + direction, instant);
  const next = stops.indexOf(requestedPosition()) + direction;
  if (next >= 0 && next < stops.length) go(stops[next]);
}
let active,
  p = 0,
  target = 0,
  frame = 0,
  timer,
  current;
function markPause() {
  screenEl.toggleAttribute('data-waiting', Boolean(pause && p === requestedPosition() && !reduced.matches));
}
const rehearsal = document.body.classList.contains('rehearsal');
function fit() {
  const dock = rehearsal && !notes.hidden && !document.body.classList.contains('overlay');
  const stacked = dock && notes.offsetWidth === innerWidth;
  const width = innerWidth - (dock && !stacked ? notes.offsetWidth : 0);
  const height = innerHeight - (stacked ? notes.offsetHeight : 0);
  const flipped = document.body.classList.contains('flip');
  if (rehearsal) {
    screenEl.style.left = (flipped ? width / 2 : innerWidth - width / 2) + 'px';
    screenEl.style.top = (flipped ? innerHeight - height / 2 : height / 2) + 'px';
    controls.style.left = screenEl.style.left;
    controls.style.maxWidth = width * .98 + 'px';
    controls.style.bottom = (stacked && !flipped ? innerHeight - height + 10 : 10) + 'px';
  }
  screenEl.style.transform =
    'translate(-50%,-50%) scale(' + Math.min(width / 1600, height / 900) + ')';
}
function changePanel(key) {
  if (key === 's') notes.hidden = !notes.hidden;
  else {
    notes.hidden = false;
    document.body.classList.toggle(key === 'd' ? 'overlay' : 'flip');
  }
  const layout = notes.querySelector('[data-key="d"]');
  layout.textContent = document.body.classList.contains('overlay') ? 'Dock' : 'Overlay';
  layout.title = layout.textContent + ' (D)';
  fit();
}
if (rehearsal) {
  document.title = 'Rehearsal — ' + story.data.title;
  const tools = document.createElement('footer');
  for (const [key, label] of [['d','Overlay'], ['x','Switch sides'], ['s','Hide']]) {
    const control = document.createElement('button');
    control.textContent = label;
    control.title = label + ' (' + key.toUpperCase() + ')';
    control.dataset.key = key;
    control.onclick = () => { changePanel(key); control.blur(); };
    tools.append(control);
  }
  notes.append(tools);
  notes.hidden = false;
  notes.querySelector('p').setAttribute('aria-live', 'polite');
}
fit();
addEventListener('resize', fit);
function show() {
  controls.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => controls.classList.remove('show'), 2700);
}
function button(label, action, description) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.title = description;
  b.setAttribute('aria-label', description);
  b.onclick = () => {
    action();
    show();
    b.blur();
  };
  controls.append(b);
  return b;
}
const choices = story.modes.map((m, i) => button(m, () => switchTo(m), m + ' (key ' + (i + 1) + ')'));
if (choices.length === 1) choices[0].hidden = true;
else controls.append(document.createElement('i'));
function icon(path, action, description) {
  const b = button('', action, description);
  b.innerHTML = `<svg aria-hidden="true" style="display:block" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${path}"/></svg>`;
}
icon('M20 12H4M11 5L4 12L11 19', () => advance(-1), 'Previous');
const statusButton = button('', toggleNotes, 'Notes and controls (H)');
icon('M4 12H20M13 5L20 12L13 19', () => advance(1), 'Next');
icon('M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15', fullscreen, 'Fullscreen (F)');
async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    statusButton.textContent = 'Use browser fullscreen';
    show();
    setTimeout(labels, 2600);
  }
}
function toggleNotes() {
  notes.hidden = !notes.hidden;
  if (rehearsal) fit();
}
function labels() {
  if (pause) window.onCue?.(target, pause.at);
  else window.onCue?.(target);
  statusButton.textContent = target + 1 + ' of ' + (last + 1);
  notes.querySelector('p').textContent = pause ? (pause.note ?? pause.title) : story.notes[target];
  notes.querySelector('#source').textContent = story.source;
  notes.querySelector('#legend').textContent = story.audience ? 'Current cue' : 'Speaker notes';
  notes.querySelector('#source').hidden = !story.source;
  if (rehearsal) {
    notes.scrollTop = 0;
    const legend = notes.querySelector('#legend');
    legend.textContent = 'Slide ' + (target + 1) + ' of ' + (last + 1);
    if (pause) {
      const next = document.createElement('span');
      next.textContent = 'Advance to reveal';
      legend.append(next);
    }
  }
  choices.forEach((b, i) => b.setAttribute('aria-pressed', story.modes[i] === current));
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function openingDuration() {
  return story.entranceMs ?? (current === 'hybrid' ? 0 : 1080);
}
let entry = 1;
function replayEntrance() {
  if (pause || pauseAt.has(stops[stops.indexOf(target) - 1])) {
    if (reduced.matches || p !== requestedPosition()) return;
    const end = p;
    go(stops[stops.indexOf(end) - 1], true);
    go(end);
    return;
  }
  const entranceMs = openingDuration();
  if (!entranceMs || (story.replay ? story.replay === 'transition' : ['research', 'gallery', 'hybrid', 'invoice'].includes(current))) {
    if (!target || p !== target || reduced.matches) return;
    const end = target;
    go(end - 1, true);
    go(end);
    return;
  }
  if (reduced.matches || p !== target) return;
  cancelAnimationFrame(frame);
  // A replay begins at the resting pose, gathers in, then makes a fresh entrance.
  const start = performance.now(),
    from = entry;
  function tick(now) {
    const t = Math.max(0, now - start);
    entry = t < 290 ? mix(from, 0, smooth(t / 290)) : clamp((t - 290) / entranceMs);
    active.render(p, entry);
    if (entry < 1 || t < 290) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
function switchTo(name, animate = true) {
  cancelAnimationFrame(frame);
  screenEl.replaceChildren();
  current = name;
  active = mount(screenEl, name, story.data);
  p = requestedPosition();
  entry = !pause && animate && openingDuration() && !reduced.matches ? 0 : 1;
  active.render(p, entry);
  markPause();
  labels();
  if (entry < 1) go(p);
}
function go(n, instant = false) {
  n = Math.max(0, Math.min(last, n));
  cancelAnimationFrame(frame);
  screenEl.removeAttribute('data-waiting');
  // Preserve arbitrary subframe seeks from Studio and the inspection tools.
  const subframe = Number.isInteger(n) ? null : n;
  pause = pauseAt.get(n);
  n = Math.ceil(n);
  target = n;
  const goal = subframe ?? target;
  labels();
  if (instant || reduced.matches) {
    entry = 1;
    p = goal;
    active.render(p, entry);
    markPause();
    return;
  }
  const entranceMs = openingDuration();
  let prev = performance.now();
  function step(now) {
    let delta = Math.max(0, now - prev);
    prev = now;
    if (entry < 1) entry = clamp(entry + delta / (goal === p ? entranceMs : Math.min(340, entranceMs)));
    while (p !== goal && delta > 0) {
      const dir = Math.sign(goal - p),
        k = dir > 0 ? Math.floor(p) : Math.ceil(p) - 1;
      const end = dir > 0 ? k + 1 : k,
        limit = dir > 0 ? Math.min(end, goal) : Math.max(end, goal),
        ms = story.durations[k],
        need = Math.abs(limit - p) * ms;
      if (delta >= need) {
        p = limit;
        delta -= need;
      } else {
        p += (dir * delta) / ms;
        delta = 0;
      }
    }
    active.render(p, entry);
    if (p !== goal || entry < 1) frame = requestAnimationFrame(step);
    else markPause();
  }
  frame = requestAnimationFrame(step);
}
reduced.addEventListener('change', () => {
  if (reduced.matches) go(requestedPosition(), true);
});
const initial = location.hash.slice(1);
const jump = /^slide-([0-9]+)$/.exec(initial);
if (jump) target = Math.max(0, Math.min(last, Number(jump[1]) - 1));
switchTo(story.modes.includes(initial) ? initial : story.start, !jump);
show();
addEventListener('pointermove', (e) => {
  if (e.clientY > innerHeight * 0.77) show();
});
screenEl.onclick = (e) => {
  if (!notes.hidden && !rehearsal) toggleNotes();
  else if (rehearsal) {
    const box = screenEl.getBoundingClientRect();
    advance(e.clientX < box.left + box.width * .2 ? -1 : 1);
  } else advance(e.clientX < innerWidth * 0.2 ? -1 : 1);
};
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  const k = e.key.toLowerCase();
  if (rehearsal && ['s', 'd', 'x'].includes(k)) {
    e.preventDefault();
    changePanel(k);
    return;
  }
  if (k === 'escape') {
    if (!notes.hidden) toggleNotes();
    return;
  }
  if (k === 'h' || k === 'n') {
    toggleNotes();
    return;
  }
  if (k === 'r') {
    replayEntrance();
    return;
  }
  if (k === 'm') {
    show();
    return;
  }
  if (k === 'f') {
    fullscreen();
    return;
  }
  if (k === 'home' || k === 'end') {
    go(k === 'home' ? 0 : last, true);
    return;
  }
  if (/^[1-9]$/.test(k) && choices[+k - 1]) {
    switchTo(story.modes[+k - 1]);
    show();
    return;
  }
  if (e.target.tagName === 'BUTTON' && [' ', 'enter'].includes(k)) return;
  if (['arrowright', ' ', 'pagedown', 'enter'].includes(k)) {
    e.preventDefault();
    advance(1, e.shiftKey && k === 'arrowright');
  }
  if (['arrowleft', 'pageup', 'backspace'].includes(k)) {
    e.preventDefault();
    advance(-1, e.shiftKey && k === 'arrowleft');
  }
});
