import { html, useState, useEffect, asis, tr } from '../lib.js';
import { Head, AiPill } from '../ui.js';
import { factOf } from '../facts.js';
import { Ways } from './brew.js';
import { Stamps } from './stamps.js';
import { PlayCard } from './play.js';
import { People } from './wall.js';
import { StartCard } from './start.js';
import { StreakPill } from '../streak.js';
import { state, prefs } from '../store.js';
export const myName = () => asis((prefs().name || state.user?.name || '').trim());
export function Home() {
  const [, again] = useState(0); // al volver otro día, cambia la curiosidad
  useEffect(() => { const f = () => document.visibilityState === 'visible' && again(n => n + 1); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const f = factOf(), who = asis(myName().split(/\s+/)[0]), hi = tr(who ? `Hola, ${who}, ¿qué te preparas hoy?` : 'Hola, ¿qué te preparas hoy?'), cut = hi.indexOf(', ', who ? hi.indexOf(who) + who.length : 0) + 2; // el saludo, más apagado que la pregunta
  return html`<p class="banner" lang="en">see you on saturday?</p><${Head} noBack><${People} /><${AiPill} /><//>
    <section class="hola"><h1><span>${asis(hi.slice(0, cut))}</span>${asis(hi.slice(cut))}</h1><${StreakPill} /><${StartCard} /><${Ways} /></section>
    <section class="fact" aria-label="Curiosidad del día"><small>Curiosidad del día</small><h2>${f.big}</h2><p>${f.text}</p><a href=${f.url} target="_blank" rel="noopener">${f.by}</a></section>
    <${Stamps} /><${PlayCard} />`;
}
