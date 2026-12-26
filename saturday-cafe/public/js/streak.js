// La racha: días seguidos con café. Sale en medio de la pantalla al abrir la app, una vez al día
import { html, useState, useEffect, useRef, today, toDate, overlay } from './lib.js';
import { ls, prefs } from './store.js';
import { byDay, addCup } from './days.js';
const K = 'sc.racha', shift = (d, n) => today(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
export function streak(D = byDay(), T = today()) {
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
    const look = () => { clearInterval(w); if (document.visibilityState !== 'visible' || ls.get(K) === today()) return; w = setInterval(() => { if (document.querySelector('.intro') || overlay.sheet) return; clearInterval(w); if (streak().any) set(true); }, 250); };
    look(); document.addEventListener('visibilitychange', look); return () => { clearInterval(w); document.removeEventListener('visibilitychange', look); };
  }, []);
  useEffect(() => { if (!on) return; const prev = document.activeElement, k = e => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { const f = [...box.current.querySelectorAll('button')], a = document.activeElement; if (e.shiftKey ? a === f[0] || a === box.current : a === f.at(-1)) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } } }; box.current.focus(); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); prev?.focus?.({ preventScroll: true }); }; }, [on]);
  if (!on) return null;
  const s = streak();
  return html`<div class="pop" onClick=${e => e.target === e.currentTarget && close()}><div class="popc" role="dialog" aria-modal="true" aria-label="Tu racha" tabindex="-1" ref=${box}>
    ${s.hoy && html`<svg class="okay" viewBox="0 0 64 64" role="img" aria-label="Hoy ya cuenta"><circle cx="32" cy="32" r="30" pathLength="1" /><path d="M20 33l8.500 8.500L45 24" pathLength="1" /></svg>`}
    <div class="popn" key=${s.n}><b>${s.n}</b><span>${s.n === 1 ? 'día seguido' : 'días seguidos'}</span></div>
    <div class="stack gap">${s.hoy ? html`<button class="btn soft" onClick=${close}>SEGUIR</button>` : html`<button class="btn soft" onClick=${() => addCup(today(), 'Café', '')}>APUNTAR EL DE HOY</button><button class="txt center" onClick=${close}>Todavía no</button>`}</div></div></div>`;
}
