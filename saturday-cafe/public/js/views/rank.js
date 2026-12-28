// Competir: un intento al día en cada juego, igual para todos, y el ranking por puntos
import { html, useState, useEffect, useRef, go, sheet, closeSheet, toast, asis } from '../lib.js';
import { api, state, touch } from '../store.js';
import { Head, Section, Row, Tabs } from '../ui.js';
import { circle, refresh, say } from '../social.js';
import { Face, Nm } from '../face.js';
import { dayNo, gameName, sow } from '../games.js';
import { live } from './arcade.js';
import { editMe } from './wall.js';
export const played = s => circle.plays?.find(p => p.game === s && p.day === dayNo());
const Line = ({ r, unit }) => html`<button class=${`row p${r.pos}` + (r.mine ? ' me' : '')} onClick=${() => { closeSheet(); go('person', r.by.pid); }}><span class="pos">${r.pos}</span><${Face} p=${r.by} /><span class="grow"><${Nm} p=${r.by} />${r.mine && html`<small>Tú</small>`}</span><span class="right">${unit ? `${r.v} puntos` : r.v}</span></button>`;
/* Una clasificación: por puntos o, con `game`, por la marca de ese juego */
export function Board({ when, game = '', top = 51, fresh, onRecords }) {
  const [L, set] = useState(null), [bad, setBad] = useState(false); useEffect(() => { let on = true; setBad(false); api('rank', { when, game, day: dayNo(), records: !!onRecords }).then(d => { if (on) { set(d.list); onRecords?.(d.records); } }, () => on && setBad(true)); return () => { on = false; }; }, [when, game, fresh]);
  if (bad) return html`<p class="dim">No hay conexión.</p>`; if (!L) return html`<p class="dim">Cargando…</p>`; if (!L.length) return html`<p class="dim">Todavía no ha jugado nadie. Sé el primer nombre de la lista.</p>`;
  return html`<div class="rnk">${L.filter((r, i) => i < top || r.mine).map(r => html`<${Line} key=${r.by.pid} r=${r} unit=${!game} />`)}</div>`;
}
const NoName = () => circle.me && !circle.me.handle && html`<div class="shot1" style="max-width:520px;margin-top:18px"><p>Los demás no te ven en el ranking hasta que elijas tu usuario.</p><button class="btn line" onClick=${() => editMe()}>Elegir mi usuario</button></div>`;
export function Ranked({ s, G }) {
  const [run, setRun] = useState(null), [busy, setB] = useState(false), [over, setO] = useState(false), [tick, setT] = useState(0), sent = useRef(true), day = useRef(dayNo()), was = played(s);
  useEffect(() => { if (!circle.at) refresh().catch(() => {}); const bye = () => send(live.n, true); addEventListener('pagehide', bye); return () => { removeEventListener('pagehide', bye); bye(); }; }, []);
  /* La marca se manda una vez. Si falla la red, lo intenta otra vez un rato */
  const send = (n, leaving) => {
    if (sent.current) return; sent.current = true; live.done = null; const D = { game: s, day: day.current, n };
    const go = k => api('score', D, { keepalive: true }).then(r => { Object.assign(circle.plays.find(p => p.game === s && p.day === D.day) || {}, r); setT(t => t + 1); touch(); }, e => { if (e.code === 'red' && k && !leaving) setTimeout(() => go(k - 1), 2500); else if (!leaving) toast('No se ha podido guardar tu marca.'); }); go(6);
  };
  const begin = async () => {
    setB(true); day.current = dayNo(); try { await api('play', { game: s, day: day.current }); } catch (e) { say(e); setB(false); if (e.code === 'jugado' || e.code === 'fuera') refresh().catch(() => {}); return; }
    circle.plays = [...(circle.plays || []), { game: s, day: day.current, n: 0, pts: 0 }]; sent.current = false; sow(day.current + s); Object.assign(live, { n: 0, once: true, done: n => { send(n); setO(true); setTimeout(() => setRun(false), 1900); } }); setO(false); setRun(true); setB(false);
  };
  if (run) return html`<div class="game" inert=${over}><${G} /></div>`;
  if (!was) return html`<div class="game"><div class="shot1"><h3>Un intento. Que valga.</h3><p>A todo el mundo le toca lo mismo. Si sales a medias, cuenta lo que lleves.</p><button class="btn" disabled=${busy || !circle.at} onClick=${begin}>JUGAR</button></div></div>`;
  return html`<div class="game"><div class="shot1"><p>Tu marca de hoy</p><b>${was.n}</b><h3>${`${was.pts} puntos`}</h3><p>Mañana tienes otro intento.</p><button class="btn line" onClick=${() => go('ranking')}>Ver el ranking</button></div></div><${Section} title="Hoy en este juego"><${Board} when="day" game=${s} top=${5} fresh=${tick} /><//><${NoName} />`;
}
export function Ranking() {
  const [t, set] = useState('week'), [R, setR] = useState([]); useEffect(() => { refresh().catch(() => {}); }, []);
  if (state.mode !== 'server') return html`<${Head} up=${['home']} title="Ranking" /><p class="dim">Hace falta una cuenta.</p>`;
  return html`<${Head} up=${['friends']} title="Ranking" sub="Cada juego da hasta 1.000 puntos al día." /><${Tabs} label="Cuándo" value=${t} onChange=${set} items=${[['day', 'Hoy'], ['week', 'Semana'], ['all', 'Siempre']]} /><${NoName} /><${Board} key=${t} when=${t} onRecords=${setR} />
    ${t === 'week' && html`<p class="hint">Empieza de cero cada lunes.</p>`}${R.length > 0 && html`<${Section} title="Récords"><div class="rows">${R.map(r => html`<${Row} key=${r.game} title=${gameName(r.game)} sub=${asis(r.by.name)} right=${r.n} onClick=${() => sheet(gameName(r.game), () => html`<${Board} when="all" game=${r.game} />`)} />`)}</div><//>`}<div class="stack gap act"><button class="btn" onClick=${() => go('play')}>JUGAR</button></div>`;
}
