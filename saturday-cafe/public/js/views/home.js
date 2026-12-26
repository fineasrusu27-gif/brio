import { html, useState, useEffect, useRef, today, Icon } from '../lib.js';
import { Head, AiPill } from '../ui.js';
import { factOf } from '../facts.js';
import { Month, openDay } from '../days.js';
import { begin, Ways } from './brew.js';
import { method } from '../shared.js';
import { prefs } from '../store.js';
/* Sirve tu taza: mientras se mantiene pulsada se llena, y al soltar abre la receta de ese tamaño */
const SIZES = ['Espresso', '1 taza', '2 tazas', '3 tazas'], STEP = 900;
function Pour() {
  const [on, setOn] = useState(false), [n, setN] = useState(-1), [tip, setTip] = useState(false), fill = useRef(), raf = useRef(0), t0 = useRef(0), now = useRef(-1);
  const stop = () => { cancelAnimationFrame(raf.current); t0.current = 0; now.current = -1; setOn(false); setN(-1); if (fill.current) fill.current.style.transform = ''; };
  useEffect(() => stop, []);
  const tick = () => { const t = performance.now() - t0.current, i = Math.min(3, Math.floor(t / STEP)); fill.current.style.transform = `translateY(${100 - Math.min(100, t / STEP * 25)}%)`; if (i !== now.current) { now.current = i; setN(i); navigator.vibrate?.(8); } raf.current = requestAnimationFrame(tick); };
  const start = () => { if (t0.current) return; t0.current = performance.now(); setOn(true); setTip(false); tick(); };
  const end = () => { if (!t0.current) return; const t = performance.now() - t0.current, i = now.current; stop(); if (t < 220) return setTip(true); if (!i) return begin({ type: 'espresso' }); const id = prefs().kit?.[0] || (prefs().method !== 'espresso' && prefs().method) || 'origami'; begin({ type: 'filter', method: id, dose: Math.min(80, method(id).dose * i) }); };
  return html`<div class="serve"><button class=${'pourc' + (on ? ' on' : '')} aria-label="Mantén pulsado para servir tu taza" onPointerDown=${e => { e.currentTarget.setPointerCapture(e.pointerId); start(); }} onPointerUp=${end} onPointerCancel=${stop} onContextMenu=${e => e.preventDefault()} onKeyDown=${e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) start(); } }} onKeyUp=${e => (e.key === ' ' || e.key === 'Enter') && end()} onBlur=${stop}><i ref=${fill} /><b>${on ? SIZES[Math.max(0, n)] : 'Sirve'}</b></button><small aria-live="polite">${on ? 'Suelta cuando quieras' : tip ? 'Déjalo pulsado un poco más' : 'Mantén pulsado y llena tu taza'}</small></div>`;
}
export function Home() {
  const [, again] = useState(0); // al volver otro día, cambia la curiosidad
  useEffect(() => { const f = () => document.visibilityState === 'visible' && again(n => n + 1); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  const f = factOf();
  return html`<p class="banner" lang="en">See you on Saturday</p><${Head} noBack><${AiPill} /><//>
    <section class="hola"><h1>Hola, ¿qué te preparas hoy?</h1><${Ways} /><${Pour} /></section>
    <section class="fact" aria-label="Curiosidad del día"><small>Curiosidad del día</small><h2>${f.big}</h2><p>${f.text}</p><a href=${f.url} target="_blank" rel="noopener">${f.by}</a></section>
    <section class="log"><div class="sech"><h2>¿Te has tomado un café?</h2></div><button class="btn" onClick=${() => openDay(today())}><${Icon} n="plus" s=${20} />Apuntar un café</button><${Month} /></section>`;
}
