// Marcos y fondos premium: solo salen con un código. Quien lleva la app los crea y los regala desde aquí
import { html, go, useState, useEffect, sheet, closeSheet, toast, asis, tr, ask, Icon } from '../lib.js';
import { api, prefs } from '../store.js';
import { Head, Section, Row, Empty, Chips } from '../ui.js';
import { circle, refresh, say, WHY } from '../social.js';
import { menu } from '../shared.js';
import { Face, mine } from '../face.js';
import { Cover, wear } from './card.js';
export const FRAMES = [['founder', 'Fundador'], ['gold', 'Oro'], ['silver', 'Plata'], ['beans', 'Granos']];
export const RARE = [['aurum', 'Oro líquido'], ['dust', 'Polvo de oro'], ['silk', 'Seda negra']];
const NAME = Object.fromEntries([...FRAMES, ...RARE]), isFrame = k => FRAMES.some(x => x[0] === k);
const pretty = c => c.replace(/^(SAT)(\w{4})(\w{4})$/, '$1-$2-$3'), names = L => L.map(k => tr(NAME[k])).join(', ');
const copy = (t, ok) => navigator.clipboard.writeText(t).then(() => toast(ok), () => toast('No se ha podido copiar'));
async function send(code) {
  const text = `${tr('Un regalo para tu perfil de Saturday Cafe. Entra en tu perfil, toca «Tengo un código» y pon:')} ${pretty(code)}`;
  if (navigator.share) { try { await navigator.share({ title: 'Saturday Cafe', text, url: location.origin }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copy(pretty(code), 'Código copiado');
}
const look = items => ({ ...(items.some(isFrame) && { frame: items.find(isFrame) }), ...(items.some(k => !isFrame(k)) && { cover: items.find(k => !isFrame(k)) }) });
function Code() {
  const [v, set] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false), [got, setG] = useState(null);
  const use = async e => { e.preventDefault(); setB(true); setE(''); try { const d = await api('code', { code: v }); await refresh(); setG(d); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); } setB(false); };
  const put = async () => { setB(true); try { await wear(look(got.items)); closeSheet(); toast('Ya lo llevas puesto'); go('profile'); } catch (e) { say(e); setB(false); } };
  if (got) { const l = look(got.items); return html`<div class="won"><section class="pcard"><${Cover} k=${l.cover ?? prefs().card?.cover} seed=${circle.me?.pid || ''} /><${Face} p=${{ ...mine(), frame: l.frame ?? mine().frame }} big /><h1>${asis(mine().name || '')}</h1></section><h3>${got.owner ? 'Todo es tuyo' : 'Es para ti'}</h3><p class="dim">${asis(names(got.items))}</p><div class="stack gap"><button class="btn" disabled=${busy} onClick=${put}>PONÉRMELO</button><button class="txt center" onClick=${closeSheet}>Ahora no</button></div></div>`; }
  return html`<form class="stack" style="gap:20px" onSubmit=${use}><div class="field"><label for="ow">Código</label><input id="ow" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="60" value=${v} onInput=${e => set(e.target.value)} /></div>${err && html`<p class="err" role="alert">${err}</p>`}<button class="btn" disabled=${busy || !v.trim()}>USAR CÓDIGO</button></form>`;
}
export const openCode = () => sheet('Tengo un código', () => html`<${Code} />`);
/* Lo que se elige, tal como se ve puesto */
export const FrameTile = ({ k, t, on, onClick }) => html`<button type="button" class="frt" aria-pressed=${on} onClick=${onClick}><${Face} p=${{ ...mine(), frame: k }} big /><span>${t}</span></button>`;
export const CoverTile = ({ k, t, on, onClick }) => html`<button type="button" class=${k === 'light' ? 'lt' : ''} aria-pressed=${on} onClick=${onClick}><${Cover} k=${k} seed=${circle.me?.pid || ''} /><span>${t}</span></button>`;
const USES = [[1, 'Una persona'], [10, '10'], [50, '50'], [0, 'Sin límite']];
export function Gifts() {
  const [L, setL] = useState(null), [items, setI] = useState(['gold']), [uses, setU] = useState(1), [own, setO] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false);
  const load = () => api('gifts').then(d => setL(d.gifts), say); useEffect(() => { load(); }, []);
  const flip = k => setI(items.includes(k) ? items.filter(x => x !== k) : [...items, k]);
  const make = async e => { e.preventDefault(); setB(true); setE(''); try { const { code } = await api('gift', { items, uses, code: own }); setO(''); await load(); sheet('Código creado', () => html`<p class="gcode" translate="no">${asis(pretty(code))}</p><p class="dim">${asis(names(items))}</p><div class="stack gap"><button class="btn" onClick=${() => send(code)}>REGALAR</button><button class="btn line" onClick=${() => copy(pretty(code), 'Código copiado')}>Copiar código</button></div>`); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); } setB(false); };
  const kill = async g => { if (!await ask('¿Eliminar este código?', 'Nadie más podrá usarlo. Quien ya lo usó se queda con su regalo.', 'Eliminar', true)) return; try { await api('gift/' + g.code, undefined, { method: 'DELETE' }); await load(); toast('Código eliminado'); } catch (e) { say(e); } };
  if (circle.me && !circle.me.owner) return html`<${Head} up=${['profile']} title="Códigos de regalo" /><${Empty} title="Solo para quien lleva la app" text="Si tienes un código, úsalo desde tu perfil." />`;
  return html`<${Head} up=${['profile']} title="Códigos de regalo" sub="Marcos y fondos que nadie puede tener sin un código." />
    <form onSubmit=${make}><${Section} title="Marco"><div class="covs">${FRAMES.filter(x => x[0] !== 'founder').map(([k, t]) => html`<${FrameTile} k=${k} t=${t} on=${items.includes(k)} onClick=${() => flip(k)} />`)}</div><//>
    <${Section} title="Fondo"><div class="covs">${RARE.map(([k, t]) => html`<${CoverTile} k=${k} t=${t} on=${items.includes(k)} onClick=${() => flip(k)} />`)}</div><//>
    <${Section} title="Cuánta gente puede usarlo"><${Chips} label="Cuánta gente puede usarlo" multi=${false} items=${USES} value=${uses} onChange=${v => setU(v === '' ? uses : v)} /><div class="field" style="margin-top:22px"><label for="g-own">Tu propio código, si quieres</label><input id="g-own" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="20" placeholder="GRACIAS2027" value=${own} onInput=${e => setO(e.target.value)} /></div>${err && html`<p class="err" role="alert">${err}</p>`}<div class="stack gap act"><button class="btn" disabled=${busy || !items.length}>CREAR CÓDIGO</button></div><//></form>
    ${L?.length > 0 && html`<${Section} title="Tus códigos"><div class="rows">${L.map(g => html`<${Row} key=${g.code} title=${asis(pretty(g.code))} sub=${asis(names(g.items))} right=${g.uses ? `${g.used} de ${g.uses}` : g.used === 1 ? '1 uso' : `${g.used} usos`} onClick=${() => menu(asis(pretty(g.code)), [['Regalar', () => send(g.code)], ['Copiar código', () => copy(pretty(g.code), 'Código copiado')], ['Eliminar', () => kill(g)]])} />`)}</div><//>`}`;
}
