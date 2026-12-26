// Novedades: un aviso pequeño al entrar, una vez por versión
import { html, useState, useEffect, sheet, Icon } from './lib.js';
import { state, prefs, setPrefs, ls } from './store.js';
const V = '2026-12-26e', NEWS = [
  ['Empezar', 'Una foto de la bolsa o cuatro datos, y te digo cómo hacerlo. Sin guardar el café.'],
  ['El muro, más vivo', 'Comentarios, la foto del día y un buscador de amigos mejor.'],
  ['Tu racha', 'Los días seguidos que llevas con café, al abrir la app.'],
  ['Invita y gana', 'Con 5 amigos, un año de IA. Con 10, para siempre.'],
  ['Tarjeta de sellos', 'Un sello por cada pop-up. Lo consigues con una foto del evento.'],
  ['Un juego cada día', 'Abajo del todo, en Inicio. Sin puntos.'],
  ['Tus cafés', 'Tu colección sigue igual. Ahora está en Profile.'],
];
const seen = () => prefs().news === V || ls.get('sc.news') === V, mark = () => { ls.set('sc.news', V); if (prefs().news !== V) setPrefs({ news: V }); };
export const openNews = () => sheet('Novedades', () => html`<ul class="news">${NEWS.map(([t, x]) => html`<li><b>${t}</b><span>${x}</span></li>`)}</ul>`);
export function NewsPill() {
  const [on, set] = useState(false), hide = () => { set(false); mark(); };
  useEffect(() => { if (seen()) return; const wait = setInterval(() => { if (!document.querySelector('.intro,.pop')) { clearInterval(wait); set(true); } }, 900); return () => clearInterval(wait); }, []);
  useEffect(() => { if (!on) return; const t = setTimeout(hide, 9000); return () => clearTimeout(t); }, [on]);
  return on && html`<div class="newsp" role="status"><button onClick=${() => { hide(); openNews(); }}><i /><span><b>Novedades</b><small>Mira qué hay nuevo en la app</small></span></button><button class="ib" aria-label="Cerrar novedades" onClick=${hide}><${Icon} n="close" s=${18} /></button></div>`;
}
