// Novedades: un aviso pequeño al entrar, una vez por versión
import { html, useState, useEffect, sheet, Icon } from './lib.js';
import { state, prefs, setPrefs, ls } from './store.js';
const V = '2026-12-26b', NEWS = [
  ['Sirve tu taza', 'En Inicio, mantén pulsado el círculo. Cuanto más lo llenas, más café: al soltar se abre la receta.'],
  ['Inicio más simple', 'Espresso, Filtro y Recetas, la curiosidad del día y tu calendario de cafés.'],
  ['Consejos cortos', 'Un solo cambio, en una frase. Primero la molienda o el tiempo; la temperatura, al final.'],
  ['Tu equipo', 'En Perfil, elige tu molino y tu máquina de espresso, y tu molino y tus cafeteras de filtro.'],
  ['Presión y preinfusión', 'Apágalas si tu máquina no las tiene. La app lo recuerda.'],
];
const seen = () => prefs().news === V || ls.get('sc.news') === V, mark = () => { ls.set('sc.news', V); if (prefs().news !== V) setPrefs({ news: V }); };
export const openNews = () => sheet('Novedades', () => html`<ul class="news">${NEWS.map(([t, x]) => html`<li><b>${t}</b><span>${x}</span></li>`)}</ul>`);
export function NewsPill() {
  const [on, set] = useState(false), hide = () => { set(false); mark(); };
  useEffect(() => { if (seen()) return; const wait = setInterval(() => { if (!document.querySelector('.intro')) { clearInterval(wait); set(true); } }, 900); return () => clearInterval(wait); }, []);
  useEffect(() => { if (!on) return; const t = setTimeout(hide, 9000); return () => clearTimeout(t); }, [on]);
  return on && html`<div class="newsp" role="status"><button onClick=${() => { hide(); openNews(); }}><i /><span><b>Novedades</b><small>Mira qué hay nuevo en la app</small></span></button><button class="ib" aria-label="Cerrar novedades" onClick=${hide}><${Icon} n="close" s=${18} /></button></div>`;
}
