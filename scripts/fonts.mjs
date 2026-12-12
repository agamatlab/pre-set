// Ship the same font files and license text in the editor and offline exports.
import { readFileSync } from 'node:fs';
const read = (name) => readFileSync(new URL('../assets/fonts/' + name, import.meta.url));
export function fontCSS(display = true) {
  const faces = [['dm-sans', 'standard', 'normal', 'DM Sans']];
  if (display)
    faces.push(
      ['fraunces', 'full', 'normal', 'Fraunces'],
      ['fraunces', 'full', 'italic', 'Fraunces'],
    );
  const licenses = [...new Set(faces.map(([id]) => id))]
    .map((id) => '/* ' + read(id + '-LICENSE.txt').toString() + ' */')
    .join('\n');
  return (
    licenses +
    faces
      .flatMap(([id, axis, style, name]) =>
        ['latin', 'latin-ext'].map((set) => {
          const url = read([id, set, axis, style].join('-') + '.woff2').toString('base64');
          const range =
            set === 'latin-ext'
              ? 'unicode-range:U+0100-02BA,U+02BD-02FF,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2C60-2C7F,U+A720-A7FF;'
              : '';
          return `@font-face{font-family:"${name}";font-style:${style};font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${url}) format("woff2");${range}}`;
        }),
      )
      .join('\n')
  );
}
