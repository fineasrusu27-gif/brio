// Lo que quien lleva la app cambia de su propio perfil: la etiqueta, la nota y los seguidores
import { html, useState, sheet, closeSheet, toast, dec, kilo } from '../lib.js';
import { Chips } from '../ui.js';
import { api } from '../store.js';
import { circle, refresh, say } from '../social.js';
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
/* «4,7» y «10K», «10,5K» o «10.000». Vacío, el número de verdad; si no se entiende, NaN */
export const readAvg = t => { t = t.trim().replace(/\s*\/\s*5$/, ''); return !t ? null : /^[0-5]([.,]\d+)?$/.test(t) && +t.replace(',', '.') <= 5 ? +t.replace(',', '.') : NaN; };
export const readFans = t => { t = t.trim(); if (!t) return null; const m = /^(\d+(?:[.,]\d+)?)\s*([km])$/i.exec(t); return m ? Math.round(+m[1].replace(',', '.') * (/k/i.test(m[2]) ? 1e3 : 1e6)) : /^\d+$|^\d{1,3}([., ]\d{3})+$/.test(t) ? +t.replace(/\D/g, '') : NaN; };
function Figures() {
  const m = circle.me, a0 = m.avg ? dec(m.avg) : '', f0 = kilo(m.fans), [a, setA] = useState(a0), [f, setF] = useState(f0), [err, setE] = useState(''), [busy, setB] = useState(false), avg = readAvg(a), fans = readFans(f);
  const save = async e => { e.preventDefault(); if (Number.isNaN(avg)) return setE('La nota va de 0 a 5. Por ejemplo, 4,7.'); if (Number.isNaN(fans)) return setE('Escribe los seguidores así: 950, 10K o 1,5M.'); setB(true); try { await api('figures', { ...(a !== a0 && { avg }), ...(f !== f0 && { fans }) }); await refresh(); closeSheet(); toast('Guardado'); } catch (x) { say(x); setB(false); } };
  return html`<form class="form stack" style="gap:20px" onSubmit=${save}><div class="field"><label for="fg-a">Tu nota, de 5</label><input id="fg-a" inputmode="decimal" autocomplete="off" maxlength="5" placeholder="4,7" value=${a} onInput=${e => setA(e.target.value)} /></div>
    <div class="field"><label for="fg-f">Seguidores</label><input id="fg-f" autocomplete="off" autocapitalize="characters" maxlength="12" placeholder="10K" value=${f} onInput=${e => setF(e.target.value)} /></div>
    <p class="dim">Si dejas uno vacío, sale el de verdad.</p>${err && html`<p class="err" role="alert">${err}</p>`}<button class="btn" disabled=${busy}>GUARDAR</button></form>`;
}
export const openFigures = () => sheet('Tu nota y seguidores', () => html`<${Figures} />`);
