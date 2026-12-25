// Al abrir: el logo arriba y «See you on Saturday?» en grande. Se salta con un toque o una tecla y se apaga en Perfil.
import { drawnLogo } from './logo.js';
const KEY = 'sc.intro', IN = 1900, OUT = 380, WAIT = 6000;
export const HELLO = ['See you', 'on', 'Saturday?'];
export const introOn = () => { try { return localStorage.getItem(KEY) !== 'false'; } catch { return true; } };
export const rememberIntro = on => { try { localStorage.setItem(KEY, on ? 'true' : 'false'); } catch {} };
let live = false;
export function playIntro() {
  if (live) return; live = true;
  const box = document.createElement('div'), text = document.createElement('p'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.className = 'intro hello' + (calm ? ' flat' : ''); box.setAttribute('aria-hidden', 'true'); text.className = 'huge'; HELLO.forEach(w => { const s = document.createElement('span'); s.textContent = w; text.append(s); }); box.append(drawnLogo(), text); document.body.append(box);
  const t0 = performance.now(); let out = 0, timer;
  const done = () => { clearInterval(timer); box.remove(); removeEventListener('keydown', leave); live = false; }, leave = () => { if (!out) { out = 1; box.classList.add('out'); setTimeout(done, OUT); } };
  box.addEventListener('pointerdown', leave); addEventListener('keydown', leave);
  timer = setInterval(() => { const t = performance.now() - t0; if ((t > (calm ? 1100 : IN) && !document.querySelector('#app .boot')) || t > WAIT) leave(); }, 60);
}
