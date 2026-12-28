// Juegos con marca: ocho partidas cortas. La mejor de cada uno se guarda en tus ajustes
import { html, useState, useEffect, useRef, clamp, dec } from '../lib.js';
import { prefs, setPrefs } from '../store.js';
import { Art } from '../ui.js';
import { tr } from '../i18n.js';
import { taza, shuffle } from './play.js';
import { R } from '../games.js';
const W = 400, H = 500, INK = '#141414', buzz = n => navigator.vibrate?.(n), rnd = (a, b) => a + R() * (b - a);
export const bestOf = s => prefs().best?.[s] || 0;
/* La partida en marcha. Al competir, `done` recibe la marca y no se puede repetir */
export const live = { n: 0, once: false, done: null };
/* Apunta la partida y devuelve lo que se dice al acabar */
export const mark = (s, n) => { live.n = n; live.done?.(n); const b = bestOf(s); if (n > b) setPrefs({ best: { ...prefs().best, [s]: n } }); return n > b ? `¡Nuevo récord: ${n}!` : `Has hecho ${n}. Tu récord, ${b}.`; };
const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export function grano(g, x, y, r = 11, a = .5, fill = '#fff', ink = INK) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = fill; g.beginPath(); g.ellipse(0, 0, r * .74, r, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = r * .16; g.beginPath(); g.moveTo(0, -r * .86); g.bezierCurveTo(r * .4, -r * .3, -r * .4, r * .3, 0, r * .86); g.stroke(); g.restore(); }
const vidas = (g, n) => { for (let i = 0; i < 3; i++) grano(g, W - 26 - i * 22, 30, 8, .5, i < n ? '#fff' : '#3a3a3a'); };
/* Lienzo con su bucle: espera un toque, se juega, y al perder dice la marca */
function Arcade({ slug, label, help, make, step, draw, down, up, move, keys }) {
  const el = useRef(), S = useRef(null), F = useRef({}), [msg, setM] = useState(help); S.current ||= { ...make(), n: 0, mode: 'ready' }; F.current = { step, draw };
  useEffect(() => {
    const c = el.current, k = Math.min(3, devicePixelRatio || 1), g = c.getContext('2d'); c.width = W * k; c.height = H * k; g.scale(k, k); g.lineCap = g.lineJoin = 'round'; let raf, was = performance.now();
    const loop = now => {
      const s = S.current, dt = Math.min(.034, (now - was) / 1000); was = now;
      if (s.mode === 'play') { F.current.step(s, dt); live.n = s.n; if (s.end) { s.mode = 'over'; s.at = now; buzz(60); setM(mark(slug, s.n)); } }
      g.fillStyle = INK; g.fillRect(0, 0, W, H); F.current.draw(g, s); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 34px Inter,system-ui'; g.fillText(s.n, 22, 32);
      c.dataset.n = s.n; c.dataset.m = s.mode; c.dataset.i = s.info ?? ''; raf = requestAnimationFrame(loop);
    }; raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, []);
  const at = e => { const r = el.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  const go = () => { const s = S.current; if (s.mode === 'play') return true; if (s.mode === 'over' && performance.now() - s.at < 500) return false; S.current = { ...make(), n: 0, mode: 'play' }; setM(help); return true; };
  const press = p => { if (go()) down?.(S.current, ...p); }, K = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  return html`<canvas ref=${el} class="tall" role="button" tabindex="0" aria-label=${label} onPointerDown=${e => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} press(at(e)); }} onPointerMove=${e => S.current.mode === 'play' && move?.(S.current, ...at(e))} onPointerUp=${() => up?.(S.current)} onPointerCancel=${() => up?.(S.current)}
    onKeyDown=${e => { if (K[e.key] && keys) { e.preventDefault(); if (go()) keys(S.current, ...K[e.key]); } else if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press([W / 2, H / 2]); } }} onKeyUp=${e => (e.key === ' ' || e.key === 'Enter') && up?.(S.current)} /><p aria-live="polite">${msg}</p>`;
}
/* Caza los granos: la taza sigue al dedo. Los hielos y los granos perdidos quitan una vida */
const Catch = () => html`<${Arcade} slug="catch" label="Mover la taza" help="Mueve la taza. Granos sí, hielos no." make=${() => ({ x: 200, L: [], t: 0, life: 3 })} down=${(s, x) => { s.x = x; }} move=${(s, x) => { s.x = clamp(x, 40, 360); }} keys=${(s, x) => { s.x = clamp(s.x + x * 45, 40, 360); }}
  step=${(s, dt) => {
    s.t -= dt; if (s.t <= 0) { s.t = Math.max(.34, .95 - s.n * .014); s.L.push({ x: rnd(35, 365), y: -15, v: rnd(150, 190) + Math.min(260, s.n * 5), ice: R() < Math.min(.36, .12 + s.n * .006), a: rnd(0, 6) }); }
    for (const o of s.L) { o.y += o.v * dt; o.a += dt * 2; if (!o.out && o.y > 400 && o.y < 436 && Math.abs(o.x - s.x) < 50) { o.out = true; if (o.ice) { s.life--; buzz(40); } else { s.n++; buzz(8); } } else if (!o.out && o.y > H + 10) { o.out = true; if (!o.ice) { s.life--; buzz(40); } } }
    s.L = s.L.filter(o => !o.out); s.end = s.life <= 0; const f = s.L.filter(o => !o.ice).sort((a, b) => b.y - a.y)[0]; s.info = f ? Math.round(f.x) : '';
  }} draw=${(g, s) => { for (const o of s.L) if (o.ice) { g.save(); g.translate(o.x, o.y); g.rotate(o.a / 3); g.strokeStyle = '#9a9a9a'; g.lineWidth = 2.5; box(g, -12, -12, 24, 24, 5); g.stroke(); g.beginPath(); g.moveTo(-6, 0); g.lineTo(0, -6); g.stroke(); g.restore(); } else grano(g, o.x, o.y, 13, o.a); taza(g, s.x, 470); vidas(g, s.life); }} />`;
/* La taza voladora: cada toque la levanta */
const GAP = 158, Fly = () => html`<${Arcade} slug="fly" label="Volar" help="Toca para volar. No choques con las torres." make=${() => ({ y: 220, v: 0, P: [{ x: 470, h: 180 }] })} down=${s => { s.v = -330; buzz(6); }}
  step=${(s, dt) => {
    const v = 130 + Math.min(90, s.n * 3); s.v += 980 * dt; s.y += s.v * dt; for (const p of s.P) { p.x -= v * dt; if (!p.ok && p.x < 74) { p.ok = true; s.n++; } }
    if (s.P.at(-1).x < 250) s.P.push({ x: 450, h: clamp(s.P.at(-1).h + rnd(-130, 130), 70, 280) }); s.P = s.P.filter(p => p.x > -70);
    s.end = s.y > H - 12 || s.y < -30 || s.P.some(p => p.x - 26 < 116 && p.x + 26 > 84 && (s.y - 17 < p.h || s.y + 17 > p.h + GAP)); const q = s.P.find(p => p.x + 26 > 84); s.info = Math.round(s.y - q.h - GAP / 2);
  }} draw=${(g, s) => { for (const p of s.P) for (const [y, h] of [[-20, p.h + 20], [p.h + GAP, H]]) { g.fillStyle = '#2b2b2b'; g.strokeStyle = '#6a6a6a'; g.lineWidth = 2; box(g, p.x - 26, y, 52, h, 12); g.fill(); g.stroke(); } g.save(); g.translate(100, s.y); g.rotate(clamp(s.v / 900, -.4, .6)); g.scale(.52, .52); taza(g, 0, 32); g.restore(); }} />`;
/* Rompe el azúcar: el grano rebota en el platillo */
const cubes = () => Array.from({ length: 24 }, (_, i) => ({ x: 34 + i % 6 * 57, y: 70 + Math.floor(i / 6) * 34 })), serve = (s, v) => { const a = rnd(-.5, .5); Object.assign(s, { bx: s.x, by: 420, vx: Math.sin(a) * v, vy: -Math.cos(a) * v }); };
const Sugar = () => html`<${Arcade} slug="sugar" label="Mover el platillo" help="Mueve el platillo y no dejes caer el grano." make=${() => { const s = { x: 200, C: cubes(), life: 3, v: 390 }; serve(s, 390); return s; }} down=${(s, x) => { s.x = clamp(x, 48, 352); }} move=${(s, x) => { s.x = clamp(x, 48, 352); }} keys=${(s, x) => { s.x = clamp(s.x + x * 45, 48, 352); }}
  step=${(s, dt) => {
    s.bx += s.vx * dt; s.by += s.vy * dt; if (s.bx < 11) { s.bx = 11; s.vx = Math.abs(s.vx); } if (s.bx > 389) { s.bx = 389; s.vx = -Math.abs(s.vx); } if (s.by < 11) { s.by = 11; s.vy = Math.abs(s.vy); }
    if (s.vy > 0 && s.by > 436 && s.by < 462 && Math.abs(s.bx - s.x) < 56) { const a = clamp((s.bx - s.x) / 56, -1, 1) * 1.05; s.vx = Math.sin(a) * s.v; s.vy = -Math.cos(a) * s.v; s.by = 435; buzz(6); }
    const i = s.C.findIndex(c => s.bx > c.x - 9 && s.bx < c.x + 58 && s.by > c.y - 9 && s.by < c.y + 35); if (i >= 0) { const c = s.C[i], dx = Math.abs(s.bx - c.x - 24.5) / 33.5, dy = Math.abs(s.by - c.y - 13) / 22; if (dx > dy) s.vx = Math.sign(s.bx - c.x - 24.5) * Math.abs(s.vx); else s.vy = Math.sign(s.by - c.y - 13) * Math.abs(s.vy); s.C.splice(i, 1); s.n++; buzz(8); }
    if (!s.C.length) { s.C = cubes(); s.v = Math.min(600, s.v + 45); serve(s, s.v); } if (s.by > H + 12) { s.life--; buzz(40); if (s.life > 0) serve(s, s.v); else s.end = true; } s.info = Math.round(s.bx);
  }} draw=${(g, s) => { g.fillStyle = '#e8e8e8'; for (const c of s.C) { box(g, c.x, c.y, 49, 26, 7); g.fill(); } grano(g, s.bx, s.by, 12, s.bx / 40); g.strokeStyle = '#fff'; g.lineWidth = 3; g.fillStyle = INK; g.beginPath(); g.moveTo(s.x - 50, 448); g.bezierCurveTo(s.x - 34, 468, s.x + 34, 468, s.x + 50, 448); g.closePath(); g.fill(); g.stroke(); vidas(g, s.life); }} />`;
/* La fila de granos: crece con cada uno, y por un borde se sale al otro */
const C = 25, NX = W / C, NY = H / C, bean = B => { let p; do p = [Math.floor(rnd(0, NX)), Math.floor(rnd(3, NY))]; while (B.some(b => b[0] === p[0] && b[1] === p[1])); return p; };
const turn = (s, x, y) => { const [a, b] = s.Q.at(-1) || s.d; if (a === x && b === y || a === -x && b === -y || s.Q.length > 2) return; s.Q.push([x, y]); };
const Line = () => html`<${Arcade} slug="line" label="Mover la fila" help="Desliza el dedo para girar. No te muerdas." make=${() => { const B = [[8, 10], [7, 10], [6, 10]]; return { B, d: [1, 0], Q: [], f: bean(B), t: 0 }; }} down=${(s, x, y) => { s.p = [x, y]; }} up=${s => { s.p = null; }} keys=${turn}
  move=${(s, x, y) => { if (!s.p) return; const a = x - s.p[0], b = y - s.p[1]; if (Math.max(Math.abs(a), Math.abs(b)) < 22) return; turn(s, ...(Math.abs(a) > Math.abs(b) ? [Math.sign(a), 0] : [0, Math.sign(b)])); s.p = [x, y]; }}
  step=${(s, dt) => { s.t += dt; if (s.t < Math.max(.085, .175 - s.n * .003)) return; s.t = 0; if (s.Q.length) s.d = s.Q.shift(); const h = [(s.B[0][0] + s.d[0] + NX) % NX, (s.B[0][1] + s.d[1] + NY) % NY], eat = h[0] === s.f[0] && h[1] === s.f[1]; if (s.B.slice(0, eat ? undefined : -1).some(b => b[0] === h[0] && b[1] === h[1])) { s.end = true; return; } s.B.unshift(h); if (eat) { s.n++; buzz(10); s.f = bean(s.B); } else s.B.pop(); s.info = `${h} ${s.f}`; }}
  draw=${(g, s) => { s.B.forEach((b, i) => { g.fillStyle = i ? '#a8a8a8' : '#fff'; box(g, b[0] * C + 2, b[1] * C + 2, C - 4, C - 4, 9); g.fill(); }); const k = 1 + Math.sin(performance.now() / 180) * .1; grano(g, s.f[0] * C + C / 2, s.f[1] * C + C / 2, 12 * k); }} />`;
/* Clava el espresso: mantén pulsado y suelta en los gramos justos. Más adelante la báscula se apaga */
const aim = n => ({ goal: Math.round(rnd(24, 44)), g: 0, on: false, wait: 0, note: '', dark: n >= 4 });
const Shot = () => html`<${Arcade} slug="shot" label="Servir el espresso" help="Mantén pulsado para servir y suelta en los gramos justos." make=${() => aim(0)} down=${s => { if (!s.wait) s.on = true; }}
  up=${s => { if (!s.on) return; s.on = false; if (s.g < 3) return; const e = Math.abs(s.g - s.goal), lim = Math.max(1, 2.6 - s.n * .08); s.miss = e > lim; s.n += s.miss ? 0 : e < .35 ? 2 : 1; s.note = s.miss ? (s.g < s.goal ? 'Corto' : 'Largo') : e < .35 ? '¡Clavado!' : 'Bien'; s.wait = 1; buzz(s.miss ? 40 : 12); }}
  step=${(s, dt) => { if (s.on) { s.g += dt * (9 + s.g * .16 + Math.min(9, s.n * .5)); if (s.g > s.goal + 12) { s.on = false; s.miss = true; s.note = 'Largo'; s.wait = 1; } } else if (s.wait) { s.wait -= dt; if (s.wait <= 0) { if (s.miss) s.end = true; else Object.assign(s, aim(s.n)); s.wait = 0; } } s.info = (s.goal - s.g).toFixed(2); }}
  draw=${(g, s) => {
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#9a9a9a'; g.font = '500 20px Inter,system-ui'; g.fillText(tr('Busca'), 200, 62); g.fillStyle = '#fff'; g.font = '700 64px Inter,system-ui'; g.fillText(`${s.goal} g`, 200, 112);
    g.fillStyle = '#2b2b2b'; box(g, 150, 168, 100, 26, 8); g.fill(); box(g, 190, 190, 20, 20, 4); g.fill(); if (s.on) { g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(200, 212); g.lineTo(200, 330); g.stroke(); }
    g.save(); box(g, 145, 262, 110, 100, [6, 6, 34, 34]); g.fillStyle = '#1c1c1c'; g.fill(); g.clip(); const h = clamp(s.g / 56, 0, 1) * 100; g.fillStyle = '#cfcfcf'; g.fillRect(145, 362 - h, 110, h); g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 3; box(g, 145, 262, 110, 100, [6, 6, 34, 34]); g.stroke();
    const see = !s.dark || s.wait || s.g < s.goal * .55; g.fillStyle = '#222'; box(g, 105, 380, 190, 66, 20); g.fill(); g.fillStyle = '#fff'; g.font = '600 34px Inter,system-ui'; g.fillText(see ? `${dec(s.g)} g` : '· · ·', 200, 414); if (s.note) { g.font = '600 22px Inter,system-ui'; g.fillText(tr(s.note), 200, 232); }
  }} />`;
/* Repite la comanda: se enciende una más en cada vuelta */
const POTS = ['v60', 'chemex', 'aeropress', 'french'];
function Order() {
  const [L, setL] = useState([]), [on, setOn] = useState(-1), [k, setK] = useState(-1), [msg, setM] = useState('Mira el orden y repítelo.'), T = useRef([]), stop = () => { T.current.forEach(clearTimeout); T.current = []; }, later = (f, ms) => T.current.push(setTimeout(f, ms)); useEffect(() => stop, []);
  const show = l => { stop(); setL(l); setK(-1); const v = Math.max(260, 560 - l.length * 28); l.forEach((x, i) => { later(() => setOn(x), 500 + i * v); later(() => setOn(-1), 500 + i * v + v * .68); }); later(() => { setK(0); setM('Ahora tú.'); }, 500 + l.length * v); }, more = l => [...l, Math.floor(R() * 4)];
  const tap = i => { if (k < 0) return; buzz(8); setOn(i); later(() => setOn(-1), 160); if (i !== L[k]) { setK(-2); buzz(60); return setM(mark('order', L.length - 1)); } if (k + 1 < L.length) return setK(k + 1); live.n = L.length; setK(-1); setM('¡Bien! Una más.'); later(() => show(more(L)), 550); }, busy = L.length && k !== -2;
  return html`<div class="pots" data-l=${L.join('')} data-k=${k}>${POTS.map((m, i) => html`<button key=${m} class=${on === i ? 'lit' : ''} aria-label=${m} disabled=${k < 0} onClick=${() => tap(i)}><${Art} m=${{ id: m }} s=${96} /></button>`)}</div><p aria-live="polite">${msg}</p><button class="btn" style=${`max-width:400px;visibility:${busy ? 'hidden' : 'visible'}`} onClick=${() => { setM('Mira el orden y repítelo.'); show(more([])); }}>${L.length ? 'Otra vez' : 'EMPEZAR'}</button>`;
}
/* Verdad o mentira. Todo sale de las curiosidades de la app, ya comprobadas en su fuente, o de lo que la app enseña */
const Q = [['El grano de café es la semilla de una fruta.', 1, 'Es la semilla de una cereza. Suele haber dos en cada una.'], ['Solo existen dos especies de café: arábica y robusta.', 0, 'Hay más de 120.'], ['Una taza de filtro es casi toda agua.', 1, 'Más o menos el 98,7 %.'], ['El Geisha se llama así por Japón.', 0, 'Viene de Gesha, una zona de Etiopía.'], ['Nadie ha tomado un espresso en el espacio.', 0, 'Samantha Cristoforetti, en 2015.'], ['El primer filtro de papel salió de un cuaderno escolar.', 1, 'Era papel secante del hijo de Melitta Bentz.'], ['Un café es de especialidad a partir de 80 puntos sobre 100.', 1, 'Esa es la nota mínima.'], ['El arábica nació de un cruce con el robusta.', 1, 'Con otra especie, Coffea eugenioides.'], ['El robusta tiene menos cafeína que el arábica.', 0, 'Al revés: tiene más.'], ['Un cafeto da unos cinco kilos de café tostado al año.', 0, 'Menos de medio kilo.'], ['El Laurina tiene más o menos la mitad de cafeína.', 1, 'Es una mutación natural del Bourbon.'], ['El café congelado se muele en trozos más iguales.', 1, 'Por eso hay baristas que lo hacen.'], ['Mojar un poco el grano antes de molerlo da más electricidad estática.', 0, 'La quita.'], ['Para French Press se muele más grueso que para espresso.', 1, 'Tarda minutos, no segundos.'], ['Si el café sale ácido y aguado, muele más grueso.', 0, 'Más fino: le falta extracción.'], ['El bloom es el último vertido.', 0, 'Es el primero, cuando el café burbujea.'], ['La Chemex la inventó un químico.', 1, 'Peter Schlumbohm.'], ['El Bourbon toma su nombre de una isla.', 1, 'La que hoy se llama Reunión.']];
function Quiz() {
  const deal = () => shuffle(Q).slice(0, 10), [L, setL] = useState(deal), [i, setI] = useState(0), [n, setN] = useState(0), [a, setA] = useState(null), [end, setE] = useState(''), [t, , why] = L[i], ok = a != null && a === L[i][1];
  const say = v => { setA(v); const good = v === L[i][1]; if (good) { setN(n + 1); live.n = n + 1; } buzz(good ? 10 : 50); }, next = () => { if (i < 9) { setI(i + 1); setA(null); } else setE(mark('quiz', n)); };
  if (end) return html`<div class="qz"><b>${n}/10</b><h3>${n > 8 ? 'Te lo sabes todo.' : n > 5 ? 'Vas muy bien.' : 'La próxima, mejor.'}</h3></div><p aria-live="polite">${end}</p><button class="btn" style="max-width:400px" onClick=${() => { setL(deal()); setI(0); setN(0); setA(null); setE(''); }}>Otra vez</button>`;
  return html`<div class="qz" key=${i}><small>${`${i + 1} de 10`}</small><h3>${t}</h3>${a != null && html`<p role="status"><b>${ok ? 'Eso es.' : 'No.'}</b> <span>${why}</span></p>`}</div>${a == null ? html`<div class="two"><button class="btn line" onClick=${() => say(0)}>Mentira</button><button class="btn" onClick=${() => say(1)}>Verdad</button></div>` : html`<button class="btn" style="max-width:400px" onClick=${next}>${i < 9 ? 'Siguiente' : 'Ver mi nota'}</button>`}<p>${`Aciertos: ${n}`}</p>`;
}
/* Junta los cafés: dos iguales hacen el siguiente */
const CUPS = ['Grano', 'Molido', 'Ristretto', 'Espresso', 'Cortado', 'Capuchino', 'Latte', 'Mocha', 'Affogato', 'Geisha', 'Saturday'], DIRS = { ArrowLeft: 0, ArrowUp: 1, ArrowRight: 2, ArrowDown: 3 };
export function slide(B, d) { // 0 izquierda, 1 arriba, 2 derecha, 3 abajo. B: 16 casillas, 0 vacía
  const at = (r, c) => [r * 4 + c, c * 4 + r, r * 4 + 3 - c, (3 - c) * 4 + r][d], o = Array(16).fill(0), hot = []; let pts = 0;
  for (let r = 0; r < 4; r++) { const v = [0, 1, 2, 3].map(c => B[at(r, c)]).filter(Boolean); let c = 0; for (let i = 0; i < v.length; i++, c++) { if (v[i] === v[i + 1] && v[i] < CUPS.length) { o[at(r, c)] = v[i] + 1; pts += 2 ** (v[i] + 1); hot.push(at(r, c)); i++; } else o[at(r, c)] = v[i]; } }
  return { B: o, pts, hot, moved: o.some((x, i) => x !== B[i]) };
}
const drop = B => { const e = B.flatMap((x, i) => x ? [] : [i]); if (!e.length) return -1; const i = e[Math.floor(R() * e.length)]; B[i] = R() < .88 ? 1 : 2; return i; }, table = () => { const B = Array(16).fill(0); drop(B); drop(B); return { B, n: 0, hot: [], k: 0 }; };
function Merge() {
  const [s, set] = useState(table), [end, setE] = useState(''), from = useRef(null), el = useRef();
  const go = d => { if (end) return; const r = slide(s.B, d); if (!r.moved) return; const B = r.B, i = drop(B), n = live.n = s.n + r.pts; if (r.pts) buzz(10); set({ B, n, hot: r.hot, fresh: i, k: s.k + 1 }); if ([0, 1, 2, 3].every(x => !slide(B, x).moved)) { setE(mark('merge', n)); buzz(60); } };
  const move = e => { const f = from.current; if (!f) return; const a = e.clientX - f[0], b = e.clientY - f[1]; if (Math.max(Math.abs(a), Math.abs(b)) < 26) return; from.current = null; go(Math.abs(a) > Math.abs(b) ? a < 0 ? 0 : 2 : b < 0 ? 1 : 3); };
  return html`<div class="mrg" ref=${el} role="application" tabindex="0" aria-label="Desliza para juntar" data-n=${s.n} onPointerDown=${e => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} from.current = [e.clientX, e.clientY]; }} onPointerMove=${move} onPointerUp=${() => { from.current = null; }} onKeyDown=${e => { if (e.key in DIRS) { e.preventDefault(); go(DIRS[e.key]); } }}>${s.B.map((v, i) => html`<div key=${i + (s.hot.includes(i) || s.fresh === i ? 'k' + s.k : '')} class=${'v' + Math.min(v, 11) + (s.hot.includes(i) ? ' hot' : s.fresh === i ? ' new' : '')}>${v ? html`<span>${CUPS[v - 1]}</span>` : ''}</div>`)}</div><p aria-live="polite">${end || (s.n ? `Puntos: ${s.n}` : 'Desliza. Dos iguales hacen el siguiente café.')}</p>${!live.once && html`<button class=${'btn' + (end ? '' : ' line')} style="max-width:400px" onClick=${() => { set(table()); setE(''); }}>Empezar de nuevo</button>`}`;
}
export const ARCADE = { catch: Catch, fly: Fly, sugar: Sugar, line: Line, order: Order, quiz: Quiz, merge: Merge, shot: Shot };
