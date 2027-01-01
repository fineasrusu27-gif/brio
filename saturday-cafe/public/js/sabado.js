// El Sábado: qué café toca, cuándo abre y cuándo cierra. Lo usan la app y el servidor, con la misma hora para todos (la de Madrid)
export const CLOSE = 21, ZONE = 'Europe/Madrid', H = 36e5;
/* En español y en inglés: los avisos del móvil los escribe el servidor */
export const SABS = [['Cortado', 'Cortado', 'Cortado'], ['Latte art', 'Latte art', 'Latte art'], ['Filtro', 'Filter', 'Filtru'], ['Espresso', 'Espresso', 'Espresso'], ['Café con leche', 'Latte', 'Cafea cu lapte'], ['Café con hielo', 'Iced coffee', 'Cafea cu gheață'], ['Cappuccino', 'Cappuccino', 'Cappuccino'], ['Tu taza favorita', 'Your favourite cup', 'Ceașca ta preferată']];
export const sabName = (t, l) => SABS.find(x => x[0] === t)?.[{ en: 1, ro: 2 }[l] || 0] || t;
const F = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
/* La fecha y la hora de Madrid en ese momento, y al revés */
export const madrid = t => { const p = Object.fromEntries(F.formatToParts(t).map(x => [x.type, x.value])), date = `${p.year}-${p.month}-${p.day}`; return { date, hour: +p.hour, min: +p.minute, dow: new Date(date + 'T00:00Z').getUTCDay() }; };
export const atMadrid = (date, hour) => { const u = Date.parse(date + 'T00:00Z') + hour * H, off = t => { const m = madrid(t); return Date.parse(m.date + 'T00:00Z') + (m.hour * 60 + m.min) * 6e4 - Math.floor(t / 6e4) * 6e4; }; let t = u - off(u); t = u - off(t); return t; };
export const plusDays = (date, n) => new Date(Date.parse(date + 'T12:00Z') + n * 24 * H).toISOString().slice(0, 10);
/* antes: de lunes a viernes. hoy: el sábado hasta las 21:00. noche: desde las 21:00 y todo el domingo */
export function sabado(t = Date.now()) {
  const { date, dow } = madrid(t), day = plusDays(date, dow === 0 ? -1 : 6 - dow), opens = atMadrid(day, 0), closes = atMadrid(day, CLOSE);
  return { day, opens, closes, phase: t < opens ? 'antes' : t < closes ? 'hoy' : 'noche', last: t < closes ? plusDays(day, -7) : day, next: t < closes ? day : plusDays(day, 7) };
}
/* Cada semana toca el siguiente, salvo que quien lleva la app elija otro para ese día */
export const sabOf = (day, own) => own?.[day] ? own[day] : SABS[((Math.round((Date.parse(day) - Date.parse('2027-01-02')) / (168 * H)) % SABS.length) + SABS.length) % SABS.length][0];
/* Sábados seguidos. El que todavía está abierto no rompe la cuenta */
export const run = (days, day) => { const D = new Set(days); let n = 0, d = D.has(day) ? day : plusDays(day, -7); while (D.has(d)) { n++; d = plusDays(d, -7); } return n; };
/* Los tres avisos del móvil: el viernes a las 18:00, el sábado a las 10:00 y cuando hay resultado */
export const PUSHES = { vie: [5, 18], sab: [6, 10], fin: [6, 21] };
export function pushAt(t = Date.now()) {
  const m = madrid(t), k = Object.keys(PUSHES).find(k => PUSHES[k][0] === m.dow && m.hour >= PUSHES[k][1] && m.hour < PUSHES[k][1] + 3); return k ? { k, day: sabado(t).day } : null;
}
const SAY = {
  es: c => ({ vie: ['¿Nos vemos el sábado?', `Mañana toca ${c}. Todos hacemos el mismo.`], sab: [`Es sábado: ${c}`, 'Haz el tuyo y sube la foto antes de las 21:00.'], fin: ['Ya hay resultado', 'Mira qué tazas han gustado más hoy.'] }),
  en: c => ({ vie: ['See you on Saturday?', `Tomorrow it’s ${c}. Everyone makes the same one.`], sab: [`It’s Saturday: ${c}`, 'Make yours and post the photo before 21:00.'], fin: ['We have a winner', 'See which cups people liked most today.'] }),
  ro: c => ({ vie: ['Ne vedem sâmbătă?', `Mâine facem ${c}. Toți la fel.`], sab: [`E sâmbătă: ${c}`, 'Fă-o pe a ta și încarcă poza înainte de 21:00.'], fin: ['Avem rezultatul', 'Vezi ce cești au plăcut cel mai mult azi.'] }),
};
export const pushText = (k, t, l) => { const c = sabName(t, l); return (SAY[l] || SAY.es)(c[0].toLowerCase() + c.slice(1))[k]; };
