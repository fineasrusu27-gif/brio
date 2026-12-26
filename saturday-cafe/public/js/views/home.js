import { html, useState, useEffect, today, Icon, asis } from '../lib.js';
import { Head, AiPill } from '../ui.js';
import { factOf } from '../facts.js';
import { Month, openDay } from '../days.js';
import { Ways } from './brew.js';
import { Stamps } from './stamps.js';
import { PlayCard } from './play.js';
import { state, prefs } from '../store.js';
export const myName = () => asis((prefs().name || state.user?.name || '').trim());
export function Home() {
  const [, again] = useState(0); // al volver otro día, cambia la curiosidad
  useEffect(() => { const f = () => document.visibilityState === 'visible' && again(n => n + 1); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const f = factOf(), who = asis(myName().split(/\s+/)[0]);
  return html`<p class="banner" lang="en">see you on saturday?</p><${Head} noBack><${AiPill} /><//>
    <section class="hola"><h1>${who ? `Hola, ${who}, ¿qué te preparas hoy?` : 'Hola, ¿qué te preparas hoy?'}</h1><${Ways} /></section>
    <section class="fact" aria-label="Curiosidad del día"><small>Curiosidad del día</small><h2>${f.big}</h2><p>${f.text}</p><a href=${f.url} target="_blank" rel="noopener">${f.by}</a></section>
    <section class="log"><div class="sech"><h2>¿Te has tomado un café?</h2></div><button class="btn" onClick=${() => openDay(today())}><${Icon} n="plus" s=${20} />Apuntar un café</button><${Month} /></section>
    <${Stamps} /><${PlayCard} />`;
}
