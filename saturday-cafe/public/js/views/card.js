// La tarjeta de cada persona: foto, fondo y hasta tres cosas destacadas
import { html, useState, sheet, closeSheet, toast, asis, dec, join, go, shrink, Icon, mmss } from '../lib.js';
import { api, backend, photoUrl, prefs, setPrefs, get, list, grinders, ratingOf } from '../store.js';
import { Art, Stain, Row, Facts, Stars, choose } from '../ui.js';
import { circle, refresh, social } from '../social.js';
import { Face, mine } from '../face.js';
import { menu, method, coffeeTitle, coffeeLine, recipeName, recipeSub } from '../shared.js';
import { CoverTile, openCode } from './gifts.js';
import { Rosetta } from '../frames.js';
import { THEMES, themeOf } from '../themes.js';
import { premium, openPremium } from '../premium.js';
import { pack, full, nameOf, editMe, stale } from './wall.js';
export const COVERS = [['', 'Liso'], ['mist', 'Niebla'], ['rings', 'Anillos'], ['dots', 'Puntos'], ['lines', 'Líneas'], ['light', 'Claro']];
export const Cover = ({ k, seed }) => html`<div class=${'cov ' + (k || 'none')} aria-hidden="true">${(k === 'rings' || k === 'marble') && html`<${Stain} seed=${'cov' + seed} />`}${k === 'latte' && html`<${Rosetta} />`}</div>`;
/* Lo mío vive en las preferencias; con cuentas, además, se sube una copia para que la vean los demás */
export const myCard = () => { const c = prefs().card || {}, k = get('coffee', c.coffeeId), r = get('recipe', c.recipeId); return { ...mine(), handle: circle.me?.handle, bio: circle.me?.bio, cover: c.cover || '', art: c.art || '', coffee: k && { ...k, rating: ratingOf('coffeeId', k.id) }, recipe: r && pack(r), more: { art2: c.art2, place: get('place', c.placeId), gear: c.gear } }; };
export async function wear(p) {
  const was = prefs().card || {};
  if (social()) { const { coffeeId, recipeId, art2, placeId, gear, ...d } = p, pl = get('place', placeId), more = { ...('art2' in p && { art2 }), ...('placeId' in p && { place: pl && { name: pl.name, city: pl.city } }), ...('gear' in p && { gear }) }, k = get('coffee', coffeeId), r = get('recipe', recipeId); await api('card', { ...d, ...(Object.keys(more).length && { more }), ...('coffeeId' in p && { coffee: k && { name: k.name, roaster: k.roaster, country: k.country, process: k.process, notes: k.notes, rating: ratingOf('coffeeId', k.id) ?? undefined } }), ...('recipeId' in p && { recipe: r && pack(r) }) }); }
  setPrefs({ card: { ...was, ...p } }); for (const k of ['face', 'art', 'art2']) if (k in p && was[k] && was[k] !== p[k]) backend.dropPhoto(was[k]); if (social()) { refresh().catch(() => {}); stale(); }
}
const safe = async (p, t) => { try { await wear(p); if (t) toast(t); } catch (e) { toast(e.code === 'red' ? 'No hay conexión.' : 'No ha salido bien. Vuelve a intentarlo.'); } };
/* Un hueco que abre las fotos del móvil */
export function PhotoIn({ id, cls = '', label, onPick, children, max }) {
  const [busy, set] = useState(false);
  const pick = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; set(true); try { await onPick(await backend.photo(await shrink(f, max))); } catch { toast('No se ha podido guardar la foto. Prueba con otra o revisa la conexión.'); } set(false); };
  return html`<label class=${cls + (busy ? ' busy' : '')}><input id=${id} class="over" type="file" accept="image/*" aria-label=${label} disabled=${busy} onChange=${pick} />${children}</label>`;
}
const pickCoffee = () => { const L = list('coffee').map(c => ({ ...c, r: ratingOf('coffeeId', c.id) })).sort((a, b) => (b.r || 0) - (a.r || 0)); if (!L.length) return toast('Aún no tienes cafés guardados', { label: 'Añadir', run: () => go('coffeeedit') }); choose('Mi mejor café', L.map(c => ({ id: c.id, title: coffeeTitle(c), sub: join(c.roaster, c.process), right: c.r ? html`<${Stars} v=${c.r} />` : null })), id => safe({ coffeeId: id })); };
const pickRecipe = () => { const seen = new Set(), L = list('recipe').map(r => ({ ...r, s: ratingOf('recipeId', r.id) })).sort((a, b) => (b.s || 0) - (a.s || 0) || b.createdAt - a.createdAt).filter(r => { const k = r.rootId || r.id; return !seen.has(k) && seen.add(k); }); if (!L.length) return toast('Aún no tienes recetas', { label: 'Crear', run: () => go('start') }); choose('Mi mejor receta', L.map(r => ({ id: r.id, title: recipeName(r), sub: recipeSub(r), right: r.s ? html`<${Stars} v=${r.s} />` : null })), id => safe({ recipeId: id })); };
const pickPlace = () => { const L = list('place').map(p => ({ ...p, r: p.rating })).sort((a, b) => (b.r || 0) - (a.r || 0)); if (!L.length) return toast('Aún no tienes cafeterías', { label: 'Buscar', run: () => go('explore') }); choose('Mi cafetería', L.map(p => ({ id: p.id, title: asis(p.name), sub: asis(join(p.city, p.country)) })), id => safe({ placeId: id })); };
const pickGear = () => { const P = prefs(), L = [...new Set([...(P.machines || []), ...grinders().map(g => `${g.brand} ${g.model}`)])]; if (!L.length) return toast('Aún no has añadido tu equipo', { label: 'Añadir', run: () => go('grindernew') }); choose('Mi equipo', L.map(t => ({ id: t, title: asis(t) })), gear => safe({ gear })); };
const seeCoffee = c => sheet(coffeeTitle(c), () => html`<${Facts} items=${[['Tostador', c.roaster && asis(c.roaster)], ['Proceso', c.process], ['Notas', c.notes?.join(', ')], ['Nota media', c.rating && `${dec(c.rating)} de 5`]]} />`);
const seeArt = id => sheet('Latte art', () => html`<img class="shot" src=${photoUrl(id)} alt="Latte art" />`);
function Pins({ p, own }) {
  const opt = (t, see, change, off) => own ? menu(t, [['Ver', see], ['Cambiar', change], ['Quitar', off]]) : see();
  const tile = (t, on, body, run) => html`<button class="cell" aria-label=${`${t}: ${on}`} onClick=${run}>${body}<small>${t}</small></button>`, none = (t, run) => own && html`<button class="cell add" onClick=${run}><${Icon} n="plus" /><small>${t}</small></button>`;
  const change = () => sheet('Latte art', () => html`<${PhotoIn} id="pin-a2" cls="snap" label="Elegir otra foto" onPick=${async id => { await wear({ art: id }); closeSheet(); }}><${Icon} n="camera" s=${30} /><span><b>Elegir otra foto</b></span><//>`), n = p.recipe && nameOf(p.recipe);
  const m = p.more || {}, any = m.art2 || m.place || m.gear, photo2 = () => sheet('Otra foto', () => html`<${PhotoIn} id="pin-b2" cls="snap" label="Elegir otra foto" onPick=${async id => { await wear({ art2: id }); closeSheet(); }}><${Icon} n="camera" s=${30} /><span><b>Elegir otra foto</b></span><//>`);
  if (!own && !p.art && !p.coffee && !p.recipe && !any) return null;
  return html`<div class="cells pins">${p.art ? html`<button class="cell pic" aria-label="Latte art" onClick=${() => opt('Latte art', () => seeArt(p.art), change, () => safe({ art: '' }))}><img src=${photoUrl(p.art)} alt="" /><small>Latte art</small></button>` : own && html`<${PhotoIn} id="pin-a" cls="cell add" label="Añadir mi latte art" onPick=${id => wear({ art: id })}><${Icon} n="camera" /><small>Mi latte art</small><//>`}
    ${p.coffee ? tile('Mejor café', coffeeTitle(p.coffee), html`<${Stain} seed=${p.coffee.name + (p.coffee.country || '')} /><b>${coffeeTitle(p.coffee)}</b>`, () => opt('Mejor café', () => seeCoffee(p.coffee), pickCoffee, () => safe({ coffeeId: '' }))) : none('Mi mejor café', pickCoffee)}
    ${p.recipe ? tile('Mejor receta', n[0], html`<${Art} m=${{ id: p.recipe.type === 'espresso' ? 'espresso' : p.recipe.method, kind: p.recipe.kind }} s=${64} /><b>${n[0]}</b>`, () => opt('Mejor receta', () => full({ recipe: p.recipe, by: p, mine: own }), pickRecipe, () => safe({ recipeId: '' }))) : none('Mi mejor receta', pickRecipe)}
    ${any || (own && premium()) ? html`${m.art2 ? html`<button class="cell pic" aria-label="Otra foto" onClick=${() => opt('Otra foto', () => seeArt(m.art2), photo2, () => safe({ art2: '' }))}><img src=${photoUrl(m.art2)} alt="" /></button>` : own && html`<${PhotoIn} id="pin-b" cls="cell add" label="Añadir otra foto" onPick=${id => wear({ art2: id })}><${Icon} n="camera" /><small>Otra foto</small><//>`}
    ${m.place ? tile('Cafetería', m.place.name, html`<${Icon} n="pin" s=${26} /><b>${asis(m.place.name)}</b>`, () => own ? menu('Cafetería', [['Cambiar', pickPlace], ['Quitar', () => safe({ placeId: '' })]]) : sheet(asis(m.place.name), () => html`<p class="dim">${asis(m.place.city || '')}</p>`)) : none('Mi cafetería', pickPlace)}
    ${m.gear ? tile('Equipo', m.gear, html`<${Icon} n="brew" s=${26} /><b>${asis(m.gear)}</b>`, () => own && menu('Equipo', [['Cambiar', pickGear], ['Quitar', () => safe({ gear: '' })]])) : none('Mi equipo', pickGear)}` : ''}</div>${own && !premium() && html`<button class="txt" onClick=${openPremium}>Más huecos con Premium</button>`}`;
}
/* Los premium solo salen si se han ganado con un código */
const style = () => sheet('Personalizar', () => {
  const [k, set] = useState(prefs().card?.cover || ''), has = circle.me?.items || [], B = [...THEMES.flatMap(t => t.covers).filter(x => has.includes(x[0])), ...COVERS];
  return html`${social() && html`<div class="rows" style="margin-bottom:20px"><${Row} title="Marcos y códigos" sub=${has.length ? 'Elige tu marco' : 'Se abren con un código'} lead=${html`<${Face} p=${mine()} />`} right=${html`<${Icon} n="next" s=${18} />`} onClick=${() => { closeSheet(); openCode(); }} /></div>`}<h3 class="covh">Fondo</h3><div class="covs">${B.map(([v, t]) => html`<${CoverTile} k=${v} t=${t} on=${v === k} onClick=${() => { set(v); safe({ cover: v }); }} />`)}</div><div class="stack gap"><button class="btn" onClick=${closeSheet}>LISTO</button></div>`;
});
const face = () => { const has = !!mine().face; sheet('Foto de perfil', () => html`<${PhotoIn} id="me-f2" cls="snap" max=${640} label="Elegir foto" onPick=${async id => { await wear({ face: id }); closeSheet(); }}><${Icon} n="camera" s=${30} /><span><b>Elegir foto</b><small>De tu galería o con la cámara</small></span><//>${has && html`<div class="stack gap"><button class="txt center" onClick=${() => { closeSheet(); safe({ face: '' }, 'Foto quitada'); }}>Quitar la foto</button></div>`}`); };
export function Card({ p, own, nums, children }) {
  const T = themeOf(p.frame);
  return html`${p.cover === 'ember' && html`<div class="aura" aria-hidden="true"><i /></div>`}<section class=${'pcard' + (p.cover === 'light' ? ' lit' : '')}><${Cover} k=${p.cover} seed=${p.pid || ''} />
    ${own ? html`<button class="facein" aria-label="Cambiar foto de perfil" onClick=${face}><${Face} p=${p} big /><i><${Icon} n="camera" s=${14} /></i></button><button class="ib sty" aria-label="Personalizar" onClick=${style}><${Icon} n="edit" s=${19} /></button>` : html`<${Face} p=${p} big />`}
    <div class="pinfo"><h1>${asis(p.name || '')}</h1>${T && T.id !== 'classic' && html`<p class=${'tagf t-' + T.id}>${T.name}</p>`}${p.handle && html`<p class="sub">${asis('@' + p.handle)}</p>`}${nums}${p.bio && html`<p class="bio">${asis(p.bio)}</p>`}${own && social() && html`<button class="txt" onClick=${() => editMe()}>${!p.handle ? 'Elige tu usuario' : p.bio ? 'Editar' : 'Añadir algo sobre ti'}</button>`}</div>${children && html`<div class="pact">${children}</div>`}</section><${Pins} p=${p} own=${own} />`;
}
