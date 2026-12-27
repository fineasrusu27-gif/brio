// El dibujo de cada marco: una línea fina alrededor de la cara. Todo en un cuadro de 100 × 100
import { html, useState } from './lib.js';
import { thingOf } from './themes.js';
/* Los objetos, en un cuadro de 24. El segundo trazo es el detalle de dentro */
const THING = {
  heart: ['M12 21S3 15.500 3 9a5 5 0 019-3 5 5 0 019 3c0 6.500-9 12-9 12z'], star: ['M12 2l3 6.700 7.200.8-5.400 4.900 1.500 7.100L12 17.900 5.700 21.500l1.500-7.100L1.800 9.500 9 8.700z'],
  bean: ['M12 1.500c5 0 8 4.800 8 10.500s-3 10.500-8 10.500S4 17.700 4 12 7 1.500 12 1.500z', 'M13.500 2c-4 5 2 9-1.500 20'], cup: ['M2.500 5.500h15v6a6.500 6.500 0 01-6.500 6.500H9a6.500 6.500 0 01-6.500-6.500zM17.500 7h1a4 4 0 010 8h-2l1-2h1a2 2 0 000-4h-1zM3 20h14v2H3z'],
  leaf: ['M12 1C4.500 8 4.500 16 12 23c7.500-7 7.500-15 0-22z', 'M12 5v18M12 12l3-3M12 12L9 9M12 17l3-3M12 17l-3-3'], flower: ['M12 12c-3-3-3.500-10 0-10s3 7 0 10c1.500-4 8-6.500 9-3s-5 4-9 3c4 .3 8 5.500 5 7.700s-5.500-3.700-5-7.700c.5 4-2 9.900-5 7.700S8 12.300 12 12c-4 1-10 .5-9-3s7.500-1 9 3z'],
  moon: ['M15.500 2.500a10 10 0 106 13.500 8.500 8.500 0 01-6-13.500z'], bolt: ['M14 1L4 14h6.500L9 23l11-14h-6.500z'], crown: ['M3 20h18l1.500-13-5.800 4.500L12 3 7.300 11.500 1.500 7z'], gem: ['M6.500 3.500h11L22.500 10 12 22 1.500 10z', 'M1.500 10h21M8.500 10L12 22l3.500-12L12 3.500z'],
};
export const Thing = ({ k, s = 26 }) => html`<svg class="thing" width=${s} height=${s} viewBox="-1 -1 26 26" aria-hidden="true"><path d=${THING[k][0]} />${THING[k][1] && html`<path class="in" d=${THING[k][1]} />`}</svg>`;
const pos = (r, a) => [50 + r * Math.sin(a * Math.PI / 180), 50 - r * Math.cos(a * Math.PI / 180)].map(v => Math.round(v * 100) / 100);
const arc = (r, a, b) => `M${pos(r, a).join(' ')}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${pos(r, b).join(' ')}`;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches; let seq = 0;
export function FrameArt({ d, big }) {
  const [id] = useState(() => 'fa' + ++seq), t = [1.3, 2.1, 3.4][d.w], r = 50 - t / 2, sz = big ? 9 : 13, R = r - (sz > t ? 1 : 0), gaps = [];
  if (big && d.text) gaps.push([180, d.text.length * 4.4 + 5]); if (d.cut === 'open') gaps.push([d.obj === 'none' ? 45 : 180, 38]);
  const free = a => !gaps.some(([c, h]) => Math.abs((a - c + 540) % 360 - 180) < h), obs = d.obj === 'none' ? [] : Array.from({ length: d.n }, (_, i) => i * 360 / d.n).filter(a => a !== 180 || free(a)); obs.forEach(a => gaps.push([a, sz * .85]));
  /* Los tramos de línea que quedan entre los huecos */
  const g = gaps.map(([c, h]) => [c, h]).sort((a, b) => a[0] - b[0]), line = (q, w) => g.length ? g.map(([c, h], i) => { const n = g[(i + 1) % g.length], a = c + h, b = n[0] - n[1] + (i + 1 === g.length ? 360 : 0); return b > a && html`<path d=${arc(q, a, b)} stroke-width=${w} />`; }) : html`<circle cx="50" cy="50" r=${q} stroke-width=${w} />`, N = (n, f) => Array.from({ length: n }, (_, i) => i * 360 / n).filter(free).map(f);
  return html`<svg class="fart" viewBox="0 0 100 100"><defs><linearGradient id=${id} gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="90" y2="100"><stop class="s1" offset="0" /><stop class="s2" offset=".38" /><stop class="s2" offset=".7" /><stop class="s1" offset="1" />${d.m === 1 && !still && html`<animateTransform attributeName="gradientTransform" type="rotate" from="0 50 50" to="360 50 50" dur="14s" repeatCount="indefinite" />`}</linearGradient></defs>
    <g fill="none" stroke=${`url(#${id})`} stroke-linecap="round">${d.cut === 'dots' ? N([72, 56, 40][d.w], a => { const [x, y] = pos(r, a); return html`<circle cx=${x} cy=${y} r=${t * .42} stroke-width=${t * .5} />`; }) : d.cut === 'ticks' ? N(60, a => html`<path d=${`M${pos(50, a).join(' ')}L${pos(50 - 1.8 - t, a).join(' ')}`} stroke-width=${.5 + t * .18} />`) : line(r, t)}${d.cut === 'double' && line(r - t - 1.7, .6)}</g>
    ${obs.map(a => { const [x, y] = pos(R, a); return html`<g class="ob" transform=${`translate(${x} ${y}) scale(${sz / 24}) translate(-12 -12)`}><path d=${THING[d.obj][0]} />${THING[d.obj][1] && html`<path class="in" d=${THING[d.obj][1]} />`}</g>`; })}
    ${big && d.text && html`<path id=${id + 't'} fill="none" d=${`M${50 - r - 1.4} 50A${r + 1.4} ${r + 1.4} 0 0 0 ${50 + r + 1.4} 50`} /><text><textPath href=${`#${id}t`} startOffset="50%" text-anchor="middle">${d.text}</textPath></text>`}</svg>`;
}
/* El objeto del fondo, solo a línea: uno grande o tres pequeños en fila */
export const CoverThing = ({ c }) => { const o = thingOf(c); return o && html`<div class=${o.n === 2 ? 'cobj row3' : 'cobj'}>${Array.from({ length: o.n === 2 ? 3 : 1 }, () => html`<${Thing} k=${o.k} s=${o.n === 2 ? 26 : 120} />`)}</div>`; };
