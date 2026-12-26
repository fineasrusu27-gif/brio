// AI Barista: pregunta a Claude y comprueba la respuesta. Si no está disponible, responde el motor de reglas y la app lo dice.
import { lang } from './i18n.js';
import { state, backend, grinder as grinderBy, grinders, brews, family, get, list } from './store.js';
import { coffeeFacts, recipeFacts, brewFacts, grinderFacts } from './prompts.js';
import { diagnose, learn, makeRecipe, safeChange, num, clamp, grindText, snap, buildSteps } from './engine.js';
import { GOALS, PROCESSES, ROASTS, TAGS } from './data.js';
export const aiError = c => ({ permiso: 'No has dado permiso para usar Claude.', limite: 'Has llegado al tope de consultas de hoy.', 'ia-ocupada': 'La IA está saturada.', red: 'No hay conexión.', 'sin-ia': 'La IA no está configurada.', 'sin-acceso': 'Tu acceso a la IA ha terminado.', 'clave-ia': 'La clave de la IA no funciona.' }[c] || 'La IA no ha respondido bien.');
const blobToB64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
const str = (v, n = 400) => typeof v === 'string' ? v.trim().slice(0, n) : '';
const tastes = kind => { const L = learn(brews(), kind); return { valoradas: L.rated, con_4_o_mas: L.good, ratio_medio: L.ratio && +L.ratio.toFixed(1), temperatura_media: L.temp && +L.temp.toFixed(1), quejas: Object.fromEntries(Object.entries(L.tags).map(([k, v]) => [TAGS[k], v])) }; };
const history = (r, g) => brews().filter(b => b.rating && ((r.coffeeId && b.coffeeId === r.coffeeId) || (g && b.grinderId === g.id && b.method === r.method))).slice(0, 8).map(b => ({ cafe: b.coffeeName, ...brewFacts(b) }));

export async function aiRecipe(input) {
  const base = makeRecipe({ ...input, brews: brews() }); if (!state.ai) return { recipe: base };
  const { method: m, grinder: g, coffee: c } = input, esp = base.type === 'espresso';
  try {
    const a = await backend.ask('recipe', { ...(lang === 'en' && { idioma: 'en' }),  cafe: c && Object.keys(c).length ? coffeeFacts(c) : null, metodo: { nombre: m.name, tipo: m.kind }, molino: grinderFacts(g), objetivo: GOALS[input.goal], fijado_por_la_persona: Object.keys(input.want || {}), la_maquina_no_ajusta: Object.keys(input.off || {}).filter(k => input.off[k]).map(k => ({ pressure: 'presión', preinf: 'preinfusión' })[k]), equipo: recipeFacts(input.custom || {}), punto_de_partida: { ...recipeFacts(base), nota_molienda: base.grindNote }, gustos: tastes(m.kind), preparaciones_anteriores: history({ coffeeId: c?.id, method: m.id }, g) });
    const r = { ...base, source: 'ai' };
    r.temp = Math.round(clamp(num(a.temp) ?? base.temp, 78, 98));
    if (esp) { r.yield = Math.round(clamp(num(a.yield) ?? base.yield, r.dose, r.dose * 4.5) * 10) / 10; r.preinf = Math.round(clamp(num(a.preinf) ?? base.preinf, 0, 20)); r.prep = str(a.prep) || base.prep; } else r.water = Math.round(clamp(num(a.water) ?? base.water, r.dose * 10, r.dose * 20));
    r.time = Math.round(clamp(num(a.time) ?? base.time, base.time * .5, base.time * 1.8));
    if (g && num(a.grind) != null && !(esp && g.noEspresso) && (base.grind != null || history({ coffeeId: c?.id, method: m.id }, g).length)) { r.grind = snap(g, num(a.grind)); r.grindText = grindText(g, r.grind); r.grindNote = (str(a.grind_note, 240) || base.grindNote); r.grindBasis = base.grindBasis; }
    const w0 = input.want || {}; if (w0.ratio) r[esp ? 'yield' : 'water'] = base[esp ? 'yield' : 'water']; for (const k of ['temp', 'time', 'preinf', 'grind']) if (w0[k] != null) r[k] = base[k]; if (w0.grind != null) Object.assign(r, { grindText: base.grindText, grindNote: base.grindNote, grindBasis: base.grindBasis }); if (esp) r.preinf = input.off?.preinf ? null : Math.min(r.preinf, r.time - 5);
    r.steps = !(esp && input.off?.preinf) && steps(a.steps, r) || buildSteps({ method: m, dose: r.dose, water: r.water, time: r.time, pours: m.pours, out: r.yield, preinf: r.preinf });
    const w = (a.why || []).filter(x => x?.reason).slice(0, 4).map(x => ({ param: str(x.param, 40), reason: str(x.reason) })); if (w.length) r.why = w; r.expect = str(a.expect) || base.expect;
    return { recipe: r };
  } catch (e) { return { recipe: base, error: aiError(e.code) }; }
}
/* Los pasos de la IA solo se aceptan si el tiempo avanza y el agua cuadra */
function steps(s, r) {
  if (!Array.isArray(s) || s.length < 2 || s.length > 12) return null;
  const total = r.water || r.yield, o = s.map((x, i) => ({ t: Math.round(num(x?.t) ?? -1), label: str(x?.label, 60), note: str(x?.note, 160), ...(num(x?.to) > 0 && { to: Math.round(num(x.to) * 10) / 10 }), ...(i === s.length - 1 && { end: true }) }));
  let t = -1, w = 0; for (const x of o) { if (!x.label || x.t <= t && !(t === 0 && x.t === 0)) return null; t = x.t; if (x.to) { if (x.to <= w) return null; w = x.to; } }
  if (o[0].t !== 0 || Math.abs(w - total) > .6 || Math.abs(o.at(-1).t - r.time) > 1) return null; return o;
}
export const versionsOf = r => family(r.rootId || r.id).map(x => { const v = brews().filter(b => b.recipeId === x.id && b.rating); return { recipe: x, rating: v.length ? v.reduce((a, b) => a + b.rating, 0) / v.length : null, n: v.length }; });

export async function aiDiagnose({ recipe: r, brew, method: m }) {
  const g = grinderBy(r.grinderId), versions = versionsOf(r), local = { ...diagnose({ recipe: r, brew, grinder: g, method: m, versions }), source: 'engine' };
  if (!state.ai) return local;
  if ((brew.tags || []).length === 1 && brew.tags[0] === 'perfect' && !brew.comment) return local;
  try {
    const best = versions.filter(v => v.rating).reduce((a, v) => !a || v.rating > a.rating ? v : a, null), c = get('coffee', r.coffeeId) || r.about;
    const a = await backend.ask('diagnose', { ...(lang === 'en' && { idioma: 'en' }),  cafe: c && coffeeFacts(c), metodo: { nombre: m.name, tipo: m.kind }, molino: grinderFacts(g), objetivo: GOALS[r.goal], receta_actual: recipeFacts(r), resultado: brewFacts(brew), versiones: versions.map(v => ({ version: v.recipe.version || 1, valoracion: v.rating, cambio: v.recipe.change, ...recipeFacts(v.recipe), steps: undefined })), mejor_version: best?.recipe.version ?? null, gustos: tastes(m.kind), otras_preparaciones: history(r, g), propuesta_por_reglas: { accion: local.summary, cambio: local.change } });
    /* La temperatura es el último recurso: antes, molienda o tiempo */
    if (a.param === 'temp' && local.change && local.change.param !== 'temp') return local;
    const base = a.base === 'best' && best ? best.recipe : r, raw = a.param === 'none' ? null : { param: a.param, value: a.value, dir: { finer: -1, coarser: 1 }[a.direction], text: a.prep_text }, change = raw && safeChange(raw, base, g, m);
    if (raw && !change || !str(a.summary) || !str(a.why)) return { ...local, error: 'La propuesta de la IA no era válida.' };
    if (raw && change.param !== 'prep' && change.value != null && num(a.value) != null && Math.abs(change.value - num(a.value)) > Math.max(.6, (g?.step || 0))) return { ...local, error: 'La IA proponía un cambio demasiado grande.' };
    return { summary: str(a.summary), cause: str(a.cause), why: str(a.why), keep: str(a.keep), expect: str(a.expect), change, baseId: base.id, source: 'ai' };
  } catch (e) { return { ...local, error: aiError(e.code) }; }
}
export async function scanBag(blob) {
  const a = await backend.ask('scan', null, state.mode === 'server' ? await blobToB64(blob) : blob), o = {};
  for (const k of ['name', 'roaster', 'country', 'region', 'farm', 'producer', 'altitude', 'process']) if (str(a[k], 120)) o[k] = str(a[k], 120);
  if (ROASTS.includes(a.roast)) o.roast = a.roast; if (/^\d{4}-\d\d-\d\d$/.test(a.roastDate)) o.roastDate = a.roastDate; if (num(a.weight) > 0) o.weight = num(a.weight);
  for (const k of ['varieties', 'notes']) if (Array.isArray(a[k])) { const v = a[k].map(x => str(x, 40)).filter(Boolean).slice(0, 12); if (v.length) o[k] = v; }
  if (o.process) o.process = PROCESSES.find(p => p.toLowerCase() === o.process.toLowerCase()) || o.process; return o;
}

/* Conversación con el barista: la pregunta, lo hablado antes y lo que la app sabe de tus cafés */
export async function askBarista(question, talk) {
  const a = await backend.ask('ask', { ...(lang === 'en' && { idioma: 'en' }),  pregunta: question.slice(0, 600), conversacion: talk.slice(-6).map(t => ({ [t.me ? 'persona' : 'barista']: t.text.slice(0, 900) })), cafes: list('coffee').filter(c => !c.finished).slice(0, 10).map(coffeeFacts), molinos: grinders().map(grinderFacts), ultimas_preparaciones: brews().slice(0, 6).map(b => ({ cafe: b.coffeeName, ...brewFacts(b) })), gustos: { filtro: tastes('pour'), espresso: tastes('espresso') } });
  if (!str(a.answer)) throw Object.assign(new Error('ia'), { code: 'ia' });
  return { text: str(a.answer, 1800), next: (a.next || []).map(x => str(x, 80)).filter(Boolean).slice(0, 3) };
}
