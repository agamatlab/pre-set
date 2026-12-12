// Color roles are locked per talk. Ink and paper double as text on the opposite surface.
const directions = {
  retina: {
    ink: '#171529',
    paper: '#fff2d8',
    accent: '#ff593b',
    deep: '#a92d24',
    light: '#ffc259',
    shadow: '#393055',
  },
  vinyl: {
    ink: '#181311',
    paper: '#fff2d9',
    accent: '#f25530',
    deep: '#a02d18',
    light: '#ffb76c',
    shadow: '#39211d',
  },
  nocturne: {
    ink: '#171423',
    paper: '#fff5ec',
    accent: '#cb83fa',
    deep: '#6b3188',
    light: '#e1bbff',
    shadow: '#382751',
  },
  print: {
    ink: '#171717',
    paper: '#f8f6f1',
    accent: '#b4ada4',
    deep: '#48413d',
    light: '#ede7db',
    shadow: '#373737',
  },
};
const paletteFor = (d) => directions[Object.hasOwn(directions, d.palette) ? d.palette : 'vinyl'];

// A shared parser keeps the editor and exported charts on the same scale.
function parseComparison(input) {
  if (typeof input !== 'string') return null;
  const [names, ...rows] = input
    .trim()
    .split(/\r?\n/)
    .map((r) => r.split(',').map((s) => s.trim()));
  if (!rows.length || rows.length > 8 || names.length !== 4 || names.some((n) => !n)) return null;
  if (
    rows.some(
      (r) => r.length !== 4 || !r[0] || r.slice(1).some((s) => !s || !(+s >= 0 && +s <= 1e9)),
    )
  )
    return null;
  return { names, rows: rows.map(([label, ...v]) => [label, ...v.map(Number)]) };
}
