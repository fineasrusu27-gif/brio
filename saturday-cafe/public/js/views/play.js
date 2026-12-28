// El juego del día, igual para todos. Los demás juegos están en arcade.js; competir, en rank.js
import { html, useState, useEffect, useRef, go, toast, Icon } from '../lib.js';
import { Head, Art, Cups, Section, Row } from '../ui.js';
import { circle, social } from '../social.js';
import { Ranked, played } from './rank.js';
import { tr } from '../i18n.js';
import { SLUGS, R, sow, gameOf, gameName, gamesNow, inPlay, scored } from '../games.js';
import { ARCADE, bestOf, mark, live } from './arcade.js';
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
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
  const G = useRef(null), [ok, setOk] = useState(''), t0 = useRef(0); G.current ||= GRAINS();
  const dot = (g, d) => { g.fillStyle = d.on ? '#fff' : '#555'; g.beginPath(); g.arc(d.x, d.y, d.on ? d.s * 1.5 : d.s, 0, 7); g.fill(); }, draw = g => { g.fillStyle = '#161616'; g.fillRect(0, 0, 400, 400); G.current.forEach(d => dot(g, d)); };
  const [el, on, paint] = useBoard(draw, (g, a, b) => { if (ok) return; t0.current ||= performance.now(); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 8) || 1; let left = 0; for (const d of G.current) { if (d.on) continue; for (let i = 0; i <= n; i++) if (Math.hypot(a[0] + (b[0] - a[0]) * i / n - d.x, a[1] + (b[1] - a[1]) * i / n - d.y) < 21) { d.on = true; dot(g, d); break; } if (!d.on) left++; } if (!left) { setOk(mark('bloom', Math.max(10, 100 - Math.round((performance.now() - t0.current) / 1000 * 3)))); navigator.vibrate?.(30); } });
  return html`<canvas ref=${el} role="img" aria-label="Cama de café para mojar" ...${on} /><p aria-live="polite">${ok ? html`<span>Bloom perfecto. Ni un grano seco.</span> <span>${ok}</span>` : 'Moja todos los granos. Cuanto antes, más puntos.'}</p>${!live.once && html`<button class=${'btn' + (ok ? '' : ' line')} style="max-width:400px" onClick=${() => { G.current = GRAINS(); t0.current = 0; setOk(''); paint(); }}>Otro café</button>`}`;
}
/* Parejas de cafeteras */
const deal = () => shuffle(['v60', 'origami', 'chemex', 'kalita', 'aeropress', 'french'].flatMap(m => [m, m]));
function Pairs() {
  const [C, setC] = useState(deal), [up, setUp] = useState([]), [ok, setOk] = useState([]), [n, setN] = useState(0), [said, setS] = useState(''), t = useRef(); useEffect(() => () => clearTimeout(t.current), []);
  const tap = i => { if (up.includes(i) || ok.includes(i)) return; clearTimeout(t.current); const v = up.length === 2 ? [i] : [...up, i]; setUp(v); if (v.length < 2) return; setN(n + 1); if (C[v[0]] === C[v[1]]) { setOk([...ok, ...v]); setUp([]); if (ok.length + 2 === C.length) setS(mark('pairs', Math.max(10, 100 - 6 * (n + 1 - C.length / 2)))); navigator.vibrate?.(12); } else t.current = setTimeout(() => setUp([]), 900); };
  const end = ok.length === C.length;
  return html`<div class="pairs">${C.map((m, i) => { const on = up.includes(i) || ok.includes(i); return html`<button key=${i} class=${(on ? 'up' : '') + (ok.includes(i) ? ' ok' : '')} aria-label=${on ? m : 'Carta tapada'} onClick=${() => tap(i)}>${on ? html`<${Art} m=${{ id: m }} s=${80} />` : html`<${Cups} />`}</button>`; })}</div><p aria-live="polite">${end ? html`<span>Todas emparejadas.</span> <span>${said}</span>` : n ? `Intentos: ${n}` : 'Encuentra las iguales en pocos intentos.'}</p>${!live.once && html`<button class=${'btn' + (end ? '' : ' line')} style="max-width:400px" onClick=${() => { clearTimeout(t.current); setC(deal()); setUp([]); setOk([]); setN(0); setS(''); }}>Repartir otra vez</button>`}`;
}
/* Ordena las letras */
const WORDS = [['GEISHA', 'La variedad más famosa de Panamá.'], ['CHEMEX', 'Una cafetera de cristal inventada por un químico.'], ['BARISTA', 'Quien está al otro lado de la barra.'], ['BLOOM', 'El primer vertido, cuando el café burbujea.'], ['ESPRESSO', 'Corto, intenso y a nueve bares.'], ['BOURBON', 'Una variedad con nombre de isla.'], ['ORIGAMI', 'Un cono de cerámica lleno de pliegues.'], ['CORTADO', 'Un espresso con un poco de leche.'], ['ROBUSTA', 'La especie con más cafeína.'], ['CREMA', 'La capa dorada del espresso.'], ['CATURRA', 'Un Bourbon que se quedó bajito.'], ['COLD BREW', 'Horas en agua fría.'], ['HUILA', 'Una región cafetera de Colombia.'], ['LATTE', 'Mucha leche y a veces un dibujo.'], ['MOLINO', 'Convierte el grano en polvo.'], ['CEREZA', 'La fruta donde crece el grano.'], ['TUESTE', 'Fuego que vuelve marrón el grano verde.'], ['MOCHA', 'Café, leche y chocolate.'], ['ETIOPIA', 'El país donde nació el café arábica.'], ['RATIO', 'Cuánta agua por cada gramo de café.'], ['BASCULA', 'Sin ella, mides a ojo.'], ['AFFOGATO', 'Un helado ahogado en espresso.'], ['CAFEINA', 'Lo que te despierta.'], ['NATURAL', 'El proceso que seca la cereza entera.']];
const scramble = w => { const a = [...w.replace(' ', '')].map((c, i) => ({ c, i })); let s = a; for (let k = 0; k < 20 && s.map(x => x.c).join('') === a.map(x => x.c).join(''); k++) s = shuffle(a); return s; };
const TIME = 90;
function Word() {
  const order = useRef(null), [n, setN] = useState(0), [won, setW] = useState(0), [left, setLeft] = useState(TIME), [end, setE] = useState(''), t0 = useRef(0); order.current ||= shuffle(WORDS.map((_, i) => i)); const [w, clue] = WORDS[order.current[n % WORDS.length]], clean = w.replace(' ', ''), [L, setL] = useState(() => scramble(w)), [put, setPut] = useState([]);
  const said = put.map(i => L[i].c).join(''), ok = said === clean, bad = !ok && put.length === clean.length, wins = useRef(0);
  useEffect(() => { t0.current = Date.now(); const t = setInterval(() => { const x = Math.max(0, TIME - Math.floor((Date.now() - t0.current) / 1000)); setLeft(x); if (!x) { clearInterval(t); setE(mark('word', wins.current)); } }, 250); return () => clearInterval(t); }, [end === '' ? 'on' : 'off']);
  const next = () => { const k = n + 1; setN(k); setPut([]); setL(scramble(WORDS[order.current[k % WORDS.length]][0])); };
  useEffect(() => { if (!ok || end) return; wins.current++; live.n = wins.current; setW(wins.current); navigator.vibrate?.(12); const t = setTimeout(next, 650); return () => clearTimeout(t); }, [ok]);
  if (end) return html`<div class="qz"><b>${won}</b><h3>${won === 1 ? 'palabra' : 'palabras'}</h3></div><p aria-live="polite">${end}</p>${!live.once && html`<button class="btn" style="max-width:400px" onClick=${() => { wins.current = 0; setW(0); setLeft(TIME); setE(''); next(); }}>Otra vez</button>`}`;
  return html`<p class="wtime"><b>${`${left} s`}</b> <span>${`Palabras: ${won}`}</span></p><h3 style="text-align:center;max-width:18em">${clue}</h3><div class=${'gap-w' + (ok ? ' ok' : '')} aria-label="Tu palabra">${[...clean].map((_, k) => put[k] != null ? html`<button class="in" key=${'p' + k} aria-label=${`Quitar ${L[put[k]].c}`} onClick=${() => !ok && setPut(put.filter((_, j) => j !== k))}>${L[put[k]].c}</button>` : html`<i key=${'h' + k} />`)}</div><div class="gap-w">${L.map((x, i) => html`<button key=${'l' + i} class="let" disabled=${put.includes(i)} onClick=${() => put.length < clean.length && setPut([...put, i])}>${x.c}</button>`)}</div><p aria-live="polite">${ok ? 'Esa es.' : bad ? 'Casi. Toca una letra para quitarla.' : 'Toca las letras en orden.'}</p><button class="btn line" style="max-width:400px" disabled=${ok} onClick=${next}>Saltar</button>`;
}
/* Torre de tazas, como las del logo: cada toque suelta una */
const W = 400, H = 500, STEP = 40, ROOM = 34;
export function taza(g, x, y, a = 0) { // x, y: centro de la base
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#141414'; g.strokeStyle = '#fff'; g.lineWidth = 3;
  g.beginPath(); g.ellipse(-46, -34, 15, 18, .25, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(-45, -34, 5, 9, .25, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(-48, -60); g.bezierCurveTo(-47, -26, -40, -4, -26, 0); g.quadraticCurveTo(0, 6, 26, 0); g.bezierCurveTo(40, -4, 47, -26, 48, -60); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, -60, 48, 11, 0, 0, 7); g.fill(); g.stroke(); g.restore();
}
function Tower() {
  const el = useRef(), S = useRef(null), [over, setOver] = useState(false); S.current ||= { cups: [], cam: 0, t: 0, x: 200, mode: 'swing' };
  useEffect(() => {
    const c = el.current, k = Math.min(3, devicePixelRatio || 1), g = c.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; c.width = W * k; c.height = H * k; g.scale(k, k); g.lineCap = g.lineJoin = 'round'; let raf, was = performance.now();
    const loop = now => {
      const s = S.current, dt = Math.min(.05, (now - was) / 1000); was = now; const n = s.cups.length, last = n ? s.cups[n - 1] : 200, base = 440 - n * STEP; s.cam += (Math.max(0, (n - 4) * STEP) - s.cam) * Math.min(1, dt * 6); const top = 96 - s.cam;
      if (s.mode === 'swing') { s.t += dt * Math.min(3.4, 1.5 + n * .12) * (calm ? .6 : 1); s.x = 200 + Math.sin(s.t) * 130; s.y = top; s.v = 0; s.a = 0; }
      if (s.mode === 'drop') { s.v += 2600 * dt; s.y += s.v * dt; if (s.y >= base) { const d = s.x - last; if (Math.abs(d) <= ROOM) { s.cups.push(Math.abs(d) < 6 ? last : s.x); live.n = s.cups.length; s.mode = 'swing'; s.t = Math.random() < .5 ? -1.5 : 1.6; navigator.vibrate?.(Math.abs(d) < 6 ? [10, 30, 10] : 10); } else { s.mode = 'fall'; s.side = Math.sign(d); s.v = -160; } } }
      if (s.mode === 'fall') { s.v += 1500 * dt; s.y += s.v * dt; s.x += s.side * 170 * dt; s.a += s.side * 4 * dt; if (s.y > H + 160 - s.cam) { s.mode = 'over'; setOver(mark('tower', n)); navigator.vibrate?.(60); } }
      c.dataset.d = Math.round(s.x - last); c.dataset.n = n; c.dataset.m = s.mode;
      g.fillStyle = '#141414'; g.fillRect(0, 0, W, H); g.save(); g.translate(0, s.cam); g.strokeStyle = '#fff'; g.lineWidth = 3;
      g.beginPath(); g.ellipse(200, 446, 92, 20, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(108, 446); g.bezierCurveTo(118, 484, 282, 484, 292, 446); g.stroke(); g.beginPath(); g.ellipse(200, 443, 44, 8, 0, 0, 7); g.stroke();
      s.cups.forEach((x, i) => taza(g, x, 440 - i * STEP)); if (s.mode !== 'over') taza(g, s.x, s.y, s.a); g.restore(); raf = requestAnimationFrame(loop);
    }; raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, []);
  const tap = () => { const s = S.current; if (s.mode === 'swing') s.mode = 'drop'; else if (s.mode === 'over') { S.current = { cups: [], cam: s.cam, t: 0, x: 200, mode: 'swing' }; setOver(false); } };
  return html`<canvas ref=${el} class="tall" role="button" tabindex="0" aria-label="Soltar la taza" onPointerDown=${tap} onKeyDown=${e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap(); } }} /><p aria-live="polite">${over ? html`<span>¡Al suelo!</span> <span>${over}</span>` : 'Toca para soltar la taza justo encima.'}</p>`;
}
const PLAY = { tower: Tower, word: Word, bloom: Bloom, pairs: Pairs, latte: Latte, ...ARCADE };
export const play = (s, replace, test) => go('play', SLUGS.indexOf(s) + (test ? 'p' : ''), replace);
export const PlayCard = () => { const day = gameOf(), p = played(day); return html`<button class="slim" onClick=${() => go('play')}><${Icon} n="play" /><b>Juego diario</b><small>${p ? 'Ya has jugado' : gameName(day)}</small><${Icon} n="next" s=${16} /></button>${social() && html`<button class="slim" onClick=${() => go('ranking')}><${Icon} n="crown" s=${20} /><b>Ranking</b><small>Quién va primero</small><${Icon} n="next" s=${16} /></button>`}`; };
/* `5` es el juego número 5; `5p`, la prueba de quien lleva la app: ni gasta el intento ni puntúa */
export function Play({ id = '' }) {
  const day = gameOf(), { free } = gamesNow(), boss = !!circle.me?.owner, test = boss && /p$/.test(id), want = SLUGS[parseInt(id)], s = want && (test || free && inPlay().includes(want)) ? want : day, G = PLAY[s], more = free ? inPlay().filter(x => x !== s) : [], rank = social() && scored(s) && !test;
  return html`<${Head} title=${gameName(s)} sub=${test ? 'Prueba tuya. No puntúa.' : s === day ? 'El juego de hoy, igual para todos.' : `Hoy toca: ${tr(gameName(day))}`} /><${rank ? Ranked : Loose} key=${s + test} s=${s} G=${G} />${more.length > 0 && html`<${Section} title="Más juegos"><div class="rows">${more.map(x => { const p = social() && played(x); return html`<${Row} key=${x} title=${gameName(x)} sub=${social() && !scored(x) ? 'Sin puntos' : ''} right=${p ? `${p.pts} puntos` : !social() && bestOf(x) ? `Récord: ${bestOf(x)}` : html`<${Icon} n="next" s=${18} />`} onClick=${() => { play(x, true); scrollTo(0, 0); }} />`; })}</div><//>`}`;
}
/* Sin competir: se juega cuanto se quiera */
function Loose({ G }) { const ok = useRef(false); if (!ok.current) { ok.current = true; Object.assign(live, { once: false, done: null }); sow(); } return html`<div class="game"><${G} /></div>`; }
