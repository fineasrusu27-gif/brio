// Los juegos, para quien lleva la app: cuál sale hoy, cuáles entran en la rueda y si los demás pueden elegir
import { html, useState, sheet, closeSheet, go, toast, today, Icon } from '../lib.js';
import { api } from '../store.js';
import { tr } from '../i18n.js';
import { Switch } from '../ui.js';
import { refresh, say } from '../social.js';
import { GAMES, SLUGS, gamesNow, gameOf, gameName, setGames, cleanGames } from '../games.js';
import { play } from './play.js';
function Games() {
  const [d, set] = useState(gamesNow), day = today(), fixed = d.day === day ? d.id : '';
  const put = async p => { const n = { ...d, ...p }, old = d; set(n); setGames(cleanGames(n)); try { await api('settings', { games: n }); refresh().catch(() => {}); } catch (e) { set(old); setGames(cleanGames(old)); say(e); } };
  const flip = (s, on) => { const off = on ? d.off.filter(x => x !== s) : [...d.off, s]; if (off.length === SLUGS.length) return toast('Deja al menos uno'); put({ off }); };
  return html`<p class="dim">Lo que cambies aquí lo ve todo el mundo.</p>
    <div class="field"><label for="gm-day">El juego de hoy</label><div class="sel"><select id="gm-day" onChange=${e => put(e.target.value ? { day, id: e.target.value } : { day: '', id: '' })}><option value="" selected=${!fixed}>El que toque</option>${GAMES.map(([s, t]) => html`<option value=${s} selected=${s === fixed}>${t}</option>`)}</select><${Icon} n="down" s=${16} /></div><small class="hint">${`Ahora sale: ${tr(gameName(gameOf()))}`}</small></div>
    <div class="par"><span class="plab">Dejar elegir otro juego<small>Si no, solo el del día</small></span><${Switch} label="Dejar elegir otro juego" on=${d.free} onChange=${free => put({ free })} /></div>
    <h3 style="margin:26px 0 4px">Cuáles salen</h3>${GAMES.map(([s, t]) => html`<div class="par" key=${s}><button class="plab gname" onClick=${() => { closeSheet(); play(s, false, true); }}>${t}<small>Probar sin gastar tu intento</small></button><${Switch} label=${t} on=${!d.off.includes(s)} onChange=${v => flip(s, v)} /></div>`)}`;
}
export const openGames = () => sheet('Juegos', () => html`<${Games} />`);
