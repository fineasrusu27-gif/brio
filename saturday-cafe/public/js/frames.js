// El dibujo de cada marco, sobre un aro de metal. Todo en un cuadro de 100 × 100 con la cara en medio
import { html, useState } from './lib.js';
import { thingOf } from './themes.js';
const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n, i)), g = (a, x) => html`<g transform=${`rotate(${a} 50 50)`}>${x}</g>`;
const heart = 'M50 10.500C46 7.5 45.2 5.6 46.3 4.2 47.5 2.8 49.4 3.3 50 4.8 50.6 3.3 52.5 2.8 53.7 4.2 54.8 5.6 54 7.5 50 10.500Z';
const ART = {
  hearts: () => ring(14, a => g(a, html`<path d=${heart} />`)),
  duo: () => html`<circle class="a" cx="50" cy="50" r="48.300" /><circle class="b" cx="50" cy="50" r="43.300" /><path class="h" transform="translate(0 -1.500) translate(50 7) scale(1.700) translate(-50 -7)" d=${heart} />`,
  china: () => html`<circle cx="50" cy="50" r="49" /><circle cx="50" cy="50" r="44" />`,
  ink: () => html`<circle cx="50" cy="50" r="49" />`,
  gauge: () => html`${ring(40, (a, i) => a > 135 && a < 225 ? '' : g(a, html`<path class=${a > 70 && a <= 135 ? 'hot' : ''} d=${`M50 2V${i % 5 ? 5.5 : 8.5}`} />`))}<path class="hand" d="M48.6 10L50 1 51.4 10Z" />`,
};
/* Los objetos, en un cuadro de 24. El segundo trazo es el detalle de dentro */
const THING = {
  heart: ['M12 21S3 15.500 3 9a5 5 0 019-3 5 5 0 019 3c0 6.500-9 12-9 12z'], star: ['M12 2l3 6.700 7.200.8-5.400 4.900 1.500 7.100L12 17.900 5.700 21.500l1.500-7.100L1.800 9.500 9 8.700z'],
  bean: ['M12 1.500c5 0 8 4.800 8 10.500s-3 10.500-8 10.500S4 17.700 4 12 7 1.500 12 1.500z', 'M13.500 2c-4 5 2 9-1.500 20'], cup: ['M2.500 5.500h15v6a6.500 6.500 0 01-6.500 6.500H9a6.500 6.500 0 01-6.500-6.500zM17.500 7h1a4 4 0 010 8h-2l1-2h1a2 2 0 000-4h-1zM3 20h14v2H3z'],
  leaf: ['M12 1C4.500 8 4.500 16 12 23c7.500-7 7.500-15 0-22z', 'M12 5v18M12 12l3-3M12 12L9 9M12 17l3-3M12 17l-3-3'], flower: ['M12 12c-3-3-3.500-10 0-10s3 7 0 10c1.500-4 8-6.500 9-3s-5 4-9 3c4 .3 8 5.500 5 7.700s-5.500-3.700-5-7.700c.5 4-2 9.900-5 7.700S8 12.300 12 12c-4 1-10 .5-9-3s7.500-1 9 3z'],
  moon: ['M15.500 2.500a10 10 0 106 13.500 8.500 8.500 0 01-6-13.500z'], bolt: ['M14 1L4 14h6.500L9 23l11-14h-6.500z'], crown: ['M3 20h18l1.500-13-5.800 4.500L12 3 7.300 11.500 1.500 7z'], gem: ['M6.500 3.500h11L22.500 10 12 22 1.500 10z', 'M1.500 10h21M8.500 10L12 22l3.500-12L12 3.500z'],
};
const Bit = ({ k, x, y, s, r = 0 }) => html`<g transform=${`translate(${x} ${y}) rotate(${r}) scale(${s / 24}) translate(-12 -12)`}><path d=${THING[k][0]} />${THING[k][1] && html`<path class="in" d=${THING[k][1]} />`}</g>`;
export const Thing = ({ k, s = 26 }) => html`<svg class="thing" width=${s} height=${s} viewBox="-1 -1 26 26" aria-hidden="true"><path d=${THING[k][0]} />${THING[k][1] && html`<path class="in" d=${THING[k][1]} />`}</svg>`;
const pos = (r, a) => [50 + r * Math.sin(a * Math.PI / 180), 50 - r * Math.cos(a * Math.PI / 180)].map(v => Math.round(v * 100) / 100);
/* El aro a medida. El metal es del CSS; aquí van el dibujo, los objetos y el grabado. El segundo material viste el filo de dentro, los objetos y el grabado */
let seq = 0;
function Made({ d, big }) {
  const [id] = useState(() => 'gr' + ++seq), inn = [44, 41.5, 37.5][d.w], th = 50 - inn, mid = (50 + inn) / 2, N = k => Math.round(2 * Math.PI * mid / (th * k));
  const cut = {
    plain: () => html`<circle class="ln" cx="50" cy="50" r=${inn + .5} /><circle class="ln" cx="50" cy="50" r="49.700" />`,
    double: () => html`<circle class="gap" cx="50" cy="50" r=${mid} stroke-width=${th * .32} />`,
    rope: () => ring(d.w === 2 ? 30 : 40, a => g(a, html`<path class="sh" d=${`M${50 - th * .42} ${50 - inn}Q50 ${50 - mid} ${50 + th * .42} .200`} /><path class="hi" d=${`M${50 - th * .2} ${50 - inn - .6}Q${50 + th * .2} ${50 - mid} ${50 + th * .62} .800`} />`)),
    beads: () => ring(N(1), a => { const [x, y] = pos(mid, a); return html`<circle class="bd" cx=${x} cy=${y} r=${th * .47} /><circle class="bh" cx=${x - th * .13} cy=${y - th * .15} r=${th * .16} />`; }),
    pave: () => ring(N(.9), (a, i) => { const [x, y] = pos(mid, a), r = th * .37; return html`<circle class="gd" cx=${x} cy=${y} r=${r} /><path class="gf" style=${`--d:${i % 7}`} d=${`M${x} ${y - r}L${x + r * .5} ${y}L${x} ${y + r}L${x - r * .5} ${y}Z`} />`; }),
    coin: () => html`${ring(90, a => g(a, html`<path class="sh" d=${`M50 .400V${th * .42}`} />`))}<circle class="ln" cx="50" cy="50" r=${50 - th * .5} /><circle class="ln" cx="50" cy="50" r=${inn + .6} />`,
    laurel: () => html`<circle class="st" cx="50" cy="50" r=${mid - .5} />${ring(13, (_, i) => [1, -1].map(q => { const a = 180 - 11 - i * 12.2; return [1, -1].map(o => { const [x, y] = pos(mid + o * th * .2, q * a); return html`<path class="lf" transform=${`translate(${x} ${y}) rotate(${q * a + q * (o > 0 ? -62 : -118)})`} d=${`M0 ${th * .58}C${th * .32} ${th * .1} ${th * .24} ${-th * .4} 0 ${-th * .62}C${-th * .24} ${-th * .4} ${-th * .32} ${th * .1} 0 ${th * .58}Z`} />`; }); }))}`,
  }[d.cut], sz = Math.max(d.n > 2 ? 9 : 14, th * (d.n > 4 ? 1 : 1.25)), text = big && d.text, span = text ? Math.min(168, d.text.length * 9.5 + 14) : 0, A = a => pos(mid, a).join(' ');
  return html`<svg class="fart made" viewBox="0 0 100 100">${cut()}<g class=${d.two ? 'mt-' + d.two : ''}>${d.two && html`<circle class="rim" cx="50" cy="50" r=${inn - .4} />${d.cut === 'double' && html`<circle class="rim" cx="50" cy="50" r=${mid} stroke-width=${th * .3} />`}`}${d.obj !== 'none' && ring(d.n, (_, i) => { const a = i * 360 / d.n; if (Math.abs(a - 180) < span / 2 + 10 && text) return ''; const [x, y] = pos(mid, a); return html`<circle class="pl" cx=${x} cy=${y} r=${sz * .68} /><g class="ob"><${Bit} k=${d.obj} x=${x} y=${y} s=${sz} /></g>`; })}
    ${text && html`<path class="p1" d=${`M${A(180 + span / 2)}A${mid} ${mid} 0 0 0 ${A(180 - span / 2)}`} /><path class="p2" d=${`M${A(180 + span / 2)}A${mid} ${mid} 0 0 0 ${A(180 - span / 2)}`} /><path id=${id} fill="none" d=${`M${50 - mid - 2.7} 50A${mid + 2.7} ${mid + 2.7} 0 0 0 ${50 + mid + 2.7} 50`} /><text translate="no"><textPath href=${'#' + id} startOffset="50%" text-anchor="middle">${d.text}</textPath></text>`}</g></svg>`;
}
export const FrameArt = ({ d, big }) => d.set ? ART[d.set] ? html`<svg class=${'fart ' + d.set} viewBox="0 0 100 100">${ART[d.set]()}</svg>` : null : html`<${Made} d=${d} big=${big} />`;
/* El objeto del fondo, solo a línea: uno grande o tres pequeños en fila */
export const CoverThing = ({ c }) => { const o = thingOf(c); return o && html`<div class=${o.n === 2 ? 'cobj row3' : 'cobj'}>${Array.from({ length: o.n === 2 ? 3 : 1 }, () => html`<${Thing} k=${o.k} s=${o.n === 2 ? 26 : 120} />`)}</div>`; };
