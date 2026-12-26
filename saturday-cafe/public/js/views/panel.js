// El panel de quien lleva la app: cómo va, regalar a una persona, códigos y un mensaje para todos
import { html, go, useState, useEffect, useRef, sheet, closeSheet, toast, asis, ask, plural, debounce, Icon } from '../lib.js';
import { api } from '../store.js';
import { Head, Section, Row, Empty, Chips, Switch } from '../ui.js';
import { circle, refresh, say, WHY } from '../social.js';
import { menu } from '../shared.js';
import { Face, Nm, mine } from '../face.js';
import { THEMES, itemsOf } from '../themes.js';
import { Cover } from './card.js';
import { names, pretty, send, copy } from './gifts.js';
/* Qué se regala: colecciones y Premium. Sirve igual para un código que para una persona */
const Pickers = ({ on, setI, pro, setP }) => html`<div class="themes">${THEMES.filter(t => !t.own).map(t => html`<button type="button" key=${t.id} aria-pressed=${on.includes(t.id)} aria-label=${t.name} onClick=${() => setI(on.includes(t.id) ? on.filter(x => x !== t.id) : [...on, t.id])}><${Cover} k=${t.covers[0][0]} seed="x" />${t.frames.map(x => html`<${Face} p=${{ ...mine(), frame: x[0] }} />`)}<b>${t.name}</b></button>`)}</div>
  <div class="rows gap"><div class="par"><span class="plab">Premium<small>El Barista IA y lo demás, para siempre</small></span><${Switch} label="Premium" on=${pro} onChange=${setP} /></div></div>`;
const bag = (on, pro) => [...THEMES.filter(t => on.includes(t.id)).flatMap(itemsOf), ...(pro ? ['premium'] : [])];
function Give({ p }) {
  const [on, setI] = useState([]), [pro, setP] = useState(false), [busy, setB] = useState(false), items = bag(on, pro);
  const run = async () => { setB(true); try { await api('give', { pid: p.pid, items }); closeSheet(); toast(`Regalado a ${p.name}`); } catch (e) { say(e); setB(false); } };
  return html`<p class="dim">Le llega un aviso y ya lo tiene, sin código.</p><${Pickers} ...${{ on, setI, pro, setP }} /><div class="stack gap"><button class="btn" disabled=${busy || !items.length} onClick=${run}>REGALAR</button></div>`;
}
export const openGive = p => sheet(asis(p.name), () => html`<${Give} p=${p} />`);
function FindOne() {
  const [q, set] = useState(''), [L, setL] = useState(null), seek = useRef(debounce(t => t.trim().length > 1 ? api('find/' + encodeURIComponent(t.trim())).then(d => setL(d.people), say) : setL(null), 220)).current, v = L || circle.friends;
  return html`<div class="search big"><${Icon} n="search" s=${18} /><input id="gv-q" type="search" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="Nombre o usuario" aria-label="Buscar a quién regalar" value=${q} onInput=${e => { set(e.target.value); seek(e.target.value); }} /></div>
    <div class="ppls" style="margin-top:12px">${v.map(p => html`<button class="row" key=${p.pid} onClick=${() => openGive(p)}><${Face} p=${p} /><span class="grow"><${Nm} p=${p} /><small>${asis(p.handle ? '@' + p.handle : '')}</small></span><${Icon} n="next" s=${18} /></button>`)}</div>${L && !L.length && html`<p class="dim">Nadie con ese nombre</p>`}`;
}
const USES = [[1, 'Una persona'], [10, '10'], [50, '50'], [0, 'Sin límite']];
function NewCode({ done }) {
  const [on, setI] = useState([]), [pro, setP] = useState(false), [uses, setU] = useState(1), [own, setO] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false), items = bag(on, pro);
  const make = async e => { e.preventDefault(); setB(true); setE(''); try { const { code } = await api('gift', { items, uses, code: own }); done(); sheet('Código creado', () => html`<p class="gcode" translate="no">${asis(pretty(code))}</p><p class="dim">${asis(names(items))}</p><div class="stack gap"><button class="btn" onClick=${() => send(code)}>REGALAR</button><button class="btn line" onClick=${() => copy(pretty(code), 'Código copiado')}>Copiar código</button></div>`); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); setB(false); } };
  return html`<form onSubmit=${make}><${Pickers} ...${{ on, setI, pro, setP }} /><h3 class="covh" style="margin-top:22px">Cuánta gente puede usarlo</h3><${Chips} label="Cuánta gente puede usarlo" multi=${false} items=${USES} value=${uses} onChange=${v => setU(v === '' ? uses : v)} />
    <div class="field" style="margin-top:22px"><label for="g-own">Tu propio código, si quieres</label><input id="g-own" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="20" placeholder="MESA2027" value=${own} onInput=${e => setO(e.target.value)} /></div>${pro && uses === 0 && html`<p class="note">Con Premium y sin límite, quien encuentre el código usará la IA a tu cargo. Mejor pon un tope.</p>`}${err && html`<p class="err" role="alert">${err}</p>`}<div class="stack gap act"><button class="btn" disabled=${busy || !items.length}>CREAR CÓDIGO</button></div></form>`;
}
function Word({ was, done }) {
  const [t, set] = useState(was || ''), put = async text => { try { await api('word', { text }); await refresh(); closeSheet(); done(); toast(text ? 'Ya lo ven todos en Inicio' : 'Mensaje quitado'); } catch (e) { say(e); } };
  return html`<form onSubmit=${e => { e.preventDefault(); put(t); }}><div class="field"><label for="pw-t">Lo verá todo el mundo arriba en Inicio</label><textarea id="pw-t" rows="3" maxlength="200" placeholder="Este sábado, cata a las 11" value=${t} onInput=${e => set(e.target.value)} /></div><div class="stack gap"><button class="btn" disabled=${!t.trim()}>MANDAR A TODOS</button>${was && html`<button type="button" class="txt center" onClick=${() => put('')}>Quitar el mensaje</button>`}</div></form>`;
}
export function Gifts() {
  const [L, setL] = useState(null), [d, set] = useState(null), next = html`<${Icon} n="next" s=${18} />`, load = () => { api('gifts').then(x => setL(x.gifts), say); api('panel').then(set, say); }; useEffect(() => { if (circle.me?.owner !== false) load(); }, []);
  const kill = async g => { if (!await ask('¿Eliminar este código?', 'Nadie más podrá usarlo. Quien ya lo usó se queda con su regalo.', 'Eliminar', true)) return; try { await api('gift/' + g.code, undefined, { method: 'DELETE' }); load(); toast('Código eliminado'); } catch (e) { say(e); } };
  const see = g => sheet(asis(pretty(g.code)), () => html`<p class="dim">${asis(names(g.items))}</p>${g.who.length > 0 && html`<p>Lo han usado: <span>${asis(g.who.join(', '))}</span></p>`}<div class="stack gap"><button class="btn" onClick=${() => send(g.code)}>REGALAR</button><button class="btn line" onClick=${() => copy(pretty(g.code), 'Código copiado')}>Copiar código</button><button class="txt center" onClick=${() => { closeSheet(); kill(g); }}>Eliminar</button></div>`);
  if (circle.me && !circle.me.owner) return html`<${Head} up=${['codes']} title="Panel de fundador" /><${Empty} title="Solo para quien lleva la app" text="Si tienes un código, úsalo desde tu perfil." />`;
  return html`<${Head} up=${['profile']} title="Panel de fundador" />
    <div class="pnl" aria-label="Cómo va">${[[d?.people, 'personas'], [d?.fresh, 'nuevas esta semana'], [d?.photos, 'fotos esta semana'], [d?.rates, 'notas esta semana'], [d?.premium, 'Premium']].map(([n, t]) => html`<div><b>${n ?? '–'}</b><small>${t}</small></div>`)}<button onClick=${() => go('reports')}><b>${d?.reports ?? '–'}</b><small>denuncias</small></button></div>
    <div class="folds"><${Row} title="Crear un código" sub="Para regalar marcos o Premium" right=${next} onClick=${() => sheet('Crear un código', () => html`<${NewCode} done=${load} />`)} /><${Row} title="Regalar a una persona" sub="Sin código. Le llega un aviso" right=${next} onClick=${() => sheet('¿A quién?', () => html`<${FindOne} />`)} /><${Row} title="Mensaje para todos" sub=${d?.word ? asis(d.word.text) : 'Sale arriba en Inicio'} right=${next} onClick=${() => sheet('Mensaje para todos', () => html`<${Word} was=${d?.word?.text} done=${load} />`)} /></div>
    ${L?.length > 0 && html`<${Section} title="Tus códigos"><div class="rows">${L.map(g => html`<${Row} key=${g.code} title=${asis(pretty(g.code))} sub=${asis(names(g.items))} right=${g.uses ? `${g.used} de ${g.uses}` : plural(g.used, 'uso')} onClick=${() => see(g)} />`)}</div><//>`}`;
}
