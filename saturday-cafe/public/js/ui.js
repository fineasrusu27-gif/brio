import { html, useState, useEffect, useRef, useMemo, useCallback, Icon, back, go, dec, num, norm, toast, sheet, closeSheet, onOverlay, overlay, clearToast, shrink, clamp } from './lib.js';
import { grindText } from './engine.js';
import { backend, photoUrl, patch } from './store.js';
import { pour } from './sea.js';
export { Art, Stain } from './art.js';
/* Café que se mueve; con `touch` se remueve con el dedo */
export function Sea({ touch, label, children, cls = '' }) {
  const cv = useRef(), sea = useRef(); useEffect(() => { const s = sea.current = pour(cv.current); return () => s.stop(); }, []);
  return touch ? html`<button class=${cls} aria-label=${label} onPointerMove=${e => sea.current?.stir(e)} onClick=${e => { sea.current?.drop(e.detail ? e : null); navigator.vibrate?.(6); }}><canvas ref=${cv} />${children}</button>` : html`<div class=${cls} aria-hidden="true"><canvas ref=${cv} />${children}</div>`;
}

export const Wordmark = ({ line }) => html`<p class=${'wm' + (line ? ' line' : '')} aria-label="Saturday Cafe"><span>SATURDAY</span><span><i>C</i><i>A</i><i>F</i><i>E</i></span></p>`;
export const Head = ({ title, up = ['home'], children, sub, noBack }) => html`<header class="head"><div class="bar">${noBack ? html`<${Wordmark} />` : html`<button class="ib" aria-label="Volver" onClick=${() => back(...up)}><${Icon} n="back" /></button><${Wordmark} line />`}<div class="acts">${children}</div></div>${title && html`<h1>${title}</h1>`}${sub && html`<p class="sub">${sub}</p>`}</header>`;
export const Section = ({ title, action, onAction, children, cls = '' }) => html`<section class=${'sec ' + cls}>${title && html`<div class="sech"><h2>${title}</h2>${action && html`<button class="txt" onClick=${onAction}>${action}</button>`}</div>`}${children}</section>`;
export const Row = ({ title, sub, right, onClick, photo, lead }) => html`<button class="row" onClick=${onClick}>${lead}${photo && html`<img src=${photoUrl(photo)} alt="" loading="lazy" />`}<span class="grow"><b>${title}</b>${sub && html`<small>${sub}</small>`}</span>${right != null && html`<span class="right">${right}</span>`}</button>`;
export const Empty = ({ title, text, action, onAction, art }) => html`<div class="empty">${art}<h3>${title}</h3><p>${text}</p>${action && html`<button class="btn line" onClick=${onAction}>${action}</button>`}</div>`;
export const Facts = ({ items }) => html`<dl class="facts">${items.filter(x => x && x[1] != null && x[1] !== '').map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>`;
export const Fav = ({ kind, doc }) => html`<button class=${'ib' + (doc.fav ? ' on' : '')} aria-pressed=${!!doc.fav} aria-label="Favorito" onClick=${() => { patch(kind, doc.id, { fav: !doc.fav }); toast(doc.fav ? 'Quitado de favoritos' : 'Guardado en favoritos'); }}><${Icon} n="heart" fill=${doc.fav} /></button>`;
export const Tabs = ({ items, value, onChange, label }) => html`<div class="tabs" role="tablist" aria-label=${label}>${items.map(([k, t]) => html`<button role="tab" aria-selected=${k === value} onClick=${() => onChange(k)}>${t}</button>`)}</div>`;

const Star = ({ f }) => { const id = useMemo(() => 's' + Math.random().toString(36).slice(2), []); return html`<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id=${id}><stop offset=${f} stop-color="currentColor" /><stop offset=${f} stop-color="transparent" /></linearGradient></defs><path fill=${`url(#${id})`} d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17.1 6.7 20l1.1-6L3.4 9.8l6-.8z" /></svg>`; };
export const Stars = ({ v }) => v ? html`<span class="score" aria-label=${`${dec(v)} de 5`}>${dec(v)}<${Star} f=${1} /></span>` : null;
export const Rate = ({ value, onChange, id }) => html`<div class="rate"><div class="stars">${[1, 2, 3, 4, 5].map(n => html`<button type="button" aria-label=${`${n} de 5`} aria-pressed=${Math.round(value || 0) === n} onClick=${() => onChange(n)}><${Star} f=${clamp((value || 0) - n + 1, 0, 1)} /></button>`)}</div><output>${value ? dec(value) : '–'}</output><input id=${id} type="range" min="1" max="5" step="0.1" value=${value || 3} aria-label="Valoración con decimales" style=${`--p:${((value || 3) - 1) / 4 * 100}%`} onInput=${e => onChange(+e.target.value)} /></div>`;
// Cifras de puntos, 4 x 7
const DOT = { 0: '6999996', 1: '2622227', 2: '691248F', 3: '6916196', 4: '9997111', 5: 'F88E11E', 6: '688E996', 7: 'F112244', 8: '6996996', 9: '6997116', ':': '0010100' };
export const Dots = ({ text }) => { let x = 0; const out = []; for (const ch of text) { const w = ch === ':' ? 1 : 4; [...DOT[ch]].forEach((r, y) => { const v = parseInt(r, 16); for (let i = 0; i < w; i++) { const on = v >> (w - 1 - i) & 1; if (on || w > 1) out.push(html`<circle class=${on ? '' : 'z'} cx=${x + i + .5} cy=${y + .5} r=${on ? .4 : .13} />`); } }); x += w + 1; } return html`<svg class="dots" viewBox=${`0 0 ${x - 1} 7`} aria-hidden="true">${out}</svg>`; };
export const Slider = ({ label, value, onChange, min = 0, max = 100, step = 5, ends, unit = '%', ticks = 7, id, show }) => { const v = value ?? (min + max) / 2; return html`<div class=${'slider' + (value == null ? ' unset' : '')}><div class="slh"><label for=${id}>${label}</label><output>${value == null ? '–' : show ? show(v) : dec(v) + unit}</output></div><input id=${id} type="range" min=${min} max=${max} step=${step} value=${v} style=${`--p:${(v - min) / (max - min) * 100}%`} onInput=${e => onChange(+e.target.value)} onClick=${e => value == null && onChange(+e.target.value)} />${ends && html`<div class="ends"><span>${ends[0]}</span>${Array.from({ length: ticks }, () => html`<i />`)}<span>${ends[1]}</span></div>`}</div>`; };
export const Chips = ({ items, value = [], onChange, multi = true, label }) => html`<div class="chips" role="group" aria-label=${label}>${items.map(x => { const [k, t] = Array.isArray(x) ? x : [x, x], on = multi ? value.includes(k) : value === k; return html`<button type="button" aria-pressed=${on} onClick=${() => onChange(multi ? (on ? value.filter(v => v !== k) : [...value, k]) : on ? '' : k)}>${t}</button>`; })}</div>`;

/* Anillo de rayas: se gira con el dedo, con las flechas del teclado o con los botones */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, SWEEP = 324, N = 54;
export function Ring({ label, value, min, max, step, text, note, onChange }) {
  const frac = value == null ? .5 : clamp((value - min) / (max - min), 0, 1), [f, setF] = useState(calm() ? frac : 0), now = useRef(f), hold = useRef(false), box = useRef();
  useEffect(() => { if (hold.current || calm()) { now.current = frac; setF(frac); return; } let raf; const run = () => { const d = frac - now.current; now.current = Math.abs(d) < .002 ? frac : now.current + d * .17; setF(now.current); if (now.current !== frac) raf = requestAnimationFrame(run); }; run(); return () => cancelAnimationFrame(raf); }, [frac]);
  const put = v => { v = clamp(+(Math.round(v / step) * step).toFixed(4), min, max); if (v !== value) { onChange(v); navigator.vibrate?.(4); } }, by = n => { hold.current = false; put((value ?? (min + max) / 2) + n * step); };
  const from = (e, first) => { const b = box.current.getBoundingClientRect(), a = Math.atan2(e.clientX - b.left - b.width / 2, b.top + b.height / 2 - e.clientY) * 180 / Math.PI, k = clamp((a + SWEEP / 2) / SWEEP, 0, 1); if (first || Math.abs(k - frac) < .4) put(min + k * (max - min)); };
  return html`<div class="ring"><svg ref=${box} viewBox="-150 -150 300 300" role="slider" tabindex="0" aria-label=${label} aria-valuemin=${min} aria-valuemax=${max} aria-valuenow=${value ?? undefined} aria-valuetext=${text} onKeyDown=${e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); by(d); } }}>
    ${Array.from({ length: N + 1 }, (_, i) => { const near = Math.exp(-(((i / N - f) * N / 1.7) ** 2)); return html`<line y1=${-112 + near * 9} y2=${-126 - near * 13} transform=${`rotate(${i / N * SWEEP - SWEEP / 2})`} stroke-width=${1.3 + near * 3.4} opacity=${value == null ? .3 : .34 + near * .66} />`; })}
    <circle class="hit" r="122" onPointerDown=${e => { e.currentTarget.setPointerCapture(e.pointerId); hold.current = true; from(e, true); }} onPointerMove=${e => e.buttons && from(e)} onPointerUp=${() => { hold.current = false; }} /></svg>
    <div class="ringc"><small>${label}</small><b>${text}</b>${note && html`<small>${note}</small>`}<div><button aria-label=${`Menos ${label.toLowerCase()}`} onClick=${() => by(-1)}><${Icon} n="minus" s=${20} /></button><button aria-label=${`Más ${label.toLowerCase()}`} onClick=${() => by(1)}><${Icon} n="plus" s=${20} /></button></div></div></div>`;
}
/* Opciones para tocar, con «Otro» para lo que falte */
export function Pick({ items, value, onChange, label, id, other = 'Otro' }) {
  const [own, set] = useState(!!value && !items.includes(value));
  return html`<div class="field pick"><span class="lab" id=${id + '-l'}>${label}</span><div class="chips" role="group" aria-labelledby=${id + '-l'}>${items.map(x => html`<button type="button" aria-pressed=${!own && value === x} onClick=${() => { set(false); onChange(!own && value === x ? '' : x); }}>${x}</button>`)}${other && html`<button type="button" aria-pressed=${own} onClick=${() => { set(!own); onChange(''); }}>${other}</button>`}</div>${own && html`<input id=${id} aria-label=${`${label}: ${other.toLowerCase()}`} placeholder="Escríbelo" maxlength="80" value=${value || ''} onInput=${e => onChange(e.target.value)} ref=${e => e && !e.dataset.f && (e.dataset.f = 1, e.focus({ preventScroll: true }))} />`}</div>`;
}
export const AiPill = () => html`<button class="aip" onClick=${() => go('ai')}><${Icon} n="spark" s=${18} />Barista IA</button>`;

export function Photo({ id, alt = '', cls = '' }) { const [bad, set] = useState(false); useEffect(() => set(false), [id]); return id && !bad ? html`<img class=${'photo ' + cls} src=${photoUrl(id)} alt=${alt} onError=${() => set(true)} />` : null; }
export function PhotoPick({ value = [], max = 1, onChange, onFile, id }) {
  const [busy, set] = useState(false), v = [].concat(value || []).filter(Boolean);
  const add = async e => { const fs = [...e.target.files].slice(0, max === 1 ? 1 : max - v.length); e.target.value = ''; if (!fs.length) return; set(true); try { let o = max === 1 ? [] : [...v]; for (const f of fs) { const b = await shrink(f); onFile?.(b); o.push(await backend.photo(b)); } onChange(max === 1 ? o[0] : o); } catch { toast('No se ha podido guardar la foto. Prueba con otra o revisa la conexión.'); } set(false); };
  return html`<div class="photos">${v.map(p => html`<div class="ph"><${Photo} id=${p} alt="Foto guardada" /><button type="button" class="ib" aria-label="Quitar foto" onClick=${() => onChange(max === 1 ? '' : v.filter(x => x !== p))}><${Icon} n="close" s=${18} /></button></div>`)}${v.length < max && html`<label class="drop"><input id=${id} type="file" accept="image/*" onChange=${add} disabled=${busy} /><${Icon} n="camera" /><span>${busy ? 'Guardando…' : 'Añadir foto'}</span></label>`}</div>`;
}
/* Lista de palabras con sugerencias */
export function TagInput({ value = [], onChange, options = [], id, placeholder }) {
  const [t, set] = useState(''), add = x => { x = x.trim(); if (x && !value.some(v => norm(v) === norm(x))) onChange([...value, x]); set(''); };
  const sug = options.filter(o => !value.includes(o) && (!t || norm(o).includes(norm(t)))).slice(0, t ? 8 : 10);
  return html`<div class="tags">${value.length > 0 && html`<div class="chips">${value.map(v => html`<button type="button" aria-pressed="true" aria-label=${`Quitar ${v}`} onClick=${() => onChange(value.filter(x => x !== v))}>${v}<${Icon} n="close" s=${12} /></button>`)}</div>`}<input id=${id} value=${t} placeholder=${placeholder || 'Escribe y pulsa Intro'} enterkeyhint="done" onInput=${e => { const x = e.target.value; /,$/.test(x) ? add(x.slice(0, -1)) : set(x); }} onKeyDown=${e => { if (e.key === 'Enter') { e.preventDefault(); add(t); } }} onBlur=${() => t && setTimeout(() => add(t), 150)} /><div class="chips sug">${sug.map(o => html`<button type="button" onMouseDown=${e => e.preventDefault()} onClick=${() => add(o)}>${o}</button>`)}</div></div>`;
}
/* Número que admite coma, con botones */
export function Num({ id, value, onChange, step = 1, unit, min = 0, max = 1e6, buttons = true, label, g }) {
  // Los diales por tercios (5, 5.1, 5.2, 6) se leen y se escriben como en el molino
  const third = g && Math.abs(g.step - 1 / 3) < .01, read = s => { const n = num(s); if (!third || n == null) return n; const i = Math.floor(n + 1e-6), d = Math.round((n - i) * 10); return i + Math.min(d, 2) / 3; };
  const [t, set] = useState(null), v = num(value), put = n => onChange(clamp(+n.toFixed(4), min, max));
  return html`<div class="num">${buttons && html`<button type="button" aria-label=${`Menos ${label || ''}`} onClick=${() => { set(null); put((v ?? min) - step); }}>−</button>`}<input id=${id} inputmode="decimal" aria-label=${label} value=${t ?? (third ? grindText(g, v) : dec(v, 2))} placeholder="–" onFocus=${e => e.target.select()} onInput=${e => { set(e.target.value); const n = read(e.target.value); if (e.target.value.trim() === '') onChange(null); else if (n != null && n >= min) onChange(Math.min(n, max)); }} onBlur=${() => { set(null); if (v != null && v < min) put(min); }} />${unit && html`<span>${unit}</span>`}${buttons && html`<button type="button" aria-label=${`Más ${label || ''}`} onClick=${() => { set(null); put((v ?? min) + step); }}>+</button>`}</div>`;
}

export function Field({ f, doc, set, onFile }) {
  const id = 'f-' + f.k, v = doc[f.k], on = x => set({ [f.k]: x }), opts = typeof f.options === 'function' ? f.options(doc) : f.options;
  if (f.if && !f.if(doc)) return null;
  const body = {
    area: () => html`<textarea id=${id} rows=${f.rows || 3} value=${v || ''} placeholder=${f.ph} maxlength="4000" onInput=${e => on(e.target.value)} />`,
    date: () => html`<input id=${id} type="date" value=${v || ''} onInput=${e => on(e.target.value)} />`,
    num: () => html`<${Num} id=${id} value=${v} onChange=${on} step=${f.step} unit=${f.unit} min=${f.min} max=${f.max} buttons=${false} label=${f.label} />`,
    select: () => html`<div class="sel"><select id=${id} value=${v || ''} onChange=${e => on(e.target.value)}><option value="">${f.none || 'Sin indicar'}</option>${opts.map(o => { const [a, b] = Array.isArray(o) ? o : [o, o]; return html`<option value=${a} selected=${a === v}>${b}</option>`; })}</select><${Icon} n="down" s=${16} /></div>`,
    chips: () => html`<${Chips} items=${opts} value=${v || (f.multi ? [] : '')} multi=${!!f.multi} onChange=${on} label=${f.label} />`,
    tags: () => html`<${TagInput} id=${id} value=${v || []} options=${opts} onChange=${on} placeholder=${f.ph} />`,
    photo: () => html`<${PhotoPick} id=${id} value=${v} max=${f.max || 1} onChange=${on} onFile=${onFile} />`,
    rate: () => html`<${Rate} id=${id} value=${v} onChange=${on} />`,
  }[f.type];
  if (f.type === 'scale') return html`<${Slider} id=${id} label=${f.label} value=${v} min=${0} max=${10} step=${1} show=${x => `${x}/10`} onChange=${on} />`;
  if (f.type === 'custom') return f.render(doc, set);
  return html`<div class=${'field' + (f.half ? ' half' : '')}><label for=${id}>${f.label}${f.req && html`<em> necesario</em>`}</label>${body ? body() : html`<input id=${id} type=${f.type || 'text'} value=${v || ''} placeholder=${f.ph} list=${opts ? id + '-l' : undefined} maxlength="300" autocomplete="off" autocapitalize=${f.type === 'url' ? 'none' : 'sentences'} onInput=${e => on(e.target.value)} />${opts && html`<datalist id=${id + '-l'}>${opts.map(o => html`<option value=${o} />`)}</datalist>`}`}${f.hint && html`<small class="hint">${f.hint}</small>`}</div>`;
}
export const Fields = ({ sections, doc, set, onFile }) => sections.map(s => html`<${Section} title=${s.title} cls="form">${s.note && html`<p class="dim">${s.note}</p>`}<div class="fields">${s.fields.map(f => html`<${Field} key=${f.k} f=${f} doc=${doc} set=${set} onFile=${onFile} />`)}</div><//>`);

/* Formulario: si el registro existe se guarda solo; si es nuevo, el borrador sobrevive a una recarga */
export function useForm({ kind, id, initial, get, save, required }) {
  const existing = id && get(kind, id), dk = 'sc.draft.' + kind, [doc, setDoc] = useState(() => existing || { ...initial, ...(!id && read(dk)) }), timer = useRef(), latest = useRef(doc), saved = useRef(true);
  const flush = useCallback(() => { clearTimeout(timer.current); if (!saved.current && id && required.every(k => latest.current[k])) { save(kind, latest.current); saved.current = true; } }, []);
  useEffect(() => { addEventListener('pagehide', flush); return () => { removeEventListener('pagehide', flush); flush(); }; }, []);
  const set = p => { latest.current = { ...latest.current, ...p }; setDoc(latest.current); saved.current = false; if (id) { clearTimeout(timer.current); timer.current = setTimeout(flush, 700); } else try { sessionStorage.setItem(dk, JSON.stringify(latest.current)); } catch {} };
  const create = () => { const miss = required.find(k => !latest.current[k]); if (miss) { toast('Falta un dato necesario'); document.getElementById('f-' + miss)?.focus(); return null; } try { sessionStorage.removeItem(dk); } catch {} saved.current = true; return save(kind, latest.current); };
  return { doc, set, create, isNew: !existing };
}
const read = k => { try { return JSON.parse(sessionStorage.getItem(k)) || {}; } catch { return {}; } };

export function Overlay() {
  const [, r] = useState(0), box = useRef(); useEffect(() => onOverlay(() => r(n => n + 1)), []);
  const s = overlay.sheet, on = !!overlay.toast, last = useRef(), t = last.current = overlay.toast || last.current; // al irse conserva el texto
  useEffect(() => { if (!s) return; const prev = document.activeElement, k = e => { if (e.key === 'Escape') closeSheet(); if (e.key === 'Tab') { const f = [...box.current.querySelectorAll('button,input,select,textarea,a[href]')].filter(x => !x.disabled); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } } }; addEventListener('keydown', k); box.current?.focus(); return () => { removeEventListener('keydown', k); prev?.focus?.(); }; }, [s]);
  return html`${s && html`<div class="veil" onClick=${e => e.target === e.currentTarget && closeSheet()}><div class="sheet" role="dialog" aria-modal="true" aria-label=${s.title} tabindex="-1" ref=${box}><div class="sheeth"><h2>${s.title}</h2><button class="ib" aria-label="Cerrar" onClick=${closeSheet}><${Icon} n="close" /></button></div><${s.render} /></div></div>`}<div class="toast" role="status" data-on=${on}>${t && html`<span>${t.text}</span>${t.action && on && html`<button onClick=${() => { t.action.run(); clearToast(); }}>${t.action.label}</button>`}`}</div>`;
}
/* Elegir un elemento de una lista en una hoja */
export const choose = (title, items, onPick, { extra } = {}) => sheet(title, () => { const [q, set] = useState(''), v = items.filter(x => !q || norm(x.title + ' ' + (x.sub || '')).includes(norm(q))); return html`${items.length > 7 && html`<div class="search"><${Icon} n="search" s=${18} /><input id="choose-q" type="search" placeholder="Buscar" aria-label="Buscar" value=${q} onInput=${e => set(e.target.value)} /></div>`}<div class="rows">${v.map(x => html`<${Row} title=${x.title} sub=${x.sub} right=${x.right} onClick=${() => { closeSheet(); onPick(x.id); }} />`)}</div>${!v.length && html`<p class="dim">Nada por aquí.</p>`}${extra && html`<button class="btn line" onClick=${() => { closeSheet(); extra.run(); }}>${extra.label}</button>`}`; });
