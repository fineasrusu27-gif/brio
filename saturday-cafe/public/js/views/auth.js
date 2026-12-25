import { html, useState, toast } from '../lib.js';
import { api, backend, stretch } from '../store.js';
import { Wordmark } from '../ui.js';
import { HELLO } from '../intro.js';
import { BOX, SHAPE } from '../logo.js';
const Cups = () => html`<svg class="cups" viewBox=${BOX} aria-hidden="true"><path d=${SHAPE} fill="currentColor" fill-rule="evenodd" /></svg>`;
const MSG = { existe: 'Ya hay una cuenta con ese correo. Inicia sesión.', credenciales: 'El correo o la contraseña no coinciden.', codigo: 'El código no corresponde a ese correo.', email: 'Revisa el correo: no parece válido.', limite: 'Demasiados intentos. Espera un rato y vuelve a probar.', red: 'No hay conexión con el servidor.' };
const T = { login: ['Iniciar sesión', 'Entrar'], register: ['Crear cuenta', 'Crear cuenta'], reset: ['Recuperar acceso', 'Cambiar contraseña'] };
export const Recovery = ({ code, onDone }) => html`<div class="stack gap"><h2>Guarda este código</h2><p class="dim">Es la única forma de recuperar tu cuenta si olvidas la contraseña. No se vuelve a mostrar.</p><p class="code" translate="no">${code}</p><button class="btn line" onClick=${() => navigator.clipboard.writeText(code).then(() => toast('Código copiado'), () => toast('Selecciona el código y cópialo'))}>Copiar código</button><button class="btn" onClick=${onDone}>Ya lo he guardado</button></div>`;
export function Gate() {
  const [mode, setMode] = useState(null), [d, set] = useState({ email: '', pass: '', name: '', code: '' }), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [rec, setRec] = useState(null);
  const f = k => ({ value: d[k], onInput: e => set({ ...d, [k]: e.target.value }) });
  const send = async e => {
    e.preventDefault(); setErr(''); if (mode !== 'login' && d.pass.length < 8) return setErr('La contraseña necesita al menos 8 caracteres.'); setBusy(true);
    try { const r = await api(mode, { email: d.email.trim(), key: await stretch(d.email, d.pass), name: d.name, code: d.code }); if (r.recovery) setRec(r); else await backend.enter(r); }
    catch (x) { setErr(MSG[x.code] || 'Algo ha fallado. Vuelve a intentarlo.'); } setBusy(false);
  };
  if (rec) return html`<main class="gate"><div class="mark"><${Wordmark} /></div><${Recovery} code=${rec.recovery} onDone=${() => backend.enter(rec)} /></main>`;
  return html`<main class="gate hello"><${Cups} /><h1 class="huge" aria-label="Saturday Cafe. See you on Saturday?">${HELLO.map(w => html`<span aria-hidden="true">${w}</span>`)}</h1>${!mode ? html`<div class="stack gap"><button class="btn" onClick=${() => setMode('register')}>CREAR CUENTA</button><button class="btn line" onClick=${() => setMode('login')}>Ya tengo cuenta</button></div>`
    : html`<form onSubmit=${send} class="form"><h2>${T[mode][0]}</h2>${mode === 'register' && html`<div class="field"><label for="a-name">Nombre</label><input id="a-name" autocomplete="given-name" maxlength="60" ...${f('name')} /></div>`}<div class="field"><label for="a-email">Correo</label><input id="a-email" type="email" required autocomplete="email" ...${f('email')} /></div>${mode === 'reset' && html`<div class="field"><label for="a-code">Código de recuperación</label><input id="a-code" required autocomplete="off" autocapitalize="characters" ...${f('code')} /></div>`}<div class="field"><label for="a-pass">${mode === 'reset' ? 'Contraseña nueva' : 'Contraseña'}</label><input id="a-pass" type="password" required autocomplete=${mode === 'login' ? 'current-password' : 'new-password'} ...${f('pass')} /></div>${err && html`<p class="err" role="alert">${err}</p>`}<button class="btn" disabled=${busy}>${busy ? 'Un momento…' : T[mode][1]}</button><div class="two">${mode === 'login' ? html`<button type="button" class="txt" onClick=${() => { setErr(''); setMode('register'); }}>Crear cuenta</button><button type="button" class="txt" onClick=${() => { setErr(''); setMode('reset'); }}>Olvidé la contraseña</button>` : html`<button type="button" class="txt" onClick=${() => { setErr(''); setMode('login'); }}>Ya tengo cuenta</button>`}</div></form>`}</main>`;
}
