// Grabar un audio corto y mandarlo a pasar a texto. Sale siempre como WAV de 16 kHz, para que dé igual el móvil
import { api } from './store.js';
import { lang } from './lib.js';
export const MAX = 60, canTalk = () => !!navigator.mediaDevices?.getUserMedia && !!window.MediaRecorder;
const fail = code => Object.assign(new Error(code), { code });
/* onLevel recibe el volumen, de 0 a 1, para dibujarlo */
export async function record(onLevel) {
  let s; try { s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch { throw fail('micro'); }
  const cx = new (window.AudioContext || window.webkitAudioContext)(), an = cx.createAnalyser(), rec = new MediaRecorder(s), parts = [], buf = new Uint8Array(an.fftSize = 512); let on = true;
  cx.createMediaStreamSource(s).connect(an); rec.ondataavailable = e => e.data.size && parts.push(e.data); rec.start(250);
  const beat = () => { if (!on) return; an.getByteTimeDomainData(buf); let m = 0; for (const v of buf) m = Math.max(m, Math.abs(v - 128)); onLevel(Math.min(1, m / 70)); setTimeout(beat, 80); }; beat();
  const stop = () => new Promise(ok => { if (!on) return ok(null); on = false; rec.onstop = () => { s.getTracks().forEach(t => t.stop()); cx.close().catch(() => {}); ok(new Blob(parts, { type: rec.mimeType })); }; rec.state === 'inactive' ? rec.onstop() : rec.stop(); });
  return { stop };
}
async function wav(blob) {
  const cx = new (window.AudioContext || window.webkitAudioContext)(); let a; try { a = await cx.decodeAudioData(await blob.arrayBuffer()); } catch { throw fail('voz'); } finally { cx.close().catch(() => {}); }
  const n = Math.floor(Math.min(a.duration, MAX + 1) * 16000); if (n < 6400) throw fail('mudo');
  const off = new OfflineAudioContext(1, n, 16000), src = off.createBufferSource(); src.buffer = a; src.connect(off.destination); src.start(); const x = (await off.startRendering()).getChannelData(0), v = new DataView(new ArrayBuffer(44 + n * 2)), t = (i, s) => [...s].forEach((c, k) => v.setUint8(i + k, c.charCodeAt(0)));
  t(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); t(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); const u = new Uint8Array(v.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s);
}
export async function hear(blob) { const { text } = await api('voice', { audio: await wav(blob), lang }); if (!text) throw fail('mudo'); return text; }
