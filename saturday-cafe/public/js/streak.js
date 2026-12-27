// La racha: días seguidos entrando en la app. Sale en medio de la pantalla al abrirla, una vez al día
import { html, useState, useEffect, useRef, today, toDate, overlay } from './lib.js';
import { ls, prefs, state, list, get, save, subscribe } from './store.js';
import { byDay } from './days.js';
const K = 'sc.racha', shift = (d, n) => today(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
/* Cada día que se abre queda una ficha con su fecha: así cuenta igual en todos los dispositivos y no se pisa nada */
const visit = () => { if (!state.ready || !state.user || document.visibilityState !== 'visible') return; const date = today(), id = 'v' + date.replaceAll('-', ''); if (!get('visit', id)) save('visit', { id, date }); };
subscribe(visit); document.addEventListener('visibilitychange', visit); setInterval(visit, 6e4);
/* Hasta el 26 de diciembre de 2026 la racha eran los días con café: esos se respetan */
const OLD = '2026-12-27', opened = () => { const D = {}; for (const [d, x] of Object.entries(byDay())) if (d < OLD && x.n) D[d] = { n: 1 }; for (const v of list('visit')) D[v.date] = { n: 1 }; return D; };
export function streak(D = opened(), T = today()) {
  const has = d => D[d]?.n > 0, t = toDate(T), hoy = has(T); let n = 0; for (let i = hoy ? 0 : -1; has(shift(t, i)); i--) n++;
  let best = 0, run = 0, prev = ''; for (const d of Object.keys(D).filter(has).sort()) { run = prev && shift(toDate(prev), 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return { n, hoy, best, any: best > 0 };
}
let show = () => {}; export const openStreak = () => show();
export const StreakPill = () => { const { n } = streak(); return prefs().hStreak !== false && n > 0 && html`<button class="fire" onClick=${openStreak}><b>${n}</b>${n === 1 ? 'día de racha' : 'días de racha'}</button>`; };
export function StreakPop() {
  const [on, set] = useState(false), box = useRef(), close = () => { ls.set(K, today()); set(false); };
  useEffect(() => {
    show = () => set(true); let w;
    const look = () => { clearInterval(w); if (document.visibilityState !== 'visible' || ls.get(K) === today()) return; w = setInterval(() => { if (document.querySelector('.intro') || overlay.sheet) return; clearInterval(w); if (!ls.get('sc.gift') && prefs().hStreak !== false && streak().n > 1) set(true); }, 250); };
    look(); document.addEventListener('visibilitychange', look); return () => { clearInterval(w); document.removeEventListener('visibilitychange', look); };
  }, []);
  useEffect(() => { if (!on) return; const prev = document.activeElement, k = e => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { const f = [...box.current.querySelectorAll('button')], a = document.activeElement; if (e.shiftKey ? a === f[0] || a === box.current : a === f.at(-1)) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } } }; box.current.focus(); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); prev?.focus?.({ preventScroll: true }); }; }, [on]);
  if (!on) return null;
  const s = streak();
  return html`<div class="pop" onClick=${e => e.target === e.currentTarget && close()}><div class="popc" role="dialog" aria-modal="true" aria-label="Tu racha" tabindex="-1" ref=${box}>
    ${s.hoy && html`<svg class="okay" viewBox="0 0 64 64" role="img" aria-label="Hoy ya cuenta"><circle cx="32" cy="32" r="30" pathLength="1" /><path d="M20 33l8.500 8.500L45 24" pathLength="1" /></svg>`}
    <div class="popn" key=${s.n}><b>${s.n}</b><span>${s.n === 1 ? 'día seguido' : 'días seguidos'}</span></div>
    <div class="stack gap"><button class="btn soft" onClick=${close}>SEGUIR</button></div></div></div>`;
}
