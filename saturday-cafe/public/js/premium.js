// Premium: la IA y todo lo de más. Se gana invitando o con un código. Sin cuentas (dentro de claude.ai) no hay nada que ganar
import { html, sheet, closeSheet, go } from './lib.js';
import { circle, social } from './social.js';
export const premium = () => !social() || !!circle.me && (circle.me.owner || circle.me.forever || circle.me.until > Date.now());
export const PERKS = [['Barista IA', 'Pregúntale por tus cafés y recetas'], ['Recetas como imagen', 'Para mandarlas por WhatsApp'], ['Más huecos en tu perfil', 'Otra foto, tu cafetería y tu equipo']];
export const Perks = () => html`<ul class="perks">${PERKS.map(([a, b]) => html`<li><b>${a}</b><small>${b}</small></li>`)}</ul>`;
export const openPremium = () => sheet('Premium', () => html`<${Perks} /><p class="dim">Invita a 5 amigos y lo tienes un año. Con 10, para siempre.</p><div class="stack gap"><button class="btn" onClick=${() => { closeSheet(); go('invite'); }}>INVITAR</button><button class="btn line" onClick=${() => { closeSheet(); go('codes'); }}>Tengo un código</button></div>`);
