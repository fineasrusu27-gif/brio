import { html, useState, useEffect, useRef, asis, go, back, dec, mmss, fshort, join, plural, sheet, closeSheet, toast, ask, Icon, debounce, lang } from '../lib.js';
import { api, save, prefs, setPrefs, get, grinder, backend, photoUrl, list, touch } from '../store.js';
import { Head, Section, Row, Empty, PhotoPick, Cups, choose, Art } from '../ui.js';
import { circle, refresh, say, shareLink, social, link, unread, WHY } from '../social.js';
import { method, allMethods, recipeName, recipeSub, way, coffeeTitle, hasAbout, grindOf, menu, coffeeOf } from '../shared.js';
import { Face, tint, myName, mine } from '../face.js';
import { Card, PhotoIn } from './card.js';
import { openCode } from './gifts.js';
import { Bell } from '../notices.js';
import { demoOn, setDemo } from '../demo.js';
import { Perks } from '../premium.js';
export { Face };
const at = p => p.handle ? '@' + p.handle : '';
const next = html`<${Icon} n="next" s=${18} />`;

/* Elegir @usuario: hasta entonces nadie te ve */
function Who({ then }) {
  const m = circle.me || {}, [d, set] = useState({ handle: m.handle || '', name: m.handle ? m.name : myName() || m.name || '', bio: m.bio || '' }), [err, setE] = useState(''), [busy, setB] = useState(false), f = k => ({ value: d[k], onInput: e => set({ ...d, [k]: e.target.value }) });
  const send = async e => { e.preventDefault(); setE(''); setB(true); try { await api('member', d); await refresh(); closeSheet(); then?.(); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); setB(false); } };
  return html`<form onSubmit=${send} class="form stack" style="gap:20px"><p class="dim">Así te encuentran tus amigos. Tu correo no se enseña nunca.</p><div class="field"><label for="w-h">Usuario</label><input id="w-h" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="21" placeholder="cafedesabado" ...${f('handle')} /></div><div class="field"><label for="w-n">Nombre</label><input id="w-n" maxlength="40" autocomplete="given-name" ...${f('name')} /></div><div class="field"><label for="w-b">Sobre ti</label><textarea id="w-b" rows="2" maxlength="160" placeholder="Filtro por la mañana, cortado por la tarde" ...${f('bio')} /></div>${err && html`<p class="err" role="alert">${err}</p>`}<button class="btn" disabled=${busy}>GUARDAR</button></form>`;
}
export const editMe = then => sheet(circle.me?.handle ? 'Mi perfil' : 'Elige tu usuario', () => html`<${Who} then=${then} />`);
const withMe = async run => { try { if (!circle.me) await refresh(); } catch (e) { return say(e); } circle.me.handle ? run() : editMe(() => setTimeout(run, 300)); };

/* Compartir una receta o lo que sea */
export const pack = r => { const c = coffeeOf(r), m = method(r.method), g = grinder(r.grinderId); return { type: r.type, method: r.method, methodName: m.name, kind: m.kind, pours: m.pours, title: r.title || '', dose: r.dose, water: r.water, yield: r.yield, temp: r.temp, time: r.time, preinf: r.preinf, pressure: r.pressure, drink: r.drink, filter: r.filter, grindText: grindOf(r), grinder: g ? `${g.brand} ${g.model}` : '', steps: r.steps, coffee: c && { name: c.name, roaster: c.roaster, country: c.country, process: c.process } }; };
/* De una receta compartida: el café por delante y debajo cómo se hizo */
export const nameOf = r => { const own = r.title && r.title !== r.methodName && r.title !== way(r) ? r.title : '', c = coffeeTitle(r.coffee); return [own || c || way(r), join(own && c, (own || c) && way(r), r.coffee?.roaster)]; };
function Write({ recipe, pic = '' }) {
  const [text, set] = useState(''), [photo, setP] = useState(pic), [scope, setS] = useState(circle.scope || 'all'), [busy, setB] = useState(false), sent = useRef(false), last = useRef(''); last.current = photo;
  useEffect(() => () => { if (!sent.current && last.current) backend.dropPhoto(last.current); }, []);
  const send = async () => { setB(true); try { await api('post', { text, photo, scope, recipe: recipe && pack(recipe) }); sent.current = true; circle.scope = scope; closeSheet(); stale(); toast('Compartido', location.hash.startsWith('#wall') ? undefined : { label: 'Ver', run: () => go('wall') }); } catch (e) { say(e); setB(false); } };
  return html`${recipe && html`<div class="rmini"><b>${recipeName(recipe)}</b><small>${recipeSub(recipe)}</small></div>`}<div class="field"><label for="p-t">${recipe ? 'Di algo, si quieres' : '¿Qué quieres contar?'}</label><textarea id="p-t" rows="3" maxlength="600" value=${text} onInput=${e => set(e.target.value)} /></div><${PhotoPick} id="p-f" value=${photo} onChange=${x => { if (!x && photo) backend.dropPhoto(photo); setP(x); }} />
    <div class="par"><span class="plab">Lo ven</span><div class="seg mini" role="group" aria-label="Lo ven">${[['all', 'Todos'], ['friends', 'Amigos']].map(([k, t]) => html`<button aria-pressed=${scope === k} onClick=${() => setS(k)}>${t}</button>`)}</div></div><div class="stack gap"><button class="btn" disabled=${busy || !(recipe || text.trim() || photo)} onClick=${send}>${busy ? 'Un momento…' : 'COMPARTIR'}</button></div>`;
}
const shareRecipe = () => { const R = list('recipe').sort((a, b) => b.createdAt - a.createdAt), seen = new Set(), v = R.filter(r => { const k = r.rootId || r.id; return !seen.has(k) && seen.add(k); }); if (!v.length) return toast('Aún no tienes recetas', { label: 'Crear', run: () => go('start') }); choose('¿Qué receta?', v.map(r => ({ id: r.id, title: recipeName(r), sub: recipeSub(r) })), id => share(get('recipe', id))); };
export const share = recipe => withMe(() => sheet(recipe ? 'Compartir receta' : 'Compartir', () => html`<${Write} recipe=${recipe} />`));

/* Guardar la receta de otra persona como propia */
function keep(p) {
  const own = nameOf(p.recipe)[0], { coffee: c, methodName, kind, title: _, grinder: g, pours, pressure, ...r } = p.recipe, esp = r.type === 'espresso'; let id = r.method;
  if (esp) id = 'espresso'; else if (!allMethods().some(m => m.id === id)) id = (list('method').find(m => m.name === methodName) || save('method', { name: methodName || 'Filtro', kind: kind === 'espresso' ? 'pour' : kind, dose: r.dose, ratio: Math.round((r.water || r.dose * 16) / r.dose * 10) / 10, temp: r.temp || 93, time: r.time, pours: pours || 3 })).id;
  const mine = prefs()[esp ? 'grinderEsp' : 'grinderFil'] || prefs().grinder || '';
  const x = save('recipe', { ...r, ...(pressure && { pressure }), method: id, title: own === coffeeTitle(c) || own === way(p.recipe) ? '' : own, ...(hasAbout(c) && { about: c }), version: 1, goal: 'balance', source: 'shared', coffeeId: '', grinderId: mine, grind: null, grindText: '', grindNote: r.grindText ? `Molienda de ${p.by.name}: ${join(g, r.grindText)}.` : '', comment: [`De ${at(p.by) || p.by.name}`, c?.name && `con ${join(c.name, c.roaster)}`].filter(Boolean).join(', ') });
  toast('Guardada en tus recetas', { label: 'Ver', run: () => go('recipe', x.id) });
}
export const full = p => { const r = p.recipe, [t, s] = nameOf(r); sheet(asis(t), () => html`<p class="dim">${asis(join(at(p.by), s))}</p><${Big} r=${r} />${(r.grindText || r.grinder) && html`<p class="note">${asis(join(r.grinder, r.grindText))}</p>`}${r.steps.length > 0 && html`<ol class="steps" style="margin-top:18px">${r.steps.map(s => html`<li><time>${mmss(s.t)}</time><span><b>${s.label}</b>${s.note && html`<small>${s.note}</small>`}</span><span>${s.to ? `${dec(s.to)} g` : ''}</span></li>`)}</ol>`}${!p.mine && html`<div class="stack gap"><button class="btn" onClick=${() => { closeSheet(); keep(p); }}>GUARDAR EN MIS RECETAS</button></div>`}`); };
const Big = ({ r }) => html`<div class="nums">${[[`${dec(r.dose)} g`, 'café'], [`${dec(r.type === 'espresso' ? r.yield : r.water)} g`, r.type === 'espresso' ? 'en taza' : 'agua'], r.temp && [`${dec(r.temp)}°`, 'temperatura'], [mmss(r.time), 'tiempo']].filter(Boolean).map(([a, b]) => html`<div><b>${a}</b><small>${b}</small></div>`)}</div>`;

let fresh = 0; export const stale = () => { fresh++; touch(); };
/* Hace cuánto, en el idioma de la app */
export const ago = t => { const s = Math.max(0, Date.now() - t) / 1000, f = new Intl.RelativeTimeFormat(lang, { numeric: 'auto', style: 'short' }); return s < 60 ? f.format(0, 'second') : s < 3600 ? f.format(-Math.floor(s / 60), 'minute') : s < 86400 ? f.format(-Math.floor(s / 3600), 'hour') : s < 6048e2 ? f.format(-Math.floor(s / 86400), 'day') : fshort(t); };

/* Comentarios */
function Talk({ p, onCount }) {
  const [d, set] = useState(null), [t, setT] = useState(''), [busy, setB] = useState(false), [err, setE] = useState(false), end = useRef(), box = useRef();
  const load = async () => { setE(false); try { const x = await api('comments/' + p.id); set(x); onCount?.(x.comments.length, x.comments.at(-1)); return true; } catch (e) { setE(true); if (e.code !== 'red') say(e); } }; useEffect(() => { load(); }, []);
  const send = async e => { e.preventDefault(); if (!t.trim() || busy) return; if (!circle.me?.handle) return withMe(() => {}); setB(true); try { await api('comment', { post: p.id, text: t }); setT(''); await load(); end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) { say(x); } setB(false); };
  const act1 = async (f, m) => { try { await f(); await load(); toast(m); } catch (x) { say(x); } };
  const more = c => menu('Comentario', [(c.mine || d.host || circle.me?.owner) && ['Eliminar', () => act1(() => api('comment/' + c.id, undefined, { method: 'DELETE' }), 'Eliminado')], !c.mine && ['Denunciar', () => act1(() => api('report', { id: c.id }), 'Gracias. Ya no lo verás.')]]);
  return html`<div class="talkb">${err && !d ? html`<button class="txt" onClick=${load}>No se ha podido cargar. Reintentar</button>` : !d ? html`<p class="dim">Un momento…</p>` : d.comments.length ? html`<ul>${d.comments.map(c => html`<li key=${c.id}><button aria-label=${`Ver a ${c.by.name}`} onClick=${() => { closeSheet(); go('person', c.by.pid); }}><${Face} p=${c.by} /></button><div><small><b>${asis(c.by.name)}</b> ${asis(ago(c.at))}</small><p>${asis(c.text)}</p></div><button class="ib" aria-label=${`Opciones del comentario de ${c.by.name}`} onClick=${() => more(c)}><${Icon} n="more" s=${18} /></button></li>`)}</ul>` : html`<p class="dim">Nadie ha comentado todavía.</p>`}<i ref=${end} />
    <form onSubmit=${send}><input ref=${box} id="c-t" maxlength="400" autocomplete="off" enterkeyhint="send" aria-label="Tu comentario" placeholder="Escribe un comentario" value=${t} onInput=${e => setT(e.target.value)} /><button class="go" aria-label="Enviar comentario" disabled=${busy || !t.trim()}><${Icon} n="send" s=${20} /></button></form></div>`;
}
export function Post({ p, onGone, review, open }) {
  const [l, set] = useState([p.liked, p.likes]), [n, setN] = useState([p.talk || 0, p.last]), talk = () => sheet('Comentarios', () => html`<${Talk} p=${p} onCount=${(k, c) => setN([k, c && { name: c.by.name, text: c.text }])} />`), r = p.recipe, name = asis(p.by.name);
  const like = async () => { const was = l, on = !l[0]; set([on, l[1] + (on ? 1 : -1)]); try { await api('like', { id: p.id, on }); } catch (e) { set(was); say(e); } };
  const gone = async (f, t) => { try { await f(); onGone(p.id); toast(t); } catch (e) { say(e); } };
  const del = async () => { if (await ask('Eliminar publicación', 'Se quita del feed para todos.', 'Eliminar')) gone(() => api('post/' + p.id, undefined, { method: 'DELETE' }), 'Eliminado'); };
  const more = () => menu('Publicación', [(p.mine || circle.me?.owner) && ['Eliminar', del], review && ['Está bien, dejarla', () => gone(() => api('reviewed', { id: p.id }), 'Revisada')], !p.mine && !review && ['Denunciar', () => gone(() => api('report', { id: p.id }), 'Gracias. Ya no la verás.')], !p.mine && !review && [`Bloquear a ${p.by.name}`, async () => { if (await ask(`¿Bloquear a ${p.by.name}?`, 'No veréis nada el uno del otro.', 'Bloquear')) gone(async () => { await api('friend', { pid: p.by.pid, act: 'block' }); await refresh(); stale(); }, 'Bloqueado'); }]]);
  return html`<article class=${`post f-${tint(r ? r.methodName : p.by.pid)}` + (p.photo ? ' pic' : '')}>${p.photo && html`<img class="ppic" src=${photoUrl(p.photo)} alt=${`Foto de ${p.by.name}`} loading="lazy" />`}
    <header><button class="by" onClick=${() => go('person', p.by.pid)}><${Face} p=${p.by} /><span><b>${name}</b><small>${asis(join(at(p.by), ago(p.at)))}${p.scope === 'friends' && html` · <span>solo amigos</span>`}</small></span></button><button class="ib" aria-label="Más opciones" onClick=${more}><${Icon} n="more" /></button></header>
    ${r && html`<button class="prec" onClick=${() => full(p)}><h3>${asis(nameOf(r)[0])}</h3>${nameOf(r)[1] && html`<p>${asis(nameOf(r)[1])}</p>`}<${Big} r=${r} /></button>`}${p.text && html`<p class="say">${asis(p.text)}</p>`}${review && html`<p class="hint">${plural(p.flags, 'denuncia')}</p>`}
    <footer><button class="gl" aria-pressed=${l[0]} aria-label=${`Me gusta, ${l[1]}`} onClick=${like}><${Icon} n="heart" s=${20} fill=${l[0]} />${l[1] || ''}</button>${!review && !open && html`<button class="gl" aria-label=${`Comentar, ${n[0]}`} onClick=${talk}><${Icon} n="chat" s=${20} />${n[0] || ''}</button>`}${r && !p.mine && html`<button class="gl wide" onClick=${() => keep(p)}><${Icon} n="book" s=${18} />Guardar receta</button>`}</footer>${!review && !open && n[0] > 0 && n[1] && html`<button class="lastc" onClick=${talk}><span><b>${asis(n[1].name)}</b> ${asis(n[1].text)}</span>${n[0] > 1 && html`<small>${`Ver los ${n[0]} comentarios`}</small>`}</button>`}${open && html`<${Talk} p=${p} />`}</article>`;
}
/* Un cuadradito del muro: la foto, la receta o las primeras palabras */
export function Cell({ p, i = 0 }) {
  const r = p.recipe, n = r && nameOf(r), what = n ? n[0] : p.text || 'foto', extra = p.photo && (r || p.text);
  return html`<button class=${'cell' + (p.photo ? ' pic' : r ? '' : ' say1')} style=${`--i:${Math.min(i, 8)}`} aria-label=${`${p.by.name}: ${what}`} onClick=${() => go('post', p.id)}>${p.photo ? html`<img src=${photoUrl(p.photo)} alt="" loading="lazy" />` : r ? html`<${Art} m=${{ id: r.type === 'espresso' ? 'espresso' : r.method, kind: r.kind }} s=${64} /><b>${asis(n[0])}</b>` : html`<b>${asis(p.text)}</b>`}${extra && html`<${Icon} n=${r ? 'book' : 'chat'} s=${15} />`}${p.likes + (p.talk || 0) > 0 && html`<u>${p.likes > 0 && html`<${Icon} n="heart" s=${12} fill />${p.likes}`}${p.talk > 0 && html`<${Icon} n="chat" s=${12} />${p.talk}`}</u>`}</button>`;
}
const monday = t => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); };
/* Por semanas y, dentro de cada una, por personas. Lo tuyo siempre primero */
function weeks(posts, me) {
  const W = new Map([[+monday(Date.now()), new Map([[me, []]])]]);
  for (const p of posts) { const k = +monday(p.at), w = W.get(k) || W.set(k, new Map()).get(k), who = p.mine ? me : p.by.pid; w.set(who, [...(w.get(who) || []), p]); }
  return [...W].sort((a, b) => b[0] - a[0]).map(([k, w]) => [k, [...w].sort((a, b) => (b[0] === me) - (a[0] === me))]);
}
const weekName = k => { const n = Math.round((monday(Date.now()) - k) / 6048e5); if (n < 2) return n < 1 ? 'Esta semana' : 'Semana pasada'; const e = new Date(k); e.setDate(e.getDate() + 6); return asis(`${fshort(k)} – ${fshort(+e)}`); };
/* Todo lo que se puede añadir, detrás de un solo botón */
const openAdd = () => withMe(() => sheet('Añadir al feed', () => html`<div class="rows"><${PhotoIn} id="w-photo" cls="row" label="Añadir foto" onPick=${id => sheet('Tu foto', () => html`<${Write} pic=${id} />`)}><${Icon} n="camera" /><span class="grow"><b>Foto</b></span><//>${[['book', 'Receta', shareRecipe], ['edit', 'Nota', () => share()]].map(([n, t, run]) => html`<button class="row" onClick=${() => { closeSheet(); run(); }}><${Icon} n=${n} /><span class="grow"><b>${t}</b></span></button>`)}</div>`));
const Demo = () => demoOn() && html`<div class="demo"><span>Amigos de ejemplo. Solo los ves tú.</span><button class="txt" onClick=${() => setDemo(false)}>Quitar</button></div>`;
const wide = new Set(); // semanas y personas desplegadas
const C = {}; let SEE = 'all'; // lo último que se vio de cada lista: al volver aparece al momento
const findPost = id => { for (const x of Object.values(C)) { const p = x.posts.find(p => p.id === id); if (p) return p; } return null; };
export function Wall() {
  const [t, setT] = useState(SEE), [, r] = useState(0), [err, setE] = useState(false), [busy, setB] = useState(false), n = useRef(0), v = fresh, k = `${circle.me?.pid || ''}:${t}`, d = C[k], [find, setFind] = useState(false), me = circle.me?.pid || 'yo';
  const load = async () => { const m = ++n.current; setE(false); try { const x = await api('wall/' + t), old = C[k]; if (m !== n.current) return; const last = x.posts.at(-1)?.at || 0, tail = old && old.v === v && x.more ? old.posts.filter(p => p.at < last) : []; C[k] = { v, posts: [...x.posts, ...tail], more: tail.length ? old.more : x.more }; r(i => i + 1); } catch { if (m === n.current) setE(true); } };
  useEffect(() => { load(); return () => { n.current++; }; }, [k, v]);
  useEffect(() => { refresh().catch(() => {}); let at = Date.now(); const f = () => { if (document.visibilityState === 'visible' && Date.now() - at > 6e4) { at = Date.now(); stale(); } }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const older = async () => { if (busy || !d?.posts.length) return; setB(true); try { const x = await api(`wall/${t}?before=${d.posts.at(-1).at}`), o = C[k], has = new Set(o.posts.map(p => p.id)); C[k] = { ...o, posts: [...o.posts, ...x.posts.filter(p => !has.has(p.id))], more: x.more }; } catch (e) { say(e); } setB(false); };
  const block = (w, pid, P) => {
    const own = pid === me, by = own ? mine() : P[0].by, now = own && w === +monday(Date.now()), key = `${w}:${pid}`, max = now ? 3 : 4, cut = P.length > max && !wide.has(key), L = cut ? P.slice(0, max - 1) : P; if (own && !now && !P.length) return '';
    return html`<div class="wkp" key=${pid}><button class="by" onClick=${() => go(own ? 'profile' : 'person', own ? '' : pid)}><${Face} p=${by} /><b>${own ? 'Tú' : asis(by.name)}</b>${P[0] && html`<small>${asis(ago(P[0].at))}</small>`}</button><div class="cells four">${now && html`<button class="cell add" aria-label="Añadir al feed" onClick=${openAdd}><${Icon} n="plus" s=${20} /><small>Añadir</small></button>`}${L.map((p, i) => html`<${Cell} key=${p.id} p=${p} i=${i} />`)}${cut && html`<button class="cell many" aria-label=${`Ver ${P.length - L.length} más de ${own ? 'ti' : by.name}`} onClick=${() => { wide.add(key); r(i => i + 1); }}><b>+${P.length - L.length}</b></button>`}</div></div>`;
  };
  return html`<${Head} noBack title="Feed"><${Bell} /><${People} /><//><${Finder} onOpen=${setFind} ideas />${!find && html`<${Demo} />`}
    ${!find && html`<div class="ftabs" role="group" aria-label="De quién">${[['all', 'Todos'], ['friends', 'Amigos']].map(([x, y]) => html`<button aria-pressed=${t === x} onClick=${() => { SEE = x; setT(x); }}>${y}</button>`)}</div>
    <div key=${t}>${weeks(d?.posts || [], me).map(([w, L]) => html`<section class="wk" key=${w}><h2>${weekName(w)}</h2>${L.map(([pid, P]) => block(w, pid, P))}</section>`)}
    ${!d && (err ? html`<${Empty} title="No se puede cargar el feed" text="Revisa la conexión." action="Reintentar" onAction=${load} />` : html`<div class="cells ghosts" role="status" aria-label="Cargando">${[1, 2, 3, 4, 5, 6].map(() => html`<i />`)}</div>`)}${d && !d.posts.some(p => !p.mine) && html`<${Empty} title=${t === 'friends' ? 'Tus amigos aún no han compartido nada' : 'Todavía no hay nada más'} text="Busca a alguien o invita a los tuyos." action=${demoOn() ? '' : 'Ver un ejemplo con amigos'} onAction=${() => setDemo(true)} />`}${d?.more && html`<button class="btn line" disabled=${busy} onClick=${older}>${busy ? 'Un momento…' : 'Ver más'}</button>`}</div>`}`;
}
export function Single({ id }) {
  const [p, set] = useState(() => findPost(id)), [err, setE] = useState(''); useEffect(() => { api('post/' + encodeURIComponent(id)).then(x => set(x.post), e => { if (e.code !== 'red' || !p) setE(e.code); }); }, [id]);
  return html`<${Head} up=${['wall']} />${err ? html`<${Empty} title=${err === 'red' ? 'No hay conexión' : 'Esa publicación ya no está'} text=${err === 'red' ? 'Prueba en un momento.' : 'Puede que la hayan borrado.'} />` : p ? html`<div class="wall"><${Post} key=${p.id + p.likes + p.liked} p=${p} open onGone=${() => { for (const x of Object.values(C)) x.posts = x.posts.filter(y => y.id !== id); stale(); back('wall'); }} /></div>` : html`<div class="ghost" />`}`;
}
export const People = () => social() && html`<button class="ib ppl" aria-label=${circle.asks.length ? `Amigos, ${plural(circle.asks.length, 'solicitud', 'solicitudes')}` : 'Amigos'} onClick=${() => go('friends')}><${Icon} n="people" />${circle.asks.length > 0 && html`<i>${circle.asks.length}</i>`}</button>`;

export const act = async (p, a, t) => { try { const r = await api('friend', { pid: p.pid, act: a }); await refresh(); if (t) toast(t); return r.relation; } catch (e) { say(e); } };
const both = n => n > 0 && (n === 1 ? '1 amigo en común' : `${n} amigos en común`);
const Friend = ({ p, children }) => html`<div class="row"><button class="by grow" onClick=${() => go('person', p.pid)}><${Face} p=${p} /><span><b>${asis(p.name)}</b><small>${asis(at(p))}${both(p.mutual) && html`${at(p) && ' · '}<span>${both(p.mutual)}</span>`}</small></span></button>${children}</div>`;
const is = (k, p) => circle[k].some(x => x.pid === p.pid);
/* El botón cambia solo según lo que haya entre los dos */
const Tie = ({ p }) => is('friends', p) ? html`<span class="right">Amigos</span>` : is('sent', p) ? html`<button class="pillb off" aria-label=${`Cancelar solicitud a ${p.name}`} onClick=${() => act(p, 'remove')}>Enviada</button>` : html`<button class="pillb" aria-label=${`Añadir a ${p.name}`} onClick=${() => withMe(() => act(p, is('asks', p) ? 'accept' : 'add'))}>${is('asks', p) ? 'Aceptar' : 'Añadir'}</button>`;
/* Buscar gente: el mismo buscador en el feed y en Amigos */
function Finder({ onOpen, ideas: hint }) {
  const [q, set] = useState(''), [open, setO] = useState(false), [found, setF] = useState(null), [ideas, setI] = useState([]), n = useRef(0), on = q.trim().length > 1, box = useRef();
  const seek = useRef(debounce(async t => { const k = ++n.current; if (t.trim().length < 2) return setF(null); try { const r = await api('find/' + encodeURIComponent(t.trim().slice(0, 200))); if (k === n.current) setF(r.people); } catch (e) { say(e); } }, 220)).current;
  useEffect(() => { onOpen?.(open || !!q); if (open && hint && !ideas.length) api('suggest').then(x => setI(x.people), () => {}); }, [open, !!q]);
  const shut = () => { set(''); setF(null); n.current++; setO(false); box.current?.blur(); }, more = ideas.filter(p => !is('friends', p)).slice(0, 5);
  return html`<div class="search big"><${Icon} n="search" s=${18} /><input ref=${box} id="fr-q" type="search" autocapitalize="none" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Busca a tus amigos" aria-label="Buscar personas" value=${q} onFocus=${() => setO(true)} onInput=${e => { set(e.target.value); if (e.target.value.trim().length < 2) setF(null); seek(e.target.value); }} />${(q || open) && html`<button class="ib" aria-label="Borrar búsqueda" onClick=${shut}><${Icon} n="close" s=${18} /></button>`}</div>
    ${on ? !found ? html`<p class="dim" style="padding:14px 0">Buscando…</p>` : found.length ? html`<div class="ppls">${found.map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)}</div>` : html`<div class="none1"><b>Nadie con ese nombre</b><p>Mándale tu enlace. Al crear su cuenta ya seréis amigos.</p><button class="pillb" onClick=${shareLink}>Mandar mi enlace</button></div>`
      : open && hint && html`<div class="ppls">${more.map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)}<button class="row" onClick=${shareLink}><i class="face"><${Icon} n="share" s=${17} /></i><span class="grow"><b>Invitar por WhatsApp</b></span>${next}</button></div>`}`;
}
export function Friends() {
  const [busy, setB] = useState(false), [ideas, setI] = useState([]), [all, setA] = useState(false), m = circle.me; useEffect(() => { refresh().catch(say); api('suggest').then(x => setI(x.people), () => {}); }, []);
  const more = ideas.filter(p => !is('friends', p) && !is('asks', p)), few = all ? more : more.slice(0, 3);
  const people = (t, L, body) => sheet(t, () => html`<div class="ppls">${circle[L].map(body)}</div>`), opts = () => menu('Más opciones', [[m?.handle ? 'Ver mi perfil' : 'Elegir mi usuario', () => m?.handle ? go('person', m.pid) : editMe()], ['Invitar y ganar Premium', () => go('invite')], circle.sent.length > 0 && [`Solicitudes enviadas (${circle.sent.length})`, () => people('Solicitudes enviadas', 'sent', p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)], circle.blocked.length > 0 && [`Bloqueados (${circle.blocked.length})`, () => people('Bloqueados', 'blocked', p => html`<div class="row" key=${p.pid}><span class="grow"><b>${asis(p.name)}</b></span><button class="pillb" onClick=${() => { closeSheet(); act(p, 'unblock'); }}>Desbloquear</button></div>`)], [demoOn() ? 'Quitar los amigos de ejemplo' : 'Ver un ejemplo con amigos', () => { setDemo(!demoOn()); if (demoOn()) go('wall'); }]]);
  return html`<${Head} up=${['wall']} title="Amigos"><button class="ib" aria-label="Más opciones" onClick=${opts}><${Icon} n="more" /></button><//><${Finder} onOpen=${setB} />${busy ? '' : html`<${Demo} />
    ${circle.asks.length > 0 && html`<${Section} title="Quieren ser tus amigos"><div class="ppls">${circle.asks.map(p => html`<${Friend} key=${p.pid} p=${p}><button class="pillb" aria-label=${`Aceptar a ${p.name}`} onClick=${() => act(p, 'accept', 'Ya sois amigos')}>Aceptar</button><button class="ib" aria-label=${`Rechazar a ${p.name}`} onClick=${() => act(p, 'remove')}><${Icon} n="close" s=${18} /></button><//>`)}</div><//>`}
    <button class="slim inv" onClick=${shareLink}><${Icon} n="share" s=${18} /><b>Invitar por WhatsApp</b><small /><${Icon} n="next" s=${16} /></button>
    <${Section} title="Tus amigos">${circle.friends.length ? html`<div class="ppls">${circle.friends.map(p => html`<${Friend} key=${p.pid} p=${p}><button class="ib" aria-label=${`Opciones de ${p.name}`} onClick=${() => menu(asis(p.name), [['Quitar de amigos', () => act(p, 'remove', 'Quitado de amigos')], ['Bloquear', () => act(p, 'block', 'Bloqueado')]])}><${Icon} n="more" s=${18} /></button><//>`)}</div>` : html`<p class="dim">Aún no tienes. Búscalos arriba o mándales tu enlace.</p>`}<//>
    ${few.length > 0 && html`<${Section} title="Quizá conozcas a"><div class="ppls">${few.map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)}</div>${more.length > few.length && html`<button class="txt" onClick=${() => setA(true)}>Ver más</button>`}<//>`}`}`;
}
export function Person({ id }) {
  const [d, set] = useState(null), [err, setE] = useState(''), v = fresh, load = () => api('person/' + encodeURIComponent(id)).then(set, e => setE(e.code)); useEffect(() => { load(); }, [id, v, circle.me?.handle, circle.me?.bio, circle.me?.name]);
  if (err) return html`<${Head} up=${['friends']} /><${Empty} title=${err === 'red' ? 'No hay conexión' : 'Este perfil no está'} text=${err === 'red' ? 'Prueba en un momento.' : 'Puede que ya no exista.'} />`; if (!d) return html`<${Head} up=${['friends']} /><div class="ghost" />`;
  const p = d.person, R = d.relation, run = async (a, t) => { const r = await act(p, a, t); if (r !== undefined) load(); };
  return html`<${Head} up=${['wall']}>${R === 'me' ? html`<button class="ib" aria-label="Editar mi perfil" onClick=${() => go('profile')}><${Icon} n="edit" /></button>` : html`<button class="ib" aria-label="Más opciones" onClick=${() => menu(asis(p.name), [R === 'friend' && ['Quitar de amigos', () => run('remove', 'Quitado de amigos')], R === 'blocked' ? ['Desbloquear', () => run('unblock')] : ['Bloquear', () => run('block', 'Bloqueado')]])}><${Icon} n="more" /></button>`}<//>
    <${Card} p=${p} nums=${html`<p class="cnt"><span><b>${d.posts.length}</b> ${d.posts.length === 1 ? 'publicación' : 'publicaciones'}</span><span><b>${p.friends}</b> ${p.friends === 1 ? 'amigo' : 'amigos'}</span></p>`}>
    ${R === 'me' ? html`<button class="btn line" onClick=${() => go('profile')}>EDITAR MI PERFIL</button>` : R === 'friend' ? '' : R === 'sent' ? html`<button class="btn line" onClick=${() => run('remove')}>Solicitud enviada</button>` : R === 'blocked' ? html`<button class="btn line" onClick=${() => run('unblock')}>Desbloquear</button>` : html`<button class="btn soft" onClick=${() => withMe(() => run(R === 'asks' ? 'accept' : 'add'))}>${R === 'asks' ? 'ACEPTAR' : 'AÑADIR A AMIGOS'}</button>`}<//>
    ${d.posts.length ? html`<div class="cells" style="margin-top:22px">${d.posts.map((x, i) => html`<${Cell} key=${x.id} p=${x} i=${i} />`)}</div>` : html`<p class="dim center" style="margin-top:26px">Todavía no ha compartido nada.</p>`}`;
}

/* Invitar y ganar la IA */
export function Invite() {
  useEffect(() => { refresh().catch(say); }, []); const m = circle.me, n = Math.min(10, m?.count || 0), done = m?.owner || m?.forever, year = !done && m?.until > Date.now();
  return html`<${Head} up=${['friends']} />
    <div class="fan" aria-hidden="true"><div class="f-d"><${Cups} /><b>Tú</b></div><div class="f-b"><${Cups} /><b>10 amigos</b><small>Para siempre</small></div><div class=${'f-a' + (n >= 5 ? ' on' : '')}><${Cups} /><b>5 amigos</b><small>Un año de Premium</small></div></div>
    <div class="who pitch"><h1>${done ? 'Eres Premium' : html`<span>Invita a cinco,</span> un año de Premium`}</h1><p class="dim">${done ? 'Para siempre, sin límite de tiempo.' : 'Con diez, para siempre.'}</p></div><${Perks} />
    ${!m?.owner && html`<div class="prog"><div class="slh"><b>${n}</b><span>${done ? 'de 10. Conseguido.' : n >= 5 ? `Te faltan ${10 - n} para tenerla siempre` : `Te faltan ${5 - n} para un año`}</span></div><div class="ticks" role="img" aria-label=${`${n} de 10 amigos`}>${Array.from({ length: 10 }, (_, i) => html`<i class=${(i < n ? 'on' : '') + (i === 4 ? ' mid' : '')} style=${`--i:${i}`} />`)}</div>${year && html`<p class="hint">Activa hasta el ${asis(fshort(m.until))}</p>`}${m?.waiting > 0 && html`<p class="hint">${m.waiting === 1 ? 'Hay 1 amigo que aún no ha apuntado su primer café.' : `Hay ${m.waiting} amigos que aún no han apuntado su primer café.`}</p>`}</div>`}
    <div class="stack gap act"><button class="btn soft" disabled=${!m} onClick=${shareLink}>MANDAR MI ENLACE<${Icon} n="next" s=${18} /></button>${m && html`<p class="ilink" translate="no">${asis(link().replace(/^https?:\/\//, ''))}</p>`}</div><p class="hint">Cuenta cuando tu amigo crea su cuenta con tu enlace y apunta su primer café.</p>${!m?.owner && html`<button class="txt" onClick=${openCode}>Tengo un código</button>`}`;
}
export function Reports() {
  const [d, set] = useState(null); useEffect(() => { api('reports').then(set, say); }, []); const settle = async (f, id) => { try { await f(); set(o => ({ ...o, comments: o.comments.filter(x => x.id !== id) })); } catch (e) { say(e); } };
  return html`<${Head} up=${['profile']} title="Denuncias" />${d && (d.posts.length + d.comments.length ? html`<div class="wall">${d.posts.map(p => html`<${Post} key=${p.id} p=${p} review onGone=${i => set(o => ({ ...o, posts: o.posts.filter(x => x.id !== i) }))} />`)}</div>${d.comments.length > 0 && html`<${Section} title="Comentarios"><div class="rows">${d.comments.map(c => html`<${Row} key=${c.id} title=${asis(c.by.name)} sub=${asis(c.text)} right=${plural(c.flags, 'denuncia')} onClick=${() => menu('Comentario', [['Eliminar', () => settle(() => api('comment/' + c.id, undefined, { method: 'DELETE' }), c.id)], ['Está bien, dejarla', () => settle(() => api('reviewed', { id: c.id }), c.id)]])} />`)}</div><//>`}` : html`<${Empty} title="Todo en orden" text="Nadie ha denunciado nada." />`)}`;
}
