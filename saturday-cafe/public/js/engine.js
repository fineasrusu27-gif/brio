// Motor de recetas y diagnóstico. Funciona sin conexión y sin IA; la IA parte de los mismos datos y límites.
import { methodOf, GOALS } from './data.js';
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const r5 = v => Math.round(v / 5) * 5, r1 = v => Math.round(v * 10) / 10;
export const num = v => { const n = typeof v === 'string' ? parseFloat(v.replace(',', '.')) : v; return Number.isFinite(n) ? n : null; };
export const mmss = s => { s = Math.max(0, Math.round(s || 0)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
export const dec = (v, d = 1) => v == null || v === '' || !Number.isFinite(+v) ? '' : (+(+v).toFixed(d)).toString().replace('.', ',');
export const daysSince = (d, now = Date.now()) => { if (!/^\d{4}-\d\d-\d\d/.test(d || '')) return null; const [y, m, a] = d.slice(0, 10).split('-').map(Number); return Math.floor((now - new Date(y, m - 1, a)) / 864e5); };
export const ratioOf = r => { const w = r.type === 'espresso' ? r.yield : r.water; return r.dose && w ? w / r.dose : null; };

/* ---------- Molienda ---------- */
export const snap = (g, v) => { const n = Math.round(v / g.step) * g.step; return clamp(+n.toFixed(4), num(g.min) ?? 0, num(g.max) ?? 1e4); };
export function grindText(g, v) {
  if (v == null || v === '') return '';
  if (!g) return dec(v, 2);
  if (Math.abs(g.step - 1 / 3) < .01) { const t = Math.round(v * 3), n = Math.floor(t / 3), p = t % 3; return p ? `${n}.${p}` : `${n}`; }
  const n = dec(v, 2);
  return g.unit === 'clics' ? `${n} ${+v === 1 ? 'clic' : 'clics'}` : g.unit === 'vueltas' ? `${n} vueltas` : n;
}
/* Devuelve {value,text,basis,note}. basis: 'yours' (tu historial), 'range' (dato publicado, estimación) o 'none'. */
export function grindFor({ grinder: g, method: m, shift = 0, brews = [], coffeeId }) {
  const size = m.size;
  if (!g) return { value: null, basis: 'none', text: `Molienda ${size}`, note: 'Elige un molino para tener una referencia en su escala.' };
  const own = brews.filter(b => b.grinderId === g.id && num(b.grind) != null && b.method === m.id && (b.rating || 0) >= 3.5)
    .sort((a, b) => (b.coffeeId === coffeeId) - (a.coffeeId === coffeeId) || b.rating - a.rating || b.at - a.at)[0];
  if (own) return { value: num(own.grind), basis: 'yours', text: grindText(g, own.grind), note: `Es el ajuste de tu ${own.coffeeId === coffeeId ? 'mejor preparación de este café' : `mejor ${m.name}`} con este molino (${dec(own.rating)}/5).` };
  if (m.kind === 'espresso' && g.noEspresso) return { value: null, basis: 'none', text: 'No recomendado', note: `El ${g.model} no muele lo bastante fino para espresso.` };
  const key = m.grind.find(k => g.ranges?.[k]);
  if (!key) return { value: null, basis: 'none', text: `Molienda ${size}`, note: `No hay datos fiables del ${g.brand} ${g.model} para ${m.name}. Busca una molienda ${size}, anota tu número y desde ahí la app ajustará en tu escala.` };
  const [a, b] = g.ranges[key], pos = clamp(m.pos + shift, 0, 1);
  const v = snap(g, a === b ? a + (shift > .12 ? g.nudge[0] : shift < -.12 ? -g.nudge[0] : 0) : a + (b - a) * pos);
  return { value: v, basis: 'range', text: grindText(g, v), note: `Estimación: ${a === b ? `el punto publicado es ${grindText(g, a)}` : `el margen publicado va de ${grindText(g, a)} a ${grindText(g, b)}`}${g.src ? `, según ${g.src}` : ''}. Tu molino puede estar calibrado distinto.` };
}

/* ---------- Pasos ---------- */
export function buildSteps({ method: m, dose, water, time, pours, bloomTime = 45, out, preinf = 0 }) {
  if (m.kind === 'espresso') {
    const s = preinf ? [{ t: 0, label: 'Preinfusión', note: 'Baja presión, hasta ver las primeras gotas.' }, { t: preinf, label: 'Extracción', note: 'Flujo continuo y fino.' }] : [{ t: 0, label: 'Extracción', note: 'Flujo continuo y fino.' }];
    return [...s, { t: time, label: `Corta en ${dec(out)} g`, to: out, end: true, note: 'Para un poco antes: siguen cayendo gotas.' }];
  }
  if (m.kind === 'press') return [
    { t: 0, label: 'Vertido', to: water, note: 'Vierte en unos 15 segundos y moja todo el café.' },
    { t: 20, label: 'Remueve', note: 'Tres vueltas suaves y pon el émbolo para que no gotee.' },
    { t: Math.max(40, time - 30), label: 'Presiona', note: 'Despacio, unos 30 segundos. Para al oír el aire.' },
    { t: time, label: 'Listo', end: true }];
  if (m.kind === 'immersion') return [
    { t: 0, label: 'Vertido', to: water, note: 'Vierte toda el agua y moja todo el café.' },
    { t: Math.min(240, r5(time / 2)), label: 'Rompe la costra', note: 'Remueve la superficie y retira la espuma.' },
    { t: time, label: 'Baja el émbolo y sirve', end: true, note: 'Solo hasta la superficie, sin apretar el poso.' }];
  const n = Math.max(1, pours ?? m.pours), bloom = Math.min(r5(dose * 3), r5(water * .3)), last = Math.max(bloomTime + 15, r5(time * .66));
  const gap = n > 1 ? Math.max(15, r5((last - bloomTime) / (n - 1))) : 0, out2 = [{ t: 0, label: 'Bloom', to: bloom, note: 'Moja todo el café y remueve con suavidad.' }];
  const names = ['Segundo vertido', 'Tercer vertido', 'Cuarto vertido', 'Quinto vertido', 'Sexto vertido'];
  for (let i = 1; i <= n; i++) out2.push({ t: bloomTime + gap * (i - 1), label: i === n && n > 1 ? 'Último vertido' : names[i - 1] || `Vertido ${i + 1}`, to: i === n ? water : r5(bloom + (water - bloom) * i / n), note: i === n ? 'Vierte y gira un poco el cono para nivelar.' : 'En círculos, con caudal constante.' });
  out2.push({ t: Math.max(time, out2.at(-1).t + 20), label: 'Fin de la extracción', end: true, note: 'La cama debe quedar plana.' });
  return out2;
}
/* Al cambiar agua o tiempo, los pasos se reescalan y se conservan los que hayas escrito a mano. */
export function rescale(steps, { water, time, out }) {
  const w0 = Math.max(0, ...steps.map(s => s.to || 0)), t0 = steps.at(-1)?.t || 0, w = water ?? out;
  return steps.map((s, i) => {
    const last = i === steps.length - 1, o = { ...s };
    if (s.to && w && w0) o.to = s.to === w0 ? w : i === 0 ? s.to : r5(s.to * w / w0);
    if (time && t0 && last) o.t = time;
    if (last && out && /^Corta en/.test(s.label)) o.label = `Corta en ${dec(out)} g`;
    return o;
  });
}

/* ---------- Preferencias aprendidas ---------- */
export function learn(brews, kind) {
  const all = brews.filter(b => b.rating && (kind === 'espresso') === (b.type === 'espresso')), good = all.filter(b => b.rating >= 4 && b.dose);
  const avg = f => { const v = good.map(b => [f(b), b.rating - 3]).filter(x => x[0]); const w = v.reduce((a, x) => a + x[1], 0); return w ? v.reduce((a, x) => a + x[0] * x[1], 0) / w : null; };
  const tags = {}; all.forEach(b => (b.tags || []).forEach(t => tags[t] = (tags[t] || 0) + 1));
  return { rated: all.length, good: good.length, ratio: avg(ratioOf), temp: avg(b => b.temp), tags };
}

/* ---------- Receta ---------- */
export function makeRecipe({ coffee: c = {}, method: m, grinder, goal = 'balance', dose, want = {}, brews = [], drink = 'Espresso', filter, custom = {} }) {
  const why = [], esp = m.kind === 'espresso', proc = (c.process || '').toLowerCase(), roast = (c.roast || '').toLowerCase(), age = daysSince(c.roastDate), alt = parseInt(String(c.altitude || '').replace(/[.\s]/g, ''), 10) || 0;
  let temp = m.temp, ratio = m.ratio, time = m.time, shift = 0, bloom = 45, pours = m.pours;
  dose = num(dose) || m.dose;
  const light = /claro/.test(roast), dark = /oscuro/.test(roast), ferm = /anaer|co-ferm|carb|experim/.test(proc), natural = /natural/.test(proc);
  if (light) { temp += roast === 'claro' ? 2 : 1; if (esp) { ratio += .3; time += 2; } why.push(['Temperatura', 'El tueste claro es denso y cuesta más extraerlo: agua algo más caliente.']); }
  if (dark) { temp -= roast === 'oscuro' ? 5 : 3; shift += .15; if (esp) ratio -= .3; why.push(['Temperatura', 'El tueste oscuro se extrae enseguida: agua más fría y molienda más gruesa para evitar amargor.']); }
  if (ferm) { temp -= 2; shift += .1; why.push(['Proceso', `En un ${c.process.toLowerCase()} bajo la temperatura para que la fermentación no tape el resto.`]); }
  else if (natural) { temp -= 1; shift += .05; why.push(['Proceso', 'Los naturales sueltan más finos y son muy solubles: un grado menos y un punto más grueso.']); }
  else if (/lavado/.test(proc) && alt >= 1800) { temp += 1; why.push(['Altitud', `A ${alt} m el grano es más denso. Un grado más ayuda a sacar dulzor.`]); }
  if (age != null && age >= 0 && age < 8) { if (!esp) bloom = 55; why.push([esp ? 'Reposo' : 'Bloom', `Lleva ${age} días tostado y aún tiene mucho gas. ${esp ? 'Conviene esperar o alargar la preinfusión.' : 'Alargo el bloom.'}`]); }
  if (age > 60) { shift -= .1; why.push(['Molienda', `Lleva ${age} días tostado. Un poco más fino para recuperar intensidad.`]); }
  if (goal === 'clarity') { ratio += esp ? .4 : .5; shift += .1; pours = Math.max(2, pours - 1); why.push(['Objetivo', 'Para ganar claridad: más agua por gramo, menos vertidos y molienda algo más gruesa.']); }
  if (goal === 'sweet') { shift -= .05; why.push(['Objetivo', 'Para ganar dulzor busco una extracción un poco más alta.']); }
  if (goal === 'body') { ratio -= esp ? .4 : 1; shift -= .1; if (m.kind === 'pour') pours += 1; why.push(['Objetivo', 'Para ganar cuerpo: menos agua por gramo, más fino y más vertidos.']); }
  if (esp) { ratio += { Ristretto: -.7, Lungo: .9, Americano: .2, Cortado: -.1, 'Flat white': -.2, Cappuccino: -.2, Latte: -.2 }[drink] || 0; if (/Cortado|white|Capp|Latte/.test(drink)) why.push(['Bebida', 'Con leche va mejor un espresso algo más concentrado.']); }
  const L = learn(brews, m.kind);
  if (L.good >= 3) {
    const a = L.ratio && clamp(L.ratio - ratio, -1, 1) / 2, b = L.temp && clamp(L.temp - temp, -2, 2) / 2;
    if (a && (!esp || drink === 'Espresso')) ratio += a; if (b) temp += b;
    why.push(['Tus gustos', `Me acerco a la media de tus ${L.good} preparaciones con 4 o más estrellas.`]);
  }
  ratio = esp ? clamp(ratio, 1.2, 4) : clamp(ratio, 11, 19);
  if (want.ratio) ratio = want.ratio; temp = want.temp ?? clamp(Math.round(temp), 80, 97);
  if (m.kind === 'pour') time = r5(time * Math.pow(dose / m.dose, .35));
  if (want.time) time = want.time;
  const gr = grindFor({ grinder, method: m, shift, brews, coffeeId: c.id });
  const o = { type: esp ? 'espresso' : 'filter', method: m.id, coffeeId: c.id || null, grinderId: grinder?.id || null, grind: gr.value, grindBasis: gr.basis, grindNote: gr.note, grindText: gr.text, dose, temp, time, goal, filter: filter || m.filters[0], source: 'engine' };
  if (esp) Object.assign(o, { yield: r1(dose * ratio), pressure: want.pressure ?? 9, preinf: Math.min(want.preinf ?? (light ? 8 : 5), time - 5), drink, prep: 'Distribuye con WDT, nivela y prensa recto con presión constante.' });
  else o.water = want.ratio ? Math.round(dose * ratio) : r5(dose * ratio);
  if (want.grind != null) Object.assign(o, { grind: want.grind, grindText: grindText(grinder, want.grind), grindBasis: 'yours', grindNote: 'Ajuste elegido por ti.' });
  Object.assign(o, custom);
  o.steps = buildSteps({ method: m, dose, water: o.water, time, pours, bloomTime: bloom, out: o.yield, preinf: o.preinf });
  o.why = why.map(([param, reason]) => ({ param, reason }));
  if (!why.length) o.why = [{ param: 'Punto de partida', reason: `Receta equilibrada para ${m.name}. Completa la ficha del café (tueste, proceso y altitud) y será más precisa.` }];
  o.expect = { balance: 'Taza equilibrada, con acidez y dulzor a la par.', clarity: 'Taza limpia, con sabores bien separados.', sweet: 'Taza redonda, con dulzor largo.', body: 'Taza con más textura e intensidad.' }[goal];
  return o;
}

/* ---------- Un cambio cada vez ---------- */
export const PARAMS = { grind: 'Molienda', temp: 'Temperatura', water: 'Agua', yield: 'Rendimiento', dose: 'Dosis', time: 'Tiempo', pours: 'Vertidos', prep: 'Preparación del puck' };
export const paramText = (p, r, g) => ({ grind: () => r.grind != null ? grindText(g, r.grind) : r.grindText || 'Sin número', temp: () => `${dec(r.temp)} °C`, water: () => `${dec(r.water)} g`, yield: () => `${dec(r.yield)} g`, dose: () => `${dec(r.dose)} g`, time: () => mmss(r.time), pours: () => `${pourCount(r)}`, prep: () => r.prep || '' })[p]?.() ?? '';
export const pourCount = r => (r.steps || []).filter(s => s.to).length;

/* Aplica un solo cambio y devuelve la versión nueva. La original no se toca. */
export function applyChange(base, ch, { method: m, grinder: g, version }) {
  const { id, u, fav, createdAt, rev, ...r } = structuredClone(base), before = paramText(ch.param, base, g);
  if (ch.param === 'grind') { r.grind = ch.value; r.grindText = ch.value != null ? grindText(g, ch.value) : ch.text; r.grindBasis = 'adjusted'; r.grindNote = 'Ajuste a partir de tu versión anterior.'; }
  else if (ch.param === 'pours') { const b = r.steps[1]?.t || 45; r.steps = buildSteps({ method: m, dose: r.dose, water: r.water, time: r.time, pours: Math.max(1, ch.value - 1), bloomTime: b }); }
  else if (ch.param === 'prep') r.prep = ch.value;
  else { r[ch.param] = ch.value; if (['water', 'yield', 'time'].includes(ch.param)) r.steps = rescale(r.steps, { water: r.water, out: r.yield, time: r.time }); }
  return { ...r, parentId: base.id, rootId: base.rootId || base.id, version, change: { param: ch.param, from: before, to: ch.param === 'grind' && ch.value == null ? ch.text : paramText(ch.param, r, g), dir: ch.dir || 0, why: ch.why || '' } };
}

/* Comprueba y acota lo que propone la IA o el motor: un parámetro, dentro de límites razonables. */
export function safeChange(ch, r, g, m) {
  if (!ch || !PARAMS[ch.param] || ch.param === 'none') return null;
  const esp = r.type === 'espresso', p = ch.param;
  if (p === 'prep') return esp && ch.text ? { param: p, value: String(ch.text).slice(0, 240), dir: 0 } : null;
  let v = num(ch.value);
  if (p === 'grind') {
    if (r.grind == null || !g) { const d = Math.sign(num(ch.dir) || 0); return d ? { param: p, value: null, dir: d, text: d < 0 ? 'Un punto más fino que la última vez' : 'Un punto más grueso que la última vez' } : null; }
    if (v == null) return null;
    const max = g.nudge[esp ? 1 : 0] * 3; v = snap(g, clamp(v, r.grind - max, r.grind + max));
    return Math.abs(v - r.grind) < g.step / 2 ? null : { param: p, value: v, dir: Math.sign(v - r.grind) };
  }
  if (v == null || (p === 'water' && esp) || (p === 'yield' && !esp) || (p === 'pours' && m.kind !== 'pour')) return null;
  const cur = p === 'pours' ? pourCount(r) : r[p], lim = { temp: [78, 98, 4], water: [r.dose * 10, r.dose * 20, r.dose * 2], yield: [r.dose, r.dose * 4.5, r.dose * .6], dose: [5, 80, Math.max(1, r.dose * .12)], time: [10, 1200, esp ? 6 : Math.max(20, r.time * .3)], pours: [2, 7, 2] }[p];
  v = clamp(clamp(v, cur - lim[2], cur + lim[2]), lim[0], lim[1]); v = p === 'pours' || p === 'time' ? Math.round(v) : r1(v);
  return v === cur ? null : { param: p, value: v, dir: Math.sign(v - cur) };
}

/* ---------- Diagnóstico ----------
   versions: [{recipe, rating}] de la misma familia, de la más antigua a la más nueva. */
export function diagnose({ recipe, brew, grinder: g, method: m, versions = [] }) {
  const T = new Set(brew.tags || []), has = (...k) => k.some(x => T.has(x)), esp = recipe.type === 'espresso', scored = versions.filter(v => v.rating);
  const best = scored.reduce((a, v) => !a || v.rating > a.rating ? v : a, null), parent = versions.find(v => v.recipe.id === recipe.parentId);
  const worse = !!(parent?.rating && brew.rating && brew.rating < parent.rating - .05);
  if (has('perfect') && T.size === 1 || !T.size && brew.rating >= 4.5) return { summary: 'No toques nada.', cause: 'La taza está donde la querías.', why: 'Cuando una receta funciona, repetirla igual es la mejor forma de saber que no fue casualidad.', change: null, keep: 'Todos los parámetros.', expect: 'El mismo resultado si mantienes agua, dosis y molienda.', baseId: recipe.id };
  const base = worse ? parent.recipe : recipe, last = recipe.change, failed = new Set();
  versions.forEach(v => { const p = versions.find(x => x.recipe.id === v.recipe.parentId); if (p?.rating && v.rating && v.rating < p.rating - .05 && v.recipe.change && p.recipe.id === base.id) failed.add(v.recipe.change.param + v.recipe.change.dir); });
  if (worse && last) failed.add(last.param + last.dir);
  const under = has('sour') * 2 + has('flat') + has('fast') * 1.5, over = has('bitter') * 2 + has('dry') * 1.5 + has('slow') * 1.5;
  const espOk = esp && (brew.time || recipe.time) >= 23 && (brew.time || recipe.time) <= 34 && !has('fast', 'slow');
  const grindTo = d => ({ param: 'grind', dir: d, value: base.grind != null && g ? base.grind + d * g.nudge[esp ? 1 : 0] : null });
  const A = {
    finer: { ch: grindTo(-1), say: 'Muele un poco más fino', why: 'Con partículas más pequeñas el agua encuentra más superficie y tarda más en pasar. Se disuelven más azúcares, que equilibran la acidez.' },
    coarser: { ch: grindTo(1), say: 'Muele un poco más grueso', why: 'Con partículas más grandes el agua pasa antes y arrastra menos compuestos amargos y secantes, que son los últimos en salir.' },
    hotter: { ch: { param: 'temp', dir: 1, value: base.temp + (esp ? 1 : 2) }, say: 'Sube la temperatura', why: 'El agua más caliente disuelve antes los azúcares. Sube la extracción sin cambiar el flujo.' },
    cooler: { ch: { param: 'temp', dir: -1, value: base.temp - (esp ? 1 : 2) }, say: 'Baja la temperatura', why: 'El agua más fría extrae menos amargor y suaviza el final sin cambiar el flujo.' },
    longer: esp ? { ch: { param: 'yield', dir: 1, value: base.yield + r1(base.dose * .2) }, say: 'Deja correr algo más el espresso', why: 'El tiempo ya es correcto. Más agua por el mismo café extrae más dulzor y baja la concentración de ácidos.' } : { ch: { param: 'time', dir: 1, value: base.time + 30 }, say: 'Alarga la infusión', why: 'En inmersión el tiempo manda: medio minuto más termina de sacar los azúcares.' },
    shorter: esp ? { ch: { param: 'yield', dir: -1, value: base.yield - r1(base.dose * .2) }, say: 'Corta antes el espresso', why: 'Lo último en salir es lo más amargo. Si cortas antes, se queda en la máquina.' } : { ch: { param: 'time', dir: -1, value: base.time - 30 }, say: 'Acorta la infusión', why: 'En inmersión el tiempo manda: medio minuto menos deja fuera parte del amargor.' },
    stronger: { ch: esp ? { param: 'yield', dir: -1, value: base.yield - r1(base.dose * .25) } : { param: 'water', dir: -1, value: r5(base.water - base.dose) }, say: esp ? 'Reduce el rendimiento' : 'Usa menos agua', why: 'El sabor está bien pero diluido. Mantener la dosis y bajar el agua concentra la taza sin cambiar la molienda.' },
    lighter: { ch: esp ? { param: 'yield', dir: 1, value: base.yield + r1(base.dose * .25) } : { param: 'water', dir: 1, value: r5(base.water + base.dose) }, say: esp ? 'Aumenta el rendimiento' : 'Usa más agua', why: 'La concentración es alta. Con más agua para la misma dosis los sabores se abren.' },
    calmer: esp ? { ch: { param: 'prep', text: 'Deshaz los grumos con WDT hasta el fondo, nivela y prensa recto. Añade un papel inferior si lo tienes.' }, say: 'Cuida la preparación del puck', why: 'Ácido y amargo a la vez suele ser canalización: el agua se cuela por un punto, que se quema, y deja el resto sin extraer.' }
      : { ch: { param: 'pours', dir: -1, value: pourCount(base) - 1 }, say: 'Haz un vertido menos', why: 'Cada vertido remueve la cama y arrastra finos que obstruyen el filtro. Con menos agitación la extracción es más uniforme y la taza, más limpia.' },
  };
  const imm = m.kind === 'immersion' || m.kind === 'press'; let order, cause;
  if (under && over) { cause = 'Hay señales de falta y de exceso de extracción a la vez. Suele ser una extracción desigual.'; order = ['calmer', 'coarser', 'cooler']; }
  else if (under) { cause = has('fast') ? 'El agua ha pasado demasiado deprisa y el café se ha quedado corto de extracción.' : 'La acidez sale primero y el dulzor después. La extracción se ha quedado corta.'; order = espOk ? ['longer', 'hotter', 'finer'] : imm ? ['finer', 'longer', 'hotter'] : ['finer', 'hotter', ...(esp ? ['longer'] : [])]; }
  else if (over) { cause = has('slow') ? 'El agua ha tardado demasiado y ha arrastrado compuestos amargos.' : 'Se ha extraído de más: aparecen los compuestos amargos y secantes del final.'; order = has('dry') && !has('bitter', 'slow') && m.kind === 'pour' ? ['calmer', 'coarser', 'cooler'] : espOk ? ['shorter', 'cooler', 'coarser'] : imm ? ['coarser', 'shorter', 'cooler'] : ['coarser', 'cooler', ...(esp ? ['shorter'] : ['calmer'])]; }
  else if (has('muddy')) { cause = 'Demasiados finos o demasiada agitación mezclan los sabores.'; order = ['coarser', 'calmer', 'lighter']; }
  else if (has('weak')) { cause = 'La extracción parece correcta, pero hay poca concentración.'; order = ['stronger', 'finer']; }
  else if (has('strong')) { cause = 'La extracción parece correcta, pero hay demasiada concentración.'; order = ['lighter', 'coarser']; }
  else return { summary: 'Necesito una pista más.', cause: 'Con la valoración sola no sé hacia dónde ir.', why: 'Marca lo que has notado, por ejemplo acidez, amargor o falta de cuerpo, y te propongo un cambio concreto.', change: null, keep: '', expect: '', baseId: recipe.id, unsure: true };
  if (under && !over && has('weak') && !has('sour', 'fast')) order = ['finer', 'stronger'];
  // Se salta lo que ya empeoró la taza y lo que no se puede mover más
  let pick, change;
  for (const k of order) { const a = A[k], c = safeChange(a.ch, base, g, m); if (c && !failed.has(c.param + (c.dir || 0))) { pick = a; change = c; break; } }
  if (!change) return { summary: 'Has probado los cambios más claros.', cause, why: 'Las variaciones evidentes ya han empeorado la taza. Vuelve a la versión mejor valorada y prueba otra agua, otro filtro u otro objetivo de sabor.', change: null, keep: '', expect: '', baseId: best?.recipe.id || recipe.id };
  const v = versions.find(x => x.recipe.id === base.id)?.recipe.version || 1;
  return { summary: `${pick.say}.`, cause: worse ? `La versión anterior te gustó más, así que parto de ella (v${v}). ${cause}` : cause, why: pick.why, change, keep: `Mantén igual ${Object.entries({ grind: 'la molienda', temp: 'la temperatura', [esp ? 'yield' : 'water']: esp ? 'el rendimiento' : 'el agua', dose: 'la dosis' }).filter(([k]) => k !== change.param).map(x => x[1]).join(', ')}. Así sabrás qué ha hecho el cambio.`,
    expect: under && !over ? 'Más dulzor y una acidez mejor integrada.' : over && !under ? 'Un final más limpio, con menos amargor.' : has('weak') ? 'Más cuerpo e intensidad.' : has('strong') ? 'Una taza más ligera y abierta.' : 'Sabores más limpios y definidos.', baseId: base.id };
}

/* Entiende una receta escrita o dictada: «18 g, 36 g, 28 s, 93°», «15 gramos, ratio 1:16, 2:40, molienda 5» */
export function readRecipe(text, esp) {
  let s = ' ' + String(text || '').toLowerCase().replace(/(\d),(\d)/g, '$1.$2') + ' ', m; const o = {}, N = '(\\d+(?:\\.\\d+)?)';
  const take = (re, f) => { m = new RegExp(re).exec(s); if (m && f(m) !== false) s = s.slice(0, m.index) + ' ; ' + s.slice(m.index + m[0].length); };
  take(`pre-?infusi[oó]n\\D{0,6}?${N}\\s*(?:segundos|seg|s)?`, m => { o.preinf = +m[1]; }); take(`${N}\\s*(?:segundos|seg|s)?\\s*(?:de )?pre-?infusi[oó]n`, m => { o.preinf = +m[1]; });
  take(`${N}\\s*(?:bares|bar)\\b`, m => { o.pressure = +m[1]; });
  take(`(?:molienda|molino|clics?|clicks?|punto)\\D{0,6}?${N}`, m => { o.grind = +m[1]; }); take(`${N}\\s*(?:clics?|clicks?)`, m => { o.grind = +m[1]; });
  take(`ratio\\s*(?:de )?(?:1\\s*(?:[:/]|a)\\s*)?${N}`, m => { o.ratio = +m[1]; });
  take(`\\b1\\s*(?:[:/]|a)\\s*${N}(?!\\s*(?:min|m\\b))`, m => { const r = +m[1]; if (!(esp ? r >= 1 && r <= 5 : r >= 10 && r <= 20) || /^0/.test(m[1])) return false; o.ratio = r; });
  take(`${N}\\s*(?:°|º|grados|c\\b)\\s*c?\\b`, m => { o.temp = +m[1]; }); take(`${N}\\s*(?:°|º)`, m => { o.temp = +m[1]; });
  take('(\\d+)\\s*(?::|min(?:utos?)?\\b(?:\\s*y)?|m\\b)\\s*(\\d{1,2})?\\s*(?:segundos|seg|s\\b)?', m => { o.time = m[1] * 60 + +(m[2] || 0); }); take(`${N}\\s*(?:segundos|seg|s)\\b`, m => { o.time = +m[1]; });
  take(`${N}\\s*(?:gramos|gr|g)?\\s*(?:de )?(?:agua|en (?:la )?taza)`, m => { o.out = +m[1]; }); take(`${N}\\s*(?:gramos|gr|g)?\\s*(?:de )?caf[eé]`, m => { o.dose = +m[1]; }); take(`${N}\\s*ml\\b`, m => { o.out = +m[1]; });
  const left = [...s.matchAll(new RegExp(`${N}\\s*(?:gramos|gr|g)\\b`, 'g'))].map(x => +x[1]).sort((a, b) => a - b);
  if (o.dose == null && left.length) o.dose = left.shift(); if (o.out == null && left.length) o.out = left.pop();
  if (o.dose != null && (o.dose < 5 || o.dose > 80)) delete o.dose; if (o.temp != null && (o.temp < 60 || o.temp > 100)) delete o.temp;
  if (o.out && o.dose) o.ratio = o.out / o.dose; return o;
}
