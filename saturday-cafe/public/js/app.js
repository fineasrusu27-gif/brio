import { html, useState, useEffect, useRef, Icon, route, go, takeDir, lang, applyLang } from './lib.js';
import { render } from '../vendor/preact.js';
import { state, subscribe, backend, prefs } from './store.js';
import { introOn, rememberIntro } from './intro.js';
import { Overlay, Wordmark, Empty } from './ui.js';
import { Gate } from './views/auth.js';
import { savedLang } from './i18n.js';
import { Home } from './views/home.js';
import { Play } from './views/play.js';
import { Coffees, Coffee, CoffeeEdit } from './views/coffees.js';
import { Brew, Build, Recipes, Recipe, RecipeEdit } from './views/brew.js';
import { Timer } from './views/timer.js';
import { Cup, Optimize } from './views/cup.js';
import { Journal, Tasting, TastingEdit, Place, PlaceEdit } from './views/journal.js';
import { Explore } from './views/explore.js';
import { Ask } from './views/ask.js';
import { NewsPill } from './news.js';
import { StreakPop } from './streak.js';
import { Wall, Single, Friends, Person, Invite, Reports } from './views/wall.js';
import { Start } from './views/start.js';
import { social, news } from './social.js';
import { Profile, Grinder, GrinderNew, Methods, Equipment, Favorites, Collections, Collection, Account } from './views/profile.js';
const V = { home: [Home, 'home'], play: [Play, 'home'], ai: [Ask, 'home'], explore: [Explore, 'journal'], start: [Start, 'brew'], wall: [Wall, 'wall'], post: [Single, 'wall'], friends: [Friends, 'wall'], person: [Person, 'wall'], invite: [Invite, 'wall'], reports: [Reports, 'profile'], coffees: [Coffees, 'coffees'], coffee: [Coffee, 'coffees'], coffeeedit: [CoffeeEdit, 'coffees'], brew: [Brew, 'brew'], build: [Build, 'brew'], recipes: [Recipes, 'recipes'], recipe: [Recipe, 'recipes'], recipeedit: [RecipeEdit, 'recipes'], timer: [Timer, null], cup: [Cup, 'journal'], optimize: [Optimize, 'journal'], journal: [Journal, 'journal'], tasting: [Tasting, 'journal'], tastingedit: [TastingEdit, 'journal'], place: [Place, 'journal'], placeedit: [PlaceEdit, 'journal'], profile: [Profile, 'profile'], grinder: [Grinder, 'profile'], grindernew: [GrinderNew, 'profile'], methods: [Methods, 'profile'], equipment: [Equipment, 'profile'], favorites: [Favorites, 'profile'], collections: [Collections, 'profile'], collection: [Collection, 'profile'], account: [Account, 'profile'] };
const NAV = [['home', 'Home', 'home'], ['coffees', 'My coffees', 'bean'], ['brew', 'Brew', 'brew'], ['recipes', 'Recipes', 'book'], ['journal', 'Journal', 'journal'], ['profile', 'Profile', 'user']];
/* Con cuentas, el muro ocupa el sitio de los cafés, que pasan a Profile */
const menuOf = () => social() ? NAV.map(x => x[0] === 'coffees' ? ['wall', 'Feed', 'people'] : x) : NAV, tabOf = t => social() ? t === 'coffees' ? 'profile' : t : t === 'wall' ? 'home' : t;
let repaint = () => {};
function App() {
  const [, r] = useState(0); repaint = () => r(n => n + 1); const [rt, setR] = useState(route);
  useEffect(() => { const off = subscribe(() => r(n => n + 1)); r(n => n + 1); return off; }, []); // repinta por si el aviso llegó antes de suscribirse
  const now = useRef(rt); // la página nueva entra por el lado hacia el que se va
  useEffect(() => { const root = document.documentElement, h = () => {
    const n = route(), p = now.current, d = takeDir() || 'fade', same = p.v === 'journal' && n.v === 'journal', apply = () => { now.current = n; setR(n); if (!same) scrollTo(0, 0); }; if (p.v === n.v && p.id === n.id) return apply();
    root.dataset.nav = d; if (same || !document.startViewTransition || document.visibilityState !== 'visible' || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const t = document.startViewTransition(() => { apply(); return new Promise(ok => setTimeout(ok, 0)); }); t.ready.catch(() => {}); t.updateCallbackDone.catch(() => {}); t.finished.catch(() => {});
  }; root.classList.toggle('vt', !!document.startViewTransition); addEventListener('hashchange', h); return () => removeEventListener('hashchange', h); }, []);
  if (!state.ready) return html`<div class="boot"><${Wordmark} /></div>`;
  if (!state.user) return html`${state.mode === 'claude' ? html`<div class="page"><${Wordmark} line /><${Empty} title="No se puede abrir tu biblioteca" text=${state.error} /></div>` : html`<${Gate} />`}<${Overlay} />`;
  const [View, t0] = V[rt.v] || V.home, tab = t0 && tabOf(t0), M = menuOf(), key = rt.v === 'journal' ? 'journal' : rt.v + rt.id;
  const warn = state.error || { offline: 'Sin conexión. Los cambios se guardan aquí y se subirán después.', error: 'No se han podido guardar los últimos cambios. Se reintentará.' }[state.sync];
  if (!tab) return html`<${View} key=${key} id=${rt.id} /><${Overlay} />`;
  return html`<div class="shell"><nav class="nav" aria-label="Secciones" style=${`--at:${M.findIndex(x => x[0] === tab)}`}><i class="blob" aria-hidden="true"><em key=${tab} /></i><${Wordmark} />${M.map(([v, t, i]) => html`<button aria-current=${tab === v ? 'page' : null} onClick=${() => { const a = M.findIndex(x => x[0] === tab), b = M.findIndex(x => x[0] === v); go(v, '', false, b < a ? 'left' : 'right'); }}><${Icon} n=${i} /><span>${t}</span>${v === 'wall' && news() && html`<u role="img" aria-label="Hay novedades" />`}</button>`)}<p class="tag">Understand your coffee.<br />Perfect your brew.</p></nav><main>${warn && html`<p class="off" role="status">${warn}</p>`}<div class=${`page` + (rt.v === 'journal' ? ' wide' : '')} key=${key}><${View} id=${rt.id} /></div></main></div>${rt.v === 'home' && html`<${NewsPill} />`}<${StreakPop} /><${Overlay} />`;
}
subscribe(() => { const p = prefs().intro; if (state.user && p !== undefined && p !== introOn()) rememberIntro(p); }); // la preferencia viaja con la cuenta
subscribe(() => { const l = prefs().lang; if (state.user && l && l !== lang) applyLang(l).then(repaint, () => {}); });
if (savedLang() === 'en') await applyLang('en').catch(() => {});
document.getElementById('app').replaceChildren(); render(html`<${App} />`, document.getElementById('app')); backend.start();
