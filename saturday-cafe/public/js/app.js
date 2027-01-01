import { html, asis, useState, useEffect, useLayoutEffect, useRef, Icon, today, route, go, takeDir, overlay, closeSheet, lang, applyLang } from './lib.js';
import { render } from '../vendor/preact.js';
import { state, subscribe, backend, prefs } from './store.js';
import { introOn, rememberIntro } from './intro.js';
import { Overlay, Wordmark, Empty, Safe } from './ui.js';
import { Gate } from './views/auth.js';
import { savedLang, pick } from './i18n.js';
import { Home } from './views/home.js';
import { Play } from './views/play.js';
import { Ranking } from './views/rank.js';
import { Coffees, Coffee, CoffeeEdit } from './views/coffees.js';
import { Brew, Build, Recipes, Recipe, RecipeEdit } from './views/brew.js';
import { Timer } from './views/timer.js';
import { Cup, Optimize } from './views/cup.js';
import { Journal, Tasting, TastingEdit, Place, PlaceEdit } from './views/journal.js';
import { Explore } from './views/explore.js';
import { Ask } from './views/ask.js';
import { NewsPill } from './news.js';
import { StreakPop } from './streak.js';
import { VoicePop } from './feedback.js';
import './tap.js';
import { Single, Friends, Person, Invite, Reports } from './views/wall.js';
import { LEMA } from './lema.js';
import { Codes } from './views/gifts.js';
import { People } from './views/people.js';
import { Gifts } from './views/panel.js';
import { Studio } from './views/studio.js';
import { Start } from './views/start.js';
import { social, news } from './social.js';
import { Sabado, SabPop } from './views/sabado.js';
import { Profile, Grinder, GrinderNew, Methods, Equipment, Favorites, Collections, Collection, Account } from './views/profile.js';
const V = { home: [Home, 'home'], sabado: [Sabado, 'home'], play: [Play, 'home'], ranking: [Ranking, 'friends'], ai: [Ask, 'ai'], explore: [Explore, 'journal'], start: [Start, 'recipes'], wall: [Home, 'home'], post: [Single, 'home'], friends: [Friends, 'friends'], person: [Person, 'friends'], invite: [Invite, 'friends'], reports: [Reports, 'profile'], gifts: [Gifts, 'profile'], people: [People, 'profile'], studio: [Studio, 'profile'], codes: [Codes, 'profile'], coffees: [Coffees, 'coffees'], coffee: [Coffee, 'coffees'], coffeeedit: [CoffeeEdit, 'coffees'], brew: [Brew, 'recipes'], build: [Build, 'recipes'], recipes: [Recipes, 'recipes'], recipe: [Recipe, 'recipes'], recipeedit: [RecipeEdit, 'recipes'], timer: [Timer, null], cup: [Cup, 'journal'], optimize: [Optimize, 'journal'], journal: [Journal, 'journal'], tasting: [Tasting, 'journal'], tastingedit: [TastingEdit, 'journal'], place: [Place, 'journal'], placeedit: [PlaceEdit, 'journal'], profile: [Profile, 'profile'], grinder: [Grinder, 'profile'], grindernew: [GrinderNew, 'profile'], methods: [Methods, 'profile'], equipment: [Equipment, 'profile'], favorites: [Favorites, 'profile'], collections: [Collections, 'profile'], collection: [Collection, 'profile'], account: [Account, 'profile'] };
const NAV = [['home', 'Home', 'home'], ['friends', 'Friends', 'people'], ['ai', 'Barista', 'spark'], ['recipes', 'Recipes', 'book'], ['journal', 'Journal', 'journal']];
/* Sin cuentas no hay amigos: ese sitio es para los cafés */
const menuOf = () => social() ? NAV : NAV.map(x => x[0] === 'friends' ? ['coffees', 'My coffees', 'bean'] : x), tabOf = t => social() ? t === 'coffees' ? 'recipes' : t : t === 'friends' ? 'home' : t;
const Y = new Map(); // por dónde iba cada página
let repaint = () => {};
/* Al tocar el lema, las letras salen disparadas hasta los bordes y vuelven, todo en medio segundo */
const stretch = e => {
  const el = e.currentTarget; if (el.getAnimations().length || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const r = document.createRange(); r.selectNodeContents(el); const ls = getComputedStyle(el).letterSpacing, far = Math.min(24, (el.clientWidth - r.getBoundingClientRect().width) / el.textContent.length + parseFloat(ls)) + 'px';
  el.animate([{ letterSpacing: ls, easing: 'cubic-bezier(.1,.9,.2,1)' }, { letterSpacing: far, offset: .45, easing: 'cubic-bezier(.6,0,.2,1)' }, { letterSpacing: ls }], 500);
};
function App() {
  const [, r] = useState(0); repaint = () => r(n => n + 1); const [rt, setR] = useState(route);
  useEffect(() => { const off = subscribe(() => r(n => n + 1)); r(n => n + 1); return off; }, []); // repinta por si el aviso llegó antes de suscribirse
  const now = useRef(rt), at = useRef(location.hash), to = useRef(0), spot = useRef(0), key = rt.v === 'journal' ? 'journal' : rt.v + rt.id;
  /* La página nueva entra por el lado hacia el que se va. Al volver atrás, cada una sigue por donde se dejó */
  useEffect(() => {
    const h = () => { const n = route(), p = now.current, asked = overlay.sheet, d = takeDir(); if (p.v === n.v && p.id === n.id) return; if (asked && d === 'back') closeSheet(); document.documentElement.dataset.nav = d; to.current = d === 'back' ? Y.get(location.hash) || 0 : 0; now.current = n; setR(n); }, keep = () => Y.set(at.current, scrollY);
    history.scrollRestoration = 'manual'; addEventListener('hashchange', h); addEventListener('scroll', keep, { passive: true }); const n = route(); if (n.v !== now.current.v || n.id !== now.current.id) h(); return () => { removeEventListener('hashchange', h); removeEventListener('scroll', keep); };
  }, []);
  useLayoutEffect(() => { if (at.current === location.hash) return; at.current = location.hash; if (!(rt.v === 'journal' && document.documentElement.dataset.nav === 'none')) scrollTo(0, to.current); }, [key, rt.id]);
  if (!state.ready) return html`<div class="boot"><${Wordmark} /></div>`;
  if (!state.user) return html`${state.mode === 'claude' ? html`<div class="page"><${Wordmark} line /><${Empty} title="No se puede abrir tu biblioteca" text=${state.error} /></div>` : html`<${Gate} />`}<${Overlay} />`;
  const [View, t0] = V[rt.v] || V.home, tab = t0 && tabOf(t0), M = menuOf(), i = M.findIndex(x => x[0] === tab), off = i < 0 || tab === 'ai'; if (!off) spot.current = i; // en el Barista la marca se apaga donde está
  const warn = state.error || { offline: 'Sin conexión. Los cambios se guardan aquí y se subirán después.', error: 'No se han podido guardar los últimos cambios. Se reintentará.' }[state.sync];
  if (!tab) return html`<${Safe} key=${key}><${View} id=${rt.id} /><//><${Overlay} />`;
  return html`<div class="shell"><nav class="nav" aria-label="Secciones" style=${`--at:${spot.current}`}><i class=${'blob' + (off ? ' off' : '')} aria-hidden="true"><em key=${spot.current} /></i><${Wordmark} onClick=${() => go('home', '', false, 'left')} />${M.map(([v, t, ic], k) => html`<button key=${v} class=${v === 'ai' ? 'mid' : ''} aria-current=${tab === v ? 'page' : null} onClick=${() => go(v, '', false, k < i ? 'left' : 'right')}>${v === 'ai' ? html`<em><${Icon} n=${ic} s=${25} /></em>` : html`<${Icon} n=${ic} />`}<span>${t}</span>${v === 'friends' && news() && html`<u role="img" aria-label="Hay novedades" />`}</button>`)}<p class="tag">${asis(LEMA[0])}<br />${asis(LEMA[1])}</p></nav><main>${warn && html`<p class="off" role="status">${warn}</p>`}<div class=${`page` + (rt.v === 'journal' ? ' wide' : '')} key=${key}><p class="banner" lang="en" onClick=${stretch}>see you on saturday?</p><${Safe}><${View} id=${rt.id} /><//></div></main></div>${rt.v === 'home' && html`<${NewsPill} />`}<${StreakPop} />${social() && html`<${SabPop} auto=${rt.v === 'home'} /><${VoicePop} auto=${rt.v === 'home'} />`}<${Overlay} />`;
}
subscribe(() => { const p = prefs().intro; if (state.user && p !== undefined && p !== introOn()) rememberIntro(p); }); // la preferencia viaja con la cuenta
/* Al volver a la app otro día, o si pasa la medianoche con ella abierta, todo se pinta con la fecha nueva */
let date = today(); const turn = () => { if (date !== today()) { date = today(); repaint(); } };
document.addEventListener('visibilitychange', turn); addEventListener('pageshow', turn); setInterval(turn, 3e4);
subscribe(() => { const l = prefs().lang; if (state.user && l && l !== lang && !pick.now) applyLang(l).then(repaint, () => {}); });
if (savedLang() !== 'es') await applyLang(savedLang()).catch(() => {});
document.getElementById('app').replaceChildren(); render(html`<${App} />`, document.getElementById('app')); backend.start();
