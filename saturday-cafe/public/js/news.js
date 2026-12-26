// Novedades: un aviso pequeño al entrar, una vez por versión
import { html, useState, useEffect, sheet, Icon } from './lib.js';
import { state, prefs, setPrefs, ls } from './store.js';
const V = '2026-12-28a', NEWS = [
  ['Avisos en Inicio', 'Solicitudes, me gusta, comentarios y tus cafés.'],
  ['Marcos y códigos', 'Cada código abre marcos y fondos distintos. En tu perfil.'],
  ['Busca amigos desde el feed', 'Escribe un nombre y añádelo ahí mismo.'],
  ['Un feed más pequeño', 'Todo lo que puedes añadir está en un solo botón.'],
  ['Tu receta en una imagen', 'Con Premium, para mandarla por WhatsApp.'],
  ['Amigos de ejemplo', 'Para ver el feed con vida. En tu perfil, Cuenta.'],
];
const seen = () => prefs().news === V || ls.get('sc.news') === V, mark = () => { ls.set('sc.news', V); if (prefs().news !== V) setPrefs({ news: V }); };
export const openNews = () => sheet('Novedades', () => html`<ul class="news">${NEWS.map(([t, x]) => html`<li><b>${t}</b><span>${x}</span></li>`)}</ul>`);
export function NewsPill() {
  const [on, set] = useState(false), hide = () => { set(false); mark(); };
  useEffect(() => { if (seen()) return; const wait = setInterval(() => { if (!document.querySelector('.intro,.pop')) { clearInterval(wait); set(true); } }, 900); return () => clearInterval(wait); }, []);
  useEffect(() => { if (!on) return; const t = setTimeout(hide, 9000); return () => clearTimeout(t); }, [on]);
  return on && html`<div class="newsp" role="status"><button onClick=${() => { hide(); openNews(); }}><i /><span><b>Novedades</b><small>Mira qué hay nuevo en la app</small></span></button><button class="ib" aria-label="Cerrar novedades" onClick=${hide}><${Icon} n="close" s=${18} /></button></div>`;
}
