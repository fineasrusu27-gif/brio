import { html, useState, useEffect, asis, tr, go, plural, Icon } from '../lib.js';
import { Head } from '../ui.js';
import { myName } from '../face.js';
import { factOf } from '../facts.js';
import { Ways } from './brew.js';
import { PlayCard } from './play.js';
import { SabCard } from './sabado.js';
import { VoiceNote } from '../feedback.js';
import { Bell, Notices, Word } from '../notices.js';
import { StartCard } from './start.js';
import { prefs, list } from '../store.js';
import { social } from '../social.js';
import { Feed, Snap } from './wall.js';
export const Fact = () => { const f = factOf(); return prefs().hFact !== false && html`<section class="fact" aria-label="Curiosidad del día"><small>Curiosidad del día</small><h2>${f.big}</h2><p>${f.text}</p><a href=${f.url} target="_blank" rel="noopener">${f.by}</a></section>`; };
export const MyCoffees = () => { const n = list('coffee').length; return html`<button class="slim" onClick=${() => go('coffees')}><${Icon} n="bean" /><b>Mis cafés</b><small>${n ? plural(n, 'café') : 'Añadir'}</small><${Icon} n="next" s=${16} /></button>`; };
export function Home() {
  const [, again] = useState(0); // al volver otro día, cambian la semana y la curiosidad
  useEffect(() => { const f = () => document.visibilityState === 'visible' && again(n => n + 1); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const P = prefs(), who = asis(myName().split(/\s+/)[0]), hi = tr(who ? `Hola, ${who}, ¿qué te preparas hoy?` : 'Hola, ¿qué te preparas hoy?'), cut = hi.indexOf(', ', who ? hi.indexOf(who) + who.length : 0) + 2; // el saludo, más apagado que la pregunta
  const top = html`<${Head} noBack><${Bell} /><//>`, h1 = html`<h1><span>${asis(hi.slice(0, cut))}</span>${asis(hi.slice(cut))}</h1>`;
  /* Con cuentas, Inicio es el feed: subir una foto y ver las de los demás */
  if (social()) return html`${top}<${Word} /><section class="hola lite">${h1}<div class="twob"><${Snap} id="h-photo" cls="w" label="Subir foto"><${Icon} n="camera" s=${21} />Subir foto<//><button onClick=${() => go('recipes')}><${Icon} n="brew" s=${20} />Hacer café</button></div><${VoiceNote} /><${Notices} /></section><${SabCard} /><${Feed} />`;
  return html`${top}<section class="hola">${h1}<${Notices} /><${StartCard} /><${Ways} /></section>
    <div class="slims">${P.hCoffees !== false && html`<${MyCoffees} />`}${P.hGame !== false && html`<${PlayCard} />`}</div><${Fact} />`;
}
