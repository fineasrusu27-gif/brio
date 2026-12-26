// El juego de la semana: uno distinto cada sábado, sin puntos ni marcas
import { html, useState, useEffect, useRef, go, toast } from '../lib.js';
import { Head, Art, Cups } from '../ui.js';
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* Lienzo nítido que avisa de cada trazo en unidades de 0 a 400 */
function useBoard(draw, stroke) {
  const el = useRef(), f = useRef({}); f.current = { draw, stroke };
  useEffect(() => { const c = el.current, k = Math.min(3, devicePixelRatio || 1); c.width = c.height = 400 * k; const g = c.getContext('2d'); g.scale(k, k); g.lineCap = g.lineJoin = 'round'; f.current.draw(g); }, []);
  const at = e => { const r = el.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 400, (e.clientY - r.top) / r.height * 400]; }, last = useRef(null);
  const on = { onPointerDown: e => { e.currentTarget.setPointerCapture(e.pointerId); last.current = at(e); f.current.stroke(el.current.getContext('2d'), last.current, last.current); }, onPointerMove: e => { if (!last.current) return; for (const x of e.getCoalescedEvents?.() || [e]) { const p = at(x); f.current.stroke(el.current.getContext('2d'), last.current, p); last.current = p; } }, onPointerUp: () => { last.current = null; }, onPointerCancel: () => { last.current = null; } };
  return [el, on, () => f.current.draw(el.current.getContext('2d'))];
}
/* Arte latte: cada trazo de leche se refleja al otro lado */
function Latte() {
  const w = useRef(20), draw = g => { const b = g.createRadialGradient(200, 170, 20, 200, 200, 200); b.addColorStop(0, '#4a4a4a'); b.addColorStop(.75, '#242424'); b.addColorStop(1, '#6d6d6d'); g.fillStyle = b; g.fillRect(0, 0, 400, 400); };
  const [el, on, clear] = useBoard(draw, (g, a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), to = Math.max(5, 26 - d * 1.1); w.current += (to - w.current) * .25; g.strokeStyle = '#fff'; g.lineWidth = w.current; for (const m of [x => x, x => 400 - x]) { g.beginPath(); g.moveTo(m(a[0]), a[1]); g.lineTo(m(b[0]) + .01, b[1]); g.stroke(); } });
  const keep = () => { const o = document.createElement('canvas'); o.width = o.height = 1080; const g = o.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 1080); g.beginPath(); g.arc(540, 540, 450, 0, 7); g.clip(); g.drawImage(el.current, 90, 90, 900, 900); o.toBlob(async b => { const f = new File([b], 'saturday-cafe.png', { type: 'image/png' }); if (navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(() => {}); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Dibujo guardado'); }); };
  return html`<canvas ref=${el} role="img" aria-label="Taza de café para dibujar" ...${on} /><p>Despacio sale gordo. Rápido, fino.</p><div class="two"><button class="btn line" onClick=${clear}>Otra taza</button><button class="btn" onClick=${keep}>GUARDAR</button></div>`;
}
/* Bloom: hay que mojar todo el café */
const GRAINS = () => Array.from({ length: 620 }, (_, i) => { const r = 182 * Math.sqrt((i + .5) / 620), a = i * 2.39996; return { x: 200 + r * Math.cos(a), y: 200 + r * Math.sin(a), s: 2.2 + (i * 7 % 5) * .45, on: false }; });
function Bloom() {
  const G = useRef(null), [ok, setOk] = useState(false); G.current ||= GRAINS();
  const dot = (g, d) => { g.fillStyle = d.on ? '#fff' : '#555'; g.beginPath(); g.arc(d.x, d.y, d.on ? d.s * 1.5 : d.s, 0, 7); g.fill(); }, draw = g => { g.fillStyle = '#161616'; g.fillRect(0, 0, 400, 400); G.current.forEach(d => dot(g, d)); };
  const [el, on, paint] = useBoard(draw, (g, a, b) => { if (ok) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 8) || 1; let left = 0; for (const d of G.current) { if (d.on) continue; for (let i = 0; i <= n; i++) if (Math.hypot(a[0] + (b[0] - a[0]) * i / n - d.x, a[1] + (b[1] - a[1]) * i / n - d.y) < 21) { d.on = true; dot(g, d); break; } if (!d.on) left++; } if (!left) { setOk(true); navigator.vibrate?.(30); } });
  return html`<canvas ref=${el} role="img" aria-label="Cama de café para mojar" ...${on} /><p aria-live="polite">${ok ? 'Bloom perfecto. Ni un grano seco.' : 'Vierte con el dedo, en círculos, hasta mojar todos los granos.'}</p><button class=${'btn' + (ok ? '' : ' line')} style="max-width:400px" onClick=${() => { G.current = GRAINS(); setOk(false); paint(); }}>Otro café</button>`;
}
/* Parejas de cafeteras */
const deal = () => shuffle(['v60', 'origami', 'chemex', 'kalita', 'aeropress', 'french'].flatMap(m => [m, m]));
function Pairs() {
  const [C, setC] = useState(deal), [up, setUp] = useState([]), [ok, setOk] = useState([]), t = useRef(); useEffect(() => () => clearTimeout(t.current), []);
  const tap = i => { if (up.includes(i) || ok.includes(i)) return; clearTimeout(t.current); const v = up.length === 2 ? [i] : [...up, i]; setUp(v); if (v.length < 2) return; if (C[v[0]] === C[v[1]]) { setOk([...ok, ...v]); setUp([]); navigator.vibrate?.(12); } else t.current = setTimeout(() => setUp([]), 900); };
  const end = ok.length === C.length;
  return html`<div class="pairs">${C.map((m, i) => { const on = up.includes(i) || ok.includes(i); return html`<button key=${i} class=${(on ? 'up' : '') + (ok.includes(i) ? ' ok' : '')} aria-label=${on ? m : 'Carta tapada'} onClick=${() => tap(i)}>${on ? html`<${Art} m=${{ id: m }} s=${80} />` : html`<${Cups} />`}</button>`; })}</div><p aria-live="polite">${end ? 'Todas emparejadas.' : 'Encuentra las cafeteras iguales.'}</p><button class=${'btn' + (end ? '' : ' line')} style="max-width:400px" onClick=${() => { clearTimeout(t.current); setC(deal()); setUp([]); setOk([]); }}>Repartir otra vez</button>`;
}
/* Ordena las letras */
const WORDS = [['GEISHA', 'La variedad más famosa de Panamá.'], ['CHEMEX', 'Una cafetera de cristal inventada por un químico.'], ['BARISTA', 'Quien está al otro lado de la barra.'], ['BLOOM', 'El primer vertido, cuando el café burbujea.'], ['ESPRESSO', 'Corto, intenso y a nueve bares.'], ['BOURBON', 'Una variedad con nombre de isla.'], ['ORIGAMI', 'Un cono de cerámica lleno de pliegues.'], ['CORTADO', 'Un espresso con un poco de leche.'], ['ROBUSTA', 'La especie con más cafeína.'], ['CREMA', 'La capa dorada del espresso.'], ['CATURRA', 'Un Bourbon que se quedó bajito.'], ['COLD BREW', 'Horas en agua fría.'], ['HUILA', 'Una región cafetera de Colombia.'], ['LATTE', 'Mucha leche y a veces un dibujo.']];
const scramble = w => { const a = [...w.replace(' ', '')].map((c, i) => ({ c, i })); let s = a; for (let k = 0; k < 20 && s.map(x => x.c).join('') === a.map(x => x.c).join(''); k++) s = shuffle(a); return s; };
function Word() {
  const order = useRef(null), [n, setN] = useState(0); order.current ||= shuffle(WORDS.map((_, i) => i)); const [w, clue] = WORDS[order.current[n % WORDS.length]], clean = w.replace(' ', ''), [L, setL] = useState(() => scramble(w)), [put, setPut] = useState([]);
  const said = put.map(i => L[i].c).join(''), ok = said === clean, bad = !ok && put.length === clean.length;
  const next = () => { const k = n + 1; setN(k); setPut([]); setL(scramble(WORDS[order.current[k % WORDS.length]][0])); };
  return html`<h3 style="text-align:center;max-width:18em">${clue}</h3><div class=${'gap-w' + (ok ? ' ok' : '')} aria-label="Tu palabra">${[...clean].map((_, k) => put[k] != null ? html`<button class="in" key=${'p' + k} aria-label=${`Quitar ${L[put[k]].c}`} disabled=${false} onClick=${() => !ok && setPut(put.filter((_, j) => j !== k))}>${L[put[k]].c}</button>` : html`<i key=${'h' + k} />`)}</div><div class="gap-w">${L.map((x, i) => html`<button key=${'l' + i} class="let" disabled=${put.includes(i)} onClick=${() => put.length < clean.length && setPut([...put, i])}>${x.c}</button>`)}</div><p aria-live="polite">${ok ? 'Esa es.' : bad ? 'Casi. Toca una letra para quitarla.' : 'Toca las letras en orden.'}</p><button class=${'btn' + (ok ? '' : ' line')} style="max-width:400px" onClick=${next}>Otra palabra</button>`;
}
const GAMES = [['Dibuja en tu café', Latte], ['Ordena las letras', Word], ['Moja todo el café', Bloom], ['Encuentra la pareja', Pairs]];
/* La semana empieza en sábado; la 2973 es la del 26 de diciembre de 2026 */
export const gameOf = (d = new Date()) => { const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), w = Math.floor((day - 2) / 7) - 2973; return (w % GAMES.length + GAMES.length) % GAMES.length; };
export const PlayCard = () => html`<button class="playc" onClick=${() => go('play')}><span class="grow"><small>El juego de la semana</small><b>${GAMES[gameOf()][0]}</b></span></button>`;
export function Play({ id }) { const [t, G] = GAMES[/^[0-3]$/.test(id) ? +id : gameOf()]; return html`<${Head} title=${t} sub="Cada sábado, un juego nuevo." /><div class="game"><${G} /></div>`; }
