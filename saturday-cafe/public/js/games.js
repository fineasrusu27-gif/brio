// Qué juegos hay y cuál toca. Quien lleva la app puede fijar el de hoy y quitar los que no quiera. Lo usan la app y el servidor
export const GAMES = [['tower', 'Apila las tazas'], ['word', 'Ordena las letras'], ['bloom', 'Moja todo el café'], ['pairs', 'Encuentra la pareja'], ['latte', 'Dibuja en tu café'],
  ['catch', 'Caza los granos'], ['fly', 'La taza voladora'], ['sugar', 'Rompe el azúcar'], ['line', 'La fila de granos'], ['order', 'Repite la comanda'], ['quiz', '¿Verdad o mentira?'], ['merge', 'Junta los cafés'], ['shot', 'Clava el espresso']];
export const SLUGS = GAMES.map(g => g[0]);
const ORDER = ['catch', 'tower', 'fly', 'word', 'merge', 'pairs', 'shot', 'sugar', 'bloom', 'quiz', 'line', 'order', 'latte'];
let own = {}; export const setGames = g => { own = g || {}; };
export const gamesNow = () => ({ day: own.day || '', id: own.id || '', off: own.off || [], free: own.free !== false });
export const inPlay = (g = own) => ORDER.filter(s => !g?.off?.includes(s));
/* El azar del juego. Al competir se siembra con el día, para que a todo el mundo le salga lo mismo */
export let R = Math.random; export const sow = t => { if (!t) { R = Math.random; return; } let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); R = () => { h = h + 0x6D2B79F5 | 0; let x = Math.imul(h ^ h >>> 15, 1 | h); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
/* Días contados desde 1970 según la fecha del móvil, y el lunes de esa semana */
export const dayNo = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), monday = n => n - (n + 3) % 7;
/* De cada marca a puntos, de 0 a 1.000, para poder sumar juegos distintos. [con cuánto se llega a 500, o «×» si es fijo; tope; segundos por punto como mínimo] */
const RULES = { tower: [12, 2000, .3], word: [8, 24, .5], bloom: ['×10', 100, .02], pairs: ['×10', 100, .05], catch: [25, 2000, .3], fly: [12, 2000, .6], sugar: [40, 5000, .03], line: [15, 400, .1], order: [7, 100, .5], quiz: ['×100', 10, .4], merge: [1200, 200000, .002], shot: [10, 2000, .6] };
export const scored = s => Object.hasOwn(RULES, s);
export const pointsOf = (s, n) => { const k = RULES[s][0]; return typeof k === 'string' ? n * +k.slice(1) : Math.round(1000 * n / (n + k)); };
/* ¿Se puede hacer esa marca en ese tiempo? */
export const possible = (s, n, secs) => Number.isInteger(n) && n >= 0 && n <= RULES[s][1] && secs + 1.5 >= n * RULES[s][2];
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const gameOf = (d = new Date(), g = own) => { if (g?.day === ymd(d) && SLUGS.includes(g.id)) return g.id; const L = inPlay(g), w = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) - 20813; return L[(w % L.length + L.length) % L.length] || 'tower'; };
export const gameName = s => GAMES.find(g => g[0] === s)[1];
/* Lo que llega del panel, comprobado: siempre queda alguno, y lo de siempre no se guarda */
export const cleanGames = g => { const off = SLUGS.filter(s => Array.isArray(g?.off) && g.off.includes(s)), o = { ...(/^\d{4}-\d\d-\d\d$/.test(g?.day) && SLUGS.includes(g.id) && { day: g.day, id: g.id }), ...(off.length && off.length < SLUGS.length && { off }), ...(g?.free === false && { free: false }) }; return Object.keys(o).length ? o : null; };
