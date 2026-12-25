// Ciudades del mundo (Natural Earth) para elegir sitio sin escribirlo todo
import { norm } from './lib.js';
let C, N;
export const cities = () => C ||= fetch('geo/cities.json').then(r => r.json()).catch(() => { C = null; return []; });
export const findCity = (list, city, country) => { const a = norm(city).trim(), b = norm(country).trim(); if (!a) return null; const m = list.filter(c => norm(c[0]) === a || norm(c[4]) === a); return m.find(c => b && [c[1], countryEs(c[1])].some(x => norm(x) === b)) || (b ? null : m[0]) || null; };
const FIX = { 'Congo (Kinshasa)': 'R. D. del Congo', 'Congo (Brazzaville)': 'Congo', 'Guinea Bissau': 'Guinea-Bisáu', 'The Gambia': 'Gambia', 'Curacao': 'Curazao', eSwatini: 'Esuatini', 'Sao Tome and Principe': 'Santo Tomé y Príncipe', 'Necw Zealand': 'Nueva Zelanda', 'Vatican': 'Vaticano', 'Saint Lucia': 'Santa Lucía', 'United States of America': 'Estados Unidos', 'Democratic Republic of the Congo': 'R. D. del Congo', 'Republic of the Congo': 'Congo', 'Republic of Serbia': 'Serbia', 'United Republic of Tanzania': 'Tanzania', 'Ivory Coast': 'Costa de Marfil', 'Macedonia': 'Macedonia del Norte', 'Turkey': 'Turquía', 'Czech Republic': 'Chequia', 'Myanmar': 'Myanmar', 'Bosnia and Herzegovina': 'Bosnia y Herzegovina', 'Trinidad and Tobago': 'Trinidad y Tobago', 'East Timor': 'Timor Oriental', 'The Bahamas': 'Bahamas', 'Swaziland': 'Esuatini', 'Palestine': 'Palestina', 'Hong Kong S.A.R.': 'Hong Kong', 'Macau S.A.R': 'Macao' };
export function countryEs(en) {
  if (!N) { N = { ...FIX }; try { const a = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' }), b = new Intl.DisplayNames(['es'], { type: 'region', fallback: 'none' }), L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; for (const x of L) for (const y of L) { const k = a.of(x + y); if (k) N[k] ||= b.of(x + y) || k; } } catch {} }
  return N[en] || en;
}
