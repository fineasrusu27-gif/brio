import { html, useState, useEffect, useRef, go, Icon } from '../lib.js';
import { state, backend, brews, currentCoffee, get } from '../store.js';
import { Head, Section, Row } from '../ui.js';
import { askBarista, aiError } from '../ai.js';
let talk = []; // la conversación dura lo que la app abierta
const IDEAS = ['¿Qué receta me va mejor hoy?', '¿Por qué me sale ácido el espresso?', '¿Qué café debería comprar?'];
export function Ask() {
  const [, r] = useState(0), [q, set] = useState(''), [busy, setBusy] = useState(false), end = useRef(), last = brews().find(b => get('recipe', b.recipeId)), alive = useRef(true), next = html`<${Icon} n="next" s=${18} />`;
  useEffect(() => { backend.checkAI(); return () => { alive.current = false; }; }, []);
  useEffect(() => { if (talk.length) end.current?.scrollIntoView({ block: 'end' }); }, [talk.length, busy]);
  const send = async text => { text = text.trim(); if (!text || busy) return; const before = talk; talk = [...talk, { me: true, text }]; set(''); setBusy(true); try { const a = await askBarista(text, before.filter(t => !t.bad)); talk = [...talk, a]; } catch (e) { talk = [...talk, { bad: true, text: aiError(e.code), again: text }]; } if (alive.current) { setBusy(false); r(n => n + 1); } };
  const quick = html`<div class="rows"><${Row} title="Hazme una receta" sub=${currentCoffee()?.name || 'Elige el café y el método'} right=${next} onClick=${() => go('brew')} />${last && html`<${Row} title="Arregla mi última taza" sub=${last.coffeeName || 'Tu última preparación'} right=${next} onClick=${() => go(last.rating || last.tags?.length ? 'optimize' : 'cup', last.id)} />`}<${Row} title="Lee la etiqueta de una bolsa" sub="Haz una foto y rellena la ficha" right=${next} onClick=${() => go('coffeeedit')} /></div>`;
  if (!state.ai) return html`<${Head} title="Barista IA" /><div class="aioff"><${Icon} n="spark" s=${40} /><h2>La IA está apagada</h2><p>${state.mode === 'server' ? 'Falta poner la clave de Claude en Cloudflare. En cuanto esté, este botón se enciende solo.' : 'Claude no está disponible en esta vista.'}</p>${state.mode === 'server' && html`<p class="hint">Para quien lleva la app: secreto ANTHROPIC_API_KEY en los ajustes del Worker.</p>`}<button class="btn line" onClick=${() => backend.checkAI()}>Volver a comprobar</button></div><${Section} title="Mientras tanto, con las reglas de la app">${quick}<//>`;
  return html`<${Head} title="Barista IA" sub=${talk.length ? null : 'Conoce tus cafés, tu molino y tus tazas.'} />${!talk.length && quick}
    <div class="talk" role="log">${talk.map(t => html`<div class=${t.me ? 'me' : ''}><p>${t.text}</p>${t.bad && html`<button class="txt" onClick=${() => { talk = talk.slice(0, -2); send(t.again); }}>Reintentar</button>`}</div>`)}${busy && html`<div role="status"><p class="wait">Pensando…</p></div>`}</div>
    ${!busy && html`<div class="chips">${(talk.length ? talk.at(-1).next || [] : IDEAS).map(x => html`<button onClick=${() => send(x)}>${x}</button>`)}</div>`}
    <form class="askf" onSubmit=${e => { e.preventDefault(); send(q); }}><input id="ask-q" aria-label="Tu pregunta" placeholder="Pregunta lo que quieras" maxlength="600" autocomplete="off" enterkeyhint="send" value=${q} onInput=${e => set(e.target.value)} /><button class="ib" aria-label="Enviar" disabled=${busy || !q.trim()}><${Icon} n="next" /></button></form><p class="hint" ref=${end}>Tus preguntas y los datos de tus cafés se envían a Claude. Puede equivocarse.</p>`;
}
