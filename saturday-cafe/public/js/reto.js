// El reto de la semana: cada lunes, otro dibujo. La app y el servidor cuentan las semanas igual
const D = 864e5, MONDAY = Date.UTC(2026, 0, 5);
export const weekOf = (t = Date.now()) => Math.floor((t - MONDAY) / (7 * D)), weekStart = w => MONDAY + w * 7 * D;
export const RETOS = ['Corazón', 'Hoja', 'Tulipán', 'Cortado', 'Cisne', 'Café con leche', 'Espresso', 'Dibujo libre'];
/* El que elige quien lleva la app para una semana concreta */
let own = null; export const setReto = r => { own = r || null; };
export const retoOf = (w = weekOf()) => own?.week === w ? own.t : RETOS[((w % RETOS.length) + RETOS.length) % RETOS.length];
export const daysLeft = (t = Date.now()) => Math.max(1, Math.ceil((weekStart(weekOf(t) + 1) - t) / D));
