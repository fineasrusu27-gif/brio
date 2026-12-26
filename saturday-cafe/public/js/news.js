// Novedades: un aviso pequeño al entrar, una vez por versión
import { html, useState, useEffect, sheet, Icon } from './lib.js';
import { state, prefs, setPrefs, ls } from './store.js';
const V = '2026-12-27a', NEWS = [
  ['Barista, en el centro', 'El botón blanco del menú. Está en todas partes.'],
  ['Tu perfil', 'Toca tu cara, arriba a la derecha. Pon tu foto, un fondo y tus favoritos.'],
  ['Un feed más simple', 'Cuadraditos por semanas. Toca uno para verlo y comentar.'],
  ['Tus recetas, por café', 'Primero el origen y el nombre. Debajo, cómo se hace.'],
  ['Apuntar una degustación', 'Ahora es lo primero del Journal.'],
  ['Mi mes en café', 'Una imagen con tu mes para compartir. En Journal, Preparaciones.'],
];
const seen = () => prefs().news === V || ls.get('sc.news') === V, mark = () => { ls.set('sc.news', V); if (prefs().news !== V) setPrefs({ news: V }); };
export const openNews = () => sheet('Novedades', () => html`<ul class="news">${NEWS.map(([t, x]) => html`<li><b>${t}</b><span>${x}</span></li>`)}</ul>`);
export function NewsPill() {
  const [on, set] = useState(false), hide = () => { set(false); mark(); };
  useEffect(() => { if (seen()) return; const wait = setInterval(() => { if (!document.querySelector('.intro,.pop')) { clearInterval(wait); set(true); } }, 900); return () => clearInterval(wait); }, []);
  useEffect(() => { if (!on) return; const t = setTimeout(hide, 9000); return () => clearTimeout(t); }, [on]);
  return on && html`<div class="newsp" role="status"><button onClick=${() => { hide(); openNews(); }}><i /><span><b>Novedades</b><small>Mira qué hay nuevo en la app</small></span></button><button class="ib" aria-label="Cerrar novedades" onClick=${hide}><${Icon} n="close" s=${18} /></button></div>`;
}
