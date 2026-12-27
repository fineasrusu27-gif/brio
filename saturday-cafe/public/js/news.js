// Novedades: un aviso pequeño al entrar, una vez por versión
import { html, useState, useEffect, sheet, Icon } from './lib.js';
import { state, prefs, setPrefs, ls } from './store.js';
const V = '2026-12-31d', NEWS = [
  ['Fotos por días', 'Arriba, las de hoy. Abajo, las de cada día.'],
  ['Avisos con fecha', 'Se borran solos una hora después de verlos.'],
  ['Seguidores', 'Sigue a quien quieras. Si te sigue también, ya sois amigos.'],
  ['Medias estrellas', 'Desliza el dedo por las estrellas: 4,5 también vale.'],
  ['Cuéntaselo al Barista', 'Toca el micrófono y manda un audio.'],
  ['Pública o privada', 'Elige en tu perfil quién ve tu cuenta.'],
  ['Inicio más limpio', 'Las fotos, en grande. Las caras de arriba son las que te falta puntuar.'],
  ['Racha por entrar', 'Cada día que abres la app suma uno. La tienes en tu perfil.'],
  ['Reto de la semana', 'Cada lunes, otro dibujo. En Friends.'],
];
const seen = () => prefs().news === V || ls.get('sc.news') === V, mark = () => { ls.set('sc.news', V); if (prefs().news !== V) setPrefs({ news: V }); };
export const openNews = () => sheet('Novedades', () => html`<ul class="news">${NEWS.map(([t, x]) => html`<li><b>${t}</b><span>${x}</span></li>`)}</ul>`);
export function NewsPill() {
  const [on, set] = useState(false), hide = () => { set(false); mark(); };
  useEffect(() => { if (seen()) return; const wait = setInterval(() => { if (!document.querySelector('.intro,.pop')) { clearInterval(wait); set(true); } }, 900); return () => clearInterval(wait); }, []);
  useEffect(() => { if (!on) return; const t = setTimeout(hide, 9000); return () => clearTimeout(t); }, [on]);
  return on && html`<div class="newsp" role="status"><button onClick=${() => { hide(); openNews(); }}><i /><span><b>Novedades</b><small>Mira qué hay nuevo en la app</small></span></button><button class="ib" aria-label="Cerrar novedades" onClick=${hide}><${Icon} n="close" s=${18} /></button></div>`;
}
