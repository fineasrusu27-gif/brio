import { html, useState, useEffect, Icon, route, go } from './lib.js';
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
import { Profile, Grinder, GrinderNew, Methods, Equipment, Favorites, Collections, Collection, Account } from './views/profile.js';
const V = { home: [Home, 'home'], coffees: [Coffees, 'coffees'], coffee: [Coffee, 'coffees'], coffeeedit: [CoffeeEdit, 'coffees'], brew: [Brew, 'brew'], build: [Build, 'brew'], recipes: [Recipes, 'brew'], recipe: [Recipe, 'brew'], recipeedit: [RecipeEdit, 'brew'], timer: [Timer, null], cup: [Cup, 'journal'], optimize: [Optimize, 'journal'], journal: [Journal, 'journal'], tasting: [Tasting, 'journal'], tastingedit: [TastingEdit, 'journal'], place: [Place, 'journal'], placeedit: [PlaceEdit, 'journal'], profile: [Profile, 'profile'], grinder: [Grinder, 'profile'], grindernew: [GrinderNew, 'profile'], methods: [Methods, 'profile'], equipment: [Equipment, 'profile'], favorites: [Favorites, 'profile'], collections: [Collections, 'profile'], collection: [Collection, 'profile'], account: [Account, 'profile'] };
const NAV = [['home', 'Home', 'home'], ['coffees', 'My coffees', 'bean'], ['brew', 'Brew', 'brew'], ['journal', 'Journal', 'journal'], ['profile', 'Profile', 'user']];
function App() {
  const [, r] = useState(0), [rt, setR] = useState(route);
  useEffect(() => { const off = subscribe(() => r(n => n + 1)); r(n => n + 1); return off; }, []); // repinta por si el aviso llegó antes de suscribirse
  useEffect(() => { const h = () => { setR(p => { const n = route(); if (p.v !== n.v || p.v !== 'journal') scrollTo(0, 0); return n; }); }; addEventListener('hashchange', h); return () => removeEventListener('hashchange', h); }, []);
  if (!state.ready) return html`<div class="boot"><${Wordmark} /></div>`;
  if (!state.user) return html`${state.mode === 'claude' ? html`<div class="page"><${Wordmark} line /><${Empty} title="No se puede abrir tu biblioteca" text=${state.error} /></div>` : html`<${Gate} />`}<${Overlay} />`;
  const [View, tab] = V[rt.v] || V.home, key = rt.v === 'journal' ? 'journal' : rt.v + rt.id;
  const warn = state.error || { offline: 'Sin conexión. Los cambios se guardan aquí y se subirán después.', error: 'No se han podido guardar los últimos cambios. Se reintentará.' }[state.sync];
  if (!tab) return html`<${View} key=${key} id=${rt.id} /><${Overlay} />`;
  return html`<div class="shell"><nav class="nav" aria-label="Secciones"><${Wordmark} />${NAV.map(([v, t, i]) => html`<button aria-current=${tab === v ? 'page' : null} onClick=${() => go(v)}><${Icon} n=${i} /><span>${t}</span></button>`)}<p class="tag">Understand your coffee.<br />Perfect your brew.</p></nav><main>${warn && html`<p class="off" role="status">${warn}</p>`}<div class=${'page' + (rt.v === 'journal' ? ' wide' : '')} key=${key}><${View} id=${rt.id} /></div></main></div><${Overlay} />`;
}
subscribe(() => { const p = prefs().intro; if (state.user && p !== undefined && p !== introOn()) rememberIntro(p); }); // la preferencia viaja con la cuenta
document.getElementById('app').replaceChildren(); render(html`<${App} />`, document.getElementById('app')); backend.start();
