// Marcos y códigos. Los marcos solo llegan de regalo, con un código de quien lleva la app; el fondo y su objeto, al gusto de cada cual
import { html, go, useState, useEffect, sheet, closeSheet, toast, asis, tr } from '../lib.js';
import { api, prefs } from '../store.js';
import { Head, Section, Switch } from '../ui.js';
import { state, subscribe } from '../store.js';
import { circle, refresh, say, WHY, social, gift, giftDone, giftLink } from '../social.js';
import { Thing } from '../frames.js';
import { Badge, Face, mine } from '../face.js';
import { THEMES, MADE, METALS, FINISH, THINGS, RARE_THINGS, kindOf, tuneOf, tuned, made, lookOf, ringOf, isFrame, baseOf, thingOf, withThing } from '../themes.js';
import { COVERS, Cover, wear } from './card.js';
export const pretty = c => c.replace(/^(SAT)(\w{4})(\w{4})$/, '$1-$2-$3');
/* Las colecciones que hay en una lista de premios */
const word = (L, k) => tr(L.find(x => x[0] === k)?.[1] || '');
export const pieceName = k => { const b = baseOf(k), x = made(b); return x ? x.frame ? `${tr('Clásico')} · ${word(METALS, x.metal)}` : `${word(METALS, x.metal)} · ${word(FINISH, x.fin)}` : ''; };
const sets = L => { const mine = L.filter(k => made(baseOf(k))).map(k => [k, asis(pieceName(k))]), fr = mine.filter(x => isFrame(x[0])), cv = mine.filter(x => !isFrame(x[0]));
  return [...(mine.length ? [{ ...MADE, frames: fr, covers: cv }] : []), ...THEMES.map(t => ({ ...t, frames: t.frames.filter(x => L.includes(x[0])), covers: t.covers.filter(x => L.includes(x[0])) }))].filter(t => t.frames.length + t.covers.length); };
export const names = L => [...sets(L).map(t => tr(t.name)), L.includes('premium') && 'Premium'].filter(Boolean).join(', ');
export const copy = (t, ok) => navigator.clipboard.writeText(t).then(() => toast(ok), () => toast('No se ha podido copiar'));
/* El regalo viaja en un enlace que se abre solo; el código va escrito por si acaso */
export async function send(code) {
  const url = giftLink(code), text = `${tr('Tienes un regalo en Saturday Cafe. Ábrelo aquí:')}`, tail = `${tr('O pon este código en tu perfil:')} ${pretty(code)}`;
  if (navigator.share) { try { await navigator.share({ title: 'Saturday Cafe', text: `${text} ${url}\n${tail}` }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copy(`${text} ${url}\n${tail}`, 'Regalo copiado');
}
export const FrameTile = ({ k, t, on, onClick }) => html`<button type="button" class="frt" aria-pressed=${on} onClick=${onClick}><${Face} p=${{ ...mine(), frame: k }} big /><span>${t}</span></button>`;
export const CoverTile = ({ k, t, on, onClick }) => html`<button type="button" class=${k === 'light' ? 'lt' : ''} aria-pressed=${on} onClick=${onClick}><${Cover} k=${k} seed=${circle.me?.pid || ''} /><span>${t}</span></button>`;
/* El objeto del fondo. Esto sí es de todos; corona y diamante solo salen del taller */
export function ThingPick({ c, onPick, all }) {
  const o = thingOf(c), L = THINGS.filter(x => all || !RARE_THINGS.includes(x[0]));
  return html`<h3 class="covh" style="margin-top:22px">Un objeto en el fondo</h3><div class="things" role="group" aria-label="Un objeto en el fondo"><button type="button" aria-label="Ninguno" aria-pressed=${!o} onClick=${() => onPick(withThing(c, null))}><i class="no" /></button>${L.map(([k, t]) => html`<button type="button" key=${k} aria-label=${t} aria-pressed=${o?.k === k} onClick=${() => onPick(withThing(c, { k, n: o?.n || 1 }))}><${Thing} k=${k} /></button>`)}</div>
    ${o && html`<div class="seg mini two" role="group" aria-label="Cuántos">${['Uno', 'Tres'].map((t, i) => html`<button type="button" aria-pressed=${o.n === i + 1} onClick=${() => onPick(withThing(c, { ...o, n: i + 1 }))}>${t}</button>`)}</div>`}`;
}
/* Dos nombres pueden ser el mismo fondo: «ingot» es luz de oro, igual que «bx_gold_glow» */
const same = (a, b) => { const x = lookOf(a), y = lookOf(b); return x && y ? x.metal === y.metal && x.fin === y.fin : baseOf(a) === baseOf(b); };
/* Los colores, de uno en uno o varios a la vez */
export const Colors = ({ on, onPick, t = 'Color', gold }) => html`<h3 class="covh">${t}</h3><div class="metals" role="group" aria-label=${t}>${METALS.filter(x => gold || x[0] !== 'gold').map(([k, n]) => html`<button type="button" key=${k} class=${'mt-' + k} aria-pressed=${on(k)} onClick=${() => onPick(k)}><i /><span>${n}</span></button>`)}</div>`;
/* Así se ve puesto */
export const Look = ({ frame, cover, tag }) => html`<section class="pcard mid"><${Cover} k=${cover} seed=${circle.me?.pid || ''} /><${Face} p=${{ ...mine(), frame }} big /><h1>${asis(mine().name || '')}</h1>${tag && (tag.id === 'founder' && mine().boss ? html`<${Badge} p=${mine()} cls="tagf" />` : html`<p class=${'tagf l-' + tag.id}>${tag.name}</p>`)}</section>`;
/* Lo que trae el regalo, ya puesto. En la prueba de quien lleva la app no se guarda nada */
export function Won({ got, trial }) {
  const L = sets(got.items), F = L.flatMap(t => t.frames)[0], C = L.flatMap(t => t.covers)[0], t = L[0], [busy, setB] = useState(false);
  const put = async () => { if (trial) return closeSheet(); setB(true); try { await wear({ ...(F && { frame: F[0] }), ...(C && { cover: C[0] }) }); closeSheet(); toast('Ya lo llevas puesto'); go('profile'); } catch (e) { say(e); setB(false); } };
  return html`<div class="won">${t && html`<${Look} frame=${F?.[0] ?? mine().frame} cover=${C?.[0] ?? prefs().card?.cover} tag=${t.id !== 'classic' && t} />`}<h3>${got.owner ? 'Todo es tuyo' : got.premium && !t ? 'Ya eres Premium' : 'Es para ti'}</h3><p class="dim">${asis(names([...got.items, got.premium && 'premium']))}</p><div class="stack gap">${t && html`<button class="btn" disabled=${busy} onClick=${put}>PONÉRMELO</button>`}<button class="txt center" onClick=${closeSheet}>${t && !trial ? 'Ahora no' : 'Cerrar'}</button></div></div>`;
}
/* La caja cerrada. Se abre al tocarla */
export function GiftBox({ code, trial }) {
  const [got, set] = useState(null), [err, setE] = useState(''), [busy, setB] = useState(false);
  const open = async () => { setB(true); const wait = new Promise(r => setTimeout(r, 750)); try { const d = trial ? { items: trial } : await api('code', { code }); if (!trial) { giftDone(); await refresh(); } await wait; set(d); } catch (x) { if (x.code !== 'red') giftDone(); setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); setB(false); } };
  if (got) return html`<div class="unbox"><${Won} got=${got} trial=${trial} /></div>`;
  return html`<div class=${'giftb' + (busy ? ' go' : '')}><button class="gbox" aria-label="Abrir el regalo" disabled=${busy} onClick=${open}><i class="lid"><i /></i><i class="bod" /></button><p class="dim">Solo se consigue así: no está en ningún otro sitio de la app.</p>${err && html`<p class="err" role="alert">${err}</p>`}<div class="stack gap"><button class="btn" disabled=${busy} onClick=${open}>ABRIR</button></div></div>`;
}
let shown = '';
subscribe(() => { const c = gift(); if (!c || !state.ready || !state.user || !social() || !circle.me || shown === c) return; shown = c; sheet('Tienes un regalo', () => html`<${GiftBox} code=${c} />`); });
export const openCode = () => go('codes');
export function Codes() {
  const [v, set] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false), [f, setF] = useState(mine().frame || ''), [c, setC] = useState(prefs().card?.cover || ''); useEffect(() => { refresh().catch(() => {}); }, []);
  const now = mine().frame || '', bg = prefs().card?.cover || ''; useEffect(() => { setF(now); setC(bg); }, [now, bg]); const has = circle.me?.items || [], L = sets(has), k0 = kindOf(f), tn = tuneOf(f);
  const use = async e => { e.preventDefault(); setB(true); setE(''); try { const d = await api('code', { code: v }); await refresh(); set(''); sheet('Código aceptado', () => html`<${Won} got=${d} />`); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); } setB(false); };
  const put = async p => { if ('frame' in p) setF(p.frame); if ('cover' in p) setC(p.cover); try { await wear(p); } catch (e) { setF(now); setC(bg); say(e); } }, tune = p => put({ frame: tuned(k0, { ...tn, ...p }) });
  const own = !!circle.me?.owner, look = lookOf(c), [tint, setT] = useState(''), tone = tint || (has.length && look && look.metal !== 'ash' ? look.metal : 'gold'), hue = made(f)?.metal, ring = ringOf(hue || 'blue'), frames = own ? [...L.flatMap(t => t.frames).filter(x => !made(x[0])), [ring, 'Clásico']] : L.flatMap(t => t.frames);
  const shelf = list => list.length > 0 && html`<div class="covs shelf">${list.map(([k, n]) => html`<${CoverTile} key=${k} k=${k} t=${n} on=${same(k, c)} onClick=${() => put({ cover: thingOf(k) ? k : withThing(k, RARE_THINGS.includes(thingOf(c)?.k) && !own ? null : thingOf(c)) })} />`)}</div>`;
  return html`<${Head} up=${['profile']} title="Marcos y códigos" /><div class="looks"><${Look} frame=${f} cover=${c} tag=${made(k0)?.frame ? MADE : THEMES.find(t => t.id !== 'classic' && t.frames.some(x => x[0] === k0))} /></div>
    ${own && html`<div class="stack gap"><button class="btn" onClick=${() => go('studio')}>DISEÑAR UN FONDO</button></div>`}
    <${Section} title="Tu marco">${frames.length ? html`<div class="covs"><button type="button" class="none0" aria-pressed=${!k0} onClick=${() => put({ frame: '' })}><i /><span>Sin marco</span></button>${frames.map(([k, n]) => html`<${FrameTile} key=${k} k=${k} t=${n} on=${k === k0} onClick=${() => put({ frame: k })} />`)}</div>` : html`<div class="lock"><i /><p><b>Los marcos solo se regalan</b><small>No se compran ni se eligen. Los hace el fundador y te llegan con un código.</small></p></div>`}
      ${own && hue && html`<${Colors} on=${k => k === hue} onPick=${k => put({ frame: ringOf(k) })} />`}
      ${own && k0 && !made(k0) && html`<div class="rows tune"><div class="par"><span class="plab">Grosor</span><div class="seg mini" role="group" aria-label="Grosor">${['Fino', 'Medio', 'Grueso'].map((t, i) => html`<button aria-pressed=${tn.w === i} onClick=${() => tune({ w: i })}>${t}</button>`)}</div></div><div class="par"><span class="plab">Que se mueva</span><${Switch} label="Que se mueva" on=${tn.m} onChange=${x => tune({ m: +x })} /></div><div class="par"><span class="plab">Brillo alrededor</span><${Switch} label="Brillo alrededor" on=${tn.g} onChange=${x => tune({ g: +x })} /></div></div>`}
      <form class="codef" onSubmit=${use}><input id="ow" aria-label="Código" placeholder="¿Tienes un código?" autocapitalize="characters" autocomplete="off" spellcheck="false" enterkeyhint="done" maxlength="60" value=${v} onInput=${e => set(e.target.value)} /><button class="pillb" disabled=${busy || !v.trim()}>Usar</button></form>${err && html`<p class="err" role="alert">${err}</p>`}<//>
    <${Section} title="Tu fondo">${own && html`<${Colors} gold t="Color del fondo" on=${k => k === tone} onPick=${k => { setT(k); if (look?.fin && look.fin !== 'boss' && look.metal !== 'ash') put({ cover: withThing(`bx_${k}_${look.fin}`, thingOf(c)) }); }} />`}${shelf([...(own ? [...(tone === 'gold' ? [['bossbg', 'Fondo fundador']] : []), ...FINISH.map(([k, n]) => [`bx_${tone}_${k}`, n])] : L.flatMap(t => t.covers))])}${own && html`<h3 class="covh">Sin color</h3>`}${shelf(COVERS)}<${ThingPick} c=${c} all=${own} onPick=${v => put({ cover: v })} /><//>`;
}
