// El dibujo de cada marco, encima del aro. Todo en un cuadro de 100 × 100 con la cara en medio
import { html } from './lib.js';
const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n, i)), g = (a, x) => html`<g transform=${`rotate(${a} 50 50)`}>${x}</g>`;
const heart = 'M50 10.500C46 7.5 45.2 5.6 46.3 4.2 47.5 2.8 49.4 3.3 50 4.8 50.6 3.3 52.5 2.8 53.7 4.2 54.8 5.6 54 7.5 50 10.500Z';
const ART = {
  hearts: () => ring(14, a => g(a, html`<path d=${heart} />`)),
  duo: () => html`<circle class="a" cx="50" cy="50" r="48.300" /><circle class="b" cx="50" cy="50" r="43.300" /><path class="h" transform="translate(0 -1.500) translate(50 7) scale(1.700) translate(-50 -7)" d=${heart} />`,
  china: () => html`<circle cx="50" cy="50" r="49" /><circle cx="50" cy="50" r="44" />`,
  ink: () => html`<circle cx="50" cy="50" r="49" />`,
  gauge: () => html`${ring(40, (a, i) => a > 135 && a < 225 ? '' : g(a, html`<path class=${a > 70 && a <= 135 ? 'hot' : ''} d=${`M50 2V${i % 5 ? 5.5 : 8.5}`} />`))}<path class="hand" d="M48.6 10L50 1 51.4 10Z" />`,
};
export const FrameArt = ({ k }) => ART[k] ? html`<svg class=${'fart ' + k} viewBox="0 0 100 100">${ART[k]()}</svg>` : null;
/* Una hoja de latte art vista desde arriba */
export const Rosetta = () => html`<svg class="rosetta" viewBox="0 0 100 100">${[0, 1, 2, 3, 4, 5].map(i => { const w = 30 - i * 3.6, y = 72 - i * 9; return html`<path d=${`M50 ${y + 7}C${50 - w * .5} ${y + 6} ${50 - w} ${y - 2} ${50 - w * .9} ${y - 9}C${50 - w * .6} ${y - 3} ${50 - w * .3} ${y} 50 ${y}C${50 + w * .3} ${y} ${50 + w * .6} ${y - 3} ${50 + w * .9} ${y - 9}C${50 + w} ${y - 2} ${50 + w * .5} ${y + 6} 50 ${y + 7}Z`} />`; })}<path d="M50 22C42 15 43 8 47 9 49 9.5 50 12 50 12 50 12 51 9.5 53 9 57 8 58 15 50 22Z" /><path d="M49.2 20H50.800L50.5 88H49.500Z" /></svg>`;
