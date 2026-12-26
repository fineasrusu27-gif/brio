// Dibujos de línea de cada método, generados con trazos finos
import { html } from './lib.js';
const P = d => html`<path d=${d} />`, r = n => Math.round(n * 10) / 10;
/* Cono plisado: une una boca ondulada con una base estrecha */
function pleats({ top, bot, y0, y1, n, amp, ry }) {
  let rim = '', back = '', lines = '';
  for (let i = 0; i <= n * 2; i++) { const a = Math.PI * i / (n * 2), k = i % 2 ? 1 : 0, x = 100 - Math.cos(a) * (top - k * amp * .35), y = y0 + Math.sin(a) * ry + k * amp; rim += (i ? 'L' : 'M') + r(x) + ' ' + r(y);
    const yb = y0 - Math.sin(a) * ry * .75 + k * amp * .7; back += (i ? 'L' : 'M') + r(x) + ' ' + r(yb);
    const bx = 100 - Math.cos(a) * bot, by = y1 + Math.sin(a) * ry * .25, f = k ? .62 : 1; lines += `M${r(x)} ${r(y)}L${r(x + (bx - x) * f)} ${r(y + (by - y) * f)}`; }
  return html`${P(back)}${P(rim)}${P(lines)}${P(`M${100 - bot} ${y1}Q100 ${y1 + ry * .5} ${100 + bot} ${y1}`)}`;
}
/* Lo que se mueve en Inicio: las gotas que caen y el vapor que sube */
const live = (drops, steam, y) => html`${drops.map((d, i) => html`<path class="drip" d=${d} style=${`--i:${i}`} />`)}${steam.map((x, i) => html`<path class="steam" d=${`M${x} ${y}q-7 -8 0 -16t0 -16`} style=${`--i:${i}`} />`)}`;
const spiral = () => [0, 1, 2, 3, 4].map(i => P(`M${46 + i * 25} ${66 + (i === 0 || i === 4 ? -6 : 2)}Q${72 + i * 13} ${104} ${92 + i * 4} 136`));
const A = {
  v60: () => html`<ellipse cx="100" cy="52" rx="70" ry="15" />${P('M30 52L88 142M170 52L112 142')}<ellipse cx="100" cy="52" rx="62" ry="11.5" />${spiral()}${P('M88 142Q100 147 112 142')}${P('M56 146Q100 166 144 146Q142 138 116 136M56 146Q58 138 84 136')}${live(['M100 158V190'], [66, 100, 134], 40)}${P('M166 62Q190 64 184 86Q178 104 148 92')}`,
  origami: () => pleats({ top: 74, bot: 20, y0: 48, y1: 156, n: 10, amp: 9, ry: 13 }),
  orea: () => html`<ellipse cx="100" cy="66" rx="66" ry="13" /><ellipse cx="100" cy="66" rx="58" ry="10" />${P('M34 66L58 138Q100 152 142 138L166 66')}${[0, 1, 2, 3, 4, 5, 6].map(i => P(`M${52 + i * 16} ${76 + (3 - Math.abs(i - 3)) * 1}L${70 + i * 10} 132`))}${P('M52 140Q100 162 148 140')}`,
  chemex: () => html`<ellipse cx="100" cy="28" rx="46" ry="9" />${P('M54 28L88 88M146 28L112 88M88 112Q44 140 40 168Q40 184 60 184H140Q160 184 160 168Q156 140 112 112')}${P('M84 84Q100 90 116 84L118 116Q100 122 82 116ZM100 88V119')}${P('M100 100Q108 104 104 112M100 100Q92 104 96 112')}${P('M47 154Q100 164 153 154')}`,
  kalita: () => html`<ellipse cx="100" cy="58" rx="66" ry="14" />${pleats({ top: 60, bot: 36, y0: 58, y1: 134, n: 9, amp: 6, ry: 10 })}${P('M34 58L62 138Q100 150 138 138L166 58')}${P('M50 142Q100 164 150 142')}${P('M162 72Q186 76 178 98Q170 112 150 104')}`,
  aeropress: () => html`<ellipse cx="100" cy="20" rx="34" ry="6" />${P('M66 20V28Q100 40 134 28V20')}${P('M76 33V74M124 33V74')}<ellipse cx="100" cy="74" rx="40" ry="7" />${P('M60 74V82Q100 94 140 82V74M70 87V154M130 87V154')}${P('M76 90V118Q100 126 124 118V90')}${P('M58 154Q100 168 142 154V162Q100 178 58 162ZM66 166V176Q100 188 134 176V166')}${[104, 120, 136].map(y => P(`M70 ${y}H80`))}`,
  french: () => html`<circle cx="96" cy="18" r="6" />${P('M96 24V42')}${P('M54 50Q54 40 96 40T138 50Z')}${P('M54 50V170Q54 178 62 178H130Q138 178 138 170V50')}${P('M96 50V112M58 112H134M58 118H134M62 124Q96 132 130 124')}${P('M138 66H160Q172 66 172 78V132Q172 144 160 144H138')}${P('M48 90H144M48 154H144')}`,
  espresso: () => html`<ellipse cx="72" cy="72" rx="50" ry="13" /><ellipse cx="72" cy="72" rx="43" ry="10" />${P('M22 72V92Q26 112 72 114T122 92V72')}${P('M120 80L134 82L186 104Q194 109 190 115Q187 120 178 117L128 98')}${P('M134 82Q130 90 131 99')}${P('M62 113V124L52 134V140M82 113V124L92 134V140')}${P('M52 148V160M92 148V160')}${live(['M52 144V190', 'M92 144V190'], [48, 72, 96], 54)}`,
  custom: () => html`${P('M40 50H160L116 130V168H84V130Z')}${P('M40 50Q100 66 160 50M62 90Q100 102 138 90')}`,
};
export const Art = ({ m, s = 150 }) => html`<svg class="art" viewBox="10 0 184 192" width=${s} height=${s} aria-hidden="true">${(A[m?.id] || (m?.kind === 'press' ? A.aeropress : m?.kind === 'immersion' ? A.french : A.custom))()}</svg>`;
/* Portada de un café sin foto: anillos únicos que salen de su nombre, como la marca de una taza */
export function Stain({ seed = '' }) {
  let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822519) + 1 | 0; return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
  const cx = 26 + rnd() * 48, cy = 26 + rnd() * 48, w = [2, 3, 5].map(k => [k, (rnd() * .16 + .05) / Math.sqrt(k), rnd() * 6.3]), n = 9 + Math.floor(rnd() * 6), full = Math.floor(rnd() * 3) + 1;
  const ring = i => { const R = 5 + i * 88 / n, p = Array.from({ length: 28 }, (_, j) => { const a = j / 28 * 2 * Math.PI, q = R * (1 + w.reduce((s, [k, z, o]) => s + z * Math.sin(k * a + o + i * .16), 0)); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; }), mid = (a, b) => `${r((a[0] + b[0]) / 2)} ${r((a[1] + b[1]) / 2)}`; return `M${mid(p.at(-1), p[0])}` + p.map((v, j) => `Q${r(v[0])} ${r(v[1])} ${mid(v, p[(j + 1) % 28])}`).join('') + 'Z'; };
  return html`<svg class="stain" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({ length: n }, (_, i) => html`<path d=${ring(i)} class=${i === full ? 'full' : ''} stroke-width=${r(.7 + (i % 3) * .75)} opacity=${r(1 - i / n * .72)} />`)}</svg>`;
}
