const $ = (id) => document.getElementById(id);
let deck = structuredClone(paper),
  index = 0,
  dirty = false,
  picking = 'image';
const cue = () => deck.data.cues[index],
  statusMessage = (t) => ($('state').textContent = t);
const esc = (o) => JSON.stringify(o).replaceAll('<', '\\u003c');
const academic = () => deck.start === 'research';
const html = () => (academic() ? researchTemplate : template).replace('__STORY__', () => esc(deck));
function redraw(animate = false) {
  const f = $('preview');
  f.onload = () => {
    const w = f.contentWindow;
    if (!w.document.getElementById('controls')) return;
    w.document.getElementById('controls').style.display = 'none';
    if (!animate || index !== 0) w.go(index, true);
    if (animate && index !== 0) w.switchTo(deck.start);
    w.document.getElementById('screen').onclick = (e) =>
      select(index + (e.clientX < w.innerWidth * 0.2 ? -1 : 1), true);
    w.addEventListener(
      'keydown',
      (e) => {
        e.stopImmediatePropagation();
        navigate(e);
      },
      true,
    );
  };
  f.srcdoc = html();
}
function list() {
  $('list').replaceChildren();
  deck.data.cues.forEach((c, i) => {
    const b = document.createElement('button'),
      a = document.createElement('span'),
      t = document.createElement('b');
    a.textContent = String(i + 1).padStart(2, '0');
    t.textContent = c.headline || 'Untitled';
    b.append(a, t);
    b.className = i === index ? 'selected' : '';
    b.onclick = () => select(i, true);
    $('list').append(b);
  });
  const end = index === deck.notes.length - 1;
  $('up').disabled = $('prev').disabled = index === 0;
  $('down').disabled = $('next').disabled = end;
  $('remove').disabled = deck.notes.length === 1;
  $('number').textContent = 'Cue ' + String(index + 1).padStart(2, '0');
  $('counter').textContent = index + 1 + ' of ' + deck.notes.length;
  $('front').disabled = $('clear').disabled = !cue().image;
  $('photo').textContent = cue().image ? 'Replace' : 'Add image';
}
function designSettings() {
  const pal = paletteFor(deck.data);
  $('palette').value = Object.hasOwn(directions, deck.data.palette) ? deck.data.palette : 'vinyl';
  $('emphasis').hidden = $('emphasis').previousElementSibling.hidden = academic();
  $('emphasis').value = deck.data.emphasis === 'last' ? 'last' : 'plain';
  $('chips').replaceChildren(
    ...[pal.ink, pal.shadow, pal.accent, pal.light, pal.paper].map((color) => {
      const swatch = document.createElement('i');
      swatch.style.background = color;
      return swatch;
    }),
  );
}
for (const key of ['palette', 'emphasis'])
  $(key).onchange = () => {
    deck.data[key] = $(key).value;
    designSettings();
    record();
  };
function refresh() {
  designSettings();
  list();
  const c = cue(),
    r = academic();
  $('replay').hidden = r && index === 0;
  $('styles').hidden = r;
  $('talkNav').hidden = !r;
  $('value').parentElement.hidden = r;
  $('layoutRow').hidden = $('citeRow').hidden = !r;
  $('experimentRow').hidden = !r || c.layout !== 'optics';
  $('graphRow').hidden = !r || c.layout !== 'compare';
  $('dataWarning').textContent = '';
  $('trackRow').hidden = !r || c.layout !== 'track';
  $('evidence').hidden = !r || c.layout !== 'rows';
  $('lens').hidden = !r || c.layout !== 'figure';
  $('pictures').hidden = $('visualLabel').hidden = r && c.layout !== 'figure';
  $('front').hidden = r;
  for (const [key, v] of Object.entries({
    layout: 'claim',
    step: 0,
    shot: 0,
    phase: 1,
    series: '',
    focus: 0,
    citation: '',
    zoom: 1,
    focusX: 50,
    focusY: 50,
  }))
    $(key).value = c[key] ?? v;
  $('spot').checked = !!c.spot;
  if (r && c.layout === 'rows')
    for (let j = 0; j < 6; j++) $('cell' + j).value = c.rows?.[Math.floor(j / 2)]?.[j % 2] || '';
  syncSpeaker();
  for (const el of $('styles').children)
    el.className = el.textContent === deck.start ? 'selected' : '';
  $('title').value = deck.data.title;
  $('measureRow').hidden = deck.start !== 'explanatory';
  $('measure').value = deck.data.measure ?? '';
  for (const k of ['headline', 'caption', 'value']) $(k).value = cue()[k];
  $('credits').value = deck.source;
  $('note').value = deck.notes[index];
  $('duration').value = deck.durations[index - 1] ?? '';
  $('duration').disabled = !index;
}
function select(n, animate = false) {
  if (n < 0 || n >= deck.notes.length) return;
  index = n;
  refresh();
  const w = $('preview').contentWindow;
  if (animate && typeof w.go === 'function') w.go(n);
  else redraw();
}
function navigate(e) {
  if (
    e.target.matches?.('input,textarea,select,button') ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    !$('presenter').hidden
  )
    return;
  if (['ArrowRight', 'ArrowLeft', ' '].includes(e.key)) {
    e.preventDefault();
    select(index + (e.key === 'ArrowLeft' ? -1 : 1), !(e.shiftKey && e.key !== ' '));
  }
}
addEventListener('keydown', navigate);
function change() {
  dirty = true;
  statusMessage('Unsaved changes');
}
function record() {
  change();
  list();
  redraw();
}
function insert(duplicate) {
  const c = duplicate
    ? structuredClone(cue())
    : { headline: 'New cue', caption: '', value: 0, layout: 'claim' };
  deck.data.cues.splice(index + 1, 0, c);
  deck.notes.splice(index + 1, 0, duplicate ? deck.notes[index] : '');
  deck.durations.splice(index, 0, 1000);
  change();
  select(index + 1);
  $('headline').select();
}
$('add').onclick = () => insert(false);
$('duplicate').onclick = () => insert(true);
$('remove').onclick = () => {
  if (deck.notes.length === 1) return;
  const old = structuredClone(deck),
    n = index;
  deck.data.cues.splice(n, 1);
  deck.notes.splice(n, 1);
  deck.durations.splice(Math.max(0, n - 1), 1);
  change();
  select(Math.min(n, deck.notes.length - 1));
  const undo = document.createElement('button');
  undo.textContent = 'Undo removal';
  undo.onclick = () => {
    deck = old;
    change();
    select(n);
  };
  $('state').append(undo);
};
function move(delta) {
  const n = index + delta;
  if (n < 0 || n >= deck.notes.length) return;
  for (const a of [deck.data.cues, deck.notes]) [a[n], a[index]] = [a[index], a[n]];
  change();
  select(n);
}
$('up').onclick = () => move(-1);
$('down').onclick = () => move(1);
$('prev').onclick = () => select(index - 1, true);
$('next').onclick = () => select(index + 1, true);
for (const style of sample.modes) {
  const b = document.createElement('button');
  b.textContent = style;
  b.onclick = () => {
    deck.start = style;
    change();
    refresh();
    redraw(true);
  };
  $('styles').append(b);
}
let debounce;
for (let j = 0; j < 3; j++) {
  const label = document.createElement('label');
  label.textContent = 'Row ' + (j + 1);
  label.htmlFor = 'cell' + 2 * j;
  $('pairs').append(label);
  for (let k = 0; k < 2; k++) {
    const f = document.createElement('input');
    f.id = 'cell' + (2 * j + k);
    f.placeholder = k ? 'Evidence' : 'Label';
    f.setAttribute('aria-label', f.placeholder + ' ' + (j + 1));
    f.maxLength = k ? 80 : 42;
    f.oninput = () => {
      cue().rows = Array.from({ length: 3 }, (_, i) => [
        $('cell' + 2 * i).value,
        $('cell' + (2 * i + 1)).value,
      ]).filter((r) => r.some(Boolean));
      change();
      clearTimeout(debounce);
      debounce = setTimeout(redraw, 140);
    };
    $('pairs').append(f);
  }
}
$('series').oninput = () => {
  const data = $('series').value.trim().replaceAll('\t', ',');
  const valid = parseComparison(data);
  $('dataWarning').textContent = valid
    ? ''
    : 'Check the header and values. Keeping the last valid graph.';
  if (!valid) return;
  if (cue().original && cue().original !== data) {
    delete cue().whiskers;
    delete cue().original;
    cue().citation = $('citation').value = '';
    $('dataWarning').textContent = 'New data. Check the claim and add your source.';
  }
  cue().series = data;
  change();
  clearTimeout(debounce);
  debounce = setTimeout(redraw, 180);
};
for (const key of [
  'layout',
  'shot',
  'phase',
  'step',
  'focus',
  'citation',
  'zoom',
  'focusX',
  'focusY',
  'spot',
]) {
  $(key).oninput = () => {
    const v = $(key).value;
    cue()[key] =
      key === 'spot' ? $(key).checked : ['layout', 'citation'].includes(key) ? v : Number(v);
    if (key === 'layout') {
      if (v === 'compare') {
        cue().series ??= 'Score,First,Second,Third\nSample A,80,65,47\nSample B,55,42,60';
        cue().phase ??= 1;
      }
      if (v === 'optics') cue().shot ??= 0;
      if (v === 'track') cue().step ??= 0;
      refresh();
    }
    change();
    clearTimeout(debounce);
    debounce = setTimeout(redraw, 110);
  };
}
let speaker;
function syncSpeaker(n = index) {
  if (!speaker || speaker.closed) return;
  const view = speaker.document,
    here = deck.data.cues[n];
  if (!here) return;
  view.querySelector('small').textContent = 'Cue ' + (n + 1) + ' of ' + deck.notes.length;
  view.querySelector('h1').textContent = here.headline;
  view.querySelector('p').textContent = deck.notes[n];
  view.querySelector('footer').textContent = deck.data.cues[n + 1]
    ? 'Next    ' + deck.data.cues[n + 1].headline
    : 'End of talk';
}
$('outline').onclick = () => {
  speaker = window.open('', 'stillpointPresenter', 'popup,width=720,height=620');
  if (!speaker) {
    statusMessage('Allow popups for speaker view.');
    return;
  }
  speaker.document.title = 'Stillpoint speaker view';
  speaker.document.body.innerHTML =
    '<style>body{background:#201e1c;color:#fff3de;font:24px/1.4 system-ui;padding:32px}small,footer{color:#efbd86}h1{font-size:36px}p{white-space:pre-wrap;min-height:180px}footer{font-size:18px;border-top:1px solid #ffffff45;padding-top:20px}</style><small></small><h1></h1><p></p><footer></footer>';
  syncSpeaker();
};
for (const id of [
  'title',
  'measure',
  'headline',
  'caption',
  'note',
  'value',
  'duration',
  'credits',
]) {
  $(id).oninput = () => {
    const s = $(id).value;
    if (id === 'title') deck.data.title = s;
    else if (id === 'measure') deck.data.measure = s;
    else if (id === 'note') deck.notes[index] = s;
    else if (id === 'duration')
      deck.durations[index - 1] = Math.max(100, Math.min(8000, +s || 100));
    else if (id === 'credits') deck.source = s;
    else cue()[id] = id === 'value' ? Math.max(0, Math.min(100, +s || 0)) : s;
    change();
    list();
    syncSpeaker();
    clearTimeout(debounce);
    debounce = setTimeout(redraw, 160);
  };
}
$('duration').onchange = $('value').onchange = refresh;
function load(o) {
  if (dirty && !confirm('Discard unsaved changes and replace the current presentation?')) return;
  deck = o;
  dirty = false;
  select(0);
  statusMessage('Use the arrows to rehearse each transition.');
}
$('study').onclick = () => load(structuredClone(paper));
$('example').onclick = () => load(structuredClone(sample));
$('new').onclick = () => {
  load({
    data: {
      title: 'Untitled',
      palette: 'vinyl',
      emphasis: 'plain',
      cues: [{ headline: 'New presentation', caption: '', value: 0 }],
    },
    source: '',
    modes: deck.modes,
    start: deck.start,
    durations: [],
    notes: [''],
  });
  $('title').select();
};
$('open').onclick = () => $('upload').click();
const validImage = (s) =>
  typeof s === 'string' && /^data:image\/(png|jpeg|avif|webp);base64,[a-zA-Z0-9+/=]+$/.test(s);
$('upload').onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const o = JSON.parse(await f.text()),
      n = o.data.cues.length;
    if (
      !n ||
      !Array.isArray(o.data.cues) ||
      !Array.isArray(o.notes) ||
      !Array.isArray(o.durations) ||
      o.notes.length !== n ||
      o.durations.length !== n - 1 ||
      typeof o.data.title !== 'string' ||
      typeof o.source !== 'string' ||
      !o.notes.every((t) => typeof t === 'string') ||
      !o.durations.every((t) => Number.isFinite(t) && t >= 100 && t <= 8000) ||
      !o.data.cues.every(
        (c) =>
          typeof c.headline === 'string' &&
          typeof c.caption === 'string' &&
          Number.isFinite(c.value) &&
          c.value >= 0 &&
          c.value <= 100 &&
          ['image', 'foreground'].every((k) => !c[k] || validImage(c[k])),
      )
    )
      throw Error();
    if (o.start === 'research') {
      o.modes = ['research'];
      if (
        o.data.cues.some(
          (c) =>
            (c.layout === 'compare' && !parseComparison(c.series)) ||
            (c.layout === 'track' && (!Number.isInteger(c.step) || c.step < 0 || c.step > 3)) ||
            (c.rows &&
              (!Array.isArray(c.rows) ||
                c.rows.some(
                  (row) =>
                    !Array.isArray(row) ||
                    row.length !== 2 ||
                    row.some((a) => typeof a !== 'string'),
                ))),
        )
      )
        throw Error();
    } else {
      o.modes = sample.modes;
      if (!sample.modes.includes(o.start)) o.start = 'editorial';
    }
    load(o);
  } catch {
    statusMessage('Could not open that file. Choose a Stillpoint Studio project (.json).');
  }
};
$('photo').onclick = () => {
  picking = 'image';
  $('image').click();
};
$('front').onclick = () => {
  picking = 'foreground';
  $('image').click();
};
$('image').onchange = (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  const dest = cue(),
    key = picking,
    reader = new FileReader();
  reader.onload = () => {
    if (!validImage(reader.result)) {
      statusMessage('Choose a PNG, JPEG, AVIF or WebP.');
      return;
    }
    dest[key] = reader.result;
    record();
  };
  reader.readAsDataURL(f);
};
$('clear').onclick = () => {
  delete cue().image;
  delete cue().foreground;
  record();
};
function download(ext, text) {
  const a = document.createElement('a');
  a.download = (deck.data.title || 'Presentation').replace(/[^a-zA-Z0-9 _-]/g, '_') + '.' + ext;
  a.href = URL.createObjectURL(
    new Blob([text], { type: ext === 'json' ? 'application/json' : 'text/html;charset=utf-8' }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
$('save').onclick = () => {
  download('json', JSON.stringify(deck, null, 2));
  dirty = false;
  statusMessage('Project download started.');
};
$('export').onclick = () => {
  download('html', html());
  statusMessage('HTML download started. Use Save project to keep an editable copy.');
};
const presenter = $('presenter'),
  live = presenter.querySelector('iframe');
$('present').onclick = () => {
  presenter.hidden = false;
  live.onload = () => {
    if (presenter.hidden) return;
    const w = live.contentWindow;
    w.focus();
    w.onCue = syncSpeaker;
    syncSpeaker(0);
    w.addEventListener(
      'keydown',
      (e) => {
        if (
          e.key === 'Escape' &&
          !w.document.fullscreenElement &&
          w.document.getElementById('notes').hidden
        ) {
          e.stopImmediatePropagation();
          leave();
        }
      },
      true,
    );
  };
  live.srcdoc = html();
};
function leave() {
  presenter.hidden = true;
  live.removeAttribute('srcdoc');
  $('present').focus();
  syncSpeaker();
}
$('leave').onclick = leave;
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !presenter.hidden) leave();
});
addEventListener('beforeunload', (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = '';
  }
});
$('replay').onclick = () => $('preview').contentWindow.replayEntrance?.();
refresh();
redraw(true);
