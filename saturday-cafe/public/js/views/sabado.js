// El Sábado: todo el mundo hace el mismo café, sube su foto ese día y por la noche salen las mejores
import { html, go, tr, asis, useState, useEffect, sheet, closeSheet, toast, plural, Icon } from '../lib.js';
import { api, photoUrl, prefs, setPrefs, ls, list } from '../store.js';
import { Pop } from '../streak.js';
import { wait1 } from '../feedback.js';
import { Head, Section, Chips } from '../ui.js';
import { circle, refresh, say } from '../social.js';
import { Face, Nm, mine } from '../face.js';
import { Snap, Stars5 } from './wall.js';
import { crema, heart, leaf } from '../demo.js';
import { SABS, pushText, PUSHES } from '../sabado.js';
import { ringOf } from '../themes.js';
import { dec, loc, lang, today, overlay } from '../lib.js';
import { usePing, turnOn, turnOff, renew } from '../ping.js';
const src = p => p.src || photoUrl(p.photo), low = t => { const x = tr(t); return x[0].toLowerCase() + x.slice(1); };
/* Lo que falta: «2 días y 4 h», «5 h y 12 min» o «8 min» */
const left = ms => { const m = Math.max(1, Math.ceil(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? [d, d === 1 ? 'día' : 'días', ...(h ? [h, 'h'] : [])] : h ? [h, 'h', ...(m % 60 ? [m % 60, 'min'] : [])] : [m, 'min']; };
const Clock = ({ ms }) => { const L = left(ms); return html`<p class="sabc">${L.map((x, i) => i % 2 ? html`<span>${x}</span>` : html`<b>${x}</b>`)}</p>`; };
/* El reloj es el del servidor: el del móvil puede ir mal */
const useNow = d => { const [at] = useState(() => new Map()), [, r] = useState(0); useEffect(() => { const t = setInterval(() => r(n => n + 1), 15e3); return () => clearInterval(t); }, []); if (d && !at.has(d)) { at.clear(); at.set(d, Date.now() - d.now); } return d ? Date.now() - at.get(d) : 0; };

/* El anuncio, en el centro y una sola vez por persona. En una cuenta del mismo día no sale: para quien acaba de entrar todo es nuevo, y ya tiene la tarjeta en Inicio */
const TOLD = 'sc.sabado', due = () => !!circle.sab && !prefs().sabado && !ls.get(TOLD) && list('visit').some(v => v.date < today());
export function SabPop({ auto }) {
  const [on, set] = useState(false), d = circle.sab, ask = !on && auto && due(), close = () => { ls.set(TOLD, true); setPrefs({ sabado: true }); wait1(false); set(false); };
  useEffect(() => { if (!ask) return; wait1(true); let calm = 0; const w = setInterval(() => { if (document.visibilityState !== 'visible' || overlay.sheet || document.querySelector('.intro,.pop')) { calm = 0; return; } if (++calm > 1) set(true); }, 300); return () => clearInterval(w); }, [ask]);
  return on && html`<${Pop} label="El Sábado" cls="sabo" close=${close}><small class="sabk"><i>Novedad especial</i></small><h2>El Sábado</h2><p>Cada semana, un café. Lo hacemos todos el mismo día.</p>
    <ol class="how">${[['El sábado', 'Haz el café que toca y sube la foto antes de las 21:00.'], ['Puntúa', 'Para ver las de los demás, primero sube la tuya.'], ['Por la noche', 'Salen las tres mejores. Quien gana lleva un marco especial.']].map(([t, x]) => html`<li key=${t}><b>${t}</b> <span>${x}</span></li>`)}</ol>
    <p class="sabt1">${`El próximo: ${low(d.tn)}`}</p><div class="stack gap"><button class="btn soft" onClick=${() => { close(); go('sabado'); }}>VER EL SÁBADO</button><button class="txt center" onClick=${close}>Ahora no</button></div><//>`;
}
/* La tarjeta de Inicio */
export function SabCard() {
  const d = circle.sab, now = useNow(d); useEffect(renew, []); const end = d && (d.phase === 'antes' ? d.opens : d.phase === 'hoy' ? d.closes : 0), over = !!end && now >= end; useEffect(() => { if (over) refresh().catch(() => {}); }, [over]);
  if (!d) return null; const L = d.phase === 'noche' ? null : left(end - now), t = d.phase === 'antes' ? 'Este sábado, todos el mismo café.' : d.phase === 'hoy' ? d.mine ? 'Ya estás dentro. Puntúa las demás.' : 'Es hoy. Sube la tuya para ver las demás.' : 'Ya hay resultado. Mira las mejores.';
  return html`<button class="sabh" onClick=${() => go('sabado')}><small><i>Novedad especial</i><span>El Sábado</span></small><h2>${tr(d.t)}</h2><p>${t}</p><span class="sabf">${L ? html`<b>${`${L[0] === 1 ? 'Queda' : 'Quedan'} ${L.slice(0, 2).join(' ')}`}</b>` : html`<b>Ver el resultado</b>`}<${Icon} n="next" s=${18} /></span></button>`;
}

/* Una foto en grande con sus estrellas */
function Cup({ p, rate, open }) {
  const [s, set] = useState({ votes: p.votes, avg: p.avg, gave: p.gave }); useEffect(() => set({ votes: p.votes, avg: p.avg, gave: p.gave }), [p]);
  const put = async n => { const was = s; set({ ...s, gave: n }); try { const x = await rate(p, n); Object.assign(p, x); set(x); } catch (e) { set(was); say(e); } };
  return html`<article class="sabp"><button onClick=${() => open?.(p)} disabled=${!open} aria-label=${`Foto de ${p.by.name}`}><img src=${src(p)} alt="" loading="lazy" /><span><${Face} p=${p.by} /><${Nm} p=${p.by} /></span></button>${p.mine ? html`<p class="dim">${s.votes ? `Tu foto · ${plural(s.votes, 'nota')}` : 'Tu foto'}</p>` : html`<${Stars5} v=${s.gave} onRate=${put} />`}</article>`;
}
/* El podio: tercera, segunda y primera se descubren en ese orden, solo la primera vez que se mira */
const Stage = ({ L, open, show }) => html`<div class=${'pod' + (show ? ' show' : '')}>${[1, 0, 2].map(i => { const p = L[i]; return p ? html`<button key=${p.id} class=${'pl' + (i + 1)} onClick=${() => open(p)} aria-label=${`${i + 1}: ${p.by.name}, ${dec(p.avg)}`}>${i === 0 && html`<${Icon} n="crown" s=${26} fill />`}<img src=${src(p)} alt="" /><b>${asis(p.mine ? tr('Tú') : p.by.name)}</b><span class="step"><em>${i + 1}</em><u>${dec(p.avg)}<${Icon} n="star" s=${13} fill /></u><small>${plural(p.votes, 'voto')}</small></span></button>` : html`<i key=${i} />`; })}</div>`;
/* La clasificación entera, con una barra por nota */
const Table = ({ L, open }) => html`<ol class="tabl">${L.map(p => html`<li key=${p.id} class=${p.mine ? 'me' : ''}><button onClick=${() => open(p)}><em>${p.pos}</em><img src=${src(p)} alt="" loading="lazy" /><span><b>${asis(p.mine ? tr('Tú') : p.by.name)}</b>${p.votes ? html`<i class="nbar"><i style=${`width:${p.avg * 20}%`} /></i>` : html`<small>Sin votos</small>`}</span>${p.votes > 0 && html`<u>${dec(p.avg)}<small>${plural(p.votes, 'voto')}</small></u>`}</button></li>`)}</ol>`;
const Mine = ({ p, of }) => html`<p class="yours"><img src=${src(p)} alt="" /><span><small>Tu puesto</small><b>${`${p.pos}.º de ${of}`}</b></span>${p.votes > 0 && html`<u>${dec(p.avg)}<${Icon} n="star" s=${18} fill /></u>`}</p>`;
const SHOWN = 'sc.podio', fresh = d => { if (d.trial) return true; if (ls.get(SHOWN) === d.last) return false; ls.set(SHOWN, d.last); return true; };
/* Tazas de mentira, desenfocadas: las fotos de verdad no salen del servidor hasta que se sube la propia */
const BLUR = [['#7a4a26', '#f1efe9'], ['#5b3216', '#8d8983'], ['#8b5a30', '#dcd6cc'], ['#6a3d1d', '#e8e2d8'], ['#80502b', '#a8a49d'], ['#4d2b14', '#f1efe9']].map(([a, c], i) => crema(i % 2 ? heart(200, 205, 2) : leaf, a, c));
const Locked = ({ n }) => html`<div class="sabl" aria-label="Fotos tapadas"><div aria-hidden="true">${BLUR.slice(0, Math.min(6, Math.max(3, n))).map(x => html`<img src=${x} alt="" />`)}</div><p><${Icon} n="lock" s=${22} /><b>Sube la tuya para verlas</b></p></div>`;
const how = [['El viernes', 'Te recordamos qué café toca.'], ['El sábado', 'Haz el tuyo y sube la foto antes de las 21:00.'], ['Por la noche', 'Salen las tres mejores. Quien gana lleva un marco especial toda la semana.']];

function Ping() {
  const [s, set] = usePing(), [busy, setB] = useState(false), run = f => async () => { setB(true); try { const x = await f(); set(x); if (x === 'on') toast('Te avisaremos cada sábado'); } catch (e) { say(e.code ? e : { code: 'red' }); } setB(false); };
  if (!s || s === 'nada') return null;
  if (s === 'home') return html`<div class="sabn"><b>¿Te avisamos?</b><p>En el iPhone, primero añade la app a tu pantalla de inicio: toca Compartir y luego «Añadir a pantalla de inicio». Ábrela desde ahí y vuelve aquí.</p></div>`;
  if (s === 'no') return html`<div class="sabn"><b>Los avisos están bloqueados</b><p>Actívalos en los ajustes del móvil, en Notificaciones.</p></div>`;
  return s === 'on' ? html`<button class="slim" disabled=${busy} onClick=${run(turnOff)}><${Icon} n="check" s=${18} /><b>Te avisamos cada sábado</b><small>Quitar</small></button>` : html`<button class="slim" disabled=${busy} onClick=${run(turnOn)}><${Icon} n="bell" s=${18} /><b>Avisarme cada sábado</b><small /><${Icon} n="next" s=${16} /></button>`;
}

/* Lo mismo para el sábado de verdad y para la prueba: cambia de dónde salen los datos */
function Body({ d, now, rate, open, snap, ping }) {
  const { phase } = d, mineIn = !!d.mine, others = d.posts.filter(p => !p.mine), me = d.posts.find(p => p.mine), won = d.win[0]?.mine, rank = phase === 'noche' ? d.posts.filter(p => p.pos) : [], [show] = useState(() => phase === 'noche' && d.win.length > 0 && fresh(d));
  return html`<section class="sab1"><small><i>Novedad especial</i><span>El Sábado</span></small><h1>${tr(d.t)}</h1>
    ${phase === 'antes' ? html`<p>Este sábado, todos el mismo café.</p><${Clock} ms=${d.opens - now} /><p class="dim">para empezar</p>` : phase === 'hoy' ? html`<p>${mineIn ? 'Ya estás dentro. Puntúa las demás.' : 'Es hoy. Haz el tuyo y sube la foto.'}</p><${Clock} ms=${d.closes - now} /><p class="dim">para cerrar</p>${!mineIn && snap}` : html`<p>${won ? 'Has ganado tú. El marco es tuyo toda la semana.' : d.win.length ? 'Estas son las que más han gustado.' : d.n ? 'Este sábado no ha habido votos.' : 'Este sábado no ha habido fotos.'}</p>`}
    ${phase === 'hoy' && d.n > 0 && html`<p class="sabg">${d.faces.length > 0 && html`<span>${d.faces.slice(0, 5).map(p => html`<${Face} key=${p.pid} p=${p} />`)}</span>`}<b>${d.n === 1 ? '1 persona ya está' : `${d.n} personas ya están`}</b></p>`}</section>
    ${phase === 'noche' && d.win.length > 0 && html`<${Stage} L=${d.win} open=${open} show=${show} />`}${phase === 'noche' && me?.pos && html`<${Mine} p=${me} of=${d.of} />`}
    ${d.run > 0 && html`<p class="sabr"><b>${d.run}</b><span>${d.run === 1 ? 'sábado seguido' : 'sábados seguidos'}</span></p>`}
    ${phase === 'hoy' && !mineIn && d.n > 0 && html`<${Locked} n=${d.n} />`}
    ${phase === 'hoy' && d.posts.length > 0 && html`<${Section} title="Las de hoy">${!others.length && html`<p class="dim">De momento solo está la tuya. Vuelve en un rato.</p>`}<div class="sabs">${[...others, ...(me ? [me] : [])].map(p => html`<${Cup} key=${p.id} p=${p} rate=${rate} open=${open} />`)}</div><//>`}
    ${rank.length > 0 && html`<${Section} title="Ranking"><${Table} L=${rank} open=${open} /><//>`}
    ${phase === 'noche' && html`<div class="sabn"><b>${`El próximo: ${low(d.tn)}`}</b><p>El sábado que viene, otra vez todos juntos.</p></div>`}
    ${ping}
    ${phase === 'antes' && d.win.length > 0 && html`<${Section} title="El sábado pasado"><${Stage} L=${d.win} open=${open} /><//>`}
    <${Section} title="Cómo funciona"><ol class="how">${how.map(([t, x]) => html`<li key=${t}><b>${t}</b> <span>${x}</span></li>`)}</ol><//>`;
}
export function Sabado({ id }) { return id === 'prueba' ? html`<${Trial} />` : html`<${Live} />`; }
let kept = null; // lo último que llegó: al volver de una foto aparece al momento
function Live() {
  const [d, set] = useState(kept), [bad, setBad] = useState(false), now = useNow(d), load = () => api('sabado').then(x => { kept = x; set(x); setBad(false); }, () => setBad(true)); useEffect(() => { load(); const f = () => document.visibilityState === 'visible' && load(); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const end = d && (d.phase === 'antes' ? d.opens : d.phase === 'hoy' ? d.closes : 0), over = !!end && now >= end; useEffect(() => { if (over) load(); }, [over]);
  const rate = async (p, n) => api('rate', { id: p.id, n });
  return html`<${Head} up=${['home']} />${!d ? bad ? html`<p class="dim">No se ha podido cargar.</p><button class="btn line" onClick=${load}>Reintentar</button>` : html`<div class="ghost" role="status" aria-label="Cargando" />` : html`<${Body} d=${d} now=${now} rate=${rate} open=${p => go('post', p.id)} ping=${html`<${Ping} />`} snap=${html`<${Snap} id="sab-photo" cls="btn" label="Subir mi foto del sábado" sab done=${load}><${Icon} n="camera" s=${19} />SUBIR LA MÍA<//>`} />`}
    ${circle.me?.owner && html`<button class="slim sabq" onClick=${() => go('sabado', 'prueba')}><${Icon} n="play" s=${18} /><b>Ver una prueba</b><small>Solo lo ves tú</small><${Icon} n="next" s=${16} /></button>`}`;
}

/* ---------- La prueba: un sábado entero con gente inventada. No se guarda ni se manda nada ---------- */
const who = (i, name, m) => ({ pid: 'sab-' + i, name, handle: name.toLowerCase(), face: null, frame: m ? ringOf(m) : '' });
const PEOPLE = [['Lucía', 'steel'], ['Hugo', ''], ['Carmen', 'rose'], ['Dani', 'blue'], ['Noa', ''], ['Pablo', 'coffee'], ['Vera', 'green'], ['Izan', '']].map(([n, m], i) => who(i, n, m));
const V = [[4.8, 31], [4.6, 27], [4.4, 29], [4.1, 18], [3.9, 22], [3.7, 14], [3.5, 16], [3.2, 9]], CUPS = [[leaf + heart(200, 142, .72), '#7a4a26', '#f1efe9', '#1c1a18'], [heart(200, 205, 2), '#6a3d1d', '#8d8983', '#2a2a2a'], [heart(200, 168, 1) + heart(200, 216, 1.35) + heart(200, 258, 1.05), '#80502b', '#dcd6cc', '#33302c'], [heart(200, 200, 1.5), '#5b3216', '#f1efe9', '#3a332c'], [leaf, '#8b5a30', '#c9c5bd', '#161616'], ['', '#4d2b14', '#e8e2d8', '#2b2622'], [heart(165, 200, 1.1) + heart(238, 200, 1.1), '#7a4a26', '#a8a49d', '#1c1a18'], [heart(200, 170, .9) + heart(200, 232, 1.5), '#6a3d1d', '#f1efe9', '#222']];
const fake = () => PEOPLE.map((by, i) => ({ id: 'sab-' + i, by, src: crema(...CUPS[i]), votes: V[i][1], avg: V[i][0], gave: 0, mine: false }));
const STEPS = [['antes', 'Viernes'], ['hoy', 'Sábado'], ['noche', 'Noche']];
function Trial() {
  const [k, setK] = useState('antes'), [inn, setIn] = useState(false), [P] = useState(fake), t = circle.sab?.tn || SABS[0][0], tn = SABS[(SABS.findIndex(x => x[0] === t) + 1) % SABS.length][0], H = 36e5, now = Date.now();
  const me = { id: 'sab-yo', by: mine(), src: crema(leaf + heart(200, 142, .5), '#7a4a26', '#fff', '#111'), votes: k === 'noche' ? 12 : 0, avg: k === 'noche' ? 4.3 : 0, gave: 0, mine: true }, all = [...P, ...(inn ? [me] : [])], W = p => (p.avg * p.votes + 6) / (p.votes + 2), ranked = [...all].sort((a, b) => W(b) - W(a)).map((p, i) => ({ ...p, pos: i + 1 })), posts = k === 'antes' || (k === 'hoy' && !inn) ? [] : k === 'noche' ? ranked : all; // las notas puestas en «Sábado» cuentan por la noche
  const d = { phase: k, t, tn, opens: now + 6 * H, closes: now + 5 * H + 12 * 6e4, n: P.length + (inn ? 1 : 0), mine: inn && me.id, posts, faces: PEOPLE, win: k === 'hoy' ? [] : (k === 'noche' ? ranked : P).slice(0, 3), of: all.length, trial: true, run: inn || k !== 'hoy' ? 4 : 3 };
  const rate = async (p, n) => { const sum = p.avg * p.votes - p.gave, votes = p.votes + (n ? 1 : 0) - (p.gave ? 1 : 0); return { votes, avg: Math.round((sum + n) / votes * 10) / 10, gave: n }; }, look = p => sheet(asis(p.mine ? tr('Tú') : p.by.name), () => html`<img class="shot0" src=${src(p)} alt="" />`), [a, b] = pushText({ antes: 'vie', hoy: 'sab', noche: 'fin' }[k], t, lang === 'en');
  return html`<${Head} up=${['sabado']} /><div class="demo"><span>Prueba con gente inventada. Solo la ves tú.</span></div><div class="seg sabt" role="group" aria-label="Momento">${STEPS.map(([x, n]) => html`<button aria-pressed=${k === x} onClick=${() => { setK(x); scrollTo(0, 0); }}>${n}</button>`)}</div>
    <div class="sabm" aria-label="Así llega al móvil"><img src="icon-192.png" alt="" /><span><b>${asis(a)}</b><small>${asis(b)}</small></span><time>${`${PUSHES[{ antes: 'vie', hoy: 'sab', noche: 'fin' }[k]][1]}:00`}</time></div>
    <${Body} key=${k} d=${d} now=${now} rate=${rate} open=${look} snap=${html`<button class="btn" onClick=${() => { setIn(true); toast('Ya estás dentro'); }}><${Icon} n="camera" s=${19} />SUBIR UNA DE MENTIRA</button>`} />`;
}

/* Qué café toca el próximo sábado: lo elige quien lleva la app */
function Choose({ done }) {
  const now = circle.sab?.tn || '', [t, set] = useState(now), put = async v => { try { await api('settings', { sab: v }); await refresh(); kept = null; closeSheet(); done?.(); toast(v ? 'Café cambiado' : 'Vuelve el orden de siempre'); } catch (e) { say(e); } }, day = circle.sab && new Date(circle.sab.next + 'T12:00').toLocaleDateString(loc, { day: 'numeric', month: 'long' });
  return html`<form onSubmit=${e => { e.preventDefault(); put(t.trim()); }}><p class="dim"><span>Qué café hacemos todos el sábado</span> ${asis(day || '')}</p><${Chips} label="Ideas" multi=${false} items=${SABS.map(x => x[0])} value=${t} onChange=${v => set(v || '')} /><div class="field" style="margin-top:20px"><label for="sb-t">O escribe el tuyo</label><input id="sb-t" autocomplete="off" maxlength="30" value=${t} onInput=${e => set(e.target.value)} /></div><div class="stack gap"><button class="btn" disabled=${!t.trim() || t === now}>GUARDAR</button><button type="button" class="btn line" onClick=${() => { closeSheet(); go('sabado', 'prueba'); }}>Ver una prueba</button><button type="button" class="txt center" onClick=${() => put('')}>Volver al orden de siempre</button></div></form>`;
}
export const openSab = done => sheet('El Sábado', () => html`<${Choose} done=${done} />`);
