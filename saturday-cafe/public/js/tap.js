// Una vibración al tocar, como en las apps. Se apaga en Ajustes
import { prefs, subscribe } from './store.js';
const canVib = !!navigator.vibrate, iphone = !canVib && 'switch' in HTMLInputElement.prototype; export const canTap = canVib || iphone;
const HIT = 'button,a[href],summary,select,label,[role=button],[role=tab],[role=switch]', on = () => prefs().tap !== false;
const sw = () => { const x = document.createElement('input'); x.type = 'checkbox'; x.setAttribute('switch', ''); x.setAttribute('aria-hidden', 'true'); x.tabIndex = -1; return x; };
/* El iPhone no deja vibrar a una web, pero sus interruptores sí vibran si los toca el dedo. Por eso cada pestaña y cada botón lleva uno encima, invisible.
   Las filas y las fotos no: ahí se apoya el dedo para deslizar. Los botones que envían un formulario tampoco, porque el interruptor se quedaría con el envío */
const REAL = '.nav button,.tabs button,.btn,.ib,.pillb,.seg button,.chips button,.sw,.slim,.txt,.meb';
function cover() {
  for (const b of document.querySelectorAll(REAL)) {
    const has = b.querySelector(':scope>.hap'), want = on() && b.tagName === 'BUTTON' && !(b.form && b.type === 'submit') && !b.closest('.bye'); if (!want) { has?.remove(); continue; } if (has) continue;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; const x = sw(); x.className = 'hap'; b.append(x);
  }
}
/* Para lo demás, hasta iOS 26.4 basta con tocar por código uno escondido */
let lab; const hidden = () => {
  if (!lab) { lab = document.createElement('label'); lab.style.display = 'none'; lab.setAttribute('aria-hidden', 'true'); lab.append(sw()); lab.addEventListener('click', e => e.stopPropagation()); document.body.append(lab); }
  lab.click();
};
/* Con el clic y no al apoyar el dedo: así no vibra al deslizar. Los lienzos de los juegos ya llevan la suya */
if (canTap) document.addEventListener('click', e => { if (!e.isTrusted || !on() || e.target.className === 'hap') return; const b = e.target.closest?.(HIT); if (!b || b.tagName === 'CANVAS') return; try { canVib ? navigator.vibrate(24) : hidden(); } catch {} }, true);
if (iphone) { let due; const soon = () => { due ||= requestAnimationFrame(() => { due = 0; cover(); }); }; new MutationObserver(soon).observe(document.body, { childList: true, subtree: true }); subscribe(soon); soon(); }
