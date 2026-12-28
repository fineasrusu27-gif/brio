import test from 'node:test'; import assert from 'node:assert/strict';
import { makeRecipe, diagnose, applyChange, safeChange, grindFor, grindText, buildSteps, pourCount } from '../public/js/engine.js';
import { METHODS, GRINDERS, methodOf, lent, cleanGear } from '../public/js/data.js';
const G = id => GRINDERS.find(g => g.id === id), M = methodOf;
test('todas las combinaciones dan pasos ordenados que suman el agua', () => {
  for (const m of Object.keys(METHODS)) for (const g of [...GRINDERS, null]) for (const roast of ['', 'Claro', 'Oscuro']) for (const goal of ['balance', 'clarity', 'sweet', 'body']) for (const dose of [10, 15, 30, 60]) {
    const r = makeRecipe({ coffee: { roast, process: 'Natural' }, method: M(m), grinder: g, goal, dose });
    const w = r.type === 'espresso' ? r.yield : r.water;
    assert.equal(Math.max(...r.steps.map(s => s.to || 0)), w, m);
    r.steps.forEach((s, i) => { assert.ok(Number.isFinite(s.t)); if (i) assert.ok(s.t > r.steps[i - 1].t, `${m} ${goal} ${dose} ${JSON.stringify(r.steps)}`); });
    let p = 0; r.steps.forEach(s => { if (s.to) { assert.ok(s.to > p, JSON.stringify(r.steps)); p = s.to; } });
    if (r.grind != null) assert.ok(r.grind >= g.min && r.grind <= g.max);
  }
});
test('no inventa molienda sin datos', () => {
  const r = grindFor({ grinder: G('ek43'), method: M('v60') }); assert.equal(r.value, null); assert.match(r.note, /No hay datos fiables/);
  assert.equal(grindFor({ grinder: G('ode2'), method: M('espresso') }).value, null);
});
test('tu historial manda sobre el dato publicado', () => {
  const r = grindFor({ grinder: G('c40'), method: M('v60'), brews: [{ grinderId: 'c40', method: 'v60', grind: 27, rating: 4.5, at: 1 }] });
  assert.equal(r.value, 27); assert.equal(r.basis, 'yours');
});
test('la escala del Ode se escribe en tercios', () => { assert.equal(grindText(G('ode2'), 4 + 1 / 3), '4.1'); assert.equal(grindText(G('ode2'), 5), '5'); });
const base = () => ({ id: 'a', version: 1, ...makeRecipe({ coffee: {}, method: M('v60'), grinder: G('c40') }) });
test('ácido y poco dulce: solo cambia la molienda, más fina, y la original queda intacta', () => {
  const r = base(), copy = structuredClone(r), d = diagnose({ recipe: r, brew: { tags: ['sour', 'flat'], rating: 3 }, grinder: G('c40'), method: M('v60'), versions: [{ recipe: r, rating: 3 }] });
  assert.equal(d.change.param, 'grind'); assert.equal(d.change.value, r.grind - 2);
  const n = applyChange(r, d.change, { method: M('v60'), grinder: G('c40'), version: 2 });
  assert.deepEqual(r, copy); assert.equal(n.parentId, 'a'); assert.equal(n.rootId, 'a'); assert.equal(n.version, 2);
  for (const k of ['temp', 'water', 'dose', 'time']) assert.equal(n[k], r[k]); assert.deepEqual(n.steps, r.steps);
});
test('si el cambio empeora, vuelve a la versión buena y prueba otra cosa', () => {
  const r = base(), v2 = { ...applyChange(r, { param: 'grind', value: r.grind - 2, dir: -1 }, { method: M('v60'), grinder: G('c40'), version: 2 }), id: 'b' };
  const d = diagnose({ recipe: v2, brew: { tags: ['sour'], rating: 2 }, grinder: G('c40'), method: M('v60'), versions: [{ recipe: r, rating: 3.5 }, { recipe: v2, rating: 2 }] });
  assert.equal(d.baseId, 'a'); assert.equal(d.change.param, 'pours');
});
test('espresso aguado reduce el rendimiento y sus pasos', () => {
  const m = M('espresso'), r = { id: 'e', ...makeRecipe({ coffee: {}, method: m, grinder: G('niche') }) }, d = diagnose({ recipe: r, brew: { tags: ['weak'], rating: 3 }, grinder: G('niche'), method: m, versions: [] });
  assert.equal(d.change.param, 'yield'); assert.ok(d.change.value < r.yield);
  const n = applyChange(r, d.change, { method: m, grinder: G('niche'), version: 2 }); assert.equal(n.steps.at(-1).to, n.yield); assert.match(n.steps.at(-1).label, new RegExp(String(n.yield).replace('.', ',')));
});
test('perfecto no cambia nada; sin pistas, pregunta', () => {
  const r = base(), q = tags => diagnose({ recipe: r, brew: { tags, rating: 3 }, grinder: G('c40'), method: M('v60'), versions: [] });
  assert.equal(q(['perfect']).change, null); assert.ok(q([]).unsure);
});
test('lo que proponga la IA se acota', () => {
  const r = base(); assert.equal(safeChange({ param: 'temp', value: 140 }, r, G('c40'), M('v60')).value, 97 > r.temp + 4 ? r.temp + 4 : 97);
  assert.equal(safeChange({ param: 'grind', value: 0 }, r, G('c40'), M('v60')).value, r.grind - 6);
  assert.equal(safeChange({ param: 'nada', value: 1 }, r, G('c40'), M('v60')), null);
  const s = applyChange(r, safeChange({ param: 'pours', value: 3 }, r, G('c40'), M('v60')), { method: M('v60'), grinder: G('c40'), version: 2 }); assert.equal(pourCount(s), 3);
});

test('los esquemas de la IA no mezclan enum con tipos múltiples (la API los rechaza con un 400)', async () => {
  const { SCHEMAS } = await import('../public/js/prompts.js');
  const walk = (o, p) => { if (!o || typeof o !== 'object') return; assert.ok(!(o.enum && Array.isArray(o.type)), p); for (const [k, v] of Object.entries(o)) walk(v, p + '.' + k); };
  walk(SCHEMAS, 'SCHEMAS');
});
test('la temperatura es siempre el último cambio que propone', () => {
  for (const id of ['v60', 'espresso', 'aeropress']) for (const tags of [['sour'], ['bitter'], ['sour', 'flat'], ['bitter', 'dry']]) for (const time of [24, 28, 32]) {
    const m = methodOf(id), r = { ...makeRecipe({ method: m }), id: 'a' }, d = diagnose({ recipe: r, brew: { tags, rating: 3, time: id === 'espresso' ? time : r.time }, method: m, versions: [{ recipe: r, rating: 3 }] });
    assert.ok(d.change && d.change.param !== 'temp', `${id} ${tags} ${time}: ${d.change?.param}`); }
});
test('presión y preinfusión se pueden apagar', () => {
  const r = makeRecipe({ method: methodOf('espresso'), off: { pressure: true, preinf: true } }); assert.equal(r.pressure, null); assert.equal(r.preinf, null); assert.equal(r.dose, 18); assert.ok(!r.steps.some(s => /Preinf/.test(s.label)));
});

test('marcos retirados: pasan al clásico y el oro no se escapa', async () => {
  const { fit, gifted, ringOf } = await import('../public/js/themes.js');
  assert.equal(fit('silver'), ringOf('steel')); assert.equal(fit('fx_ruby.steel_rope_star_4_111_EVA'), ringOf('ruby')); assert.equal(fit('halo-210', true), 'boss'); assert.equal(fit('halo'), ringOf('steel')); assert.equal(fit(ringOf('gold')), ''); assert.equal(fit('boss'), ''); assert.equal(fit('boss-201', true), 'boss-201'); assert.equal(fit('mist+heart1'), 'mist');
  assert.deepEqual(gifted(['duo', 'hearts', 'velvet', 'premium']), [ringOf('rose'), 'velvet', 'premium']);
});

test('equipo leído en una foto: se comprueba y no inventa', () => {
  const vacio = { machine: '', grinder: '', grinder_id: '', method: '', pressure: 'no_se', preinf: 'no_se', sure: 'no', other: '' };
  assert.equal(cleanGear(vacio), null); assert.equal(cleanGear(null), null);
  const a = cleanGear({ ...vacio, machine: '  Lelit   Bianca ', grinder: 'Mazzer Philos', grinder_id: 'philos', pressure: 'si', sure: 'si' });
  assert.deepEqual([a.machine, a.grinderId, a.method, a.off, a.sure], ['Lelit Bianca', 'cat:philos', 'espresso', { pressure: false, preinf: true }, true]);
  assert.equal(cleanGear({ ...vacio, grinder: 'Eureka Mignon', grinder_id: 'nada', method: 'constructor' }).grinderId, 'otro:Eureka Mignon');
  assert.equal(cleanGear({ ...vacio, other: 'una Nespresso' }).method, '');
  const g = lent('otro:Eureka Mignon'), r = makeRecipe({ method: M('espresso'), grinder: g }); assert.equal(r.grind, null); assert.equal(r.grinderId, 'otro:Eureka Mignon'); assert.match(r.grindNote, /No hay datos fiables/);
  assert.ok(makeRecipe({ method: M('v60'), grinder: lent('cat:c40') }).grind >= 15); assert.equal(lent('cat:nada'), null); assert.equal(lent('abc'), null);
});

test('juegos: la rueda respeta lo que decide quien lleva la app', async () => {
  const { GAMES, SLUGS, gameOf, setGames, inPlay, cleanGames } = await import('../public/js/games.js'), d = new Date(2027, 0, 5);
  assert.equal(new Set(Array.from({ length: SLUGS.length }, (_, i) => gameOf(new Date(2027, 0, 1 + i)))).size, GAMES.length, 'salen todos, sin repetir');
  setGames({ day: '2027-01-05', id: 'quiz', off: ['tower', 'fly'] }); assert.equal(gameOf(d), 'quiz'); assert.ok(!inPlay().includes('tower')); for (let i = 0; i < 40; i++) if (i !== 4) assert.ok(!['tower', 'fly'].includes(gameOf(new Date(2027, 0, 1 + i)))); setGames(null);
  assert.equal(cleanGames({ day: '', id: '', off: [], free: true }), null); assert.equal(cleanGames({ off: SLUGS }), null, 'siempre queda alguno'); assert.deepEqual(cleanGames({ day: '2027-01-05', id: 'x', off: ['quiz', '<b>'], free: false }), { off: ['quiz'], free: false });
});
test('ranking: puntos comparables, mismo azar cada día y marcas imposibles fuera', async () => {
  const { SLUGS, scored, pointsOf, possible, monday, dayNo, sow } = await import('../public/js/games.js'), G = await import('../public/js/games.js'), L = SLUGS.filter(scored); assert.equal(L.length, 12); assert.ok(!scored('latte') && !scored('toString'));
  for (const s of L) { assert.equal(pointsOf(s, 0), 0); let was = 0; for (const n of [1, 5, 10]) { const v = pointsOf(s, n); assert.ok(v >= was && v <= 1000 && Number.isInteger(v)); was = v; } }
  sow('20000fly'); const a = [G.R(), G.R()]; sow('20000fly'); assert.deepEqual([G.R(), G.R()], a); sow('20001fly'); assert.notEqual(G.R(), a[0]); sow(); assert.equal(G.R, Math.random);
  assert.ok(possible('fly', 10, 12)); assert.ok(!possible('fly', 100, 5)); assert.ok(!possible('quiz', 11, 99)); assert.ok(!possible('fly', 1.5, 99));
  const d = dayNo(new Date(2026, 11, 28)); assert.equal(monday(d), d, 'el 28 de diciembre de 2026 es lunes'); assert.equal(monday(d + 6), d); assert.equal(monday(d - 1), d - 7);
});
