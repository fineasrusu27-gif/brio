// «Deja tu feedback»: sale en medio, como la racha, mientras la petición esté abierta. Nadie sabe quién escribe qué
import { html, useState, useEffect, today, toast, overlay, sheet, closeSheet, asis, ask, toDate, loc, Icon } from './lib.js';
import { ls, api } from './store.js';
import { circle, refresh, say } from './social.js';
import { Pop } from './streak.js';
/* Solo en este móvil: ni siquiera en tu cuenta queda apuntado que hayas escrito */
const K = 'sc.voz', was = () => { const x = ls.get(K); return x?.id === circle.asking ? x : null; };
const due = () => circle.asking && !was()?.sent && was()?.day !== today();
let draft = '';
export function VoicePop() {
  const [on, set] = useState(false), [t, setT] = useState(draft), [busy, setB] = useState(false), [err, setE] = useState('');
  /* Espera a que no haya nada más en pantalla: la intro y la racha van antes */
  useEffect(() => { if (on) return; let calm = 0; const w = setInterval(() => { if (!due() || document.visibilityState !== 'visible' || overlay.sheet || document.querySelector('.intro,.pop,.newsp')) { calm = 0; return; } if (++calm > 3) set(true); }, 300); return () => clearInterval(w); }, [on]);
  const put = x => { draft = x; setT(x); }, close = () => { ls.set(K, { id: circle.asking, day: today() }); set(false); };
  const send = async e => { e.preventDefault(); if (busy || !t.trim()) return; setB(true); setE(''); try { await api('feedback', { text: t }); ls.set(K, { id: circle.asking, sent: true }); put(''); set(false); toast('Gracias. Ha llegado sin tu nombre.'); } catch (x) { setE(x.code === 'limite' ? 'Ya has mandado varios. Prueba más tarde.' : x.code === 'cerrado' ? 'Ya se ha cerrado. Gracias igualmente.' : 'No se ha enviado. Vuelve a intentarlo.'); } setB(false); };
  return on && html`<${Pop} label="Deja tu feedback" cls="fdbk" close=${close} keep=${!!t.trim()}><form onSubmit=${send}><h2>Deja tu feedback</h2><p>Un cambio, una idea o algo que no te guste. Lo que quieras sobre la app.</p>
    <div class="field"><textarea rows="4" maxlength="1000" aria-label="Tu feedback" placeholder="Me gustaría que…" value=${t} onInput=${e => put(e.target.value)} /></div><small>Es anónimo: tu nombre no se guarda ni se envía.</small>${err && html`<p class="err" role="alert">${err}</p>`}
    <div class="stack gap"><button class="btn soft" disabled=${busy || !t.trim()}>ENVIAR</button><button type="button" class="txt center" onClick=${close}>Ahora no</button></div></form><//>`;
}
/* Lo que lee quien lleva la app */
function Voices({ done }) {
  const [L, set] = useState(null); useEffect(() => { api('feedback').then(d => { set(d.voices); refresh().catch(() => {}); done?.(); }, e => { say(e); closeSheet(); }); }, []);
  const kill = async v => { if (!await ask('¿Eliminar este mensaje?', 'No se puede recuperar.', 'Eliminar', true)) return openVoices(done); try { await api('feedback/' + v.id, undefined, { method: 'DELETE' }); } catch (e) { say(e); } openVoices(done); };
  if (!L) return html`<p class="dim">Cargando…</p>`; if (!L.length) return html`<p class="dim">Todavía no ha escrito nadie.</p>`;
  return html`<p class="dim">No se sabe quién ha escrito cada uno.</p><div class="vocs">${L.map(v => html`<div key=${v.id}><p>${asis(v.text)}</p><small>${asis(toDate(v.day).toLocaleDateString(loc, { day: 'numeric', month: 'long' }))}${v.fresh && html` <b>Nuevo</b>`}</small><button class="ib" aria-label="Eliminar mensaje" onClick=${() => kill(v)}><${Icon} n="close" s=${16} /></button></div>`)}</div>`;
}
export const openVoices = done => sheet('Feedback', () => html`<${Voices} done=${done} />`);
