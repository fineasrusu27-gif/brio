// Marcos y códigos: un código abre marcos y fondos, y cada uno se combina y se retoca como se quiera
import { html, go, useState, useEffect, sheet, closeSheet, toast, asis, tr } from '../lib.js';
import { api, prefs } from '../store.js';
import { Head, Section, Switch } from '../ui.js';
import { circle, refresh, say, WHY } from '../social.js';
import { Face, mine } from '../face.js';
import { THEMES, kindOf, tuneOf, tuned } from '../themes.js';
import { COVERS, Cover, wear } from './card.js';
export const pretty = c => c.replace(/^(SAT)(\w{4})(\w{4})$/, '$1-$2-$3');
/* Las colecciones que hay en una lista de premios */
const sets = L => THEMES.map(t => ({ ...t, frames: t.frames.filter(x => L.includes(x[0])), covers: t.covers.filter(x => L.includes(x[0])) })).filter(t => t.frames.length + t.covers.length);
export const names = L => [...sets(L).map(t => tr(t.name)), L.includes('premium') && 'Premium'].filter(Boolean).join(', ');
export const copy = (t, ok) => navigator.clipboard.writeText(t).then(() => toast(ok), () => toast('No se ha podido copiar'));
export async function send(code) {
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
export function Codes() {
  const [v, set] = useState(''), [err, setE] = useState(''), [busy, setB] = useState(false), [f, setF] = useState(mine().frame || ''), [c, setC] = useState(prefs().card?.cover || ''); useEffect(() => { refresh().catch(() => {}); }, []);
  const now = mine().frame || '', bg = prefs().card?.cover || ''; useEffect(() => { setF(now); setC(bg); }, [now, bg]); const has = circle.me?.items || [], L = sets(has), k0 = kindOf(f), tn = tuneOf(f);
  const use = async e => { e.preventDefault(); setB(true); setE(''); try { const d = await api('code', { code: v }); await refresh(); set(''); sheet('Código aceptado', () => html`<${Won} got=${d} />`); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); } setB(false); };
  const put = async p => { if ('frame' in p) setF(p.frame); if ('cover' in p) setC(p.cover); try { await wear(p); } catch (e) { setF(now); setC(bg); say(e); } }, tune = p => put({ frame: tuned(k0, { ...tn, ...p }) });
  return html`<${Head} up=${['profile']} title="Marcos y códigos" /><div class="looks"><${Look} frame=${f} cover=${c} tag=${THEMES.find(t => t.id !== 'classic' && t.frames.some(x => x[0] === k0))} /></div>
    ${L.length > 0 && html`<${Section} title="Tu marco"><div class="covs"><button type="button" class="none0" aria-pressed=${!k0} onClick=${() => put({ frame: '' })}><i /><span>Sin marco</span></button>${L.flatMap(t => t.frames).map(([k, n]) => html`<${FrameTile} key=${k} k=${k} t=${n} on=${k === k0} onClick=${() => put({ frame: k })} />`)}</div>
      ${k0 && html`<div class="rows tune"><div class="par"><span class="plab">Grosor</span><div class="seg mini" role="group" aria-label="Grosor">${['Fino', 'Medio', 'Grueso'].map((t, i) => html`<button aria-pressed=${tn.w === i} onClick=${() => tune({ w: i })}>${t}</button>`)}</div></div><div class="par"><span class="plab">Que se mueva</span><${Switch} label="Que se mueva" on=${tn.m} onChange=${x => tune({ m: +x })} /></div><div class="par"><span class="plab">Brillo alrededor</span><${Switch} label="Brillo alrededor" on=${tn.g} onChange=${x => tune({ g: +x })} /></div></div>`}<//>`}
    <${Section} title="Tu fondo"><div class="covs">${[...L.flatMap(t => t.covers), ...COVERS].map(([k, n]) => html`<${CoverTile} key=${k} k=${k} t=${n} on=${k === c} onClick=${() => put({ cover: k })} />`)}</div><//>
    <${Section} title="¿Tienes un código?"><form class="codef" onSubmit=${use}><input id="ow" aria-label="Código" placeholder="Escribe tu código" autocapitalize="characters" autocomplete="off" spellcheck="false" enterkeyhint="done" maxlength="60" value=${v} onInput=${e => set(e.target.value)} /><button class="pillb" disabled=${busy || !v.trim()}>Usar</button></form>${err && html`<p class="err" role="alert">${err}</p>`}${!L.length && html`<p class="dim" style="margin-top:12px">Cada código abre marcos y fondos nuevos.</p>`}<//>`;
}
