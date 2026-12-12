import { readFileSync, writeFileSync } from 'node:fs';
const source = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const svg = source('research/character.svg');
const story = {
  data: { title: 'The empty wall' },
  source: 'Original Stillpoint illustration study',
  modes: ['gallery'],
  start: 'gallery',
  entranceMs: 0,
  notes: [
    'Where did the missing frame go?',
    'Look at the painting. Only the camera moves.',
    'The bevel catches the light.',
    'The character glances back. The hand stays attached to the frame.',
  ],
  durations: [1500, 780, 810],
};
const code = `const story=${JSON.stringify(story)};
${source('assets/motion.js')}
register('gallery',root=>{
 root.innerHTML=${JSON.stringify(svg)};
 const find=id=>root.querySelector('#'+id);
 const camera=find('camera'), head=find('head'),bevel=find('bevel');
 const under=document.createElementNS('http://www.w3.org/2000/svg','rect');
 for(const [name,value] of Object.entries({x:0,y:0,width:1600,height:900,fill:'#0b090e'}))under.setAttribute(name,value);
 camera.insertBefore(under,find('figure'));
 return p=>{
  const push=smooth(p),lit=smooth(p-1),turn=smooth(p-2);
  camera.setAttribute('transform','translate('+(-490*push)+' '+(-208*push)+') scale('+(1+.49*push)+')');
  under.setAttribute('opacity',.35*lit);
  bevel.setAttribute('opacity',.18+.82*lit);
  head.setAttribute('transform','translate(-9 -275) rotate('+(-9*turn)+')');
 }
});
${source('assets/player.js')}`;
writeFileSync(
  new URL('../research/Illustration.html', import.meta.url),
  source('assets/player.html').replace('/* bundle */', () => code),
);
