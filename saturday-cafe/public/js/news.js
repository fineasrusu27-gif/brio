// Novedades: un aviso pequeño al entrar, una vez por versión
import { html, useState, useEffect, sheet, Icon } from './lib.js';
import { state, prefs, setPrefs, ls } from './store.js';
const V = '2026-12-25b', NEWS = [
  ['Una taza que se mueve', 'Pasa el dedo por el café del inicio para removerlo. Cada toque es una gota.'],
  ['Borra recetas', 'En Mis recetas, toca Elegir, marca las que sobren y elimínalas de una vez.'],
  ['Nuevo inicio', 'Toca Espresso o Filtro y a preparar. Abajo te preguntamos si ya te has tomado tu café.'],
  ['Tu mes en cafés', 'Un calendario pequeño con los días que has tomado café. Toca un día para apuntarlo.'],
  ['El anillo', 'Gira el ratio, la temperatura, el tiempo o la presión con el dedo. Adiós a la intensidad.'],
  ['Mancha de sabor', 'Al valorar una taza, arrastra el punto hacia ácido, amargo, aguado o intenso.'],
  ['Cafeterías de viaje', 'Elige una ciudad, busca sus cafeterías y apunta lo que bebiste tocando opciones.'],
  ['Más molinos Mahlkönig', 'Los de casa, X54, X64 SD, E64 WS y Vario Home, y los de cafetería.'],
  ['Barista IA', 'Un botón para preguntarle lo que quieras sobre tus cafés.'],
];
const seen = () => prefs().news === V || ls.get('sc.news') === V, mark = () => { ls.set('sc.news', V); if (prefs().news !== V) setPrefs({ news: V }); };
export const openNews = () => sheet('Novedades', () => html`<ul class="news">${NEWS.map(([t, x]) => html`<li><b>${t}</b><span>${x}</span></li>`)}</ul>`);
export function NewsPill() {
  const [on, set] = useState(false), hide = () => { set(false); mark(); };
  useEffect(() => { if (seen()) return; const wait = setInterval(() => { if (!document.querySelector('.intro')) { clearInterval(wait); set(true); } }, 900); return () => clearInterval(wait); }, []);
  useEffect(() => { if (!on) return; const t = setTimeout(hide, 9000); return () => clearTimeout(t); }, [on]);
  return on && html`<div class="newsp" role="status"><button onClick=${() => { hide(); openNews(); }}><i /><span><b>Novedades</b><small>Mira qué hay nuevo en la app</small></span></button><button class="ib" aria-label="Cerrar novedades" onClick=${hide}><${Icon} n="close" s=${18} /></button></div>`;
}
