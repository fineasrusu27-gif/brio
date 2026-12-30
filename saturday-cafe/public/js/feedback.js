// «Deja tu feedback»: sale en medio, como la racha, al abrir la app mientras la petición esté abierta, y en pequeño en Inicio. Nadie sabe quién escribe qué
import { html, useState, useEffect, toast, overlay, sheet, closeSheet, asis, ask, toDate, loc, Icon } from './lib.js';
import { api } from './store.js';
import { circle, refresh, say, social } from './social.js';
import { Pop } from './streak.js';
/* Una vez cada vez que se abre la app. Volver a ella tras un minuto fuera también es abrirla */
let draft = '', shown = false, hid = false, left = 0, show = () => {};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') left = Date.now(); else if (left && Date.now() - left > 6e4) shown = hid = false; });
/* La pequeña de Inicio: se quita con la X y vuelve la próxima vez que se abre la app */
export function VoiceNote() {
  const [, tick] = useState(0); if (!circle.asking || hid) return null;
  return html`<section class="notes" aria-label="Feedback"><div class="note1"><button class="grow by" onClick=${() => show()}><i class="face"><${Icon} n="chat" s=${18} /></i><span><b>Deja tu feedback</b><small>Es anónimo</small></span></button><button class="ib" aria-label="Quitar aviso" onClick=${() => { hid = true; tick(n => n + 1); }}><${Icon} n="close" s=${16} /></button></div></section>`;
}
/* ¿Está por salir la tarjeta? Mientras no se sepa, también cuenta */
let hold = false; export const wait1 = v => { hold = v; shown = true; }; // hay otro anuncio en el centro: esta vez la tarjeta no sale, para no juntar dos
export const pending = () => hold || social() && !shown && (!circle.at || !!circle.asking);
export function VoicePop({ auto }) {
  const [on, set] = useState(false), [t, setT] = useState(draft), [busy, setB] = useState(false), [err, setE] = useState(''); show = () => { shown = true; setE(''); set(true); };
  /* Espera a que no haya nada más en pantalla: la intro y la racha van antes */
  useEffect(() => { if (on || !auto) return; let calm = 0; const w = setInterval(() => { if (shown || !circle.asking || document.visibilityState !== 'visible' || overlay.sheet || document.querySelector('.intro,.pop,.newsp')) { calm = 0; return; } if (++calm > 3) show(); }, 300); return () => clearInterval(w); }, [on, auto]);
  const put = x => { draft = x; setT(x); }, close = () => set(false);
  const send = async e => { e.preventDefault(); if (busy || !t.trim()) return; setB(true); setE(''); try { await api('feedback', { text: t }); put(''); set(false); toast('Gracias. Ha llegado sin tu nombre.'); } catch (x) { setE(x.code === 'limite' ? 'Hoy han llegado muchísimos. Prueba mañana.' : 'No se ha enviado. Vuelve a intentarlo.'); } setB(false); };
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
