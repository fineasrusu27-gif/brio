// Una vibración corta al tocar un botón. Se apaga en Ajustes
import { prefs } from './store.js';
/* El iPhone no deja vibrar a una web. Hasta iOS 26.4, tocar por código un interruptor escondido sí se nota; después, Apple lo quitó y no pasa nada */
let lab; const ios = () => {
  if (!lab) { lab = document.createElement('label'); lab.style.display = 'none'; lab.setAttribute('aria-hidden', 'true'); const x = document.createElement('input'); x.type = 'checkbox'; x.setAttribute('switch', ''); lab.append(x); lab.addEventListener('click', e => e.stopPropagation()); document.body.append(lab); }
  lab.click();
};
const old = 'switch' in HTMLInputElement.prototype; export const canTap = !!navigator.vibrate || old;
const HIT = 'button,a[href],summary,select,label,[role=button],[role=tab],[role=switch]';
/* Con el clic y no al apoyar el dedo: así no vibra al deslizar. Los lienzos de los juegos ya llevan la suya */
if (canTap) document.addEventListener('click', e => { if (!e.isTrusted || prefs().tap === false) return; const b = e.target.closest?.(HIT); if (!b || b.tagName === 'CANVAS' || b.ariaDisabled === 'true') return; try { navigator.vibrate ? navigator.vibrate(12) : ios(); } catch {} }, true);
