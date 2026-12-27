// La etiqueta que sale junto al nombre de quien lleva la app
import { html, useState, sheet, closeSheet, toast } from '../lib.js';
import { Chips } from '../ui.js';
import { api } from '../store.js';
import { refresh, say } from '../social.js';
import { Face, Nm, mine, TAGS } from '../face.js';
function Tag() {
  const was = mine().tag || {}, [t, set] = useState(was.t || ''), [s, setS] = useState(was.s || 'gold'), [busy, setB] = useState(false), p = { ...mine(), tag: { t: t.trim(), s } };
  const save = async e => { e.preventDefault(); setB(true); try { await api('tag', { text: t, style: s }); await refresh(); closeSheet(); toast('Etiqueta cambiada'); } catch (x) { say(x); setB(false); } };
  return html`<form onSubmit=${save}><div class="tagv"><${Face} p=${p} /><${Nm} p=${p} /></div>
    <div class="field"><label for="tg-t">Qué pone</label><input id="tg-t" autocomplete="off" maxlength="18" placeholder="Fundador" value=${t} onInput=${e => set(e.target.value)} /></div>
    <h3 class="covh" style="margin-top:22px">Estilo</h3><${Chips} label="Estilo" multi=${false} items=${TAGS} value=${s} onChange=${v => setS(v || s)} />
    <div class="stack gap act"><button class="btn" disabled=${busy}>GUARDAR</button></div></form>`;
}
export const openTag = () => sheet('Tu etiqueta', () => html`<${Tag} />`);
