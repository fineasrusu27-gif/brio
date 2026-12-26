// El dibujo de cada marco, encima del aro. Todo en un cuadro de 100 × 100 con la cara en medio
import { html } from './lib.js';
const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n, i)), g = (a, x) => html`<g transform=${`rotate(${a} 50 50)`}>${x}</g>`;
const heart = 'M50 10.500C46 7.5 45.2 5.6 46.3 4.2 47.5 2.8 49.4 3.3 50 4.8 50.6 3.3 52.5 2.8 53.7 4.2 54.8 5.6 54 7.5 50 10.500Z';
const ART = {
  beans: () => ring(20, a => html`<g transform=${`rotate(${a} 50 50) translate(50 6.5) rotate(58)`}><ellipse rx="6.6" ry="4.3" /><path d="M-6 0Q-2-1.8 0 0T6 0" /></g>`),
  hearts: () => ring(14, a => g(a, html`<path d=${heart} />`)),
  film: () => ring(26, a => g(a, html`<rect x="47.8" y="3" width="4.4" height="5" rx="1.2" />`)),
  rec: () => html`${[45, 135, 225, 315].map(a => g(a, html`<path d="M41 2.500H59" />`))}<circle class="dot1" cx="84" cy="16" r="6.5" />`,
  lens: () => html`${ring(48, (a, i) => g(a, html`<path d=${`M50 1.800V${i % 4 ? 4.2 : 6.5}`} />`))}<circle cx="50" cy="50" r="41.5" />`,
  flash: () => ring(9, a => g(a, html`<path d="M50 0L72 9 50 13Z" />`)),
  vinyl: () => [48.5, 46.5, 44.5, 42.5].map(r => html`<circle cx="50" cy="50" r=${r} />`),
  beat: () => ring(40, (a, i) => g(a, html`<rect x="48.6" y=${1 + (i * 7 % 5) * 1.5} width="2.8" height=${11 - (i * 7 % 5) * 1.5} rx="1.4" style=${`--i:${i * 7 % 11}`} />`)),
  gauge: () => html`${ring(40, (a, i) => a > 135 && a < 225 ? '' : g(a, html`<path class=${a > 70 && a <= 135 ? 'hot' : ''} d=${`M50 2V${i % 5 ? 5.5 : 8.5}`} />`))}<path class="hand" d="M48.6 10L50 1 51.4 10Z" />`,
  halo: () => html`<circle class="gap" cx="50" cy="50" r="43.3" /><circle class="lip" cx="50" cy="50" r="45.3" />`,
  crown: () => html`<path class="crown" d="M31 8L28-11 40-3 50-16 60-3 72-11 69 8Q50 1 31 8Z" /><circle class="gem" cx="50" cy="-3" r="2.6" />`,
};
export const FrameArt = ({ k }) => ART[k] ? html`<svg class=${'fart ' + k} viewBox="0 0 100 100">${ART[k]()}</svg>` : null;
/* Una hoja de latte art vista desde arriba */
export const Rosetta = () => html`<svg class="rosetta" viewBox="0 0 100 100">${[0, 1, 2, 3, 4, 5].map(i => { const w = 30 - i * 3.6, y = 72 - i * 9; return html`<path d=${`M50 ${y + 7}C${50 - w * .5} ${y + 6} ${50 - w} ${y - 2} ${50 - w * .9} ${y - 9}C${50 - w * .6} ${y - 3} ${50 - w * .3} ${y} 50 ${y}C${50 + w * .3} ${y} ${50 + w * .6} ${y - 3} ${50 + w * .9} ${y - 9}C${50 + w} ${y - 2} ${50 + w * .5} ${y + 6} 50 ${y + 7}Z`} />`; })}<path d="M50 22C42 15 43 8 47 9 49 9.5 50 12 50 12 50 12 51 9.5 53 9 57 8 58 15 50 22Z" /><path d="M49.2 20H50.800L50.5 88H49.500Z" /></svg>`;
