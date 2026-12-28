// Novedades: un aviso pequeño al entrar, solo con lo que esta persona aún no ha visto
import { html, useState, useEffect, sheet, Icon } from './lib.js';
import { prefs, setPrefs, ls } from './store.js';
/* Lo último, arriba. Cada una lleva su versión, y cada vez que se actualiza la app sube. Las de hace tiempo se quitan */
const NEWS = [
  ['2026-12-31g', 'Ranking', 'Un intento al día en cada juego. Todos suman puntos.'],
  ['2026-12-31f', '8 juegos nuevos', 'Elige el que quieras en Juego diario.'],
  ['2026-12-31e', '¿En otra casa?', 'Haz una foto de su máquina y la receta se adapta.'],
  ['2026-12-31d', 'Fotos por días', 'Arriba, las de hoy. Abajo, las de cada día.'],
  ['2026-12-31c', 'Avisos con fecha', 'Se borran solos una hora después de verlos.'],
  ['2026-12-31b', 'Seguidores', 'Sigue a quien quieras. Si te sigue también, ya sois amigos.'],
], V = NEWS[0][0];
const last = () => [prefs().news || '', ls.get('sc.news') || ''].sort()[1], mark = () => { ls.set('sc.news', V); if (prefs().news !== V) setPrefs({ news: V }); };
const show = L => sheet('Novedades', () => html`<ul class="news">${L.map(([, t, x]) => html`<li key=${t}><b>${t}</b><span>${x}</span></li>`)}</ul>`);
export const openNews = () => show(NEWS.filter(n => n[0] === V)); // desde el perfil, las de la última actualización
export function NewsPill() {
  const [on, set] = useState(null), hide = () => { set(null); mark(); };
  /* En una cuenta recién creada no hay nada «nuevo»: se da por visto */
  useEffect(() => { if (last() >= V) return; const wait = setInterval(() => { if (document.querySelector('.intro,.pop')) return; clearInterval(wait); const l = last(); if (!l) mark(); else if (l < V) set(NEWS.filter(n => n[0] > l)); }, 900); return () => clearInterval(wait); }, []);
  useEffect(() => { if (!on) return; const t = setTimeout(hide, 9000); return () => clearTimeout(t); }, [on]);
  return on && html`<div class="newsp" role="status"><button onClick=${() => { hide(); show(on); }}><i /><span><b>Novedades</b><small>Mira qué hay nuevo en la app</small></span></button><button class="ib" aria-label="Cerrar novedades" onClick=${hide}><${Icon} n="close" s=${18} /></button></div>`;
}
