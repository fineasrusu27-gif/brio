// Códigos: cada uno abre una colección de marcos y fondos. Quien lleva la app los crea y los regala desde aquí
import { html, go, useState, useEffect, sheet, closeSheet, toast, asis, tr, ask, plural } from '../lib.js';
import { api, prefs } from '../store.js';
import { Head, Section, Row, Empty, Chips, Switch } from '../ui.js';
import { circle, refresh, say, WHY } from '../social.js';
import { menu } from '../shared.js';
import { Face, mine } from '../face.js';
import { THEMES, itemsOf, matching } from '../themes.js';
import { Cover, wear } from './card.js';
const pretty = c => c.replace(/^(SAT)(\w{4})(\w{4})$/, '$1-$2-$3');
/* Las colecciones que hay en una lista de premios */
const sets = L => THEMES.map(t => ({ ...t, frames: t.frames.filter(x => L.includes(x[0])), covers: t.covers.filter(x => L.includes(x[0])) })).filter(t => t.frames.length + t.covers.length);
const names = L => [...sets(L).map(t => tr(t.name)), L.includes('premium') && 'Premium'].filter(Boolean).join(', ');
const copy = (t, ok) => navigator.clipboard.writeText(t).then(() => toast(ok), () => toast('No se ha podido copiar'));
async function send(code) {
  const text = `${tr('Un regalo para tu perfil de Saturday Cafe. En tu perfil, entra en «Marcos y códigos» y pon:')} ${pretty(code)}`;
  if (navigator.share) { try { await navigator.share({ title: 'Saturday Cafe', text, url: location.origin }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copy(pretty(code), 'Código copiado');
}
export const FrameTile = ({ k, t, on, onClick }) => html`<button type="button" class="frt" aria-pressed=${on} onClick=${onClick}><${Face} p=${{ ...mine(), frame: k }} big /><span>${t}</span></button>`;
export const CoverTile = ({ k, t, on, onClick }) => html`<button type="button" class=${k === 'light' ? 'lt' : ''} aria-pressed=${on} onClick=${onClick}><${Cover} k=${k} seed=${circle.me?.pid || ''} /><span>${t}</span></button>`;
/* Así se ve puesto */
export const Look = ({ frame, cover, tag }) => html`<section class="pcard mid"><${Cover} k=${cover} seed=${circle.me?.pid || ''} /><${Face} p=${{ ...mine(), frame }} big /><h1>${asis(mine().name || '')}</h1>${tag && html`<p class=${'tagf l-' + tag.id}>${tag.name}</p>`}</section>`;
function Won({ got }) {
  const L = sets(got.items), t = L[0], [busy, setB] = useState(false);
  const put = async () => { setB(true); try { await wear({ ...(t.frames[0] && { frame: t.frames[0][0] }), ...(t.covers[0] && { cover: t.covers[0][0] }) }); closeSheet(); toast('Ya lo llevas puesto'); go('profile'); } catch (e) { say(e); setB(false); } };
  return html`<div class="won">${t && html`<${Look} frame=${t.frames[0]?.[0] ?? mine().frame} cover=${t.covers[0]?.[0] ?? prefs().card?.cover} tag=${t.id !== 'classic' && t} />`}<h3>${got.owner ? 'Todo es tuyo' : got.premium ? 'Ya eres Premium' : 'Es para ti'}</h3><p class="dim">${asis(names([...got.items, got.premium && 'premium']))}</p><div class="stack gap">${t && html`<button class="btn" disabled=${busy} onClick=${put}>PONÉRMELO</button>`}<button class="txt center" onClick=${closeSheet}>${t ? 'Ver los demás' : 'Cerrar'}</button></div></div>`;
}
export const openCode = () => go('codes');
/* Se pone el código y salen los marcos que abre. Tocar uno lo pone, con su fondo a juego */
export function Codes() {
  const [v, set] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false), [f, setF] = useState(mine().frame || ''), [c, setC] = useState(prefs().card?.cover || ''); useEffect(() => { refresh().catch(() => {}); }, []);
  const now = mine().frame || '', bg = prefs().card?.cover || ''; useEffect(() => { setF(now); setC(bg); }, [now, bg]); const L = sets(circle.me?.items || []);
  const use = async e => { e.preventDefault(); setB(true); setE(''); try { const d = await api('code', { code: v }); await refresh(); set(''); sheet('Código aceptado', () => html`<${Won} got=${d} />`); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); } setB(false); };
  const put = async p => { if ('frame' in p) setF(p.frame); if ('cover' in p) setC(p.cover); try { await wear(p); } catch (e) { setF(now); setC(bg); say(e); } };
  return html`<${Head} up=${['profile']} title="Marcos y códigos" /><form class="codef" onSubmit=${use}><input id="ow" aria-label="Código" placeholder="Escribe tu código" autocapitalize="characters" autocomplete="off" spellcheck="false" enterkeyhint="done" maxlength="60" value=${v} onInput=${e => set(e.target.value)} /><button class="pillb" disabled=${busy || !v.trim()}>Usar</button></form>${err && html`<p class="err" role="alert">${err}</p>`}
    ${circle.me?.owner && html`<button class="btn line act" onClick=${() => go('gifts')}>Crear y regalar códigos</button>`}
    ${L.length ? html`<div class="looks"><${Look} frame=${f} cover=${c} tag=${THEMES.find(t => t.id !== 'classic' && t.frames.some(x => x[0] === f))} /></div>${f && html`<button class="txt" onClick=${() => put({ frame: '' })}>Quitar el marco</button>`}
      ${L.map(t => html`<${Section} key=${t.id} title=${t.name}><div class="covs">${t.frames.map(([k, n]) => html`<${FrameTile} key=${k} k=${k} t=${n} on=${k === f} onClick=${() => put({ frame: k, ...(t.covers[0] && { cover: matching(t, k) }) })} />`)}${t.covers.map(([k, n]) => html`<${CoverTile} key=${k} k=${k} t=${n} on=${k === c} onClick=${() => put({ cover: k })} />`)}</div><//>`)}`
    : html`<p class="dim" style="margin-top:22px">Cada código abre marcos y fondos distintos. Los que consigas se quedan aquí.</p>`}`;
}
const USES = [[1, 'Una persona'], [10, '10'], [50, '50'], [0, 'Sin límite']];
export function Gifts() {
  const [L, setL] = useState(null), [on, setI] = useState([]), [pro, setP] = useState(false), [uses, setU] = useState(1), [own, setO] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false);
  const load = () => api('gifts').then(d => setL(d.gifts), say); useEffect(() => { load(); }, []);
  const flip = t => { const add = !on.includes(t.id); setI(add ? [...on, t.id] : on.filter(x => x !== t.id)); if (t.premium) setP(add); }, items = [...THEMES.filter(t => on.includes(t.id)).flatMap(itemsOf), ...(pro ? ['premium'] : [])];
  const make = async e => { e.preventDefault(); setB(true); setE(''); try { const { code } = await api('gift', { items, uses, code: own }), list = items; setO(''); await load(); sheet('Código creado', () => html`<p class="gcode" translate="no">${asis(pretty(code))}</p><p class="dim">${asis(names(list))}</p><div class="stack gap"><button class="btn" onClick=${() => send(code)}>REGALAR</button><button class="btn line" onClick=${() => copy(pretty(code), 'Código copiado')}>Copiar código</button></div>`); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); } setB(false); };
  const kill = async g => { if (!await ask('¿Eliminar este código?', 'Nadie más podrá usarlo. Quien ya lo usó se queda con su regalo.', 'Eliminar', true)) return; try { await api('gift/' + g.code, undefined, { method: 'DELETE' }); await load(); toast('Código eliminado'); } catch (e) { say(e); } };
  if (circle.me && !circle.me.owner) return html`<${Head} up=${['codes']} title="Crear códigos" /><${Empty} title="Solo para quien lleva la app" text="Si tienes un código, úsalo desde tu perfil." />`;
  return html`<${Head} up=${['codes']} title="Crear códigos" sub="Elige qué abre cada código. Puedes juntar varias colecciones." />
    <form onSubmit=${make}><div class="themes">${THEMES.filter(t => !t.own).map(t => html`<button type="button" key=${t.id} aria-pressed=${on.includes(t.id)} aria-label=${t.name} onClick=${() => flip(t)}><${Cover} k=${t.covers[0][0]} seed="x" />${t.frames.map(x => html`<${Face} p=${{ ...mine(), frame: x[0] }} />`)}<b>${t.name}</b></button>`)}</div>
    <div class="rows gap"><div class="par"><span class="plab">Dar Premium<small>La IA y lo demás, para siempre</small></span><${Switch} label="Dar Premium" on=${pro} onChange=${setP} /></div></div>
    <${Section} title="Cuánta gente puede usarlo"><${Chips} label="Cuánta gente puede usarlo" multi=${false} items=${USES} value=${uses} onChange=${v => setU(v === '' ? uses : v)} /><div class="field" style="margin-top:22px"><label for="g-own">Tu propio código, si quieres</label><input id="g-own" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="20" placeholder="MESA2027" value=${own} onInput=${e => setO(e.target.value)} /></div>${pro && uses === 0 && html`<p class="note">Con Premium y sin límite, quien encuentre el código usará la IA a tu cargo. Mejor pon un tope.</p>`}${err && html`<p class="err" role="alert">${err}</p>`}<div class="stack gap act"><button class="btn" disabled=${busy || !items.length}>CREAR CÓDIGO</button></div><//></form>
    ${L?.length > 0 && html`<${Section} title="Tus códigos"><div class="rows">${L.map(g => html`<${Row} key=${g.code} title=${asis(pretty(g.code))} sub=${asis(names(g.items))} right=${g.uses ? `${g.used} de ${g.uses}` : plural(g.used, 'uso')} onClick=${() => menu(asis(pretty(g.code)), [['Regalar', () => send(g.code)], ['Copiar código', () => copy(pretty(g.code), 'Código copiado')], ['Eliminar', () => kill(g)]])} />`)}</div><//>`}`;
}
