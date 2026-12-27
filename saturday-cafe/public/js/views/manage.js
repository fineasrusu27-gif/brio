// Gestionar a una persona, solo para quien lleva la app: su perfil, lo que lleva y lo que puede hacer
import { html, go, useState, useEffect, sheet, closeSheet, toast, asis, ask, plural, fdate } from '../lib.js';
import { api } from '../store.js';
import { Switch } from '../ui.js';
import { say, WHY } from '../social.js';
import { openGive, Piece } from './panel.js';
import { pieceName } from './gifts.js';
import { THEMES, made, baseOf } from '../themes.js';
import { stale } from './wall.js';
import { openTell } from './people.js';
const label = k => made(baseOf(k)) ? pieceName(k) : THEMES.flatMap(t => [...t.frames, ...t.covers]).find(x => x[0] === k)?.[1] || k;
const CAN = [['post', 'Subir fotos'], ['talk', 'Comentar'], ['rate', 'Puntuar'], ['hide', 'Salir en Todos'], ['ai', 'Premium y Barista IA']];
function Edit({ p }) {
  const [d, set] = useState({ name: p.name, handle: p.handle || '', bio: p.bio || '' }), [err, setE] = useState(''), f = k => ({ value: d[k], onInput: e => set({ ...d, [k]: e.target.value }) });
  const send = async e => { e.preventDefault(); try { await api('manage', { pid: p.pid, ...d }); stale(); toast('Perfil cambiado'); openManage(p); } catch (x) { setE(WHY[x.code] || 'No ha salido bien. Vuelve a intentarlo.'); } };
  return html`<form class="form stack" style="gap:20px" onSubmit=${send}><div class="field"><label for="mg-n">Nombre</label><input id="mg-n" maxlength="40" ...${f('name')} /></div><div class="field"><label for="mg-h">Usuario</label><input id="mg-h" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="21" ...${f('handle')} /></div><div class="field"><label for="mg-b">Sobre esta persona</label><textarea id="mg-b" rows="2" maxlength="160" ...${f('bio')} /></div>${err && html`<p class="err" role="alert">${err}</p>`}<button class="btn">GUARDAR</button></form>`;
}
function Manage({ p }) {
  const [d, set] = useState(null), load = () => api('manage/' + p.pid).then(set, e => { closeSheet(); say(e); }); useEffect(() => { load(); }, []); if (!d) return html`<div class="ghost" />`;
  const run = async (x, t) => { try { await api('manage', { pid: p.pid, ...x }); stale(); if (t) toast(t); await load(); } catch (e) { say(e); load(); } }, sure = async (a, b, c, x, t) => { const ok = await ask(a, b, c, true); if (ok) await run(x, t); openManage(p); }, on = k => k === 'ai' ? d.premium : !d.limits[k];
  if (d.owner) return html`<p class="dim">También lleva la app: no se puede gestionar.</p>`;
  return html`${d.since && html`<p class="dim" style="margin-bottom:18px">Entró el <b>${asis(fdate(d.since))}</b></p>`}<h3 class="covh">Lo que puede hacer</h3><div class="rows">${CAN.map(([k, t]) => html`<div class="par" key=${k}><span class="plab">${t}</span><${Switch} label=${t} on=${on(k)} onChange=${v => { set({ ...d, premium: k === 'ai' ? v : d.premium, limits: { ...d.limits, [k]: k === 'ai' ? d.limits.ai : !v } }); run({ limits: { [k]: !v } }); }} /></div>`)}</div>
    <h3 class="covh" style="margin-top:24px">Lo que tiene</h3>${d.items.length ? html`<p class="dim">Toca uno para quitárselo.</p><div class="covs" style="margin-top:12px">${d.items.map(k => html`<${Piece} key=${k} k=${k} name=${label(k)} onClick=${() => sure('¿Quitárselo?', 'Deja de tenerlo y de llevarlo puesto.', 'Quitar', { take: k }, 'Quitado')} />`)}</div>` : html`<p class="dim">Aún no le has regalado nada.</p>`}
    <div class="stack gap"><button class="btn" onClick=${() => openGive(p)}>REGALARLE ALGO</button><button class="btn line" onClick=${() => openTell(p)}>Mandarle un aviso</button><button class="btn line" onClick=${() => sheet('Cambiar su perfil', () => html`<${Edit} p=${d} />`)}>Cambiar nombre, usuario o texto</button><button class="btn line" onClick=${() => { closeSheet(); go('person', p.pid); }}>Ver su perfil</button>${d.face && html`<button class="btn line" onClick=${() => sure('¿Quitar su foto de perfil?', 'Podrá poner otra.', 'Quitar', { wipe: 'face' }, 'Foto quitada')}>Quitar su foto de perfil</button>`}${d.posts > 0 && html`<button class="btn line" onClick=${() => sure('¿Borrar todo lo que ha subido?', 'Se borran sus fotos y recetas compartidas, con sus notas y comentarios. No se puede deshacer.', 'Borrar todo', { wipe: 'posts' }, 'Todo borrado')}>${`Borrar lo que ha subido (${d.posts})`}</button>`}
    ${d.limits.out ? html`<button class="btn line" onClick=${() => run({ limits: { out: false } }, 'Ya puede volver a entrar')}>Dejarle entrar otra vez</button>` : html`<button class="btn line" onClick=${() => sure('¿Suspender esta cuenta?', 'Se cierra su sesión y no podrá entrar hasta que tú quieras. No se borra nada.', 'Suspender', { limits: { out: true } }, 'Cuenta suspendida')}>Suspender la cuenta</button>`}</div>`;
}
export const openManage = p => sheet(asis(p.name), () => html`<${Manage} p=${p} />`);
