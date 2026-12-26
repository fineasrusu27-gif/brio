// Una receta como imagen vertical: logo, café, números, pasos y quién la hizo
import { html, useState, useEffect, sheet, toast, tr, dec, mmss, Icon } from './lib.js';
import { circle } from './social.js';
import { myName } from './face.js';
import { method, coffeeTitle, coffeeOf, recipeName, way, ratioText, grindOf } from './shared.js';
import { grinder, ls } from './store.js';
import { premium, openPremium } from './premium.js';
import { BOX, SHAPE } from './logo.js';
import { LEMA } from './lema.js';
const W = 1080, H = 1620, F = '"Helvetica Neue",Inter,Arial,sans-serif', M = 84;
export function poster(r, light) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), ink = light ? '#0c0c0c' : '#fff', mid = light ? '#6b6b6b' : '#a3a3a3', line = light ? '#d9d9d6' : '#2f2f2f', esp = r.type === 'espresso'; c.width = W; c.height = H;
  const font = (size, w, ls) => { g.font = `${w} ${size}px ${F}`; if ('letterSpacing' in g) g.letterSpacing = size * ls + 'px'; };
  const text = (s, x, y, size, w = 600, col = ink, max = W - 2 * M, ls = -.045) => { font(size, w, ls); g.fillStyle = col; let t = String(s); while (g.measureText(t).width > max && t.length > 3) t = t.slice(0, -2).trimEnd() + '…'; g.fillText(t, x, y); return g.measureText(t).width; };
  const wrap = (s, size, w, max, n) => { font(size, w, -.05); const L = ['']; for (const p of String(s).split(' ')) { const t = (L.at(-1) + ' ' + p).trim(); if (g.measureText(t).width <= max || !L.at(-1)) L[L.length - 1] = t; else L.push(p); } if (L.length > n) { L.length = n; L[n - 1] += '…'; } return L; };
  g.fillStyle = light ? '#f4f4f1' : '#000'; g.fillRect(0, 0, W, H); const l = g.createRadialGradient(W, 0, 0, W, 0, 1000); l.addColorStop(0, light ? '#fff' : '#474747'); l.addColorStop(1, light ? '#fff0' : '#0000'); g.fillStyle = l; g.fillRect(0, 0, W, H);
  g.save(); g.translate(M, 80); const k = 104 / +BOX.split(' ')[2]; g.scale(k, k); g.fillStyle = ink; g.fill(new Path2D(SHAPE), 'evenodd'); g.restore(); g.textAlign = 'right'; text('SATURDAY CAFE', W - M, 148, 38, 700); g.textAlign = 'left';
  const name = recipeName(r), cof = coffeeTitle(coffeeOf(r)), sub = [name !== tr(way(r)) && name !== way(r) && tr(way(r)), r.title && cof, coffeeOf(r)?.roaster].filter(Boolean).join(' · '), T = wrap(name.replaceAll(' | ', ' | '), 100, 700, W - 2 * M, 3); let y = 370; T.forEach(t => { text(t, M, y, 100, 700, ink, W - 2 * M, -.05); y += 104; }); if (sub) { text(sub, M, y - 18, 42, 400, mid); y += 48; }
  y += 40; const N = [[dec(r.dose), 'g', 'café'], [dec(esp ? r.yield : r.water), 'g', esp ? 'en taza' : 'agua'], [ratioText(r), '', 'ratio']], N2 = [r.temp && [dec(r.temp), '°C', 'temperatura'], [mmss(r.time), '', 'tiempo'], esp && r.pressure && [dec(r.pressure), 'bar', 'presión']].filter(Boolean);
  for (const R of [N, N2]) { R.forEach(([a, u, t], i) => { const x = M + i * (W - 2 * M) / 3, w = text(a, x, y + 76, 88, 700, ink, 290, -.06); if (u) text(u, x + w + 8, y + 76, 36, 500, mid); text(tr(t), x, y + 122, 32, 400, mid); }); y += 176; }
  const mill = grinder(r.grinderId), grind = [grindOf(r), mill && `${mill.brand} ${mill.model}`].filter(Boolean).join(' · '), rows = r.steps.filter(s => !s.end).map(s => [mmss(s.t), tr(s.label), s.to ? `${dec(s.to)} g` : '']); if (grind) rows.unshift([tr('Molienda'), grind, '']);
  const h = Math.max(74, Math.min(104, (H - 190 - y) / rows.length)), b0 = h / 2 + 13, room = Math.max(1, Math.floor((H - 190 - y) / h)); rows.slice(0, room).forEach(([a, b, d]) => { g.fillStyle = line; g.fillRect(M, y, W - 2 * M, 2); text(a, M, y + b0, 34, 400, mid, 200); g.textAlign = 'right'; const w = d ? text(d, W - M, y + b0, 38, 600) : 0; g.textAlign = 'left'; text(b, M + 216, y + b0, 38, 600, ink, W - 2 * M - 236 - w); y += h; });
  g.fillStyle = line; g.fillRect(M, H - 142, W - 2 * M, 2); text(circle.me?.handle ? '@' + circle.me.handle : myName(), M, H - 78, 42, 700, ink, 500); g.textAlign = 'right'; text(LEMA.join(' '), W - M, H - 78, 34, 400, mid, 460); return c;
}
function Poster({ r }) {
  const [light, set] = useState(!!ls.get('sc.poster')), [u, setU] = useState(null);
  useEffect(() => { let on = true; (document.fonts?.ready || Promise.resolve()).then(() => { const c = poster(r, light); c.toBlob(b => on && setU({ b, src: c.toDataURL('image/png') }), 'image/png'); }); return () => { on = false; }; }, [light]);
  const send = async () => {
    const f = new File([u.b], 'receta-saturday.png', { type: 'image/png' }); if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = u.src; a.download = f.name; a.click(); toast('Imagen guardada');
  };
  return html`${u ? html`<img class="recap" src=${u.src} alt=${`Receta: ${recipeName(r)}`} />` : html`<div class="ghost recap" />`}<div class="seg mini pos" role="group" aria-label="Color">${[[false, 'Negro'], [true, 'Blanco']].map(([k, t]) => html`<button aria-pressed=${light === k} onClick=${() => { ls.set('sc.poster', k); set(k); }}>${t}</button>`)}</div><div class="stack gap"><button class="btn" disabled=${!u} onClick=${send}><${Icon} n="share" s=${18} />MANDAR</button></div>`;
}
export const openPoster = r => premium() ? sheet('Receta en imagen', () => html`<${Poster} r=${r} />`) : openPremium();
