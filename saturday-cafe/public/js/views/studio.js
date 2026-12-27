// El taller de quien lleva la app: aros y fondos a medida, para llevar o regalar
import { html, go, useState, sheet, closeSheet, toast, asis, ask } from '../lib.js';
import { api, prefs } from '../store.js';
import { Head, Section, Empty, Switch } from '../ui.js';
import { circle, refresh, say } from '../social.js';
import { mine } from '../face.js';
import { Thing } from '../frames.js';
import { METALS, CUTS, FINISH, THINGS, MADE, made, makeFrame, isFrame, baseOf, thingOf, withThing } from '../themes.js';
import { Cover, wear } from './card.js';
import { FrameTile, Look, ThingPick } from './gifts.js';
import { Piece, NewCode, FindOne, tryGift } from './panel.js';
const F0 = { metal: 'steel', cut: 'line', obj: 'none', n: 1, w: 1, m: 0, g: 0, text: '' };
const Metals = ({ v, on }) => html`<h3 class="covh">Material</h3><div class="metals" role="group" aria-label="Material">${METALS.map(([k, t]) => html`<button type="button" key=${k} class=${'mt-' + k} aria-pressed=${v === k} onClick=${() => on(k)}><i /><span>${t}</span></button>`)}</div>`;
export function Studio() {
  const [tab, setT] = useState('f'), [f, setF] = useState(F0), [c, setC] = useState('bx_steel_glow'), [busy, setB] = useState(false);
  if (circle.me && !circle.me.owner) return html`<${Head} up=${['codes']} title="Taller" /><${Empty} title="Solo para quien lleva la app" text="Si tienes un código, úsalo desde tu perfil." />`;
  const isF = tab === 'f', b = made(baseOf(c)), tok = isF ? makeFrame({ ...f, text: f.text.trim() }) : c, gold = (isF ? f : b).metal === 'gold', set = p => setF({ ...f, ...p }), all = (circle.me?.items || []).filter(k => made(baseOf(k)));
  const put = async k => { try { await wear(isFrame(k) ? { frame: k } : { cover: k }); closeSheet(); toast('Ya lo llevas puesto'); } catch (e) { say(e); } };
  const act = k => { const au = made(baseOf(k)).metal === 'gold'; sheet('Tu diseño', () => html`<${Look} frame=${isFrame(k) ? k : mine().frame} cover=${isFrame(k) ? prefs().card?.cover : k} tag=${MADE} /><div class="stack gap">${au ? html`<p class="dim">El oro es solo tuyo: no se puede regalar.</p>` : html`<button class="btn" onClick=${() => sheet('Crear un código', () => html`<${NewCode} pre=${[k]} />`)}>CREAR CÓDIGO PARA REGALARLO</button><button class="btn line" onClick=${() => sheet('¿A quién?', () => html`<${FindOne} pre=${[k]} />`)}>Regalar a una persona</button><button class="btn line" onClick=${() => tryGift([k])}>Ver cómo lo recibe</button>`}<button class="btn line" onClick=${() => put(k)}>Ponérmelo yo</button><button class="txt center" onClick=${() => { closeSheet(); kill(k); }}>Eliminar</button></div>`); };
  const kill = async k => { if (!await ask('¿Eliminar este diseño?', 'Quien ya lo tiene se lo queda.', 'Eliminar', true)) return; try { await api('design', { item: k, del: true }); await refresh(); toast('Diseño eliminado'); } catch (e) { say(e); } };
  const save = async () => { setB(true); try { await api('design', { item: tok }); await refresh(); act(tok); } catch (e) { say(e); } setB(false); };
  return html`<${Head} up=${['gifts']} title="Taller" /><div class="seg stt" role="group" aria-label="Qué diseñas"><button aria-pressed=${isF} onClick=${() => setT('f')}>Marco</button><button aria-pressed=${!isF} onClick=${() => setT('b')}>Fondo</button></div>
    <div class="stage"><${Look} frame=${isF ? tok : mine().frame} cover=${isF ? prefs().card?.cover : c} /></div>
    <${Metals} v=${isF ? f.metal : b.metal} on=${k => isF ? set({ metal: k }) : setC(withThing(`bx_${k}_${b.fin}`, thingOf(c)))} />${gold && html`<p class="note">El oro es solo tuyo: te lo puedes poner, pero no regalar.</p>`}
    ${isF ? html`<h3 class="covh">Dibujo</h3><div class="covs">${CUTS.map(([k, t]) => html`<${FrameTile} key=${k} k=${makeFrame({ ...f, cut: k, obj: 'none', text: '', m: 0, g: 0 })} t=${t} on=${f.cut === k} onClick=${() => set({ cut: k })} />`)}</div>
      <h3 class="covh">Objeto</h3><div class="things" role="group" aria-label="Objeto"><button type="button" aria-label="Ninguno" aria-pressed=${f.obj === 'none'} onClick=${() => set({ obj: 'none' })}><i class="no" /></button>${THINGS.map(([k, t]) => html`<button type="button" key=${k} aria-label=${t} aria-pressed=${f.obj === k} onClick=${() => set({ obj: k })}><${Thing} k=${k} /></button>`)}</div>
      ${f.obj !== 'none' && html`<div class="seg mini two" role="group" aria-label="Cuántos">${[1, 2, 4].map(n => html`<button type="button" aria-pressed=${f.n === n} onClick=${() => set({ n })}>${n}</button>`)}</div>`}
      <div class="field" style="margin-top:22px"><label for="st-t">Grabado en el aro</label><input id="st-t" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="14" placeholder="Un nombre, una fecha" value=${f.text} onInput=${e => { const t = e.target.value.toUpperCase().replace(/[^A-ZÁÉÍÓÚÜÑ0-9 .&]/g, ''); e.target.value = t; set({ text: t }); }} /></div>
      <div class="rows tune"><div class="par"><span class="plab">Grosor</span><div class="seg mini" role="group" aria-label="Grosor">${['Fino', 'Medio', 'Grueso'].map((t, i) => html`<button aria-pressed=${f.w === i} onClick=${() => set({ w: i })}>${t}</button>`)}</div></div><div class="par"><span class="plab">Que se mueva</span><${Switch} label="Que se mueva" on=${!!f.m} onChange=${x => set({ m: +x })} /></div><div class="par"><span class="plab">Brillo alrededor</span><${Switch} label="Brillo alrededor" on=${!!f.g} onChange=${x => set({ g: +x })} /></div></div>`
    : html`<h3 class="covh">Acabado</h3><div class="covs">${FINISH.map(([k, t]) => html`<button type="button" key=${k} aria-pressed=${b.fin === k} onClick=${() => setC(withThing(`bx_${b.metal}_${k}`, thingOf(c)))}><${Cover} k=${`bx_${b.metal}_${k}`} seed="x" /><span>${t}</span></button>`)}</div><${ThingPick} c=${c} all onPick=${setC} />`}
    <div class="stack gap act"><button class="btn" disabled=${busy} onClick=${save}>GUARDAR DISEÑO</button></div>
    ${all.length > 0 && html`<${Section} title="Tus diseños"><div class="covs">${all.map(k => html`<${Piece} key=${k} k=${k} onClick=${() => act(k)} />`)}</div><//>`}`;
}
