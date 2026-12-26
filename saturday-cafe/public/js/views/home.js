import { html, useState, useEffect, asis, tr, go, plural, Icon } from '../lib.js';
import { Head } from '../ui.js';
import { myName } from '../face.js';
import { factOf } from '../facts.js';
import { Ways } from './brew.js';
import { PlayCard } from './play.js';
import { Bell, Notices } from '../notices.js';
import { StartCard } from './start.js';
import { StreakPill } from '../streak.js';
import { prefs, list } from '../store.js';
export function Home() {
  const [, again] = useState(0); // al volver otro día, cambia la curiosidad
  useEffect(() => { const f = () => document.visibilityState === 'visible' && again(n => n + 1); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const f = factOf(), P = prefs(), n = list('coffee').length, who = asis(myName().split(/\s+/)[0]), hi = tr(who ? `Hola, ${who}, ¿qué te preparas hoy?` : 'Hola, ¿qué te preparas hoy?'), cut = hi.indexOf(', ', who ? hi.indexOf(who) + who.length : 0) + 2; // el saludo, más apagado que la pregunta
  return html`<p class="banner" lang="en">see you on saturday?</p><${Head} noBack><${Bell} /><//>
    <section class="hola"><h1><span>${asis(hi.slice(0, cut))}</span>${asis(hi.slice(cut))}</h1><${StreakPill} /><${Notices} /><${StartCard} /><${Ways} /></section>
    <div class="slims">${P.hCoffees !== false && html`<button class="slim" onClick=${() => go('coffees')}><${Icon} n="bean" /><b>Mis cafés</b><small>${n ? plural(n, 'café') : 'Añadir'}</small><${Icon} n="next" s=${16} /></button>`}${P.hGame !== false && html`<${PlayCard} />`}</div>
    ${P.hFact !== false && html`<section class="fact" aria-label="Curiosidad del día"><small>Curiosidad del día</small><h2>${f.big}</h2><p>${f.text}</p><a href=${f.url} target="_blank" rel="noopener">${f.by}</a></section>`}`;
}
