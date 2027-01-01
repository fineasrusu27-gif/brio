import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const store = new Map(); globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }; globalThis.document ??= { documentElement: {} };
const en = await import('../public/js/en.js'), ro = await import('../public/js/ro.js'), { applyLang, tr, savedLang } = await import('../public/js/i18n.js');
test('rumano: los mismos textos y reglas que en inglés', () => {
  assert.deepEqual(Object.keys(en.words).filter(k => !ro.words[k]), []); assert.deepEqual(Object.keys(ro.words).filter(k => !en.words[k]), []);
  const R = new Set(ro.rules.map(r => String(r[0]))); assert.deepEqual(en.rules.filter(r => !R.has(String(r[0]))).map(r => String(r[0])), []);
  const file = fs.readFileSync(new URL('../public/js/ro.js', import.meta.url), 'utf8'); assert.ok(!/[şţŞŢ]/.test(file), 'ș y ț van con coma, no con cedilla');
  for (const [k, v] of Object.entries(ro.words)) if (k !== 'Español') assert.ok(!/[ñ¿¡]/.test(v), v);
});
test('rumano: plurales con «de», decimales e idioma guardado', async () => {
  await applyLang('ro'); assert.equal(savedLang(), 'ro');
  for (const [a, b] of [['1 café', '1 cafea'], ['5 cafés', '5 cafele'], ['19 fotos', '19 poze'], ['20 fotos', '20 de poze'], ['101 fotos', '101 poze'], ['100 fotos', '100 de poze'], ['1000 puntos', '1000 de puncte'], ['0 puntos', '0 puncte'], ['7,5 vueltas', '7,5 ture'], ['Queda 1 día', 'Încă 1 zi'], ['Quedan 3 h', 'Încă 3 h'], ['Hola, Ana, ¿qué te preparas hoy?', 'Bună, Ana, ce cafea îți faci azi?'], ['Kenia', 'Kenya'], ['Italia', 'Italia'], ['Alemania', 'Germania']]) assert.equal(tr(a), b);
  await applyLang('xx'); assert.equal(savedLang(), 'ro'); await applyLang('es'); assert.equal(tr('5 cafés'), '5 cafés');
});
