import test from 'node:test'; import assert from 'node:assert/strict';
import { makeRecipe, diagnose, applyChange, safeChange, grindFor, grindText, buildSteps, pourCount, readRecipe } from '../public/js/engine.js';
import { METHODS, GRINDERS, methodOf } from '../public/js/data.js';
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
  assert.equal(d.baseId, 'a'); assert.equal(d.change.param, 'temp');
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

test('entiende recetas escritas o dictadas', () => {
  const near = (a, b) => assert.ok(Math.abs(a - b) < .01, `${a} no es ${b}`);
  let r = readRecipe('18 g, 36 g, 28 s, 93°', true); assert.equal(r.dose, 18); near(r.ratio, 2); assert.equal(r.time, 28); assert.equal(r.temp, 93);
  r = readRecipe('15 gramos de café, 250 de agua, 2:40, 94 grados y molienda 5,2', false); assert.equal(r.dose, 15); near(r.ratio, 250 / 15); assert.equal(r.time, 160); assert.equal(r.temp, 94); assert.equal(r.grind, 5.2);
  r = readRecipe('20 g 1:16 en 3 minutos y 10 segundos', false); assert.equal(r.dose, 20); near(r.ratio, 16); assert.equal(r.time, 190);
  r = readRecipe('18,5 gramos, 40 en taza, 30 segundos, 9 bares, preinfusión de 6 segundos', true); assert.equal(r.dose, 18.5); near(r.ratio, 40 / 18.5); assert.equal(r.time, 30); assert.equal(r.pressure, 9); assert.equal(r.preinf, 6);
  r = readRecipe('16 g, 256 g, 1:45', false); assert.equal(r.time, 105); near(r.ratio, 16);
  assert.deepEqual(readRecipe('hola', false), {}); assert.deepEqual(readRecipe('', true), {});
});
