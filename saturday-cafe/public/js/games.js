// Qué juegos hay y cuál toca. Quien lleva la app puede fijar el de hoy y quitar los que no quiera. Lo usan la app y el servidor
export const GAMES = [['tower', 'Apila las tazas'], ['word', 'Ordena las letras'], ['bloom', 'Moja todo el café'], ['pairs', 'Encuentra la pareja'], ['latte', 'Dibuja en tu café'],
  ['catch', 'Caza los granos'], ['fly', 'La taza voladora'], ['sugar', 'Rompe el azúcar'], ['line', 'La fila de granos'], ['order', 'Repite la comanda'], ['quiz', '¿Verdad o mentira?'], ['merge', 'Junta los cafés'], ['shot', 'Clava el espresso']];
export const SLUGS = GAMES.map(g => g[0]);
const ORDER = ['catch', 'tower', 'fly', 'word', 'merge', 'pairs', 'shot', 'sugar', 'bloom', 'quiz', 'line', 'order', 'latte'];
let own = {}; export const setGames = g => { own = g || {}; };
export const gamesNow = () => ({ day: own.day || '', id: own.id || '', off: own.off || [], free: own.free !== false });
export const inPlay = () => ORDER.filter(s => !own.off?.includes(s));
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const gameOf = (d = new Date()) => { if (own.day === ymd(d) && SLUGS.includes(own.id)) return own.id; const L = inPlay(), w = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) - 20813; return L[(w % L.length + L.length) % L.length] || 'tower'; };
export const gameName = s => GAMES.find(g => g[0] === s)[1];
/* Lo que llega del panel, comprobado: siempre queda alguno, y lo de siempre no se guarda */
export const cleanGames = g => { const off = SLUGS.filter(s => Array.isArray(g?.off) && g.off.includes(s)), o = { ...(/^\d{4}-\d\d-\d\d$/.test(g?.day) && SLUGS.includes(g.id) && { day: g.day, id: g.id }), ...(off.length && off.length < SLUGS.length && { off }), ...(g?.free === false && { free: false }) }; return Object.keys(o).length ? o : null; };
