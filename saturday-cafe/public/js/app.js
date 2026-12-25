import { html, useState, useEffect, useRef, Icon, route, go, takeDir } from './lib.js';
import { render } from '../vendor/preact.js';
import { state, subscribe, backend, prefs } from './store.js';
import { introOn, rememberIntro } from './intro.js';
import { Overlay, Wordmark, Empty } from './ui.js';
import { Gate } from './views/auth.js';
import { Home } from './views/home.js';
import { Coffees, Coffee, CoffeeEdit } from './views/coffees.js';
import { Brew, Build, Recipes, Recipe, RecipeEdit } from './views/brew.js';
import { Timer } from './views/timer.js';
import { Cup, Optimize } from './views/cup.js';
import { Journal, Tasting, TastingEdit, Place, PlaceEdit } from './views/journal.js';
import { Explore } from './views/explore.js';
import { Ask } from './views/ask.js';
import { NewsPill } from './news.js';
import { Profile, Grinder, GrinderNew, Methods, Equipment, Favorites, Collections, Collection, Account } from './views/profile.js';
const V = { home: [Home, 'home'], ai: [Ask, 'home'], explore: [Explore, 'journal'], coffees: [Coffees, 'coffees'], coffee: [Coffee, 'coffees'], coffeeedit: [CoffeeEdit, 'coffees'], brew: [Brew, 'brew'], build: [Build, 'brew'], recipes: [Recipes, 'brew'], recipe: [Recipe, 'brew'], recipeedit: [RecipeEdit, 'brew'], timer: [Timer, null], cup: [Cup, 'journal'], optimize: [Optimize, 'journal'], journal: [Journal, 'journal'], tasting: [Tasting, 'journal'], tastingedit: [TastingEdit, 'journal'], place: [Place, 'journal'], placeedit: [PlaceEdit, 'journal'], profile: [Profile, 'profile'], grinder: [Grinder, 'profile'], grindernew: [GrinderNew, 'profile'], methods: [Methods, 'profile'], equipment: [Equipment, 'profile'], favorites: [Favorites, 'profile'], collections: [Collections, 'profile'], collection: [Collection, 'profile'], account: [Account, 'profile'] };
const NAV = [['home', 'Home', 'home'], ['coffees', 'My coffees', 'bean'], ['brew', 'Brew', 'brew'], ['journal', 'Journal', 'journal'], ['profile', 'Profile', 'user']];
const tap = { el: null, at: 0 }; document.addEventListener('click', e => { tap.el = e.target.closest?.('[data-from]'); tap.at = performance.now(); }, true);
function App() {
  const [, r] = useState(0), [rt, setR] = useState(route);
  useEffect(() => { const off = subscribe(() => r(n => n + 1)); r(n => n + 1); return off; }, []); // repinta por si el aviso llegó antes de suscribirse
  const now = useRef(rt); // la página nueva entra por el lado hacia el que se va
  useEffect(() => { const root = document.documentElement, h = () => {
    const n = route(), p = now.current, d = takeDir() || 'fade', same = p.v === 'journal' && n.v === 'journal', apply = () => { now.current = n; setR(n); if (!same) scrollTo(0, 0); }; if (p.v === n.v && p.id === n.id) return apply();
    root.dataset.nav = d; if (same || !document.startViewTransition || document.visibilityState !== 'visible' || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    // lo que se ha tocado se transforma en la pieza principal de la página nueva
    const from = d === 'fwd' && performance.now() - tap.at < 900 && tap.el?.isConnected ? tap.el : null, mark = (e, v) => { if (e) e.style.viewTransitionName = v; }; mark(from, 'morph'); let to;
    const t = document.startViewTransition(() => { mark(from, ''); apply(); return new Promise(ok => setTimeout(() => { if (from) mark(to = document.querySelector('[data-to]'), 'morph'); ok(); }, 0)); }); t.finished.finally(() => mark(to, '')).catch(() => {}); t.ready.catch(() => {}); t.updateCallbackDone.catch(() => {}); t.finished.catch(() => {});
  }; root.classList.toggle('vt', !!document.startViewTransition); addEventListener('hashchange', h); return () => removeEventListener('hashchange', h); }, []);
  if (!state.ready) return html`<div class="boot"><${Wordmark} /></div>`;
  if (!state.user) return html`${state.mode === 'claude' ? html`<div class="page"><${Wordmark} line /><${Empty} title="No se puede abrir tu biblioteca" text=${state.error} /></div>` : html`<${Gate} />`}<${Overlay} />`;
  const [View, tab] = V[rt.v] || V.home, key = rt.v === 'journal' ? 'journal' : rt.v + rt.id;
  const warn = state.error || { offline: 'Sin conexión. Los cambios se guardan aquí y se subirán después.', error: 'No se han podido guardar los últimos cambios. Se reintentará.' }[state.sync];
  if (!tab) return html`<${View} key=${key} id=${rt.id} /><${Overlay} />`;
  return html`<div class="shell"><nav class="nav" aria-label="Secciones" style=${`--at:${NAV.findIndex(x => x[0] === tab)}`}><i class="blob" aria-hidden="true" /><${Wordmark} />${NAV.map(([v, t, i]) => html`<button aria-current=${tab === v ? 'page' : null} onClick=${() => { const a = NAV.findIndex(x => x[0] === tab), b = NAV.findIndex(x => x[0] === v); go(v, '', false, b < a ? 'left' : 'right'); }}><${Icon} n=${i} /><span>${t}</span></button>`)}<p class="tag">Understand your coffee.<br />Perfect your brew.</p></nav><main>${warn && html`<p class="off" role="status">${warn}</p>`}<div class=${'page' + (rt.v === 'journal' ? ' wide' : '')} key=${key}><${View} id=${rt.id} /></div></main></div>${rt.v === 'home' && html`<${NewsPill} />`}<${Overlay} />`;
}
subscribe(() => { const p = prefs().intro; if (state.user && p !== undefined && p !== introOn()) rememberIntro(p); }); // la preferencia viaja con la cuenta
document.getElementById('app').replaceChildren(); render(html`<${App} />`, document.getElementById('app')); backend.start();
