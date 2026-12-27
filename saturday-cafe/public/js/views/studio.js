// El taller de quien lleva la app: fondos a medida, para llevar o regalar
import { html, go, useState, sheet, closeSheet, toast, asis, ask } from '../lib.js';
import { api, prefs } from '../store.js';
import { Head, Section, Empty } from '../ui.js';
import { circle, refresh, say } from '../social.js';
import { mine } from '../face.js';
import { FINISH, MADE, golden, made, isFrame, baseOf, thingOf, withThing } from '../themes.js';
import { Cover, wear } from './card.js';
import { Colors, Look, ThingPick } from './gifts.js';
import { Piece, NewCode, FindOne, tryGift } from './panel.js';
export function Studio() {
  const [c, setC] = useState('bx_steel_glow'), [busy, setB] = useState(false), [from, setO] = useState('');
  if (circle.me && !circle.me.owner) return html`<${Head} up=${['codes']} title="Taller" /><${Empty} title="Solo para quien lleva la app" text="Si tienes un código, úsalo desde tu perfil." />`;
  const b = made(baseOf(c)), all = (circle.me?.items || []).filter(k => made(baseOf(k)) && !isFrame(k));
  const put = async k => { try { await wear({ cover: k }); closeSheet(); toast('Ya lo llevas puesto'); } catch (e) { say(e); } };
  const act = k => { const au = golden(made(baseOf(k))); sheet('Tu diseño', () => html`<${Look} frame=${mine().frame} cover=${k} tag=${MADE} /><div class="stack gap">${au ? html`<p class="dim">El oro es solo tuyo: no se puede regalar.</p>` : html`<button class="btn" onClick=${() => sheet('Crear un código', () => html`<${NewCode} pre=${[k]} />`)}>CREAR CÓDIGO PARA REGALARLO</button><button class="btn line" onClick=${() => sheet('¿A quién?', () => html`<${FindOne} pre=${[k]} />`)}>Regalar a una persona</button><button class="btn line" onClick=${() => tryGift([k])}>Ver cómo lo recibe</button>`}<button class="btn line" onClick=${() => put(k)}>Ponérmelo yo</button><button class="btn line" onClick=${() => { closeSheet(); setO(k); setC(k); scrollTo({ top: 0, behavior: 'smooth' }); }}>Mejorarlo</button><button class="txt center" onClick=${() => { closeSheet(); kill(k); }}>Eliminar</button></div>`); };
  const kill = async k => { if (!await ask('¿Eliminar este diseño?', 'Quien ya lo tiene se lo queda.', 'Eliminar', true)) return; try { await api('design', { item: k, del: true }); await refresh(); toast('Diseño eliminado'); } catch (e) { say(e); } };
  const save = async was => { setB(true); try { await api('design', { item: c, from: was }); await refresh(); setO(''); if (was) toast('Cambiado para quien lo tiene'); else act(c); } catch (e) { say(e); } setB(false); };
  return html`<${Head} up=${['gifts']} title="Taller" /><div class="stage"><${Look} frame=${mine().frame} cover=${c} /></div>
    <${Colors} gold on=${k => k === b.metal} onPick=${k => setC(withThing(`bx_${k}_${b.fin}`, thingOf(c)))} />${golden(b) && html`<p class="note">El oro es solo tuyo: te lo puedes poner, pero no regalar.</p>`}
    <h3 class="covh">Acabado</h3><div class="covs">${FINISH.map(([k, t]) => html`<button type="button" key=${k} aria-pressed=${b.fin === k} onClick=${() => setC(withThing(`bx_${b.metal}_${k}`, thingOf(c)))}><${Cover} k=${`bx_${b.metal}_${k}`} seed="x" /><span>${t}</span></button>`)}</div><${ThingPick} c=${c} all onPick=${setC} />
    <div class="stack gap act">${from ? html`<button class="btn" disabled=${busy || c === from} onClick=${() => save(from)}>CAMBIAR ESTE DISEÑO</button><p class="dim">Se cambia también a quien ya lo tiene.</p><button class="btn line" disabled=${busy} onClick=${() => save()}>Guardar como nuevo</button>` : html`<button class="btn" disabled=${busy} onClick=${() => save()}>GUARDAR DISEÑO</button>`}</div>
    ${all.length > 0 && html`<${Section} title="Tus diseños"><div class="covs">${all.map(k => html`<${Piece} key=${k} k=${k} onClick=${() => act(k)} />`)}</div><//>`}`;
}
