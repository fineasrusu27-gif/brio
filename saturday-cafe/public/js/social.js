// Seguidores, muro e invitaciones: lo que se comparte vive en el servidor, no en la biblioteca de cada uno
import { state, api, ls, subscribe, touch, prefs, setPrefs } from './store.js';
import { toast, tr } from './lib.js';
import { setGames } from './games.js';
export const circle = { me: null, friends: [], following: [], fans: [], asks: [], sent: [], blocked: [], notes: [], shots: [], plays: [], asking: null, voices: null, word: null, at: 0 };
export const social = () => state.mode === 'server';
/* Un aviso se borra una hora después de verlo. `saw` guarda cuándo se vio cada uno; los de antes de `heard` sin fecha se dan por vistos hace tiempo */
const HOUR = 36e5;
export const keyOf = n => [n.kind, n.post, n.by.pid, n.at].join(':'), old = k => { const t = prefs().saw?.[k]; return !!t && Date.now() - t > HOUR; }, gone = n => prefs().saw?.[keyOf(n)] ? old(keyOf(n)) : n.at <= (prefs().heard || 0);
export const see = (keys, heard = 0) => { const was = prefs().saw || {}, L = keys.filter(k => !was[k]), up = heard > (prefs().heard || 0); if (L.length || up) setPrefs({ ...(L.length && { saw: Object.fromEntries([...Object.entries(was), ...L.map(k => [k, Date.now()])].slice(-90)) }), ...(up && { heard }) }); };
/* Hay algo que mirar en el muro: avisos nuevos o solicitudes */
export const unread = () => (circle.notes || []).some(n => n.at > (prefs().heard || 0) && !gone(n)), news = () => circle.asks.length > 0;
let wait;
/* Una respuesta que salió antes de empezar la partida no la conoce: no puede borrarla, ni bajar su marca */
export const plus = (L = [], mine = []) => { const eq = (a, b) => a.game === b.game && a.day === b.day; return [...L.map(p => { const m = mine.find(x => eq(x, p)); return m?.pts > p.pts ? m : p; }), ...mine.filter(m => !L.some(p => eq(p, m)))]; };
export const refresh = () => wait ||= api('circle').then(d => { d.plays = plus(d.plays, circle.plays); Object.assign(circle, d, { at: Date.now() }); setGames(d.games); if (d.ai && !state.ai) { state.ai = true; state.locked = false; } touch(); return circle; }).finally(() => { wait = null; });
export const WHY = { ocupado: 'Ese usuario ya está cogido.', 'usuario-mal': 'Entre 3 y 20 letras, números, puntos o guiones bajos.', nombre: 'Falta tu nombre.', persona: 'No se ha encontrado a esa persona.', codigo: 'Ese código no es correcto.', agotado: 'Ese código ya no tiene usos.', repetido: 'Ya tienes un código igual.', 'codigo-mal': 'Entre 5 y 20 letras o números.', premium: 'Eso es de Premium.', jugado: 'Ya has jugado hoy a este.', fuera: 'Hoy ese juego no está.', quitado: 'El CEO te ha quitado este permiso.', premio: 'Eso solo se consigue con un código.', 'sabado-no': 'Solo se puede el sábado, hasta las 21:00.', 'sabado-nota': 'En El Sábado las notas no se cambian.', 'sabado-ya': 'Ya has subido la tuya este sábado.', usado: 'Ese código ya se ha usado en otras cuentas.', limite: 'Has llegado al tope de hoy. Prueba mañana.', red: 'No hay conexión.', usuario: 'Primero elige tu usuario.', vacio: 'Escribe algo o añade una foto.', propia: 'No puedes puntuar tu foto.', regalo: 'Elige qué regalas.', post: 'Esa publicación ya no está.', permiso: 'No puedes hacer eso.' };
export const say = e => toast(WHY[e.code] || 'No ha salido bien. Vuelve a intentarlo.');
export const link = () => `${location.origin}/?i=${circle.me?.code || ''}`;
export async function shareLink() {
  const url = link(), text = tr('Subo mis cafés a Saturday Cafe y nos los puntuamos. Entra con mi enlace:');
  if (navigator.share) { try { await navigator.share({ title: 'Saturday Cafe', text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  navigator.clipboard.writeText(url).then(() => toast('Enlace copiado'), () => toast('No se ha podido copiar'));
}
/* Enlace de invitación: se guarda hasta que haya cuenta */
const K = 'sc.invite', q = new URLSearchParams(location.search).get('i');
if (q && /^[a-z0-9]{8}$/.test(q)) { ls.set(K, q); history.replaceState(null, '', location.pathname + location.hash); }
export const invite = () => ls.get(K);
export const inviteDone = () => ls.set(K, null);
/* Enlace de regalo: igual, espera a que haya cuenta y se abre solo */
const KG = 'sc.gift', qg = new URLSearchParams(location.search).get('g');
if (qg && /^[A-Za-z0-9]{5,20}$/.test(qg)) { ls.set(KG, qg.toUpperCase()); history.replaceState(null, '', location.pathname + location.hash); }
export const gift = () => ls.get(KG), giftDone = () => ls.set(KG, null), giftLink = code => `${location.origin}/?g=${code}`;
let who = '';
subscribe(() => {
  const id = state.user?.id || ''; if (!state.ready || !social() || id === who) return; who = id;
  Object.assign(circle, { me: null, friends: [], following: [], fans: [], asks: [], sent: [], blocked: [], notes: [], shots: [], plays: [], asking: null, voices: null, word: null, at: 0 }); if (!id) return;
  const code = invite(); inviteDone(); // quien ya tenía cuenta y abre un enlace, sigue a quien se lo mandó
  (code ? api('friend', { code, act: 'add' }).then(d => { if (d.relation === 'sent') toast('Solicitud enviada'); else if (d.relation === 'follow') toast(`Sigues a ${d.name}`); else if (d.relation === 'friend') toast('Ya sois amigos'); }, () => {}) : Promise.resolve()).then(refresh).catch(() => {});
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && state.user && social() && Date.now() - circle.at > 6e4) refresh().catch(() => {}); });
