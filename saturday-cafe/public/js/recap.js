// Mi mes en café: una imagen vertical con el resumen del mes, para guardar o mandar
import { html, useState, useEffect, sheet, toast, today, tr, loc, Icon } from './lib.js';
import { list, brews, get } from './store.js';
import { byDay } from './days.js';
import { streak } from './streak.js';
import { method, coffeeTitle } from './shared.js';
import { BOX, SHAPE } from './logo.js';
const top = a => { const m = {}; a.filter(Boolean).forEach(x => m[x] = (m[x] || 0) + 1); return Object.entries(m).sort((x, y) => y[1] - x[1])[0]?.[0]; };
export function monthOf(ym) {
  const D = byDay(ym), on = d => today(new Date(d)).startsWith(ym), B = brews().filter(b => on(b.at)), T = list('tasting').filter(t => t.date?.startsWith(ym)), land = b => b.country || get('coffee', b.coffeeId)?.country;
  const best = [...B.filter(b => b.rating).map(b => [b.rating, coffeeTitle(get('coffee', b.coffeeId)) || b.coffeeName]), ...T.filter(t => t.rating).map(t => [t.rating, t.name])].filter(x => x[1]).sort((a, b) => b[0] - a[0])[0];
  return { D, cups: Object.values(D).reduce((a, d) => a + d.n, 0), days: Object.values(D).filter(d => d.n).length, origin: top([...B.map(land), ...T.map(t => t.country)]), way: top(B.map(b => method(b.method).name)), best: best?.[1], run: streak().n };
}
const W = 1080, H = 1620, F = '"Helvetica Neue",Inter,Arial,sans-serif';
export function paint(ym) {
  const M = monthOf(ym), c = document.createElement('canvas'), g = c.getContext('2d'), [y, m] = ym.split('-').map(Number), first = new Date(y, m - 1, 1), len = new Date(y, m, 0).getDate(), gap = (first.getDay() + 6) % 7; c.width = W; c.height = H;
  const text = (s, x, yy, size, w = 600, col = '#fff', max = W - 160, ls = -.045) => { g.font = `${w} ${size}px ${F}`; if ('letterSpacing' in g) g.letterSpacing = size * ls + 'px'; g.fillStyle = col; let t = s; while (g.measureText(t).width > max && t.length > 3) t = t.slice(0, -2).trimEnd() + '…'; g.fillText(t, x, yy); return g.measureText(t).width; };
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const l = g.createRadialGradient(W, 0, 0, W, 0, 900); l.addColorStop(0, '#4a4a4a'); l.addColorStop(1, '#0000'); g.fillStyle = l; g.fillRect(0, 0, W, H);
  g.save(); g.translate(80, 84); const k = 92 / +BOX.split(' ')[2]; g.scale(k, k); g.fillStyle = '#fff'; g.fill(new Path2D(SHAPE), 'evenodd'); g.restore(); g.textAlign = 'right'; text('SATURDAY CAFE', W - 80, 146, 36, 700); g.textAlign = 'left';
  const name = first.toLocaleDateString(loc, { month: 'long' }); text(name[0].toUpperCase() + name.slice(1), 80, 330, 76, 600, '#a6a6a6'); const w = text(String(M.cups), 70, 620, 330, 700, '#fff', 700, -.06); text(tr(M.cups === 1 ? 'café' : 'cafés'), 96 + w, 620, 76, 600);
  const cell = (W - 160) / 7, R = 40; for (let i = 0; i < len; i++) { const n = M.D[`${ym}-${String(i + 1).padStart(2, '0')}`]?.n || 0, p = i + gap, x = 80 + cell * (p % 7) + R, yy = 740 + Math.floor(p / 7) * 92; g.beginPath(); g.arc(x, yy, n ? n > 1 ? R : 28 : 9, 0, 7); g.fillStyle = n ? '#fff' : '#3a3a3a'; g.fill(); }
  const rows = [['Origen', M.origin && tr(M.origin)], ['Método', M.way && tr(M.way)], ['El mejor', M.best]].filter(x => x[1]); rows.forEach(([a, b], i) => { const yy = H - 76 - (rows.length - 1 - i) * 92; g.fillStyle = '#333'; g.fillRect(80, yy - 62, W - 160, 2); text(tr(a), 80, yy, 38, 400, '#a6a6a6'); text(b, 330, yy, 46, 600, '#fff', W - 410); }); return c;
}
function Recap({ ym }) {
  const [u, set] = useState(null); useEffect(() => { document.fonts?.ready.then(() => { const c = paint(ym); c.toBlob(b => set({ b, src: c.toDataURL('image/png') }), 'image/png'); }); }, []);
  const send = async () => {
    const f = new File([u.b], `saturday-${ym}.png`, { type: 'image/png' }); if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = u.src; a.download = f.name; a.click(); toast('Imagen guardada');
  };
  return html`${u ? html`<img class="recap" src=${u.src} alt="Resumen de tu mes en café" />` : html`<div class="ghost recap" />`}<div class="stack gap"><button class="btn" disabled=${!u} onClick=${send}><${Icon} n="share" s=${18} />COMPARTIR</button></div>`;
}
export const openRecap = ym => sheet('Mi mes en café', () => html`<${Recap} ym=${ym} />`);
