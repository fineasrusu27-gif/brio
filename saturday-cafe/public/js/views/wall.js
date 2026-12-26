import { html, useState, useEffect, useRef, asis, go, dec, mmss, fshort, join, plural, sheet, closeSheet, toast, ask, Icon, debounce } from '../lib.js';
import { state, api, save, prefs, get, grinder, backend, photoUrl, list, touch } from '../store.js';
import { Head, Section, Row, Empty, Tabs, PhotoPick, Cups } from '../ui.js';
import { circle, refresh, say, shareLink, social, link, WHY } from '../social.js';
import { method, allMethods, recipeName, recipeLine, grindOf, menu, coffeeLine } from '../shared.js';
import { myName } from './home.js';
const at = p => p.handle ? '@' + p.handle : '', first = n => (n || '?').trim()[0].toUpperCase();
const HUE = ['a', 'b', 'c', 'd', 'e'], tint = s => HUE[[...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % 5];
export const Face = ({ p, big }) => html`<i class=${`face f-${tint(p.pid)}` + (big ? ' big' : '')} aria-hidden="true">${asis(first(p.name))}</i>`;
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
const pack = r => { const c = get('coffee', r.coffeeId), m = method(r.method), g = grinder(r.grinderId); return { type: r.type, method: r.method, methodName: m.name, kind: m.kind, pours: m.pours, title: recipeName(r), dose: r.dose, water: r.water, yield: r.yield, temp: r.temp, time: r.time, preinf: r.preinf, pressure: r.pressure, drink: r.drink, filter: r.filter, grindText: grindOf(r), grinder: g ? `${g.brand} ${g.model}` : '', steps: r.steps, coffee: c && { name: c.name, roaster: c.roaster, country: c.country, process: c.process } }; };
function Write({ recipe }) {
  const [text, set] = useState(''), [photo, setP] = useState(''), [scope, setS] = useState(prefs().scope || 'all'), [busy, setB] = useState(false), sent = useRef(false), last = useRef(''); last.current = photo;
  useEffect(() => () => { if (!sent.current && last.current) backend.dropPhoto(last.current); }, []);
  const send = async () => { setB(true); try { await api('post', { text, photo, scope, recipe: recipe && pack(recipe) }); sent.current = true; closeSheet(); stale(); toast('Compartido', { label: 'Ver', run: () => go('wall') }); } catch (e) { say(e); setB(false); } };
  return html`${recipe && html`<div class="rmini"><b>${recipeName(recipe)}</b><small>${join(get('coffee', recipe.coffeeId)?.name, recipeLine(recipe))}</small></div>`}<div class="field"><label for="p-t">${recipe ? 'Di algo, si quieres' : '¿Qué quieres contar?'}</label><textarea id="p-t" rows="3" maxlength="600" value=${text} onInput=${e => set(e.target.value)} /></div><${PhotoPick} id="p-f" value=${photo} onChange=${x => { if (!x && photo) backend.dropPhoto(photo); setP(x); }} />
    <div class="par"><span class="plab">Lo ven</span><div class="seg mini" role="group" aria-label="Lo ven">${[['all', 'Todos'], ['friends', 'Amigos']].map(([k, t]) => html`<button aria-pressed=${scope === k} onClick=${() => setS(k)}>${t}</button>`)}</div></div><div class="stack gap"><button class="btn" disabled=${busy || !(recipe || text.trim() || photo)} onClick=${send}>${busy ? 'Un momento…' : 'COMPARTIR'}</button></div>`;
}
export const share = recipe => withMe(() => sheet(recipe ? 'Compartir receta' : 'Compartir', () => html`<${Write} recipe=${recipe} />`));

/* Guardar la receta de otra persona como propia */
function keep(p) {
  const { coffee: c, methodName, kind, title, grinder: g, pours, pressure, ...r } = p.recipe, esp = r.type === 'espresso'; let id = r.method;
  if (esp) id = 'espresso'; else if (!allMethods().some(m => m.id === id)) id = (list('method').find(m => m.name === methodName) || save('method', { name: methodName || 'Filtro', kind: kind === 'espresso' ? 'pour' : kind, dose: r.dose, ratio: Math.round((r.water || r.dose * 16) / r.dose * 10) / 10, temp: r.temp || 93, time: r.time, pours: pours || 3 })).id;
  const mine = prefs()[esp ? 'grinderEsp' : 'grinderFil'] || prefs().grinder || '';
  const x = save('recipe', { ...r, ...(pressure && { pressure }), method: id, title, version: 1, goal: 'balance', source: 'shared', coffeeId: '', grinderId: mine, grind: null, grindText: '', grindNote: r.grindText ? `Molienda de ${p.by.name}: ${join(g, r.grindText)}.` : '', comment: [`De ${at(p.by) || p.by.name}`, c?.name && `con ${join(c.name, c.roaster)}`].filter(Boolean).join(', ') });
  toast('Guardada en tus recetas', { label: 'Ver', run: () => go('recipe', x.id) });
}
const full = p => { const r = p.recipe; sheet(asis(r.title || r.methodName), () => html`<p class="dim">${asis(join(at(p.by), r.coffee && coffeeLine({ ...r.coffee, roaster: join(r.coffee.name, r.coffee.roaster) })))}</p><${Big} r=${r} />${(r.grindText || r.grinder) && html`<p class="note">${asis(join(r.grinder, r.grindText))}</p>`}${r.steps.length > 0 && html`<ol class="steps" style="margin-top:18px">${r.steps.map(s => html`<li><time>${mmss(s.t)}</time><span><b>${s.label}</b>${s.note && html`<small>${s.note}</small>`}</span><span>${s.to ? `${dec(s.to)} g` : ''}</span></li>`)}</ol>`}${!p.mine && html`<div class="stack gap"><button class="btn" onClick=${() => { closeSheet(); keep(p); }}>GUARDAR EN MIS RECETAS</button></div>`}`); };
const Big = ({ r }) => html`<div class="nums">${[[`${dec(r.dose)} g`, 'café'], [`${dec(r.type === 'espresso' ? r.yield : r.water)} g`, r.type === 'espresso' ? 'en taza' : 'agua'], r.temp && [`${dec(r.temp)}°`, 'temperatura'], [mmss(r.time), 'tiempo']].filter(Boolean).map(([a, b]) => html`<div><b>${a}</b><small>${b}</small></div>`)}</div>`;

let fresh = 0; const stale = () => { fresh++; touch(); };
export function Post({ p, onGone, review }) {
  const [l, set] = useState([p.liked, p.likes]), r = p.recipe, name = asis(p.by.name);
  const like = async () => { const was = l, on = !l[0]; set([on, l[1] + (on ? 1 : -1)]); try { await api('like', { id: p.id, on }); } catch (e) { set(was); say(e); } };
  const gone = async (f, t) => { try { await f(); onGone(p.id); toast(t); } catch (e) { say(e); } };
  const del = async () => { if (await ask('Eliminar publicación', 'Se quita del muro para todos.', 'Eliminar')) gone(() => api('post/' + p.id, undefined, { method: 'DELETE' }), 'Eliminado'); };
  const more = () => menu('Publicación', [(p.mine || circle.me?.owner) && ['Eliminar', del], review && ['Está bien, dejarla', () => gone(() => api('reviewed', { id: p.id }), 'Revisada')], !p.mine && !review && ['Denunciar', () => gone(() => api('report', { id: p.id }), 'Gracias. Ya no la verás.')], !p.mine && !review && [`Bloquear a ${p.by.name}`, async () => { if (await ask(`¿Bloquear a ${p.by.name}?`, 'No veréis nada el uno del otro.', 'Bloquear')) gone(async () => { await api('friend', { pid: p.by.pid, act: 'block' }); await refresh(); stale(); }, 'Bloqueado'); }]]);
  return html`<article class=${`post f-${tint(r ? r.methodName : p.by.pid)}` + (p.photo ? ' pic' : '')}>${p.photo && html`<img class="ppic" src=${photoUrl(p.photo)} alt=${`Foto de ${p.by.name}`} loading="lazy" />`}
    <header><button class="by" onClick=${() => go('person', p.by.pid)}><${Face} p=${p.by} /><span><b>${name}</b><small>${asis(join(at(p.by), fshort(p.at)))}${p.scope === 'friends' && html` · <span>solo amigos</span>`}</small></span></button><button class="ib" aria-label="Más opciones" onClick=${more}><${Icon} n="more" /></button></header>
    ${r && html`<button class="prec" onClick=${() => full(p)}><h3>${asis(r.title || r.methodName)}</h3>${r.coffee?.name && html`<p>${asis(join(r.coffee.name, r.coffee.roaster))}</p>`}<${Big} r=${r} /></button>`}${p.text && html`<p class="say">${asis(p.text)}</p>`}${review && html`<p class="hint">${plural(p.flags, 'denuncia')}</p>`}
    <footer><button class="gl" aria-pressed=${l[0]} aria-label=${`Me gusta, ${l[1]}`} onClick=${like}><${Icon} n="heart" s=${20} fill=${l[0]} />${l[1] || ''}</button>${r && !p.mine && html`<button class="gl wide" onClick=${() => keep(p)}><${Icon} n="book" s=${18} />Guardar receta</button>`}${r && html`<button class="gl" aria-label="Ver los pasos" onClick=${() => full(p)}><${Icon} n="next" s=${20} /></button>`}</footer></article>`;
}
export function Wall() {
  const [t, setT] = useState('all'), [d, set] = useState(null), [err, setE] = useState(false), [busy, setB] = useState(false), n = useRef(0), v = fresh;
  const load = async () => { const k = ++n.current; setE(false); try { const x = await api('wall/' + t); if (k === n.current) set(x); } catch { if (k === n.current) setE(true); } };
  useEffect(() => { load(); }, [t, v]); useEffect(() => { refresh().catch(() => {}); }, []);
  const older = async () => { setB(true); const k = n.current; try { const x = await api(`wall/${t}?before=${d.posts.at(-1).at}`); if (k === n.current) set(o => ({ posts: [...o.posts, ...x.posts], more: x.more })); } catch (e) { say(e); } setB(false); };
  return html`<${Head} title="Muro"><${People} /><button class="ib" aria-label="Compartir algo" onClick=${() => share()}><${Icon} n="plus" /></button><//><${Tabs} label="Muro" value=${t} onChange=${k => { set(null); setT(k); }} items=${[['all', 'Todos'], ['friends', 'Amigos']]} />
    <div class="wall">${err && !d ? html`<${Empty} title="No se puede cargar el muro" text="Revisa la conexión." action="Reintentar" onAction=${load} />` : !d ? html`<div class="ghost" /><div class="ghost" />` : d.posts.length ? d.posts.map(p => html`<${Post} key=${p.id} p=${p} onGone=${id => set(o => ({ ...o, posts: o.posts.filter(x => x.id !== id) }))} />`) : html`<${Empty} title=${t === 'friends' ? 'Tus amigos aún no han compartido nada' : 'Todavía no hay nada'} text="Comparte una receta tuya o invita a alguien." action="Compartir algo" onAction=${() => share()} />`}${d?.more && html`<button class="btn line" disabled=${busy} onClick=${older}>Ver más</button>`}</div>`;
}
export const People = () => social() && html`<button class="ib ppl" aria-label=${circle.asks.length ? `Amigos, ${plural(circle.asks.length, 'solicitud', 'solicitudes')}` : 'Amigos'} onClick=${() => go('friends')}><${Icon} n="people" />${circle.asks.length > 0 && html`<i>${circle.asks.length}</i>`}</button>`;
export const WallCard = () => social() && html`<button class="wallc" onClick=${() => go('wall')}><i /><i /><span><small>Muro</small><b>Mira qué se preparan los demás</b><em>${circle.friends.length ? plural(circle.friends.length, 'amigo') : 'Comparte tus recetas y guarda las suyas'}</em></span></button>`;

const act = async (p, a, t) => { try { const r = await api('friend', { pid: p.pid, act: a }); await refresh(); if (t) toast(t); return r.relation; } catch (e) { say(e); } };
const Friend = ({ p, children }) => html`<div class="row"><button class="by grow" onClick=${() => go('person', p.pid)}><${Face} p=${p} /><span><b>${asis(p.name)}</b><small>${asis(at(p))}</small></span></button>${children}</div>`;
export function Friends() {
  const [q, set] = useState(''), [found, setF] = useState(null), n = useRef(0), m = circle.me;
  const seek = useRef(debounce(async t => { const k = ++n.current; if (t.trim().length < 2) return setF(null); try { const r = await api('find/' + encodeURIComponent(t.trim())); if (k === n.current) setF(r.people); } catch (e) { say(e); } }, 300)).current;
  useEffect(() => { refresh().catch(say); }, []);
  const is = (k, p) => circle[k].some(x => x.pid === p.pid);
  return html`<${Head} title="Amigos" />${m && html`<button class="mecard f-a" onClick=${() => m.handle ? go('person', m.pid) : editMe()}><${Face} p=${m} big /><span><b>${m.handle ? asis('@' + m.handle) : 'Elige tu usuario'}</b><small>${m.handle ? 'Ver mi perfil' : 'Para compartir y que te encuentren'}</small></span>${next}</button>`}
    <div class="search"><${Icon} n="search" s=${18} /><input id="fr-q" type="search" autocapitalize="none" placeholder="Nombre o usuario" aria-label="Buscar personas" value=${q} onInput=${e => { set(e.target.value); seek(e.target.value); }} /></div>
    ${found && (found.length ? html`<div class="rows gap">${found.map(p => html`<${Friend} p=${p}>${is('friends', p) ? html`<span class="right">Amigos</span>` : is('sent', p) ? html`<span class="right">Enviada</span>` : html`<button class="pillb" aria-label=${`Añadir a ${p.name}`} onClick=${() => withMe(() => act(p, 'add'))}>${is('asks', p) ? 'Aceptar' : 'Añadir'}</button>`}<//>`)}</div>` : html`<p class="dim" style="padding:14px 0">Nadie con ese nombre.</p>`)}
    ${circle.asks.length > 0 && html`<${Section} title="Quieren ser tus amigos"><div class="rows">${circle.asks.map(p => html`<${Friend} p=${p}><button class="pillb" aria-label=${`Aceptar a ${p.name}`} onClick=${() => act(p, 'accept')}>Aceptar</button><button class="ib" aria-label=${`Rechazar a ${p.name}`} onClick=${() => act(p, 'remove')}><${Icon} n="close" s=${18} /></button><//>`)}</div><//>`}
    <${Section} title="Tus amigos">${circle.friends.length ? html`<div class="rows">${circle.friends.map(p => html`<${Friend} p=${p}><button class="ib" aria-label=${`Opciones de ${p.name}`} onClick=${() => menu(asis(p.name), [['Quitar de amigos', () => act(p, 'remove', 'Quitado de amigos')], ['Bloquear', () => act(p, 'block', 'Bloqueado')]])}><${Icon} n="more" /></button><//>`)}</div>` : html`<p class="dim">Busca a alguien o mándale tu enlace.</p>`}<div class="stack gap act"><button class="btn soft" onClick=${() => go('invite')}>INVITAR</button></div><//>
    ${circle.sent.length > 0 && html`<${Section} title="Solicitudes enviadas"><div class="rows">${circle.sent.map(p => html`<${Friend} p=${p}><button class="ib" aria-label=${`Cancelar solicitud a ${p.name}`} onClick=${() => act(p, 'remove')}><${Icon} n="close" s=${18} /></button><//>`)}</div><//>`}
    ${circle.blocked.length > 0 && html`<${Section} title="Bloqueados"><div class="rows">${circle.blocked.map(p => html`<div class="row"><span class="grow"><b>${asis(p.name)}</b></span><button class="pillb" onClick=${() => act(p, 'unblock')}>Desbloquear</button></div>`)}</div><//>`}`;
}
export function Person({ id }) {
  const [d, set] = useState(null), [err, setE] = useState(''), v = fresh, load = () => api('person/' + encodeURIComponent(id)).then(set, e => setE(e.code)); useEffect(() => { load(); }, [id, v, circle.me?.handle, circle.me?.bio, circle.me?.name]);
  if (err) return html`<${Head} up=${['friends']} /><${Empty} title=${err === 'red' ? 'No hay conexión' : 'Este perfil no está'} text=${err === 'red' ? 'Prueba en un momento.' : 'Puede que ya no exista.'} />`; if (!d) return html`<${Head} up=${['friends']} /><div class="ghost" />`;
  const p = d.person, R = d.relation, run = async (a, t) => { const r = await act(p, a, t); if (r !== undefined) load(); };
  return html`<${Head} up=${['friends']}>${R === 'me' ? html`<button class="ib" aria-label="Editar mi perfil" onClick=${() => editMe()}><${Icon} n="edit" /></button>` : html`<button class="ib" aria-label="Más opciones" onClick=${() => menu(asis(p.name), [R === 'friend' && ['Quitar de amigos', () => run('remove', 'Quitado de amigos')], R === 'blocked' ? ['Desbloquear', () => run('unblock')] : ['Bloquear', () => run('block', 'Bloqueado')]])}><${Icon} n="more" /></button>`}<//>
    <div class="who"><${Face} p=${p} big /><h1>${asis(p.name)}</h1><p class="sub">${asis(at(p))}</p>${p.bio && html`<p>${asis(p.bio)}</p>`}<div class="nums"><div><b>${d.posts.filter(x => x.recipe).length}</b><small>${d.posts.filter(x => x.recipe).length === 1 ? 'receta' : 'recetas'}</small></div><div><b>${p.friends}</b><small>${p.friends === 1 ? 'amigo' : 'amigos'}</small></div></div>
    ${R === 'me' ? html`<button class="btn soft" onClick=${() => share()}>COMPARTIR ALGO</button>` : R === 'friend' ? '' : R === 'sent' ? html`<button class="btn line" onClick=${() => run('remove')}>Solicitud enviada</button>` : R === 'blocked' ? html`<button class="btn line" onClick=${() => run('unblock')}>Desbloquear</button>` : html`<button class="btn soft" onClick=${() => withMe(() => run(R === 'asks' ? 'accept' : 'add'))}>${R === 'asks' ? 'ACEPTAR' : 'AÑADIR A AMIGOS'}</button>`}</div>
    <div class="wall">${d.posts.map(x => html`<${Post} key=${x.id} p=${x} onGone=${i => set(o => ({ ...o, posts: o.posts.filter(y => y.id !== i) }))} />`)}${!d.posts.length && html`<p class="dim center">Todavía no ha compartido nada.</p>`}</div>`;
}

/* Invitar y ganar la IA */
function Code() { const [v, set] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false); return html`<form class="stack" style="gap:20px" onSubmit=${async e => { e.preventDefault(); setB(true); setE(''); try { await api('owner', { code: v }); await refresh(); closeSheet(); toast('La IA es tuya para siempre'); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); setB(false); } }}><div class="field"><label for="ow">Código</label><input id="ow" autocapitalize="characters" autocomplete="off" spellcheck="false" value=${v} onInput=${e => set(e.target.value)} /></div>${err && html`<p class="err" role="alert">${err}</p>`}<button class="btn" disabled=${busy || !v.trim()}>USAR CÓDIGO</button></form>`; }
export const openCode = () => sheet('Tengo un código', () => html`<${Code} />`);
export function Invite() {
  useEffect(() => { refresh().catch(say); }, []); const m = circle.me, n = Math.min(10, m?.count || 0), done = m?.owner || m?.forever, year = !done && m?.until > Date.now();
  return html`<${Head} up=${['friends']} />
    <div class="fan" aria-hidden="true"><div class="f-d"><${Cups} /><b>Tú</b></div><div class="f-b"><${Cups} /><b>10 amigos</b><small>Para siempre</small></div><div class=${'f-a' + (n >= 5 ? ' on' : '')}><${Cups} /><b>5 amigos</b><small>Un año de IA</small></div></div>
    <div class="who pitch"><h1>${done ? 'La IA es tuya' : html`<span>Invita a cinco,</span> un año de IA`}</h1><p class="dim">${done ? 'Para siempre, sin límite de tiempo.' : 'Con diez, para siempre. La IA crea y corrige tus recetas y contesta tus dudas.'}</p></div>
    ${!m?.owner && html`<div class="prog"><div class="slh"><b>${n}</b><span>${done ? 'de 10. Conseguido.' : n >= 5 ? `Te faltan ${10 - n} para tenerla siempre` : `Te faltan ${5 - n} para un año`}</span></div><div class="ticks" role="img" aria-label=${`${n} de 10 amigos`}>${Array.from({ length: 10 }, (_, i) => html`<i class=${(i < n ? 'on' : '') + (i === 4 ? ' mid' : '')} style=${`--i:${i}`} />`)}</div>${year && html`<p class="hint">Activa hasta el ${asis(fshort(m.until))}</p>`}${m?.waiting > 0 && html`<p class="hint">${m.waiting === 1 ? 'Hay 1 amigo que aún no ha apuntado su primer café.' : `Hay ${m.waiting} amigos que aún no han apuntado su primer café.`}</p>`}</div>`}
    <div class="stack gap act"><button class="btn soft" disabled=${!m} onClick=${shareLink}>MANDAR MI ENLACE<${Icon} n="next" s=${18} /></button>${m && html`<p class="ilink" translate="no">${asis(link().replace(/^https?:\/\//, ''))}</p>`}</div><p class="hint">Cuenta cuando tu amigo crea su cuenta con tu enlace y apunta su primer café.</p>${!m?.owner && html`<button class="txt" onClick=${openCode}>Tengo un código</button>`}`;
}
export function Reports() {
  const [d, set] = useState(null); useEffect(() => { api('reports').then(x => set(x.posts), say); }, []);
  return html`<${Head} up=${['profile']} title="Denuncias" />${d && (d.length ? html`<div class="wall">${d.map(p => html`<${Post} key=${p.id} p=${p} review onGone=${i => set(o => o.filter(x => x.id !== i))} />`)}</div>` : html`<${Empty} title="Todo en orden" text="Nadie ha denunciado nada." />`)}`;
}
