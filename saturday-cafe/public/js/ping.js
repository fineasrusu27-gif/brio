// Avisos al móvil del Sábado: pedir permiso, apuntar este móvil y quitarlo
import { useState, useEffect, lang, go } from './lib.js';
import { api, state } from './store.js';
const can = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const iphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const app = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const send = s => { const { endpoint, keys } = s.toJSON(); return api('push', { endpoint, p256dh: keys.p256dh, auth: keys.auth, lang }); };
const sub = async () => (await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()) || null;
/* on, off, no (lo ha bloqueado), home (iPhone sin añadir a la pantalla de inicio), nada (este navegador no puede) */
export const status = async () => !can() ? iphone() && !app() ? 'home' : 'nada' : Notification.permission === 'denied' ? 'no' : Notification.permission === 'granted' && await sub() ? 'on' : 'off';
export async function turnOn() {
  if (await Notification.requestPermission() !== 'granted') return status(); // primero el permiso: el iPhone solo lo pide justo al tocar
  const { key } = await api('push'), r = await navigator.serviceWorker.ready; await send(await r.pushManager.getSubscription() || await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: un64(key) })); return 'on';
}
export async function turnOff() { const s = await sub(); if (s) { await api('unpush', { endpoint: s.endpoint }).catch(() => {}); await s.unsubscribe(); } return 'off'; }
export function usePing() { const [s, set] = useState(null); useEffect(() => { status().then(set, () => set('nada')); }, []); return [s, set]; }
/* Al abrir se renueva: el móvil puede cambiar de dirección, de cuenta o de idioma */
let done = false; export const renew = () => { if (done || !state.user || !can() || Notification.permission !== 'granted') return; done = true; sub().then(s => s && send(s)).catch(() => {}); };
navigator.serviceWorker?.addEventListener('message', e => { const [v, ...id] = String(e.data?.go || '').split('-'); if (v === 'sabado') go(v, id.join('-')); });
