import { html, useState, useEffect, useRef, go, asis, toast, mmss, Icon } from '../lib.js';
import { record, hear, canTalk, MAX } from '../voice.js';
import { circle, refresh, social } from '../social.js';
import { state, backend, brews, currentCoffee, get } from '../store.js';
import { Head, Section, Row } from '../ui.js';
import { askBarista, aiError } from '../ai.js';
import { Fact } from './home.js';
import { titleOf } from '../shared.js';
let talk = []; // la conversación dura lo que la app abierta
const IDEAS = ['¿Qué receta me va mejor hoy?', '¿Cuál es mi mejor café?', '¿Por qué me sale ácido el espresso?'], VIEW = { coffee: 'coffee', recipe: 'recipe', brew: 'cup', tasting: 'tasting', place: 'place' };
/* Una taza vista desde arriba, siempre en movimiento */
const orb = html`<div class="orb" aria-hidden="true"><i /><i /><i /><${Icon} n="spark" s=${38} /></div>`;
/* Preguntar hablando: mientras graba, la barra enseña la voz y el tiempo. Al enviar se pasa a texto y se pregunta */
function Bar({ q, set, busy, send }) {
  const [st, setS] = useState(''), [sec, setT] = useState(0), [lv, setL] = useState([]), R = useRef(null), dead = useRef(false), done = useRef(null);
  useEffect(() => () => { dead.current = true; R.current?.stop(); }, []);
  useEffect(() => { if (st !== 'rec') return; const t0 = Date.now(), k = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); setT(s); if (s >= MAX) done.current(); }, 250); return () => clearInterval(k); }, [st]);
  const start = async () => { setS('wait'); setT(0); setL([]); try { const r = await record(v => dead.current || setL(L => [...L.slice(-27), v])); if (dead.current) return r.stop(); R.current = r; setS('rec'); } catch (e) { setS(''); toast(aiError(e.code)); } };
  const off = async () => { const r = R.current; R.current = null; setS(''); await r?.stop(); };
  done.current = async () => { const r = R.current; if (!r) return; R.current = null; setS('hear'); try { const t = await hear(await r.stop()); if (!dead.current) { setS(''); send(t); } } catch (e) { if (!dead.current) { setS(''); toast(aiError(e.code)); } } };
  if (st === 'rec') return html`<div class="askf rec" role="group" aria-label="Grabando"><button type="button" class="ib no" aria-label="Cancelar el audio" onClick=${off}><${Icon} n="close" /></button><div class="lv" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => html`<i style=${`--h:${lv[i - 28 + lv.length] || 0}`} />`)}</div><time>${mmss(sec)}</time><button type="button" class="ib" aria-label="Enviar el audio" onClick=${() => done.current()}><${Icon} n="next" /></button></div>`;
  if (st) return html`<div class="askf rec"><p class="wait" role="status">${st === 'hear' ? 'Escuchando tu audio…' : 'Un momento…'}</p></div>`;
  return html`<form class="askf" onSubmit=${e => { e.preventDefault(); send(q); }}><input id="ask-q" aria-label="Tu pregunta" placeholder=${canTalk() && social() ? 'Escribe o cuéntamelo' : 'Pregunta lo que quieras'} maxlength="600" autocomplete="off" enterkeyhint="send" value=${q} onInput=${e => set(e.target.value)} />${canTalk() && social() && !q.trim() ? html`<button type="button" class="ib" aria-label="Mandar un audio" disabled=${busy} onClick=${start}><${Icon} n="mic" /></button>` : html`<button class="ib" aria-label="Enviar" disabled=${busy || !q.trim()}><${Icon} n="next" /></button>`}</form>`;
}
export function Ask() {
  const [, r] = useState(0), [q, set] = useState(''), [busy, setBusy] = useState(false), end = useRef(), last = brews().find(b => get('recipe', b.recipeId)), alive = useRef(true), next = html`<${Icon} n="next" s=${18} />`;
  useEffect(() => { backend.checkAI(); if (social()) refresh().catch(() => {}); return () => { alive.current = false; }; }, []);
  useEffect(() => { if (talk.length) end.current?.scrollIntoView({ block: 'end' }); }, [talk.length, busy]);
  const send = async text => { text = text.trim(); if (!text || busy) return; const before = talk; talk = [...talk, { me: true, text }]; set(''); setBusy(true); try { const a = await askBarista(text, before.filter(t => !t.bad)); talk = [...talk, a]; } catch (e) { talk = [...talk, { bad: true, text: aiError(e.code), again: text }]; } if (alive.current) { setBusy(false); r(n => n + 1); } };
  const quick = html`<div class="rows"><${Row} title="Hazme una receta" sub=${currentCoffee()?.name || 'Elige el café y el método'} right=${next} onClick=${() => go('start')} />${last && html`<${Row} title="Arregla mi última taza" sub=${last.coffeeName || 'Tu última preparación'} right=${next} onClick=${() => go(last.rating || last.tags?.length ? 'optimize' : 'cup', last.id)} />`}<${Row} title="Lee la etiqueta de una bolsa" sub="Haz una foto y rellena la ficha" right=${next} onClick=${() => go('coffeeedit')} /></div>`;
  if (!state.ai && state.locked) return html`<${Head} noBack title="Barista IA" />${orb}<div class="lockc f-b"><h2>Es de Premium</h2><p>Invita a 5 amigos y lo tienes un año. Con 10, para siempre.</p><div class="ticks" role="img" aria-label=${`${Math.min(10, circle.me?.count || 0)} de 10 amigos`}>${Array.from({ length: 10 }, (_, i) => html`<i class=${(i < (circle.me?.count || 0) ? 'on' : '') + (i === 4 ? ' mid' : '')} style=${`--i:${i}`} />`)}</div><button class="btn soft" onClick=${() => go('invite')}>INVITAR</button><button class="txt" onClick=${() => go('codes')}>Tengo un código</button></div><${Section} title="Mientras tanto, con las reglas de la app">${quick}<//>${social() && html`<${Fact} />`}`;
  if (!state.ai) return html`<${Head} noBack title="Barista IA" />${orb}<div class="aioff"><h2>La IA está apagada</h2><p>${state.mode === 'server' ? 'Falta poner la clave de Claude en Cloudflare. En cuanto esté, este botón se enciende solo.' : 'Claude no está disponible en esta vista.'}</p>${state.mode === 'server' && html`<p class="hint">Para quien lleva la app: secreto ANTHROPIC_API_KEY en los ajustes del Worker.</p>`}<button class="btn line" onClick=${() => backend.checkAI()}>Volver a comprobar</button></div><${Section} title="Mientras tanto, con las reglas de la app">${quick}<//>`;
  const chips = !busy && html`<div class="chips">${(talk.length ? talk.at(-1).next || [] : IDEAS).map(x => html`<button onClick=${() => send(x)}>${x}</button>`)}</div>`, form = html`<${Bar} key="f" ...${{ q, set, busy, send }} />`, note = html`<p class="hint" ref=${end}>Tus preguntas y los datos de tus cafés se envían a Claude. Puede equivocarse.${social() && html` <span>Los audios se pasan a texto en Cloudflare y no se guardan.</span>`}</p>`;
  if (!talk.length) return html`<${Head} noBack title="Barista IA" sub="Busca en tus cafés, recetas y tazas." />${orb}${form}${chips}<${Section} title="Hazlo por mí">${quick}<//>${note}${social() && html`<${Fact} />`}`;
  return html`<${Head} noBack title="Barista IA"><button class="txt" onClick=${() => { talk = []; r(n => n + 1); }}>Empezar otra</button><//>
    <div class="talk" role="log">${talk.map(t => html`<div class=${t.me ? 'me' : ''}><p>${t.text}</p>${t.refs?.length > 0 && html`<div class="src">${t.refs.map(([k, id]) => get(k, id) && html`<button onClick=${() => go(VIEW[k], id)}>${asis(titleOf(k, get(k, id)))}</button>`)}</div>`}${t.bad && html`<button class="txt" onClick=${() => { talk = talk.slice(0, -2); send(t.again); }}>Reintentar</button>`}</div>`)}${busy && html`<div role="status"><p class="wait">Pensando…</p></div>`}</div>${chips}${form}${note}`;
}
