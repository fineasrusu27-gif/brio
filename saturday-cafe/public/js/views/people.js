// Personas, avisos a una sola y el reto de la semana: solo para quien lleva la app
import { html, useState, useEffect, useRef, sheet, closeSheet, toast, asis, debounce, Icon } from '../lib.js';
import { api } from '../store.js';
import { Head, Empty, Chips } from '../ui.js';
import { circle, refresh, say } from '../social.js';
import { Face, Nm } from '../face.js';
import { retoOf, RETOS } from '../reto.js';
import { ago } from './wall.js';
import { openManage } from './manage.js';
export const Who = ({ p, onClick }) => html`<button class="row" onClick=${onClick || (() => openManage(p))}><${Face} p=${p} /><span class="grow"><${Nm} p=${p} /><small>${p.handle ? asis('@' + p.handle) : 'Sin usuario todavía'}</small></span><span class="right">${asis(ago(p.since))}</span></button>`;
export function People({ id }) {
  const [f, setF] = useState(id || 'all'), [q, setQ] = useState(''), [L, setL] = useState(null), [more, setM] = useState(false), last = useRef(0);
  const load = (f, q, before) => { const n = ++last.current; return api('people', { f, q, before }).then(d => { if (n !== last.current) return; setL(x => before ? [...x, ...d.people] : d.people); setM(d.more); }, say); }, seek = useRef(debounce((f, q) => load(f, q), 220)).current;
  useEffect(() => { if (circle.me?.owner !== false) load(f, q); }, [f]);
  if (circle.me && !circle.me.owner) return html`<${Head} up=${['codes']} title="Personas" /><${Empty} title="Solo para quien lleva la app" text="Si tienes un código, úsalo desde tu perfil." />`;
  return html`<${Head} up=${['gifts']} title="Personas" /><div class="search big"><${Icon} n="search" s=${18} /><input type="search" autocapitalize="none" autocomplete="off" spellcheck="false" placeholder="Nombre o usuario" aria-label="Buscar a una persona" value=${q} onInput=${e => { setQ(e.target.value); seek(f, e.target.value); }} /></div>
    <div style="margin:14px 0"><${Chips} label="Cuáles" multi=${false} items=${[['all', 'Todas'], ['premium', 'Premium'], ['out', 'Suspendidas']]} value=${f} onChange=${v => setF(v || 'all')} /></div>
    ${L && (L.length ? html`<div class="ppls">${L.map(p => html`<${Who} key=${p.pid} p=${p} />`)}</div>${more && html`<button class="txt" onClick=${() => load(f, q, L.at(-1).since)}>Ver más</button>`}` : html`<p class="dim">Nadie por aquí.</p>`)}`;
}
function Tell({ p }) {
  const [t, set] = useState(''), [busy, setB] = useState(false), run = async e => { e.preventDefault(); setB(true); try { await api('tell', { pid: p.pid, text: t }); closeSheet(); toast('Aviso mandado'); } catch (x) { say(x); setB(false); } };
  return html`<form onSubmit=${run}><div class="field"><label for="tl-t">Solo lo verá esta persona, en sus avisos</label><textarea id="tl-t" rows="3" maxlength="200" placeholder="¡Gracias por entrar! ¿Qué te parece?" value=${t} onInput=${e => set(e.target.value)} /></div><div class="stack gap"><button class="btn" disabled=${busy || !t.trim()}>MANDAR</button></div></form>`;
}
export const openTell = p => sheet(asis(p.name), () => html`<${Tell} p=${p} />`);
function Challenge({ done }) {
  const mine = circle.reto?.t || '', [t, set] = useState(mine), put = async v => { try { await api('settings', { reto: v }); await refresh(); closeSheet(); done(); toast(v ? 'Reto cambiado' : 'Vuelve el reto de siempre'); } catch (e) { say(e); } };
  return html`<form onSubmit=${e => { e.preventDefault(); put(t); }}><p class="dim">Vale para esta semana. El lunes sigue el orden de siempre.</p><${Chips} label="Ideas" multi=${false} items=${RETOS} value=${t} onChange=${v => set(v || '')} /><div class="field" style="margin-top:20px"><label for="rt-t">O escribe el tuyo</label><input id="rt-t" autocomplete="off" maxlength="30" placeholder=${retoOf()} value=${t} onInput=${e => set(e.target.value)} /></div><div class="stack gap"><button class="btn" disabled=${!t.trim() || t === mine}>GUARDAR</button>${mine && html`<button type="button" class="txt center" onClick=${() => put('')}>Volver al de siempre</button>`}</div></form>`;
}
export const openReto = done => sheet('Reto de la semana', () => html`<${Challenge} done=${done} />`);
