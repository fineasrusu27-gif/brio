import { html, useState, useEffect, useRef, asis, tr, go, back, dec, mmss, fshort, join, plural, sheet, closeSheet, toast, ask, Icon, debounce, lang, loc, today, clamp } from '../lib.js';
import { api, save, prefs, grinder, backend, photoUrl, list, touch } from '../store.js';
import { Head, Section, Row, Empty, Art } from '../ui.js';
import { circle, refresh, say, shareLink, social, link, unread, WHY } from '../social.js';
import { method, allMethods, recipeName, recipeSub, way, coffeeTitle, hasAbout, grindOf, menu, coffeeOf } from '../shared.js';
import { Face, Nm, myName, mine } from '../face.js';
import { Card, PhotoIn } from './card.js';
import { openCode } from './gifts.js';
import { PlayCard } from './play.js';
import { openGive } from './panel.js';
import { openManage } from './manage.js';
import { demoOn, setDemo } from '../demo.js';
import { Perks } from '../premium.js';
export { Face };
const at = p => p.handle ? '@' + p.handle : '';
const next = html`<${Icon} n="next" s=${18} />`;

/* Elegir @usuario: hasta entonces nadie te ve */
function Who({ then }) {
  const m = circle.me || {}, [d, set] = useState({ handle: m.handle || '', name: m.handle ? m.name : myName() || m.name || '', bio: m.bio || '' }), [err, setE] = useState(''), [busy, setB] = useState(false), f = k => ({ value: d[k], onInput: e => set({ ...d, [k]: e.target.value }) });
  const send = async e => { e.preventDefault(); setE(''); setB(true); try { await api('member', d); await refresh(); closeSheet(); then?.(); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); setB(false); } };
  return html`<form onSubmit=${send} class="form stack" style="gap:20px"><p class="dim">Así te encuentran los demás. Tu correo no se enseña nunca.</p><div class="field"><label for="w-h">Usuario</label><input id="w-h" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="21" placeholder="cafedesabado" ...${f('handle')} /></div><div class="field"><label for="w-n">Nombre</label><input id="w-n" maxlength="40" autocomplete="given-name" ...${f('name')} /></div><div class="field"><label for="w-b">Sobre ti</label><textarea id="w-b" rows="2" maxlength="160" placeholder="Filtro por la mañana, cortado por la tarde" ...${f('bio')} /></div>${err && html`<p class="err" role="alert">${err}</p>`}<button class="btn" disabled=${busy}>GUARDAR</button></form>`;
}
export const editMe = then => sheet(circle.me?.handle ? 'Mi perfil' : 'Elige tu usuario', () => html`<${Who} then=${then} />`);
const withMe = async run => { try { if (!circle.me) await refresh(); } catch (e) { return say(e); } circle.me.handle ? run() : editMe(() => setTimeout(run, 300)); };

/* Cuenta pública o privada. Privada: tus fotos y tu perfil completo, solo para quien aceptes */
function Privacy() {
  const [on, set] = useState(!!circle.me?.closed), put = async v => { const was = on; set(v); try { await api('privacy', { closed: v }); await refresh(); for (const k in C) delete C[k]; stale(); toast(v ? 'Tu cuenta es privada' : 'Tu cuenta es pública'); } catch (e) { set(was); say(e); } };
  return html`<div class="priv" role="group" aria-label="Quién ve tu cuenta">${[[false, 'people', 'Pública', 'Cualquiera ve tus fotos y puede seguirte.'], [true, 'lock', 'Privada', 'Te sigue y ve tus fotos solo quien aceptes.']].map(([v, ic, t, s]) => html`<button aria-pressed=${on === v} onClick=${() => on !== v && put(v)}><${Icon} n=${ic} s=${24} /><span><b>${t}</b><small>${s}</small></span></button>`)}</div><div class="stack gap"><button class="btn" onClick=${closeSheet}>LISTO</button></div>`;
}
export const openPrivacy = () => sheet('Quién ve tu cuenta', () => html`<${Privacy} />`);

/* Compartir una receta o lo que sea */
export const pack = r => { const c = coffeeOf(r), m = method(r.method), g = grinder(r.grinderId); return { type: r.type, method: r.method, methodName: m.name, kind: m.kind, pours: m.pours, title: r.title || '', dose: r.dose, water: r.water, yield: r.yield, temp: r.temp, time: r.time, preinf: r.preinf, pressure: r.pressure, drink: r.drink, filter: r.filter, grindText: grindOf(r), grinder: g ? `${g.brand} ${g.model}` : '', steps: r.steps, coffee: c && { name: c.name, roaster: c.roaster, country: c.country, process: c.process } }; };
/* De una receta compartida: el café por delante y debajo cómo se hizo */
export const nameOf = r => { const own = r.title && r.title !== r.methodName && r.title !== way(r) ? r.title : '', c = coffeeTitle(r.coffee); return [own || c || way(r), join(own && c, (own || c) && way(r), r.coffee?.roaster)]; };
/* La foto sale al feed; la receta, a tu perfil */
function Write({ recipe, pic = '', sab, done }) {
  const [text, set] = useState(''), [scope, setS] = useState(circle.scope || 'all'), [busy, setB] = useState(false), sent = useRef(false);
  useEffect(() => () => { if (!sent.current && pic) backend.dropPhoto(pic); }, []);
  const send = async () => { setB(true); try { const { id } = await api('post', { text, photo: pic, scope: sab ? 'all' : scope, ...(sab && { sab: true }), recipe: recipe && pack(recipe) }); sent.current = true; if (!sab) circle.scope = scope; closeSheet(); stale(); await refresh().catch(() => {}); done?.(); if (sab) toast('Ya estás dentro'); else toast(pic ? 'Compartida' : 'Ya está en tu perfil', { label: 'Ver', run: () => pic ? go('post', id) : go('person', circle.me.pid) }); } catch (e) { say(e); setB(false); } };
  return html`${recipe && html`<div class="rmini"><b>${recipeName(recipe)}</b><small>${recipeSub(recipe)}</small></div>`}${pic && html`<img class="shot0" src=${photoUrl(pic)} alt="Tu foto" />`}<div class="field"><label for="p-t">Di algo, si quieres</label><input id="p-t" maxlength="300" autocomplete="off" value=${text} onInput=${e => set(e.target.value)} /></div>
    ${sab ? html`<p class="dim">${circle.me?.closed ? 'Tu cuenta es privada: la verán tus seguidores.' : 'La verán quienes suban la suya.'}</p>` : html`<div class="rows gap"><div class="par"><span class="plab">Lo ven${circle.me?.closed && html`<small>Tu cuenta es privada</small>`}</span><div class="seg mini" role="group" aria-label="Lo ven">${[['friends', 'Amigos'], ['all', circle.me?.closed ? 'Seguidores' : 'Todos']].map(([k, t]) => html`<button aria-pressed=${scope === k} onClick=${() => setS(k)}>${t}</button>`)}</div></div></div>`}<div class="stack gap"><button class="btn" disabled=${busy} onClick=${send}>${busy ? 'Un momento…' : 'COMPARTIR'}</button></div>`;
}
export const share = recipe => withMe(() => sheet('Compartir receta', () => html`<${Write} recipe=${recipe} />`));
/* Un botón que abre las fotos del móvil y, con la foto elegida, deja compartirla */
export const Snap = ({ id, cls = '', label, sab, done, children }) => html`<${PhotoIn} id=${id} cls=${cls} label=${label} onPick=${pic => withMe(() => sheet('Tu foto', () => html`<${Write} pic=${pic} sab=${sab} done=${done} />`))}>${children}<//>`;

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
/* Cinco estrellas de media en media: se toca o se desliza el dedo. Tocar otra vez la misma nota la quita */
export function Stars5({ v, onRate }) {
  const [d, set] = useState(null), from = useRef(0), box = useRef(null), at = e => { const r = box.current.getBoundingClientRect(); return clamp(Math.ceil((e.clientX - r.left) / r.width * 10) / 2, .5, 5); }, n = d ?? v ?? 0, row = [1, 2, 3, 4, 5].map(() => html`<${Icon} n="star" s=${25} />`);
  const key = e => { const x = { ArrowRight: .5, ArrowUp: .5, ArrowLeft: -.5, ArrowDown: -.5 }[e.key]; if (x) { e.preventDefault(); onRate(clamp((v || 0) + x, 0, 5)); } };
  return html`<div class=${'st5' + (d !== null ? ' dr' : '')}><div ref=${box} class="st" role="slider" tabindex="0" aria-label="Puntuar" aria-valuemin="0" aria-valuemax="5" aria-valuenow=${n} aria-valuetext=${n ? `${dec(n)} de 5` : 'Sin nota'} onKeyDown=${key}
    onPointerDown=${e => { if (e.button) return; try { box.current.setPointerCapture(e.pointerId); } catch {} from.current = at(e); set(from.current); }} onPointerMove=${e => { if (d !== null) set(at(e)); }} onPointerCancel=${() => set(null)} onPointerUp=${e => { if (d === null) return; const x = at(e); set(null); if (x !== v || x === from.current) onRate(x === v ? 0 : x); }}>${row}<div class="fl" style=${`width:${n * 20}%`}>${row}</div></div>${n > 0 && html`<b>${dec(n)}</b>`}</div>`;
}
/* Solo para quien lleva la app, en sus fotos: quién ha puntuado y cuánto, y cambiarlo o quitarlo */
function Raters({ p, onRate }) {
  const [d, set] = useState(null), [bad, setBad] = useState(false), load = () => { setBad(false); api('rates/' + p.id).then(set, () => setBad(true)); }; useEffect(load, []);
  const put = async (w, n) => { if (!n && !await ask(`¿Quitar la nota de ${w.name}?`, 'Deja de contar en tu media.', 'Quitar')) return; const was = d.people, to = n ? was.map(x => x.pid === w.pid ? { ...x, n } : x) : was.filter(x => x.pid !== w.pid); set({ ...d, people: to }); try { onRate(await api('rates', { id: p.id, pid: w.pid, n })); } catch (e) { set({ ...d, people: was }); say(e); } };
  return bad ? html`<button class="txt" onClick=${load}>No se ha podido cargar. Reintentar</button>` : !d ? html`<p class="dim">Un momento…</p>` : !d.people.length ? html`<p class="dim">Nadie ha puntuado esta foto todavía.</p>` : html`<p class="dim">${d.fixed ? 'En El Sábado las notas se ven, pero no se cambian.' : 'Toca las estrellas para cambiar una nota. Tocar la misma la quita.'}</p><ul class="rtrs">${d.people.map(w => html`<li key=${w.pid}><button aria-label=${`Ver a ${w.name}`} onClick=${() => { closeSheet(); go('person', w.pid); }}><${Face} p=${w} /></button><div><small><b>${asis(w.name)}</b> ${asis(ago(w.at))}</small>${d.fixed ? html`<p>${dec(w.n)}<${Icon} n="star" s=${16} fill /></p>` : html`<${Stars5} v=${w.n} onRate=${n => put(w, n)} />`}</div></li>`)}</ul>`;
}
const Avg = ({ x }) => html`<span class="avg">${x.votes > 0 ? html`<${Icon} n="star" s=${17} fill />${dec(x.avg)}<small>${plural(x.votes, 'nota')}</small>` : html`<small>Sin notas</small>`}</span>`;
export function Post({ p, onGone, review, open }) {
  const [l, set] = useState([p.liked, p.likes]), [s, setR] = useState({ votes: p.votes || 0, avg: p.avg || 0, gave: p.gave || 0 }), [n, setN] = useState([p.talk || 0, p.last]), first = useRef(true); useEffect(() => { if (first.current) { first.current = false; return; } set([p.liked, p.likes]); setR({ votes: p.votes || 0, avg: p.avg || 0, gave: p.gave || 0 }); setN([p.talk || 0, p.last]); }, [p]); // al recargar el feed llegan cifras nuevas
  const talk = () => sheet('Comentarios', () => html`<${Talk} p=${p} onCount=${(k, c) => setN([k, c && { name: c.by.name, text: c.text }])} />`), r = p.recipe;
  const like = async () => { const was = l, on = !l[0]; set([on, l[1] + (on ? 1 : -1)]); try { await api('like', { id: p.id, on }); } catch (e) { set(was); say(e); } };
  const rate = async k => { const was = s; setR({ ...s, gave: k }); try { const x = await api('rate', { id: p.id, n: k }); setR(x); Object.assign(p, x); } catch (e) { setR(was); say(e); } };
  const who = () => sheet('Quién ha puntuado', () => html`<${Raters} p=${p} onRate=${x => { setR(x); Object.assign(p, x); }} />`);
  const gone = async (f, t) => { try { await f(); onGone(p.id); toast(t); refresh().catch(() => {}); } catch (e) { say(e); } };
  const del = async () => { if (await ask('Eliminar publicación', 'Se quita para todos.', 'Eliminar')) gone(() => api('post/' + p.id, undefined, { method: 'DELETE' }), 'Eliminado'); };
  const more = () => menu('Publicación', [(p.mine || circle.me?.owner) && ['Eliminar', del], review && ['Está bien, dejarla', () => gone(() => api('reviewed', { id: p.id }), 'Revisada')], !p.mine && !review && ['Denunciar', () => gone(() => api('report', { id: p.id }), 'Gracias. Ya no la verás.')], !p.mine && !review && [`Bloquear a ${p.by.name}`, async () => { if (await ask(`¿Bloquear a ${p.by.name}?`, 'No veréis nada el uno del otro.', 'Bloquear')) gone(async () => { await api('friend', { pid: p.by.pid, act: 'block' }); stale(); }, 'Bloqueado'); }]]);
  const chat = !review && !open && html`<button class="gl" aria-label=${`Comentar, ${n[0]}`} onClick=${talk}><${Icon} n="chat" s=${20} />${n[0] || ''}</button>`, last = !review && !open && n[0] > 0 && n[1] && html`<button class="lastc" onClick=${talk}><span><b>${asis(n[1].name)}</b> ${asis(n[1].text)}</span>${n[0] > 1 && html`<small>${`Ver los ${n[0]} comentarios`}</small>`}</button>`;
  const head = html`<header><button class="by" onClick=${() => go('person', p.by.pid)}><${Face} p=${p.by} /><span><${Nm} p=${p.by} /><small>${asis(ago(p.at))}${p.scope === 'friends' && html` · <span>solo amigos</span>`}${p.sab && html` · <span class="rt">El Sábado</span>`}</small></span></button><button class="ib" aria-label="Más opciones" onClick=${more}><${Icon} n="more" /></button></header>`, flags = review && html`<p class="hint">${plural(p.flags, 'denuncia')}</p>`;
  /* La foto manda: el nombre arriba y lo que se dice abajo, encima de ella */
  if (p.photo) return html`<article class="shot"><div class="pbox"><img src=${photoUrl(p.photo)} alt=${`Foto de ${p.by.name}`} loading="lazy" />${head}<div class="pfo"><p class="say">${asis(p.text || '')}</p>${p.mine && circle.me?.owner && s.votes > 0 && !p.id.startsWith('demo-') ? html`<button class="avgb" aria-label="Ver las notas" onClick=${who}><${Avg} x=${s} /></button>` : html`<${Avg} x=${s} />`}</div></div>
    ${!review && html`<div class="srow">${p.mine ? circle.me?.owner && s.votes > 0 && !p.id.startsWith('demo-') ? html`<button class="gl" onClick=${who}><${Icon} n="star" s=${20} fill />Ver quién ha puntuado</button>` : html`<small>Tu foto</small>` : html`<${Stars5} v=${s.gave} onRate=${rate} />`}${chat}</div>`}${flags}${last}${r && html`<button class="gl wide" onClick=${() => full(p)}><${Icon} n="book" s=${18} />Ver la receta</button>`}${open && html`<${Talk} p=${p} />`}</article>`;
  return html`<article class="post">${head}${r && html`<button class="prec" onClick=${() => full(p)}><h3>${asis(nameOf(r)[0])}</h3>${nameOf(r)[1] && html`<p>${asis(nameOf(r)[1])}</p>`}<${Big} r=${r} /></button>`}${p.text && html`<p class="say">${asis(p.text)}</p>`}${flags}
    <footer><button class="gl" aria-pressed=${l[0]} aria-label=${`Me gusta, ${l[1]}`} onClick=${like}><${Icon} n="heart" s=${20} fill=${l[0]} />${l[1] || ''}</button>${chat}${r && !p.mine && html`<button class="gl wide" onClick=${() => keep(p)}><${Icon} n="book" s=${18} />Guardar receta</button>`}</footer>${last}${open && html`<${Talk} p=${p} />`}</article>`;
}
/* Un cuadradito: la foto con su nota, la receta o las primeras palabras */
export function Cell({ p, i = 0, pos, who }) {
  const r = p.recipe, n = r && nameOf(r), what = n ? n[0] : p.text || 'foto';
  return html`<button class=${'cell' + (p.photo ? ' pic' : r ? '' : ' say1')} style=${`--i:${Math.min(i, 8)}`} aria-label=${`${p.by.name}: ${what}`} onClick=${() => go('post', p.id)}>${p.photo ? html`<img src=${photoUrl(p.photo)} alt="" loading="lazy" />` : r ? html`<${Art} m=${{ id: r.type === 'espresso' ? 'espresso' : r.method, kind: r.kind }} s=${64} /><b>${asis(n[0])}</b>` : html`<b>${asis(p.text)}</b>`}${pos && html`<span class="pos">${pos}</span>`}${who && html`<${Face} p=${p.by} />`}${p.photo && p.votes > 0 && html`<u><${Icon} n="star" s=${12} fill />${dec(p.avg)}</u>`}</button>`;
}
const Demo = () => demoOn() && html`<div class="demo"><span>Amigos de ejemplo. Solo los ves tú.</span><button class="txt" onClick=${() => setDemo(false)}>Quitar</button></div>`;
const C = {}; let SEE = 'friends'; // lo último que se vio de cada lista: al volver aparece al momento
const findPost = id => { for (const x of Object.values(C)) { const p = x.posts.find(p => p.id === id); if (p) return p; } return null; };
/* Quién ha subido algo: una cara por persona, primero las que te falta puntuar. Tocarla abre su última foto */
function Faces({ posts }) {
  const by = new Map(); for (const p of posts) if (!p.mine) { const x = by.get(p.by.pid); if (!x) by.set(p.by.pid, { p, todo: !p.gave }); else if (!p.gave && !x.todo) by.set(p.by.pid, { p, todo: true }); } const L = [...by.values()].sort((a, b) => b.todo - a.todo).slice(0, 15);
  return L.length > 1 && html`<div class="faces" role="group" aria-label="Quién ha subido foto">${L.map(({ p, todo }, i) => html`<button key=${p.by.pid} style=${`--i:${Math.min(i, 8)}`} aria-label=${todo ? `Puntuar la foto de ${p.by.name}` : `Ver la foto de ${p.by.name}`} class=${todo ? 'todo' : ''} onClick=${() => go('post', p.id)}><${Face} p=${p.by} /><small>${asis(p.by.name.split(' ')[0])}</small></button>`)}</div>`;
}
/* En Todos se va a descubrir gente: dos fotos por fila, cada una con su autor */
const Tile = ({ p, i }) => html`<button class="tile" style=${`--i:${Math.min(i, 8)}`} aria-label=${`Ver la foto de ${p.by.name}`} onClick=${() => go('post', p.id)}><img src=${photoUrl(p.photo)} alt="" loading="lazy" /><span><${Face} p=${p.by} /><b>${asis(p.by.name)}</b>${p.votes > 0 && html`<u><${Icon} n="star" s=${13} fill />${dec(p.avg)}</u>`}</span></button>`;
/* Las de días anteriores: una línea de cuadraditos por día, que se desliza */
const dayName = d => { const x = new Date(d + 'T12:00'), y = new Date(); y.setDate(y.getDate() - 1); if (d === today(y)) return 'Ayer'; const t = x.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', ...(x.getFullYear() !== new Date().getFullYear() && { year: 'numeric' }) }); return asis(t[0].toUpperCase() + t.slice(1)); };
function Days({ posts }) {
  const by = new Map(); for (const p of posts) { const d = today(new Date(p.at)); by.has(d) ? by.get(d).push(p) : by.set(d, [p]); }
  return html`<div class="days">${[...by].map(([d, L]) => html`<section key=${d}><h3>${dayName(d)}</h3><div class="strip">${L.map((p, i) => html`<${Cell} key=${p.id} p=${p} i=${i} who />`)}</div></section>`)}</div>`;
}
/* Primero, las fotos de hoy de quienes sigues, en grande. En Todos, las de cualquier cuenta pública */
export function Feed() {
  const [t, setT] = useState(SEE), [, r] = useState(0), [err, setE] = useState(false), [busy, setB] = useState(false), n = useRef(0), v = fresh, k = `${circle.me?.pid || ''}:${t}`, d = C[k];
  const load = async () => { const m = ++n.current; setE(false); try { const x = await api('wall/' + t), old = C[k]; if (m !== n.current) return; const last = x.posts.at(-1)?.at || 0, tail = old && old.v === v && x.more ? old.posts.filter(p => p.at < last) : []; C[k] = { v, posts: [...x.posts, ...tail], more: tail.length ? old.more : x.more }; r(i => i + 1); } catch { if (m === n.current) setE(true); } };
  useEffect(() => { load(); return () => { n.current++; }; }, [k, v]);
  useEffect(() => { refresh().catch(() => {}); let at = Date.now(); const f = () => { if (document.visibilityState === 'visible' && Date.now() - at > 6e4) { at = Date.now(); stale(); } }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const older = async () => { if (busy || !d?.posts.length) return; setB(true); try { const x = await api(`wall/${t}?before=${d.posts.at(-1).at}`), o = C[k], has = new Set(o.posts.map(p => p.id)); C[k] = { ...o, posts: [...o.posts, ...x.posts.filter(p => !has.has(p.id))], more: x.more }; } catch (e) { say(e); } setB(false); };
  const drop = id => { for (const x of Object.values(C)) x.posts = x.posts.filter(y => y.id !== id); r(i => i + 1); }, alone = circle.me && !circle.friends.length && !circle.following.length, see = x => { SEE = x; setT(x); }, L = d?.posts || [], isNew = p => today(new Date(p.at)) >= today(), now = L.filter(isNew), past = L.filter(p => !isNew(p));
  return html`<${Demo} />${alone && html`<${Meet} />`}<div class="ftabs top" role="group" aria-label="De quién">${[['friends', 'Siguiendo'], ['all', 'Todos']].map(([x, y]) => html`<button aria-pressed=${t === x} onClick=${() => see(x)}>${y}</button>`)}</div>
    ${t === 'all' && html`<p class="fhint"><span>Aquí ves a todo el mundo que tiene la cuenta pública.</span> <button onClick=${openPrivacy}>${circle.me?.closed ? 'La tuya es privada' : 'La tuya es pública'}</button></p>`}<${Faces} posts=${now.filter(p => p.by)} />
    <div class="feed" key=${t}>${past.length > 0 && html`<h3 class="dayh">Hoy</h3>${!now.length && html`<p class="dim">Hoy aún no hay fotos. Sube la primera.</p>`}`}${t === 'all' ? now.length > 0 && html`<div class="tiles">${now.map((p, i) => html`<${Tile} key=${p.id} p=${p} i=${i} />`)}</div>` : now.map(p => html`<${Post} key=${p.id} p=${p} onGone=${drop} />`)}${past.length > 0 && html`<${Days} posts=${past} />`}
    ${!d && (err ? html`<${Empty} title="No se pueden cargar las fotos" text="Revisa la conexión." action="Reintentar" onAction=${load} />` : html`<div class="ghost" role="status" aria-label="Cargando" />`)}${d && !d.posts.some(p => !p.mine) && html`<${Empty} title=${t === 'friends' ? 'Quienes sigues aún no han subido fotos' : 'Aquí saldrán las fotos de los demás'} text=${t === 'friends' ? 'Mándales tu enlace o mira las de todos.' : 'Sube la tuya e invita a los tuyos.'} action=${t === 'friends' ? 'Ver las de todos' : demoOn() ? '' : 'Ver un ejemplo con amigos'} onAction=${() => t === 'friends' ? see('all') : setDemo(true)} />`}${d?.more && html`<button class="btn line" disabled=${busy} onClick=${older}>${busy ? 'Un momento…' : 'Ver más'}</button>`}</div>`;
}
/* Sin seguir a nadie todavía: por quién empezar. Quien lleva la app sale primero */
function Meet() {
  const [L, set] = useState([]); useEffect(() => { api('suggest').then(x => set(x.people), () => {}); }, []); const v = L.filter(p => !mineOf(p)).slice(0, 3);
  return v.length > 0 && html`<${Section} title="Sigue a alguien" action="Buscar" onAction=${() => go('friends')} cls="hero1"><div class="ppls">${v.map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)}</div><//>`;
}
export function Single({ id }) {
  const [p, set] = useState(() => findPost(id)), [err, setE] = useState(''); useEffect(() => { api('post/' + encodeURIComponent(id)).then(x => set(x.post), e => { if (e.code !== 'red' || !p) setE(e.code); }); }, [id]);
  return html`<${Head} up=${['home']} />${err ? html`<${Empty} title=${err === 'red' ? 'No hay conexión' : 'Esa publicación ya no está'} text=${err === 'red' ? 'Prueba en un momento.' : 'Puede que la hayan borrado.'} />` : p ? html`<div class="wall"><${Post} key=${p.id + p.likes + p.liked} p=${p} open onGone=${() => { for (const x of Object.values(C)) x.posts = x.posts.filter(y => y.id !== id); stale(); back('home'); }} /></div>` : html`<div class="ghost" />`}`;
}
export const act = async (p, a, t) => { try { const r = await api('friend', { pid: p.pid, act: a }); await refresh(); if (t) toast(t); return r.relation; } catch (e) { say(e); } };
const both = n => n > 0 && (n === 1 ? '1 persona en común' : `${n} personas en común`);
const Friend = ({ p, children }) => html`<div class="row"><button class="by grow" onClick=${() => go('person', p.pid)}><${Face} p=${p} /><span><${Nm} p=${p} /><small>${asis(at(p))}${both(p.mutual) && html`${at(p) && ' · '}<span>${both(p.mutual)}</span>`}</small></span></button>${children}</div>`;
const is = (k, p) => circle[k].some(x => x.pid === p.pid), mineOf = p => is('friends', p) || is('following', p);
const quit = (p, then = a => act(p, a)) => menu(asis(p.name), [['Dejar de seguir', () => then('remove', 'Has dejado de seguir')]]);
/* El botón cambia solo según lo que haya entre los dos */
const Tie = ({ p }) => mineOf(p) ? html`<button class="pillb off" aria-label=${`Dejar de seguir a ${p.name}`} onClick=${() => quit(p)}>${is('friends', p) ? 'Amigos' : 'Siguiendo'}</button>` : is('sent', p) ? html`<button class="pillb off" aria-label=${`Cancelar solicitud a ${p.name}`} onClick=${() => act(p, 'remove')}>Enviada</button>` : html`<button class="pillb" aria-label=${`Seguir a ${p.name}`} onClick=${() => withMe(() => act(p, 'add'))}>${is('fans', p) ? 'Seguir también' : 'Seguir'}</button>`;
/* Buscar gente: el mismo buscador en el feed y en Amigos */
function Finder({ onOpen, ideas: hint }) {
  const [q, set] = useState(''), [open, setO] = useState(false), [found, setF] = useState(null), [ideas, setI] = useState([]), n = useRef(0), on = q.trim().length > 1, box = useRef();
  const seek = useRef(debounce(async t => { const k = ++n.current; if (t.trim().length < 2) return setF(null); try { const r = await api('find/' + encodeURIComponent(t.trim().slice(0, 200))); if (k === n.current) setF(r.people); } catch (e) { say(e); } }, 220)).current;
  useEffect(() => { onOpen?.(open || !!q); if (open && hint && !ideas.length) api('suggest').then(x => setI(x.people), () => {}); }, [open, !!q]);
  const shut = () => { set(''); setF(null); n.current++; setO(false); box.current?.blur(); }, more = ideas.filter(p => !mineOf(p)).slice(0, 5);
  return html`<div class="search big"><${Icon} n="search" s=${18} /><input ref=${box} id="fr-q" type="search" autocapitalize="none" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Busca a alguien" aria-label="Buscar personas" value=${q} onFocus=${() => setO(true)} onInput=${e => { set(e.target.value); if (e.target.value.trim().length < 2) setF(null); seek(e.target.value); }} />${(q || open) && html`<button class="ib" aria-label="Borrar búsqueda" onClick=${shut}><${Icon} n="close" s=${18} /></button>`}</div>
    ${on ? !found ? html`<p class="dim" style="padding:14px 0">Buscando…</p>` : found.length ? html`<div class="ppls">${found.map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)}</div>` : html`<div class="none1"><b>Nadie con ese nombre</b><p>Mándale tu enlace. Al crear su cuenta ya seréis amigos.</p><button class="pillb" onClick=${shareLink}>Mandar mi enlace</button></div>`
      : open && hint && html`<div class="ppls">${more.map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)}<button class="row" onClick=${shareLink}><i class="face"><${Icon} n="share" s=${17} /></i><span class="grow"><b>Invitar por WhatsApp</b></span>${next}</button></div>`}`;
}
export function Friends() {
  const [busy, setB] = useState(false), [ideas, setI] = useState([]), [all, setA] = useState(false), [long, setLong] = useState({}), m = circle.me; useEffect(() => { refresh().catch(say); api('suggest').then(x => setI(x.people), () => {}); }, []);
  const more = ideas.filter(p => !mineOf(p) && !is('asks', p) && !is('fans', p)), few = all ? more : more.slice(0, 3);
  /* Las listas largas empiezan cortas */
  const opt = p => menu(asis(p.name), [mineOf(p) && ['Dejar de seguir', () => act(p, 'remove', 'Has dejado de seguir')], (is('friends', p) || is('fans', p)) && ['Quitar de mis seguidores', () => act(p, 'drop', 'Ya no te sigue')], ['Bloquear', () => act(p, 'block', 'Bloqueado')]]);
  const group = (t, k) => circle[k].length > 0 && html`<${Section} title=${t}><div class="ppls">${circle[k].slice(0, long[k] ? 3000 : 8).map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} />${k === 'fans' && html`<button class="ib" aria-label=${`Opciones de ${p.name}`} onClick=${() => opt(p)}><${Icon} n="more" s=${18} /></button>`}<//>`)}</div>${circle[k].length > 8 && !long[k] && html`<button class="txt" onClick=${() => setLong({ ...long, [k]: true })}>Ver más</button>`}<//>`;
  const people = (t, L, body) => sheet(t, () => html`<div class="ppls">${circle[L].map(body)}</div>`), opts = () => menu('Más opciones', [[m?.handle ? 'Ver mi perfil' : 'Elegir mi usuario', () => m?.handle ? go('person', m.pid) : editMe()], ['Invitar y ganar Premium', () => go('invite')], circle.sent.length > 0 && [`Solicitudes enviadas (${circle.sent.length})`, () => people('Solicitudes enviadas', 'sent', p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)], circle.blocked.length > 0 && [`Bloqueados (${circle.blocked.length})`, () => people('Bloqueados', 'blocked', p => html`<div class="row" key=${p.pid}><span class="grow"><b>${asis(p.name)}</b></span><button class="pillb" onClick=${() => { closeSheet(); act(p, 'unblock'); }}>Desbloquear</button></div>`)], [demoOn() ? 'Quitar los amigos de ejemplo' : 'Ver un ejemplo con amigos', () => { setDemo(!demoOn()); if (demoOn()) go('home'); }]]);
  return html`<${Head} noBack title="Amigos"><button class="ib" aria-label="Más opciones" onClick=${opts}><${Icon} n="more" /></button><//><${Finder} onOpen=${setB} ideas />${busy ? '' : html`<${Demo} />
    ${circle.asks.length > 0 && html`<${Section} title="Quieren seguirte"><div class="ppls">${circle.asks.map(p => html`<${Friend} key=${p.pid} p=${p}><button class="pillb" aria-label=${`Aceptar a ${p.name}`} onClick=${() => act(p, 'accept', 'Ya te sigue')}>Aceptar</button><button class="ib" aria-label=${`Rechazar a ${p.name}`} onClick=${() => act(p, 'drop')}><${Icon} n="close" s=${18} /></button><//>`)}</div><//>`}
    ${!circle.friends.length && !circle.following.length && html`<${Meet} />`}<div class="slims">${prefs().hGame !== false && html`<${PlayCard} />`}<button class="slim" onClick=${shareLink}><${Icon} n="share" s=${18} /><b>Invitar por WhatsApp</b><small /><${Icon} n="next" s=${16} /></button></div>
    <${Section} title="Tus amigos">${circle.friends.length ? html`<div class="ppls">${circle.friends.map(p => html`<${Friend} key=${p.pid} p=${p}><button class="ib" aria-label=${`Opciones de ${p.name}`} onClick=${() => opt(p)}><${Icon} n="more" s=${18} /></button><//>`)}</div>` : html`<p class="dim">Cuando dos personas se siguen, son amigos. Busca a los tuyos arriba o mándales tu enlace.</p>`}<//>
    ${group('Te siguen', 'fans')}${group('Sigues a', 'following')}
    ${circle.friends.length + circle.following.length > 0 && few.length > 0 && html`<${Section} title="Gente de la comunidad"><div class="ppls">${few.map(p => html`<${Friend} key=${p.pid} p=${p}><${Tie} p=${p} /><//>`)}</div>${more.length > few.length && html`<button class="txt" onClick=${() => setA(true)}>Ver más</button>`}<//>`}`}`;
}
export function Person({ id }) {
  const [tab, setTab] = useState(0), [d, set] = useState(null), [err, setE] = useState(''), v = fresh, load = () => api('person/' + encodeURIComponent(id)).then(set, e => setE(e.code)); useEffect(() => { load(); }, [id, v, circle.me?.handle, circle.me?.bio, circle.me?.name]);
  if (err) return html`<${Head} up=${['friends']} /><${Empty} title=${err === 'red' ? 'No hay conexión' : 'Este perfil no está'} text=${err === 'red' ? 'Prueba en un momento.' : 'Puede que ya no exista.'} />`; if (!d) return html`<${Head} up=${['friends']} /><div class="ghost" />`;
  const p = d.person, R = d.relation, shut = p.closed && !['me', 'friend', 'follow'].includes(R), run = async (a, t) => { const r = await act(p, a, t); if (r !== undefined) load(); };
  const pics = d.posts.filter(x => x.photo), rest = d.posts.filter(x => !x.photo), L = tab ? rest : pics;
  return html`<${Head} up=${['friends']}>${R === 'me' ? html`<button class="ib" aria-label="Editar mi perfil" onClick=${() => go('profile')}><${Icon} n="edit" /></button>` : html`<button class="ib" aria-label="Más opciones" onClick=${() => menu(asis(p.name), [circle.me?.owner && !p.boss && ['Gestionar su perfil', () => openManage(p)], circle.me?.owner && ['Regalarle algo', () => openGive(p)], ['friend', 'follow'].includes(R) && ['Dejar de seguir', () => run('remove', 'Has dejado de seguir')], (['friend', 'fan'].includes(R) || is('fans', p)) && ['Quitar de mis seguidores', () => run('drop', 'Ya no te sigue')], R === 'blocked' ? ['Desbloquear', () => run('unblock')] : ['Bloquear', () => run('block', 'Bloqueado')]])}><${Icon} n="more" /></button>`}<//>
    <${Card} p=${p}>
    ${R === 'me' ? html`<button class="btn line" onClick=${() => go('profile')}>EDITAR MI PERFIL</button>` : R === 'friend' || R === 'follow' ? html`<button class="btn line" onClick=${() => quit(p, run)}>${R === 'friend' ? 'AMIGOS' : 'SIGUIENDO'}</button>` : R === 'sent' ? html`<button class="btn line" onClick=${() => run('remove')}>Solicitud enviada</button>` : R === 'blocked' ? html`<button class="btn line" onClick=${() => run('unblock')}>Desbloquear</button>` : html`<button class="btn soft up" onClick=${() => withMe(() => run(R === 'asks' ? 'accept' : 'add'))}>${R === 'asks' ? 'ACEPTAR' : R === 'fan' ? 'Seguir también' : 'Seguir'}</button>`}<//>${shut && html`<div class="lock priv0"><${Icon} n="lock" s=${26} /><p><b>Cuenta privada</b><small>Solo sus seguidores ven sus fotos.</small></p></div>`}
    ${rest.length > 0 && html`<div class="ftabs" role="group" aria-label="Qué ver">${[[0, 'Fotos'], [1, 'Recetas']].map(([x, y]) => html`<button aria-pressed=${tab === x} onClick=${() => setTab(x)}>${y}</button>`)}</div>`}
    ${L.length ? html`<div class="cells" key=${tab} style=${rest.length ? 'margin-top:8px' : 'margin-top:22px'}>${L.map((x, i) => html`<${Cell} key=${x.id} p=${x} i=${i} />`)}</div>` : html`<p class="dim center" style="margin-top:26px">Todavía no ha subido fotos.</p>`}`;
}

/* Invitar y ganar la IA */
export function Invite() {
  useEffect(() => { refresh().catch(say); }, []); const m = circle.me, n = Math.min(10, m?.count || 0), done = m?.owner || m?.forever, year = !done && m?.until > Date.now();
  return html`<${Head} up=${['friends']} />
    <div class="fan" aria-hidden="true"><div class="f-d"><span class="fme"><${Face} p=${mine()} /></span><b>Tú</b></div><div class="f-b"><${Icon} n="crown" s=${44} /><b>10 amigos</b><small>Para siempre</small></div><div class=${'f-a' + (n >= 5 ? ' on' : '')}><${Icon} n="star" s=${44} /><b>5 amigos</b><small>Un año de Premium</small></div></div>
    <div class="who pitch"><h1>${done ? 'Eres Premium' : html`<span>Invita a cinco,</span> un año de Premium`}</h1><p class="dim">${done ? 'Para siempre, sin límite de tiempo.' : 'Con diez, para siempre.'}</p></div><${Perks} />
    ${!m?.owner && html`<div class="prog"><div class="slh"><b>${n}</b><span>${done ? 'de 10. Conseguido.' : n >= 5 ? `Te faltan ${10 - n} para tenerla siempre` : `Te faltan ${5 - n} para un año`}</span></div><div class="ticks" role="img" aria-label=${`${n} de 10 amigos`}>${Array.from({ length: 10 }, (_, i) => html`<i class=${(i < n ? 'on' : '') + (i === 4 ? ' mid' : '')} style=${`--i:${i}`} />`)}</div>${year && html`<p class="hint">Activa hasta el ${asis(fshort(m.until))}</p>`}${m?.waiting > 0 && html`<p class="hint">${m.waiting === 1 ? 'Hay 1 amigo que aún no ha apuntado su primer café.' : `Hay ${m.waiting} amigos que aún no han apuntado su primer café.`}</p>`}</div>`}
    <div class="stack gap act"><button class="btn soft" disabled=${!m} onClick=${shareLink}>MANDAR MI ENLACE<${Icon} n="next" s=${18} /></button>${m && html`<p class="ilink" translate="no">${asis(link().replace(/^https?:\/\//, ''))}</p>`}</div><p class="hint">Cuenta cuando tu amigo crea su cuenta con tu enlace y apunta su primer café.</p>${!m?.owner && html`<button class="txt" onClick=${openCode}>Tengo un código</button>`}`;
}
export function Reports() {
  const [d, set] = useState(null); useEffect(() => { api('reports').then(set, say); }, []); const settle = async (f, id) => { try { await f(); set(o => ({ ...o, comments: o.comments.filter(x => x.id !== id) })); } catch (e) { say(e); } };
  return html`<${Head} up=${['profile']} title="Denuncias" />${d && (d.posts.length + d.comments.length ? html`<div class="wall">${d.posts.map(p => html`<${Post} key=${p.id} p=${p} review onGone=${i => set(o => ({ ...o, posts: o.posts.filter(x => x.id !== i) }))} />`)}</div>${d.comments.length > 0 && html`<${Section} title="Comentarios"><div class="rows">${d.comments.map(c => html`<${Row} key=${c.id} title=${asis(c.by.name)} sub=${asis(c.text)} right=${plural(c.flags, 'denuncia')} onClick=${() => menu('Comentario', [['Eliminar', () => settle(() => api('comment/' + c.id, undefined, { method: 'DELETE' }), c.id)], ['Está bien, dejarla', () => settle(() => api('reviewed', { id: c.id }), c.id)]])} />`)}</div><//>`}` : html`<${Empty} title="Todo en orden" text="Nadie ha denunciado nada." />`)}`;
}
