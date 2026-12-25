import { html, go, dec, join, fshort, plural } from '../lib.js';
import { state, get, list, brews, currentCoffee, prefs } from '../store.js';
import { Head, Section, Row, Stars, Art, Empty } from '../ui.js';
import { DocRow, method, recipeName, recipeLine, coffeeLine, titleOf, subOf, VIEW } from '../shared.js';
import { daysSince } from '../engine.js';
import { stats } from '../stats.js';
export function Home() {
  const c = currentCoffee(), B = brews(), last = B[0], rec = list('recipe').sort((a, b) => b.createdAt - a.createdAt)[0], fav = list('coffee').filter(x => x.fav), S = stats(B), age = c && daysSince(c.roastDate), m = last ? method(last.method) : method('origami');
  const acts = html`<div class="stack gap act"><button class="btn" onClick=${() => go('brew', c?.id)}>PREPARAR CAFÉ</button><button class="btn line" onClick=${() => go('coffeeedit')}>REGISTRAR NUEVO CAFÉ</button></div>`;
  return html`<${Head} noBack />
    <div class="hero"><${Art} m=${m} s=${190} />${c ? html`<small>Ahora en tu molino</small><h1>${c.name}</h1><p class="sub">${join(coffeeLine(c), age != null && age >= 0 && (age === 0 ? 'tostado hoy' : `${plural(age, 'día')} desde el tueste`))}</p>` : html`<h1>${state.user.name ? `Hola, ${state.user.name}` : 'Tu café'}</h1><p class="sub">Registra el café que tienes en casa y prepáralo con una receta hecha para él.</p>`}</div>
    ${acts}
    <div class="cols"><div>
    ${last || rec ? html`<${Section} title="Lo último"><div class="rows">${last && html`<${Row} title=${titleOf('brew', last)} sub=${join('Preparado', method(last.method).name, fshort(last.at))} right=${html`<${Stars} v=${last.rating} />`} onClick=${() => go('cup', last.id)} />`}${rec && html`<${Row} title=${recipeName(rec) + (rec.version > 1 ? ` v${rec.version}` : '')} sub=${join('Receta', recipeLine(rec))} onClick=${() => go('recipe', rec.id)} />`}${c && html`<${Row} title="Ficha del café en uso" sub=${c.name} onClick=${() => go('coffee', c.id)} />`}</div><//>` : null}
    <${Section} title="Favoritos" action=${fav.length ? 'Ver todos' : null} onAction=${() => go('favorites')}>${fav.length ? html`<div class="rows">${fav.slice(0, 4).map(d => html`<${DocRow} k="coffee" d=${d} />`)}</div>` : html`<p class="dim">Toca el corazón en la ficha de un café y lo tendrás aquí.</p>`}<//>
    </div><div>
    <${Section} title="Tus números" action=${S.total ? 'Estadísticas' : null} onAction=${() => go('journal', 'stats')}>${S.total ? html`<div class="key" style="margin-top:4px"><div><b>${S.total}</b><small>${S.total === 1 ? 'preparación' : 'preparaciones'}</small></div><div><b>${S.avg ? dec(S.avg) : '–'}</b><small>valoración media</small></div><div><b>${S.week}</b><small>últimos 7 días</small></div></div>${S.methods[0] && html`<p class="dim" style="margin-top:18px">Lo que más preparas es ${S.methods[0][0]}.</p>`}` : html`<p class="dim">Aparecerán con tu primera preparación.</p>`}<//>
    <${Section} title="Mi colección" action="Abrir" onAction=${() => go('coffees')}><p class="dim">${list('coffee').length ? join(plural(list('coffee').length, 'café'), plural(list('recipe').length, 'receta'), plural(list('tasting').length, 'degustación', 'degustaciones')) : 'Aún no hay cafés registrados.'}</p><//>
    </div></div>`;
}
