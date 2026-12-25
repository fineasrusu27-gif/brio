import { html, useState, useEffect, go, join, fshort, today, Icon, toast, sheet, closeSheet } from '../lib.js';
import { state, get, list, brews, currentCoffee, prefs, setPrefs, save, grinders } from '../store.js';
import { Head, Section, Row, Stars, Art, Photo, Pick, AiPill } from '../ui.js';
import { method, recipeName, recipeLine, coffeeLine, titleOf, menu } from '../shared.js';
import { BOX, SHAPE } from '../logo.js';
import { SIPS, ORIGINS, PROCESSES, ROASTS } from '../data.js';
import { Month, cupsOn, addCup, restDay, monthIds, holdMonth } from '../days.js';
import { begin, TwoWays } from './brew.js';
/* Cartel: palabras sueltas alrededor de las tazas. Al tocarlo, brindan y cambian */
const WORDS = [['people', 'and', 'coffee'], ['slow', 'sip,', 'saturday'], ['cold brew', '&', 'espresso'], ['one', 'more', 'cup']];
function Poster() {
  const [i, set] = useState(() => new Date().getDate() % WORDS.length);
  return html`<button class="poster" aria-label="Cambiar el cartel" onClick=${() => set((i + 1) % WORDS.length)}><span class="steam" aria-hidden="true">${[0, 1, 2].map(n => html`<svg viewBox="0 0 20 60" style=${`--n:${n}`}><path d="M10 58C2 48 18 40 10 29S4 12 10 2" /></svg>`)}</span><svg class="cups" key=${'c' + i} viewBox=${BOX} aria-hidden="true"><path d=${SHAPE} fill="currentColor" fill-rule="evenodd" /></svg>${WORDS[i].map((w, n) => html`<b key=${i + w} class=${'w' + n} aria-hidden="true">${w}</b>`)}</button>`;
}
/* Vaso que se llena con los cafés de hoy */
const Glass = ({ n }) => html`<svg class="glass" viewBox="0 0 64 76" aria-hidden="true"><defs><clipPath id="gl"><path d="M9 6H55L49 70H15Z" /></clipPath></defs><g clip-path="url(#gl)"><path class="liq" style=${`--y:${n ? Math.max(12, 46 - n * 13) : 78}px`} d="M-64 4Q-56 0-48 4T-32 4-16 4 0 4 16 4 32 4 48 4 64 4 80 4 96 4 112 4 128 4V90H-64Z" /></g><path class="edge" d="M9 6H55L49 70H15Z" /></svg>`;
function CheckIn() {
  const T = today(), c = cupsOn(T), [w, setW] = useState(''), [d, setD] = useState(''), [more, setMore] = useState(false), [out, setOut] = useState(false), [late, setLate] = useState(false);
  const add = x => { addCup(T, x, w); setOut(w === 'out'); setW(''); setD(''); setMore(false); navigator.vibrate?.(8); }, asking = !w && (more || (!c.n && !c.none));
  return html`<section class="panel check"><div class="ctop"><div><h2>${w ? (w === 'home' ? '¿Qué te has hecho?' : '¿Qué te has tomado?') : asking ? (more ? '¿Otro más?' : late ? 'Aún estás a tiempo' : '¿Qué tal? ¿Te has tomado tu café?') : c.n ? (c.n === 1 ? 'Hoy llevas un café' : `Hoy llevas ${c.n} cafés`) : 'Hoy, día sin café'}</h2>${!w && !asking && html`<p>${c.n ? 'Apuntado en tu mes.' : 'También cuenta.'}</p>`}</div><${Glass} n=${c.n} /></div>
    ${w ? html`<${Pick} id="ck" label="Toca uno" items=${SIPS} value=${d} onChange=${x => SIPS.includes(x) ? add(x) : setD(x)} />${d && html`<button class="btn" onClick=${() => add(d.trim() || 'Café')}>APUNTAR</button>`}<button class="txt" onClick=${() => { setW(''); setD(''); }}>Volver</button>`
      : asking ? html`<div class="chips big">${late && !more && html`<button aria-pressed="true" onClick=${() => go('brew')}>Preparar uno</button>`}<button onClick=${() => setW('home')}>Sí, en casa</button><button onClick=${() => setW('out')}>Sí, fuera</button>${more ? html`<button onClick=${() => setMore(false)}>No</button>` : html`${late ? html`<button onClick=${() => restDay(T)}>Hoy no tomo</button>` : html`<button onClick=${() => setLate(true)}>Todavía no</button>`}`}</div>`
        : html`<div class="chips big"><button onClick=${() => setMore(true)}>${c.n ? 'Apuntar otro' : 'Al final sí'}</button>${out && html`<button onClick=${() => go('explore')}>¿En qué cafetería?</button>`}</div>`}</section>`;
}
/* Café nuevo tocando opciones; la ficha completa queda a un toque */
function Quick() {
  const [d, set] = useState({}), up = p => set({ ...d, ...p }), auto = join(d.country, d.process).replace(' · ', ' ').trim() || 'Mi café';
  const done = () => { const c = save('coffee', { ...d, name: d.name?.trim() || auto, grinderId: prefs().grinder || grinders()[0]?.id || '', methodId: prefs().method || '' }); holdMonth([...monthIds(), c.id]); if (!get('coffee', prefs().current)) setPrefs({ current: c.id }); closeSheet(); toast('Café añadido a este mes'); };
  return html`<div class="stack gap" style="margin-top:0"><${Pick} id="q-country" label="¿De dónde es?" items=${ORIGINS.slice(0, 7)} value=${d.country} onChange=${country => up({ country })} /><${Pick} id="q-process" label="Proceso" items=${PROCESSES.slice(0, 5)} value=${d.process} onChange=${process => up({ process })} /><${Pick} id="q-roast" label="Tueste" items=${ROASTS} value=${d.roast} onChange=${roast => up({ roast })} other=${null} />
    <div class="field"><label for="q-name">Nombre, si quieres</label><input id="q-name" maxlength="120" placeholder=${auto} value=${d.name || ''} onInput=${e => up({ name: e.target.value })} /></div><button class="btn" onClick=${done}>GUARDAR CAFÉ</button><button class="txt center" onClick=${() => { closeSheet(); go('coffeeedit'); }}>Rellenar la ficha completa</button></div>`;
}
const quick = () => sheet('Añadir un café', () => html`<${Quick} />`);
const Choose = () => { const ids = monthIds(), all = list('coffee').sort((a, b) => b.createdAt - a.createdAt); return html`<div class="rows">${all.map(c => html`<${Row} title=${c.name} sub=${coffeeLine(c)} right=${ids.includes(c.id) ? html`<${Icon} n="check" />` : ''} onClick=${() => holdMonth(ids.includes(c.id) ? ids.filter(x => x !== c.id) : [...ids, c.id])} />`)}</div><div class="stack gap"><button class="btn" onClick=${closeSheet}>LISTO</button><button class="btn line" onClick=${quick}>Añadir otro café</button></div>`; };
function MonthCoffees() {
  const cur = currentCoffee()?.id, v = monthIds().map(id => get('coffee', id)).sort((a, b) => (b.id === cur) - (a.id === cur) || b.createdAt - a.createdAt);
  const open = c => menu(c.name, [['Preparar con este café', () => go('brew', c.id)], c.id !== cur && ['Es el que estoy usando', () => { setPrefs({ current: c.id }); toast('En el molino'); }], ['Ver su ficha', () => go('coffee', c.id)], ['Quitar de este mes', () => holdMonth(monthIds().filter(x => x !== c.id))]]);
  return html`<${Section} title="Mis cafés de este mes" action=${list('coffee').length ? 'Elegir' : null} onAction=${() => sheet('¿Qué café tienes este mes?', () => html`<${Choose} />`)}><div class="shelf">${v.map(c => html`<button class="bag" key=${c.id} onClick=${() => open(c)}><div class="pic">${c.photo ? html`<${Photo} id=${c.photo} />` : html`<span>${(c.country || c.name).slice(0, 2)}</span>`}</div><b>${c.name}</b><small>${c.id === cur ? 'En el molino' : c.country || c.roaster || ''}</small></button>`)}<button class="bag add" onClick=${quick}><div class="pic"><${Icon} n="plus" s=${28} /></div><b>Añadir café</b><small>Tocando opciones</small></button></div><//>`;
}
export function Home() {
  const h = new Date().getHours(), last = brews()[0], r = last && get('recipe', last.recipeId), name = state.user.name?.split(' ')[0];
  return html`<${Head} noBack><${AiPill} /><//><${Poster} />
    <h1 class="hi">${h < 6 ? 'Buenas noches' : h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'}${name ? `, ${name}` : ''}</h1><p class="sub">¿Qué te preparas?</p>
    <${TwoWays} />${r && html`<div class="rows again"><${Row} title=${`Repetir ${recipeName(r)}`} sub=${join(get('coffee', r.coffeeId)?.name, recipeLine(r))} right=${html`<${Icon} n="play" s=${20} />`} onClick=${() => go('timer', r.id)} /></div>`}
    <div class="cols"><div><${CheckIn} /></div><div><${Month} /></div></div>
    <${MonthCoffees} />
    ${last && html`<${Section} title="Lo último"><div class="rows"><${Row} title=${titleOf('brew', last)} sub=${join('Preparado', method(last.method).name, fshort(last.at))} right=${last.rating ? html`<${Stars} v=${last.rating} />` : html`<small>Valorar</small>`} onClick=${() => go('cup', last.id)} /></div><//>`}`;
}
