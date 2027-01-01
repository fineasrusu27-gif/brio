// Personas, seguidores, muro, comentarios e invitaciones. Nadie aparece ante los demás hasta que elige un @usuario.
import { OWN, golden, GIFTS, FREE, fit, gifted, made, isFrame, isCover, baseOf } from '../public/js/themes.js';
import { weekOf } from '../public/js/reto.js';
import { cleanGames, scored, pointsOf, possible, monday, gameOf, inPlay, SLUGS } from '../public/js/games.js';
import { sabado, sabOf, atMadrid, CLOSE, run as inARow } from '../public/js/sabado.js';
import { keys, okPush } from './push.js';
export const SOCIAL_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS members (user_id TEXT PRIMARY KEY, pid TEXT UNIQUE NOT NULL, code TEXT UNIQUE NOT NULL, handle TEXT UNIQUE, name TEXT NOT NULL, bio TEXT NOT NULL DEFAULT '', owner INTEGER NOT NULL DEFAULT 0, year INTEGER NOT NULL DEFAULT 0, ai_until INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS friends (a TEXT NOT NULL, b TEXT NOT NULL, state TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (a, b)) WITHOUT ROWID`,
  `CREATE INDEX IF NOT EXISTS friends_b ON friends (b)`,
  `CREATE TABLE IF NOT EXISTS posts (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, text TEXT NOT NULL, recipe TEXT, photo TEXT, scope TEXT NOT NULL, created INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS posts_when ON posts (created)`,
  `CREATE INDEX IF NOT EXISTS posts_user ON posts (user_id, created)`,
  `CREATE INDEX IF NOT EXISTS posts_photo ON posts (photo)`,
  `CREATE TABLE IF NOT EXISTS likes (post_id TEXT NOT NULL, user_id TEXT NOT NULL, PRIMARY KEY (post_id, user_id)) WITHOUT ROWID`,
  `CREATE TABLE IF NOT EXISTS reports (post_id TEXT NOT NULL, user_id TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (post_id, user_id)) WITHOUT ROWID`,
  `CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY, post_id TEXT NOT NULL, user_id TEXT NOT NULL, text TEXT NOT NULL, created INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS comments_post ON comments (post_id, created)`,
  `CREATE INDEX IF NOT EXISTS comments_user ON comments (user_id)`,
  `CREATE TABLE IF NOT EXISTS invites (user_id TEXT PRIMARY KEY, by_id TEXT NOT NULL, ok INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS invites_by ON invites (by_id)`,
  `CREATE TABLE IF NOT EXISTS profiles (user_id TEXT PRIMARY KEY, photo TEXT, art TEXT, cover TEXT NOT NULL DEFAULT '', coffee TEXT, recipe TEXT)`,
  `CREATE TABLE IF NOT EXISTS pins (user_id TEXT PRIMARY KEY, data TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS events (user_id TEXT NOT NULL, by_id TEXT NOT NULL, kind TEXT NOT NULL, ref TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (user_id, by_id, kind, ref)) WITHOUT ROWID`,
  `CREATE INDEX IF NOT EXISTS events_by ON events (by_id)`,
  `CREATE TABLE IF NOT EXISTS looks (user_id TEXT PRIMARY KEY, frame TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS prizes (user_id TEXT NOT NULL, item TEXT NOT NULL, PRIMARY KEY (user_id, item)) WITHOUT ROWID`,
  `CREATE TABLE IF NOT EXISTS gifts (code TEXT PRIMARY KEY, items TEXT NOT NULL, uses INTEGER NOT NULL, created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS rates (post_id TEXT NOT NULL, user_id TEXT NOT NULL, n INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (post_id, user_id)) WITHOUT ROWID`,
  `CREATE INDEX IF NOT EXISTS rates_user ON rates (user_id)`,
  `CREATE TABLE IF NOT EXISTS entries (post_id TEXT PRIMARY KEY, week INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS entries_week ON entries (week)`,
  `CREATE TABLE IF NOT EXISTS bulletin (id TEXT PRIMARY KEY, text TEXT NOT NULL, created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS limits (user_id TEXT PRIMARY KEY, data TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS tags (user_id TEXT PRIMARY KEY, data TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS figures (user_id TEXT PRIMARY KEY, data TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS plays (user_id TEXT NOT NULL, day INTEGER NOT NULL, game TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, pts INTEGER NOT NULL DEFAULT 0, began INTEGER NOT NULL, done INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day, game)) WITHOUT ROWID`,
  `CREATE INDEX IF NOT EXISTS plays_day ON plays (day)`,
  `CREATE TABLE IF NOT EXISTS voices (id TEXT PRIMARY KEY, text TEXT NOT NULL, day TEXT NOT NULL, seen INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID`, // anónimo: ni quién ni a qué hora
  /* El Sábado: una foto por persona y día. «open» vale 1 hasta que hay resultado: mientras, solo la ve quien ha subido la suya */
  `CREATE TABLE IF NOT EXISTS sats (user_id TEXT NOT NULL, day TEXT NOT NULL, post_id TEXT NOT NULL, open INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (user_id, day)) WITHOUT ROWID`,
  `CREATE INDEX IF NOT EXISTS sats_post ON sats (post_id)`,
  `CREATE INDEX IF NOT EXISTS sats_day ON sats (day)`,
  `CREATE TABLE IF NOT EXISTS crowns (user_id TEXT PRIMARY KEY, until INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS pushes (endpoint TEXT PRIMARY KEY, user_id TEXT NOT NULL, p256dh TEXT NOT NULL, auth TEXT NOT NULL, lang TEXT NOT NULL, sent TEXT NOT NULL DEFAULT '')`,
  `CREATE INDEX IF NOT EXISTS pushes_user ON pushes (user_id)`,
  `CREATE TABLE IF NOT EXISTS closed (user_id TEXT PRIMARY KEY)`,
  `CREATE TABLE IF NOT EXISTS gift_uses (code TEXT NOT NULL, user_id TEXT NOT NULL, PRIMARY KEY (code, user_id)) WITHOUT ROWID`,
];
export const FOREVER = 9e15, YEAR_AT = 5, LIFE_AT = 10;
const DAY = 864e5, HIDE_AT = 3, OWNERS = 3, PAGE = 40;
const AB = 'abcdefghjkmnpqrstuvwxyz23456789', short = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => AB[b % AB.length]).join('');
const FACE = u => `(SELECT x.photo FROM profiles x WHERE x.user_id = ${u}) face, (SELECT x.frame FROM looks x WHERE x.user_id = ${u}) frame, (SELECT x.owner FROM members x WHERE x.user_id = ${u}) boss, (SELECT x.data FROM tags x WHERE x.user_id = ${u}) tag, EXISTS (SELECT 1 FROM crowns x WHERE x.user_id = ${u} AND x.until > unixepoch() * 1000) win`;
/* Cómo se ve a cada persona. El oro y «Fundador» son solo de quien lleva la app */
const seen = r => ({ pid: r.pid, handle: r.handle, name: r.name, face: r.face, frame: fit(r.frame, r.boss), ...(r.win && { win: true }), ...(r.boss && { boss: true, ...(r.tag && { tag: JSON.parse(r.tag) }) }) });
/* Marcos y fondos premium: solo con código. Los de fundador son de quien lleva la app y no se regalan */
const tagOf = async (db, id) => { const t = await db.prepare(`SELECT data FROM tags WHERE user_id = ?`).bind(id).first('data'); return t ? JSON.parse(t) : undefined; };
const owned = async (db, m) => { const L = (await db.prepare(`SELECT item FROM prizes WHERE user_id = ? ORDER BY item`).bind(m.user_id).all()).results.map(x => x.item); return m.owner ? [...new Set(L.filter(k => made(baseOf(k))).map(k => fit(k, true))), ...OWN, ...GIFTS] : gifted(L); };
/* Qué se puede regalar: las colecciones, lo diseñado en el taller (menos el oro) y Premium */
const pick = L => Array.isArray(L) ? [...new Set(L)].filter(i => typeof i === 'string' && (i === 'premium' || GIFTS.includes(i) || (made(baseOf(i)) && fit(i) === i))).slice(0, 60) : [];
/* Un marco se lleva tal como se regaló: retocarlo es solo de quien lleva la app. */
const mayFrame = (f, m, L) => m.owner ? isFrame(f) && fit(f, true) === f : L.some(i => i === f && isFrame(i));
const mayCover = (c, m, L) => FREE.includes(c) || (fit(c, m.owner) === c && isCover(c) && (!!m.owner || L.includes(c)));
/* Los diseños de antes podían llevar un objeto detrás («bx_rose_glow+crown1»): cuentan como el mismo fondo */
const SAME = (col, n) => `(${col} = ?${n} OR substr(${col}, 1, length(?${n}) + 1) = ?${n} || '+')`;
const RESERVED = /saturday|admin|soporte|support|oficial|official/;
const str = (v, n) => typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f]/g, '').trim().slice(0, n) : '';
const no = (v, max = 1e5) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= max ? v : undefined;

export async function member(db, u) {
  const q = db.prepare(`SELECT * FROM members WHERE user_id = ?`).bind(u.id), m = await q.first(); if (m) return m;
  await db.prepare(`INSERT OR IGNORE INTO members (user_id, pid, code, name) VALUES (?, ?, ?, ?)`).bind(u.id, short(12), short(8), u.name).run(); return q.first();
}
/* Una invitación cuenta cuando la persona invitada ya ha apuntado algún café */
const REAL = `EXISTS (SELECT 1 FROM docs d WHERE d.user_id = invites.user_id AND d.data IS NOT NULL AND (d.kind IN ('coffee', 'brew', 'tasting') OR (d.kind = 'day' AND d.data LIKE '%"cups":[{%')))`;
/* Permisos que quien lleva la app le ha quitado a una persona: post, talk, rate, ai, hide (no sale en Todos) y out (no puede entrar) */
export const LIMITS = ['post', 'talk', 'rate', 'ai', 'hide', 'out'];
export const limitsOf = async (db, id) => JSON.parse(await db.prepare(`SELECT data FROM limits WHERE user_id = ?`).bind(id).first('data') || '{}');
export async function perks(db, u) { const [r, l] = await Promise.all([perks0(db, u), limitsOf(db, u.id)]); return r.ai && !r.m.owner && l.ai ? { ...r, ai: false } : r; }
async function perks0(db, u) {
  /* Solo se escribe si alguna invitación acaba de contar: escribir en cada visita hacía lenta la app */
  const [m, c] = await Promise.all([member(db, u), db.prepare(`SELECT COALESCE(SUM(ok), 0) n, COUNT(*) t, COALESCE(SUM(ok = 0 AND ${REAL}), 0) due FROM invites WHERE by_id = ?`).bind(u.id).first()]), now = Date.now();
  if (c.due) { await db.prepare(`UPDATE invites SET ok = 1 WHERE by_id = ? AND ok = 0 AND ${REAL}`).bind(u.id).run(); c.n += c.due; }
  if (c.n >= LIFE_AT && m.ai_until < FOREVER) m.ai_until = FOREVER; else if (c.n >= YEAR_AT && !m.year) { m.year = 1; m.ai_until = Math.max(m.ai_until, now + 365 * DAY); } else return { m, count: c.n, waiting: c.t - c.n, ai: !!m.owner || m.ai_until > now };
  await db.prepare(`UPDATE members SET year = 1, ai_until = MAX(ai_until, ?) WHERE user_id = ?`).bind(m.ai_until, u.id).run();
  return { m, count: c.n, waiting: c.t - c.n, ai: true };
}
export async function invited(db, u, code) { // al crear la cuenta desde un enlace: se apunta la invitación y quedan como amigos
  const by = /^[a-z0-9]{8}$/.test(code || '') && await db.prepare(`SELECT user_id FROM members WHERE code = ?`).bind(code).first('user_id'); if (!by) return;
  await member(db, u); const now = Date.now(), f = db.prepare(`INSERT OR REPLACE INTO friends VALUES (?, ?, 'ok', ?)`);
  await db.batch([db.prepare(`INSERT OR IGNORE INTO invites (user_id, by_id, created) VALUES (?, ?, ?)`).bind(u.id, by, now), f.bind(u.id, by, now), f.bind(by, u.id, now), event(db, by, u.id, 'joined')]);
}
/* Lo que pasa contigo: me gusta, amistades aceptadas y quien entra con tu enlace. Los comentarios salen de su propia tabla */
const event = (db, to, by, kind, ref = '') => db.prepare(`INSERT OR IGNORE INTO events SELECT ?1, ?2, ?3, ?4, ?5 WHERE ?1 != ?2`).bind(to, by, kind, ref, Date.now());
/* Lo que quien lleva la app decide para todos: registro cerrado («paused») el reto de una semana («reto») y los juegos («games»). «quiet:id», sin avisos de cuentas nuevas */
const setting = (db, k) => db.prepare(`SELECT v FROM settings WHERE k = ?`).bind(k).first('v'), setTo = (db, k, v) => v ? db.prepare(`INSERT OR REPLACE INTO settings VALUES (?, ?)`).bind(k, v) : db.prepare(`DELETE FROM settings WHERE k = ?`).bind(k);
/* Hasta cuándo se pide feedback. La fecha hace también de nombre de cada petición */
const asking = env => Date.parse(env.FEEDBACK_UNTIL) > Date.now() ? env.FEEDBACK_UNTIL : null;
/* La hora del servidor. Solo en las pruebas (SAB_TEST) se puede mover, para ver cada momento del sábado */
const clock = (req, env) => env.SAB_TEST && +req?.headers.get('x-sab-now') || Date.now();
/* Al cerrar un sábado se guarda el resultado, una sola vez: las tres mejores, y un marco especial de una semana para la primera */
let closed = ''; // el último sábado que este servidor ya ha visto cerrado: no hace falta volver a mirarlo
export async function settle(db, now) {
  const { last } = sabado(now); if (closed === last) return; const { results } = await db.prepare(`SELECT DISTINCT day FROM sats WHERE open = 1 AND day <= ?`).bind(last).all();
  for (const { day } of results) {
    const all = (await db.prepare(`SELECT p.id, p.user_id, COUNT(r.n) votes, COALESCE(AVG(r.n), 0) avg FROM sats s JOIN posts p ON p.id = s.post_id LEFT JOIN rates r ON r.post_id = p.id WHERE s.day = ? AND (SELECT COUNT(*) FROM reports x WHERE x.post_id = p.id) < ${HIDE_AT} AND NOT EXISTS (SELECT 1 FROM limits z WHERE z.user_id = p.user_id AND (json_extract(z.data, '$.out') = 1 OR json_extract(z.data, '$.hide') = 1)) GROUP BY p.id ORDER BY votes > 0 DESC, (avg * votes + 6) / (votes + 2) DESC, votes DESC, p.created LIMIT 500`).bind(day).all()).results, top = all.filter(x => x.votes).slice(0, 3);
    /* La clasificación se queda como estaba al cerrar: las notas de después no la mueven */
    await db.prepare(`INSERT OR IGNORE INTO settings VALUES (?, ?)`).bind('tab:' + day, JSON.stringify(all.map(x => [x.id, x.votes, Math.round(x.avg * 10) / 10]))).run();
    const r = await db.prepare(`INSERT OR IGNORE INTO settings VALUES (?, ?)`).bind('win:' + day, JSON.stringify(top.map(x => x.id))).run();
    await db.batch([...(r.meta.changes && top[0] && day === last ? [db.prepare(`DELETE FROM crowns`), db.prepare(`INSERT INTO crowns VALUES (?, ?)`).bind(top[0].user_id, atMadrid(day, CLOSE) + 7 * DAY)] : []), db.prepare(`UPDATE sats SET open = 0 WHERE day = ?`).bind(day)]);
  }
  closed = last;
}
/* Lo justo para la tarjeta de Inicio */
const sabNow = async (db, uid, now) => {
  await settle(db, now); const s = sabado(now), day = s.phase === 'noche' ? s.last : s.day, [mine, x] = await Promise.all([setting(db, 'sab'), db.prepare(`SELECT COUNT(*) n, MAX(CASE WHEN user_id = ?2 THEN post_id END) mine FROM sats WHERE day = ?1`).bind(day, uid).first()]), own = JSON.parse(mine || 'null');
  return { day: s.day, next: s.next, phase: s.phase, opens: s.opens, closes: s.closes, now, t: sabOf(s.day, own), tn: sabOf(s.next, own), n: x.n, mine: x.mine || null };
};
export const paused = async db => !!await setting(db, 'paused');
const reto = async db => { const r = JSON.parse(await setting(db, 'reto') || 'null'); return r?.week === weekOf() ? r : null; };
/* Cuenta nueva: aviso privado para quien lleva la app. Si entró con su enlace, ya le llega ese aviso */
export async function welcome(db, u) { await member(db, u); await db.prepare(`INSERT OR IGNORE INTO events SELECT m.user_id, ?1, 'new', '', ?2 FROM members m WHERE m.owner = 1 AND m.user_id != ?1 AND NOT EXISTS (SELECT 1 FROM settings s WHERE s.k = 'quiet:' || m.user_id) AND NOT EXISTS (SELECT 1 FROM invites i WHERE i.user_id = ?1 AND i.by_id = m.user_id)`).bind(u.id, Date.now()).run(); }
export const forget = (db, id) => [
  setTo(db, 'quiet:' + id, ''),
  db.prepare(`DELETE FROM reports WHERE post_id IN (SELECT id FROM comments WHERE user_id = ?1 OR post_id IN (SELECT id FROM posts WHERE user_id = ?1))`).bind(id), db.prepare(`DELETE FROM comments WHERE user_id = ?1 OR post_id IN (SELECT id FROM posts WHERE user_id = ?1)`).bind(id),
  ...['closed', 'limits', 'tags', 'figures', 'plays', 'sats', 'crowns', 'pushes'].map(t => db.prepare(`DELETE FROM ${t} WHERE user_id = ?`).bind(id)), db.prepare(`DELETE FROM rates WHERE user_id = ?1 OR post_id IN (SELECT id FROM posts WHERE user_id = ?1)`).bind(id), db.prepare(`DELETE FROM entries WHERE post_id IN (SELECT id FROM posts WHERE user_id = ?1)`).bind(id),
  db.prepare(`DELETE FROM likes WHERE user_id = ?1 OR post_id IN (SELECT id FROM posts WHERE user_id = ?1)`).bind(id), db.prepare(`DELETE FROM reports WHERE user_id = ?1 OR post_id IN (SELECT id FROM posts WHERE user_id = ?1)`).bind(id),
  db.prepare(`DELETE FROM posts WHERE user_id = ?`).bind(id), db.prepare(`DELETE FROM friends WHERE a = ?1 OR b = ?1`).bind(id), db.prepare(`DELETE FROM invites WHERE user_id = ?1 OR by_id = ?1`).bind(id), ...['profiles', 'looks', 'prizes', 'gift_uses', 'pins'].map(t => db.prepare(`DELETE FROM ${t} WHERE user_id = ?`).bind(id)), db.prepare(`DELETE FROM events WHERE user_id = ?1 OR by_id = ?1 OR ref IN (SELECT id FROM posts WHERE user_id = ?1)`).bind(id), db.prepare(`DELETE FROM members WHERE user_id = ?`).bind(id)];

/* En `friends`, una fila «ok» de a hacia b es que a sigue a b. Amistad es que se sigan entre sí. Lo de «solo amigos» pide las dos, para que no se vea con solo pulsar Seguir */
const FOLLOW = `EXISTS (SELECT 1 FROM friends f WHERE f.a = ?1 AND f.b = p.user_id AND f.state = 'ok')`, FRIEND = `(${FOLLOW} AND EXISTS (SELECT 1 FROM friends f WHERE f.a = p.user_id AND f.b = ?1 AND f.state = 'ok'))`;
const FANS = 10000; // con cuántos seguidores empieza el perfil de quien lleva la app
const SEEN = `(p.user_id = ?1 OR (((p.scope = 'all' AND (${FOLLOW} OR (NOT EXISTS (SELECT 1 FROM closed z WHERE z.user_id = p.user_id) AND NOT EXISTS (SELECT 1 FROM limits z WHERE z.user_id = p.user_id AND json_extract(z.data, '$.hide') = 1)))) OR ${FRIEND}) AND NOT EXISTS (SELECT 1 FROM friends f WHERE f.state = 'block' AND ((f.a = ?1 AND f.b = p.user_id) OR (f.b = ?1 AND f.a = p.user_id))) AND NOT EXISTS (SELECT 1 FROM reports r WHERE r.post_id = p.id AND r.user_id = ?1) AND (SELECT COUNT(*) FROM reports r WHERE r.post_id = p.id) < ${HIDE_AT} AND (NOT EXISTS (SELECT 1 FROM sats s WHERE s.post_id = p.id AND s.open = 1) OR EXISTS (SELECT 1 FROM sats s JOIN sats y ON y.day = s.day AND y.user_id = ?1 WHERE s.post_id = p.id))))`;
/* Quién sale en el ranking: quien tiene @usuario. Una cuenta privada solo la ve quien la sigue */
const RANKED = `(g.user_id = ?1 OR (m.handle IS NOT NULL AND g.done > 0 AND NOT EXISTS (SELECT 1 FROM friends f WHERE f.state = 'block' AND ((f.a = ?1 AND f.b = g.user_id) OR (f.b = ?1 AND f.a = g.user_id))) AND NOT EXISTS (SELECT 1 FROM limits z WHERE z.user_id = g.user_id AND json_extract(z.data, '$.out') = 1) AND (EXISTS (SELECT 1 FROM friends f WHERE f.a = ?1 AND f.b = g.user_id AND f.state = 'ok') OR (NOT EXISTS (SELECT 1 FROM closed z WHERE z.user_id = g.user_id) AND NOT EXISTS (SELECT 1 FROM limits z WHERE z.user_id = g.user_id AND json_extract(z.data, '$.hide') = 1)))))`;
const dayOk = n => Number.isInteger(n) && Math.abs(n * DAY + DAY / 2 - Date.now()) < DAY / 2 + 14.5 * 36e5; // el día de cualquier huso horario
/* Un comentario se ve si no hay bloqueo entre las dos personas ni demasiadas denuncias */
const HEARD = `(c.user_id = ?1 OR (NOT EXISTS (SELECT 1 FROM friends f WHERE f.state = 'block' AND ((f.a = ?1 AND f.b = c.user_id) OR (f.b = ?1 AND f.a = c.user_id))) AND NOT EXISTS (SELECT 1 FROM reports r WHERE r.post_id = c.id AND r.user_id = ?1) AND (SELECT COUNT(*) FROM reports r WHERE r.post_id = c.id) < ${HIDE_AT}))`;
const COLS = `(SELECT COUNT(*) FROM rates r WHERE r.post_id = p.id) votes, (SELECT AVG(r.n) FROM rates r WHERE r.post_id = p.id) avg, (SELECT r.n FROM rates r WHERE r.post_id = p.id AND r.user_id = ?1) gave, (SELECT e.week FROM entries e WHERE e.post_id = p.id) week, EXISTS (SELECT 1 FROM sats s WHERE s.post_id = p.id) sab, (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND ${HEARD}) talk, (SELECT json_object('name', w.name, 'text', c.text) FROM comments c JOIN members w ON w.user_id = c.user_id WHERE c.post_id = p.id AND ${HEARD} ORDER BY c.created DESC LIMIT 1) last, p.id, p.text, p.recipe, p.photo, p.scope, p.created, m.pid, m.handle, m.name, ${FACE('p.user_id')}, (p.user_id = ?1) mine, (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) likes, EXISTS (SELECT 1 FROM likes l WHERE l.post_id = p.id AND l.user_id = ?1) liked`;
const out = r => ({ id: r.id, text: r.text, recipe: r.recipe ? JSON.parse(r.recipe) : null, photo: r.photo, scope: r.scope, at: r.created, by: seen(r), mine: !!r.mine, likes: r.likes, liked: !!r.liked, votes: r.votes, avg: r.avg ? Math.round(r.avg * 10) / 10 : 0, gave: r.gave || 0, week: r.week, ...(r.sab && { sab: true }), talk: r.talk, last: r.last ? JSON.parse(r.last) : null, ...(r.flags && { flags: r.flags }) });
const say = r => ({ id: r.id, post: r.post_id, text: r.text, at: r.created, by: seen(r), mine: !!r.mine, ...(r.flags && { flags: r.flags }) });
const NOTES = `SELECT n.kind, n.ref, n.at, n.text, m.pid, m.handle, m.name, ${FACE('n.who')} FROM (SELECT 'comment' kind, c.post_id ref, c.created at, c.text text, c.user_id who FROM comments c JOIN posts p ON p.id = c.post_id WHERE p.user_id = ?1 AND c.user_id != ?1 AND ${HEARD}
  UNION ALL SELECT e.kind, CASE e.kind WHEN 'msg' THEN '' ELSE e.ref END, e.created, CASE e.kind WHEN 'msg' THEN e.ref ELSE COALESCE((SELECT CAST(r.n AS TEXT) FROM rates r WHERE e.kind = 'rate' AND r.post_id = e.ref AND r.user_id = e.by_id), '') END, e.by_id FROM events e WHERE e.user_id = ?1 AND NOT EXISTS (SELECT 1 FROM friends f WHERE f.state = 'block' AND ((f.a = ?1 AND f.b = e.by_id) OR (f.b = ?1 AND f.a = e.by_id)))) n JOIN members m ON m.user_id = n.who ORDER BY n.at DESC LIMIT ?2`;
const note = r => ({ kind: r.kind, post: r.ref, text: r.text, at: r.at, by: seen(r) }), notes = async (db, uid, n) => (await db.prepare(NOTES).bind(uid, n).all()).results.map(note);
/* Buscar sin que importen las tildes ni las mayúsculas */
const bare = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), PLAIN = `LOWER(${[...'áàâãäéèêíïóôõöúüñçÁÀÂÃÄÉÈÊÍÏÓÔÕÖÚÜÑÇ'].reduce((a, x) => `REPLACE(${a}, '${x}', '${bare(x)}')`, 'm.name')})`;
const MUTUAL = `(SELECT COUNT(*) FROM friends x JOIN friends y ON y.a = x.b AND y.b = m.user_id AND y.state = 'ok' WHERE x.a = ?1 AND x.state = 'ok') mutual`;
/* Una foto se ve si está en una publicación visible o en el perfil de alguien que puedes ver */
export const seesPhoto = (db, uid, id) => db.prepare(`SELECT 1 x FROM posts p WHERE p.photo = ?2 AND ${SEEN} UNION ALL SELECT 1 FROM profiles x JOIN members m ON m.user_id = x.user_id WHERE (x.photo = ?2 OR x.art = ?2 OR EXISTS (SELECT 1 FROM pins i WHERE i.user_id = x.user_id AND json_extract(i.data, '$.art2') = ?2)) AND ((m.handle IS NOT NULL AND (x.photo = ?2 OR m.user_id = ?1 OR NOT EXISTS (SELECT 1 FROM closed z WHERE z.user_id = m.user_id))) OR EXISTS (SELECT 1 FROM friends f WHERE f.a = ?1 AND f.b = x.user_id AND f.state = 'ok')) AND NOT EXISTS (SELECT 1 FROM friends f WHERE f.state = 'block' AND f.b = ?1 AND f.a = x.user_id) LIMIT 1`).bind(uid, id).first();
const card = (x, owner) => ({ face: x?.photo || null, art: x?.art || null, cover: fit(x?.cover, owner), coffee: x?.coffee ? JSON.parse(x.coffee) : null, recipe: x?.recipe ? JSON.parse(x.recipe) : null });

/* De la receta solo se guarda lo que hace falta para repetirla */
function recipe(r) {
  if (!r || typeof r !== 'object') return null;
  const o = { type: r.type === 'espresso' ? 'espresso' : 'filter', method: str(r.method, 40), methodName: str(r.methodName, 60), kind: ['pour', 'immersion', 'press', 'espresso'].includes(r.kind) ? r.kind : 'pour', title: str(r.title, 80), grindText: str(r.grindText, 60), grinder: str(r.grinder, 80), filter: str(r.filter, 60), drink: str(r.drink, 40) };
  for (const k of ['dose', 'water', 'yield', 'temp', 'time', 'preinf', 'pressure', 'pours']) o[k] = no(r[k]);
  if (!o.dose || !o.time || !(o.water || o.yield)) return null;
  if (r.coffee) o.coffee = { name: str(r.coffee.name, 80), roaster: str(r.coffee.roaster, 80), country: str(r.coffee.country, 60), process: str(r.coffee.process, 40) };
  o.steps = (Array.isArray(r.steps) ? r.steps : []).slice(0, 14).map(s => ({ t: no(s?.t) ?? 0, to: no(s?.to), label: str(s?.label, 60), note: str(s?.note, 160), ...(s?.end && { end: true }) }));
  return o;
}

export function socialRoutes({ auth, body, json, count, sha, same, normCode, ip, Fail }) {
  const other = async (db, me, d) => { const p = d.code ? await db.prepare(`SELECT * FROM members WHERE code = ?`).bind(str(d.code, 12)).first() : await db.prepare(`SELECT * FROM members WHERE pid = ?`).bind(str(d.pid, 20)).first(); if (!p || p.user_id === me) throw new Fail(404, 'persona'); return p; };
  const named = async (db, u) => { const m = await member(db, u); if (!m.handle) throw new Fail(409, 'usuario'); return m; };
  const link = (db, a, b) => db.prepare(`SELECT (SELECT state FROM friends WHERE a = ?1 AND b = ?2) mine, (SELECT state FROM friends WHERE a = ?2 AND b = ?1) theirs`).bind(a, b).first();
  const relation = l => l.mine === 'block' ? 'blocked' : l.mine === 'ok' ? l.theirs === 'ok' ? 'friend' : 'follow' : l.mine === 'ask' ? 'sent' : l.theirs === 'ask' ? 'asks' : l.theirs === 'ok' ? 'fan' : '';
  /* Lo que se enseña en el perfil: nota media de sus fotos y seguidores */
  const tally = async (db, m) => { const x = await db.prepare(`SELECT (SELECT COUNT(*) FROM friends WHERE b = ?1 AND state = 'ok') fans, (SELECT AVG(r.n) FROM rates r JOIN posts p ON p.id = r.post_id WHERE p.user_id = ?1) avg`).bind(m.user_id).first(); const f = m.owner ? { extra: FANS, ...JSON.parse(await db.prepare(`SELECT data FROM figures WHERE user_id = ?`).bind(m.user_id).first('data') || '{}') } : {}; return { fans: Math.max(0, x.fans + (f.extra || 0)), avg: f.avg ?? (x.avg ? Math.round(x.avg * 10) / 10 : 0) }; };
  const boss = async (req, db) => { const u = await auth(req, db); if (!(await member(db, u)).owner) throw new Fail(403, 'permiso'); return u; };
  const can = async (db, u, k) => { if ((await limitsOf(db, u.id))[k]) throw new Fail(403, 'quitado'); };
  const people = async (db, me, d, n) => {
    const q = bare(str(d.q, 40)).replace(/^@/, '').replace(/[%_\\]/g, '\\$&'), F = { premium: `AND (m.owner = 1 OR m.ai_until > ${Date.now()})`, out: `AND EXISTS (SELECT 1 FROM limits z WHERE z.user_id = m.user_id AND json_extract(z.data, '$.out') = 1)` }[d.f] || '';
    const { results } = await db.prepare(`SELECT m.pid, m.handle, m.name, ${FACE('m.user_id')}, w.created since, (SELECT COUNT(*) FROM posts x WHERE x.user_id = m.user_id) posts FROM users w JOIN members m ON m.user_id = w.id WHERE w.id != ?1 AND w.created < ?2 AND (?3 = '' OR ${PLAIN} LIKE '%' || ?3 || '%' ESCAPE '\\' OR m.handle LIKE '%' || ?3 || '%' ESCAPE '\\') ${F} ORDER BY w.created DESC LIMIT ?4`).bind(me, no(d.before, 9e15) || 9e15, q, n).all(); return results.map(r => ({ ...seen(r), since: r.since, posts: r.posts }));
  };
  const isOwner = (env, hash) => !!env.OWNER_HASH && same(hash, env.OWNER_HASH);
  const crown = async (db, u) => { if (!(await db.prepare(`UPDATE members SET owner = 1 WHERE user_id = ?1 AND (owner = 1 OR (SELECT COUNT(*) FROM members WHERE owner = 1) < ${OWNERS})`).bind(u.id).run()).meta.changes) throw new Fail(409, 'usado'); };
  return {
    async 'GET circle'(req, env, db) {
      const u = await auth(req, db), q = (s, ...v) => db.prepare(s).bind(...v), one = r => r.results[0];
      /* Todo de una vez: en fila, cada consulta espera a la anterior y abrir la app se hace eterno */
      const [{ m, count: n, waiting, ai }, sab, [{ results }, { results: shots }, W, N, pf, lk, cl, cr, st, pl]] = await Promise.all([perks(db, u), sabNow(db, u.id, clock(req, env)), db.batch([db.prepare(`SELECT m.pid, m.handle, m.name, ${FACE('m.user_id')}, f.state, (f.a = ?1) mine, EXISTS (SELECT 1 FROM friends y WHERE y.a = f.b AND y.b = f.a AND y.state = 'ok') back FROM friends f JOIN members m ON m.user_id = CASE WHEN f.a = ?1 THEN f.b ELSE f.a END WHERE f.a = ?1 OR (f.b = ?1 AND f.state != 'block') ORDER BY m.name COLLATE NOCASE LIMIT 3000`).bind(u.id),
        q(`SELECT id, photo, created FROM posts WHERE user_id = ? AND photo IS NOT NULL ORDER BY created DESC LIMIT 400`, u.id), db.prepare(`SELECT id, text, created at FROM bulletin ORDER BY created DESC LIMIT 1`), q(NOTES, u.id, 8), q(`SELECT photo FROM profiles WHERE user_id = ?`, u.id), q(`SELECT frame FROM looks WHERE user_id = ?`, u.id), q(`SELECT 1 x FROM closed WHERE user_id = ?`, u.id), q(`SELECT 1 x FROM crowns WHERE user_id = ? AND until > unixepoch() * 1000`, u.id), db.prepare(`SELECT k, v FROM settings WHERE k IN ('reto', 'games')`), q(`SELECT day, game, n, pts FROM plays WHERE user_id = ? AND day >= ?`, u.id, Math.floor(Date.now() / DAY) - 1)])]);
      const of = f => results.filter(f).map(seen), word = one(W) || null, news = N.results.map(note), set = k => JSON.parse(st.results.find(x => x.k === k)?.v || 'null'), rt = set('reto');
      const [score, items, tag, voices] = await Promise.all([tally(db, m), owned(db, m), m.owner && tagOf(db, u.id), m.owner && db.prepare(`SELECT COUNT(*) "all", COALESCE(SUM(seen = 0), 0) n FROM voices`).first()]); return json({ me: { ...score, pid: m.pid, handle: m.handle, name: m.name, bio: m.bio, face: one(pf)?.photo || null, frame: fit(one(lk)?.frame ?? null, m.owner), items, closed: !!one(cl), code: m.code, owner: !!m.owner, ...(one(cr) && { win: true }), ...(m.owner && { tag }), count: n, waiting, forever: m.ai_until >= FOREVER, until: m.ai_until }, ai: ai && !!env.ANTHROPIC_API_KEY, friends: of(r => r.state === 'ok' && r.mine && r.back), following: of(r => r.state === 'ok' && r.mine && !r.back), fans: of(r => r.state === 'ok' && !r.mine && !r.back), asks: of(r => r.state === 'ask' && !r.mine), sent: of(r => r.state === 'ask' && r.mine), blocked: of(r => r.state === 'block'), notes: news, heard: news[0]?.at || 0, word, reto: rt?.week === weekOf() ? rt : null, games: set('games'), sab, plays: pl.results, asking: asking(env), ...(m.owner && { voices }), shots: shots.map((x, i) => i < 30 ? { id: x.id, photo: x.photo, at: x.created } : { at: x.created }) });
    },
    async 'POST member'(req, env, db) {
      const u = await auth(req, db), d = await body(req), m = await member(db, u), handle = str(d.handle, 30).toLowerCase().replace(/^@/, ''), name = str(d.name, 40);
      if (!/^[a-z0-9_.]{3,20}$/.test(handle)) throw new Fail(400, 'usuario-mal'); if (!name) throw new Fail(400, 'nombre');
      if (handle !== m.handle && !m.owner && RESERVED.test(handle)) throw new Fail(409, 'ocupado');
      try { await db.prepare(`UPDATE members SET handle = ?, name = ?, bio = ? WHERE user_id = ?`).bind(handle, name, str(d.bio, 160), u.id).run(); } catch (e) { if (/UNIQUE/i.test(String(e))) throw new Fail(409, 'ocupado'); throw e; }
      return json({ ok: true });
    },
    /* Cuenta privada: las fotos y lo destacado, solo para quien se acepta. Al hacerla pública se aceptan las solicitudes pendientes */
    async 'POST privacy'(req, env, db) { const u = await auth(req, db), { closed } = await body(req); await db.prepare(closed ? `INSERT OR IGNORE INTO closed VALUES (?)` : `DELETE FROM closed WHERE user_id = ?`).bind(u.id).run(); if (!closed) await db.prepare(`UPDATE friends SET state = 'ok' WHERE b = ? AND state = 'ask'`).bind(u.id).run(); return json({ closed: !!closed }); },
    /* Foto, fondo y destacados: solo cambia lo que llega */
    async 'POST card'(req, env, db) {
      const u = await auth(req, db), d = await body(req, 6e4), old = await db.prepare(`SELECT * FROM profiles WHERE user_id = ?`).bind(u.id).first() || {}, x = { photo: old.photo || null, art: old.art || null, cover: old.cover || '', coffee: old.coffee || null, recipe: old.recipe || null }, m = await member(db, u), mineAll = 'frame' in d || 'cover' in d ? await owned(db, m) : []; await count(db, 'card:' + u.id, 200, DAY);
      for (const [k, to] of [['face', 'photo'], ['art', 'art']]) if (k in d) { const id = /^[a-f0-9]{32}$/.test(d[k] || '') ? d[k] : null; if (d[k] && (!id || !await db.prepare(`SELECT 1 x FROM photos WHERE id = ? AND user_id = ?`).bind(id, u.id).first())) throw new Fail(400, 'foto'); x[to] = id; }
      if ((d.cover && !mayCover(String(d.cover), m, mineAll)) || (d.frame && !mayFrame(String(d.frame), m, mineAll))) throw new Fail(403, 'premio');
      if ('cover' in d) x.cover = str(d.cover, 60);
      if ('coffee' in d) x.coffee = str(d.coffee?.name, 80) ? JSON.stringify({ name: str(d.coffee.name, 80), roaster: str(d.coffee.roaster, 80), country: str(d.coffee.country, 60), process: str(d.coffee.process, 40), rating: no(d.coffee.rating, 5), notes: (Array.isArray(d.coffee.notes) ? d.coffee.notes : []).slice(0, 6).map(n => str(n, 40)).filter(Boolean) }) : null;
      if ('recipe' in d) { const r = d.recipe ? recipe(d.recipe) : null; if (d.recipe && !r) throw new Fail(400, 'receta'); x.recipe = r && JSON.stringify(r); }
      /* Los huecos de más son de Premium; quitarlos se puede siempre */
      if (d.more && typeof d.more === 'object') {
        const M = JSON.parse(await db.prepare(`SELECT data FROM pins WHERE user_id = ?`).bind(u.id).first('data') || '{}'), v = d.more, art2 = /^[a-f0-9]{32}$/.test(v.art2 || '') ? v.art2 : ''; if ((v.art2 || v.place || v.gear) && !(await perks(db, u)).ai) throw new Fail(403, 'premium');
        if (art2 && !await db.prepare(`SELECT 1 x FROM photos WHERE id = ? AND user_id = ?`).bind(art2, u.id).first()) throw new Fail(400, 'foto');
        if ('art2' in v) M.art2 = art2; if ('place' in v) M.place = str(v.place?.name, 80) ? { name: str(v.place.name, 80), city: str(v.place.city, 60) } : null; if ('gear' in v) M.gear = str(v.gear, 80);
        await db.prepare(`INSERT OR REPLACE INTO pins VALUES (?, ?)`).bind(u.id, JSON.stringify(M)).run();
      }
      await db.prepare(`INSERT OR REPLACE INTO profiles (user_id, photo, art, cover, coffee, recipe) VALUES (?, ?, ?, ?, ?, ?)`).bind(u.id, x.photo, x.art, x.cover, x.coffee, x.recipe).run();
      if ('frame' in d) await (d.frame ? db.prepare(`INSERT OR REPLACE INTO looks VALUES (?, ?)`).bind(u.id, d.frame) : db.prepare(`DELETE FROM looks WHERE user_id = ?`).bind(u.id)).run(); return json({ card: card(x, m.owner) });
    },
    async 'GET find'(req, env, db, id) {
      const u = await auth(req, db), raw = decodeURIComponent(id || ''), code = /[?&]i=([a-z0-9]{8})/.exec(raw)?.[1], q = bare(raw).trim().replace(/^@/, '').replace(/[%_\\]/g, x => '\\' + x).slice(0, 40); if (q.length < 2) return json({ people: [] });
      await count(db, 'find:' + u.id, 600, DAY); const free = `m.user_id != ?1 AND NOT EXISTS (SELECT 1 FROM friends f WHERE f.state = 'block' AND ((f.a = ?1 AND f.b = m.user_id) OR (f.b = ?1 AND f.a = m.user_id)))`;
      const { results } = code ? await db.prepare(`SELECT m.pid, m.handle, m.name, ${FACE('m.user_id')}, ${MUTUAL} FROM members m WHERE m.code = ?2 AND ${free}`).bind(u.id, code).all()
        : await db.prepare(`SELECT m.pid, m.handle, m.name, ${FACE('m.user_id')}, ${MUTUAL} FROM members m WHERE m.handle IS NOT NULL AND ${free} AND (m.handle LIKE ?2 ESCAPE '\\' OR ${PLAIN} LIKE ?2 ESCAPE '\\') ORDER BY (m.handle LIKE ?3 ESCAPE '\\' OR ${PLAIN} LIKE ?3 ESCAPE '\\') DESC, mutual DESC, m.handle LIMIT 20`).bind(u.id, '%' + q + '%', q + '%').all();
      return json({ people: results.map(r => ({ ...seen(r), mutual: r.mutual })) });
    },
    async 'GET suggest'(req, env, db) { // quien lleva la app, gente que siguen los tuyos y gente que comparte
      const u = await auth(req, db), { results } = await db.prepare(`SELECT * FROM (SELECT m.pid, m.handle, m.name, ${FACE('m.user_id')}, ${MUTUAL}, (SELECT MAX(p.created) FROM posts p WHERE p.user_id = m.user_id AND ${SEEN}) active FROM members m WHERE m.handle IS NOT NULL AND m.user_id != ?1 AND NOT EXISTS (SELECT 1 FROM friends f WHERE (f.a = ?1 AND f.b = m.user_id) OR (f.b = ?1 AND f.a = m.user_id AND f.state != 'ok'))) WHERE boss = 1 OR mutual > 0 OR active IS NOT NULL ORDER BY boss DESC, mutual DESC, active DESC LIMIT 13`).bind(u.id).all();
      return json({ people: results.map(r => ({ ...seen(r), mutual: r.mutual })) });
    },
    async 'GET person'(req, env, db, id) {
      const u = await auth(req, db), p = await db.prepare(`SELECT * FROM members WHERE pid = ?`).bind(id || '').first(); if (!p) throw new Fail(404, 'persona');
      const l = await link(db, u.id, p.user_id), self = p.user_id === u.id; if (!self && (l.theirs === 'block' || (!p.handle && l.mine !== 'ok'))) throw new Fail(404, 'persona');
      const { results } = l.mine === 'block' ? { results: [] } : await db.prepare(`SELECT ${COLS} FROM posts p JOIN members m ON m.user_id = p.user_id WHERE p.user_id = ?2 AND ${SEEN} ORDER BY p.created DESC LIMIT 60`).bind(u.id, p.user_id).all();
      const t = await tally(db, p);
      const closed = !!await db.prepare(`SELECT 1 x FROM closed WHERE user_id = ?`).bind(p.user_id).first(), out0 = closed && !self && l.mine !== 'ok', pr = l.mine === 'block' ? null : await db.prepare(`SELECT * FROM profiles WHERE user_id = ?`).bind(p.user_id).first();
      return json({ person: { closed, pid: p.pid, handle: p.handle, name: p.name, bio: p.bio, fans: t.fans, avg: out0 || l.mine === 'block' ? 0 : t.avg, more: l.mine === 'block' || out0 ? {} : JSON.parse(await db.prepare(`SELECT data FROM pins WHERE user_id = ?`).bind(p.user_id).first('data') || '{}'), frame: l.mine === 'block' ? '' : fit(await db.prepare(`SELECT frame FROM looks WHERE user_id = ?`).bind(p.user_id).first('frame'), p.owner), ...(p.owner && { boss: true, tag: await tagOf(db, p.user_id) }), ...card(out0 && pr ? { photo: pr.photo, cover: pr.cover } : pr, p.owner) }, relation: self ? 'me' : relation(l), posts: results.map(out) });
    },
    async 'POST friend'(req, env, db) {
      const u = await auth(req, db), d = await body(req), p = await other(db, u.id, d), a = u.id, b = p.user_id, now = Date.now(), l = await link(db, a, b);
      const put = (x, y, s) => db.prepare(`INSERT OR REPLACE INTO friends VALUES (?, ?, ?, ?)`).bind(x, y, s, now), cut = (x, y) => db.prepare(`DELETE FROM friends WHERE a = ? AND b = ? AND state != 'block'`).bind(x, y);
      if (d.act === 'add') {
        if (l.theirs === 'block' || l.mine === 'block') throw new Fail(404, 'persona'); if (!d.code) await named(db, u);
        if (l.mine !== 'ok') { await count(db, 'friend:' + a, 100, DAY); const shut = await db.prepare(`SELECT 1 x FROM closed WHERE user_id = ?`).bind(b).first(); await db.batch(shut ? [put(a, b, 'ask')] : [put(a, b, 'ok'), event(db, b, a, l.theirs === 'ok' ? 'pals' : 'follow')]); }
      } else if (d.act === 'accept') { if (l.theirs !== 'ask') throw new Fail(409, 'persona'); await db.batch([put(b, a, 'ok'), event(db, b, a, 'friend')]); }
      else if (d.act === 'remove' && (l.mine || l.theirs !== 'ask')) await db.batch([cut(a, b), db.prepare(`DELETE FROM events WHERE (user_id = ?2 AND by_id = ?1 AND kind IN ('follow', 'pals')) OR (user_id = ?1 AND by_id = ?2 AND kind = 'friend')`).bind(a, b)]); // dejar de seguir o cancelar
      else if (d.act === 'drop' || d.act === 'remove') await db.batch([cut(b, a), db.prepare(`DELETE FROM events WHERE (user_id = ?1 AND by_id = ?2 AND kind IN ('follow', 'pals')) OR (user_id = ?2 AND by_id = ?1 AND kind = 'friend')`).bind(a, b)]); // quitar un seguidor o rechazar
      else if (d.act === 'block') await db.batch([cut(b, a), put(a, b, 'block'), db.prepare(`DELETE FROM events WHERE kind IN ('follow', 'pals') AND ((user_id = ?1 AND by_id = ?2) OR (user_id = ?2 AND by_id = ?1))`).bind(a, b)]);
      else if (d.act === 'unblock') await db.prepare(`DELETE FROM friends WHERE a = ? AND b = ? AND state = 'block'`).bind(a, b).run();
      else throw new Fail(400, 'tipo');
      return json({ relation: relation(await link(db, a, b)), name: p.name });
    },
    async 'GET wall'(req, env, db, id) {
      const u = await auth(req, db), before = +new URL(req.url).searchParams.get('before') || Date.now() + 6e4;
      const { results } = await db.prepare(`SELECT ${COLS} FROM posts p JOIN members m ON m.user_id = p.user_id WHERE p.created < ?2 AND p.photo IS NOT NULL AND ${SEEN} ${id === 'friends' ? `AND (p.user_id = ?1 OR ${FOLLOW})` : ''} ORDER BY p.created DESC LIMIT ${PAGE}`).bind(u.id, before).all();
      return json({ posts: results.map(out), more: results.length === PAGE, today: [] }); // `today` lo espera la versión anterior de la app
    },
    /* Las fotos apuntadas al reto de esta semana. Con pocos votos, la media pesa menos */
    async 'GET week'(req, env, db) {
      const u = await auth(req, db), { results } = await db.prepare(`SELECT * FROM (SELECT ${COLS} FROM entries e JOIN posts p ON p.id = e.post_id JOIN members m ON m.user_id = p.user_id WHERE e.week = ?2 AND p.photo IS NOT NULL AND ${SEEN}) ORDER BY (COALESCE(avg, 0) * votes + 6) / (votes + 2) DESC, votes DESC, created LIMIT 12`).bind(u.id, weekOf()).all(); return json({ week: weekOf(), posts: results.map(out) });
    },
    /* El Sábado. Mientras está abierto, las fotos de los demás solo llegan a quien ha subido la suya */
    async 'GET sabado'(req, env, db) {
      const u = await auth(req, db), x = await sabNow(db, u.id, clock(req, env)), s = sabado(x.now), open = x.phase === 'hoy';
      const shots = async (where, ...a) => (await db.prepare(`SELECT * FROM (SELECT ${COLS} FROM sats e JOIN posts p ON p.id = e.post_id JOIN members m ON m.user_id = p.user_id WHERE ${where} AND ${SEEN}) ORDER BY mine DESC, (gave IS NOT NULL), created DESC LIMIT 60`).bind(u.id, ...a).all()).results.map(out);
      /* Otra vez, todo a la vez: primero los ajustes y luego las fotos */
      const [kept, days, F] = await Promise.all([db.prepare(`SELECT k, v FROM settings WHERE k IN ('sab', ?1, ?2)`).bind('tab:' + s.last, 'win:' + s.last).all(), db.prepare(`SELECT day FROM sats WHERE user_id = ? ORDER BY day DESC LIMIT 600`).bind(u.id).all(), open ? db.prepare(`SELECT m.pid, m.handle, m.name, ${FACE('p.user_id')} FROM sats p JOIN members m ON m.user_id = p.user_id WHERE p.day = ?2 AND ${FOLLOW} LIMIT 6`).bind(u.id, s.day).all() : { results: [] }]);
      const get = k => JSON.parse(kept.results.find(r => r.k === k)?.v || 'null'), tab = open ? [] : get('tab:' + s.last) || [], ids = get('win:' + s.last) || [], own = get('sab'), had = days.results.map(r => r.day), at = p => { const i = tab.findIndex(t => t[0] === p.id); return i < 0 ? p : { ...p, pos: i + 1, votes: tab[i][1], avg: tab[i][2] }; };
      const [posts, W] = await Promise.all([x.phase === 'antes' || (open && !x.mine) ? [] : open ? shots(`e.day = ?2`, s.day) : shots(`e.day = ?2 AND (p.user_id = ?1 OR p.id IN (SELECT value FROM json_each(?3)))`, s.last, JSON.stringify(tab.slice(0, 50).map(t => t[0]))).then(L => L.map(at).sort((a, b) => (a.pos || 1e3) - (b.pos || 1e3))), ids.length ? shots(`p.id IN (?2, ?3, ?4)`, ids[0], ids[1] || '', ids[2] || '') : []]);
      return json({ ...x, posts, win: ids.map(i => W.find(p => p.id === i)).filter(Boolean).map(at), of: tab.length, last: s.last, lt: sabOf(s.last, own), faces: F.results.map(seen), run: inARow(had, s.day), total: had.length });
    },
    /* Avisos en este móvil */
    async 'GET push'(req, env, db) { await auth(req, db); return json({ key: (await keys(db)).pub }); },
    async 'POST push'(req, env, db) {
      const u = await auth(req, db), d = await body(req), e = str(d.endpoint, 1000); if (!okPush(e, env) || !/^[\w-]{80,100}$/.test(d.p256dh || '') || !/^[\w-]{16,40}$/.test(d.auth || '')) throw new Fail(400, 'datos'); await count(db, 'push:' + u.id, 30, DAY);
      await db.batch([db.prepare(`INSERT INTO pushes (endpoint, user_id, p256dh, auth, lang) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (endpoint) DO UPDATE SET user_id = ?2, p256dh = ?3, auth = ?4, lang = ?5`).bind(e, u.id, d.p256dh, d.auth, ['en', 'ro'].includes(d.lang) ? d.lang : 'es'), db.prepare(`DELETE FROM pushes WHERE user_id = ?1 AND endpoint NOT IN (SELECT endpoint FROM pushes WHERE user_id = ?1 ORDER BY (endpoint = ?2) DESC LIMIT 6)`).bind(u.id, e)]); return json({ ok: true });
    },
    async 'POST unpush'(req, env, db) { const u = await auth(req, db), d = await body(req); await db.prepare(`DELETE FROM pushes WHERE endpoint = ? AND user_id = ?`).bind(str(d.endpoint, 1000), u.id).run(); return json({ ok: true }); },
    /* Juegos: un intento al día en cada uno, y cuenta desde que se empieza */
    async 'POST play'(req, env, db) {
      const u = await auth(req, db), d = await body(req), g = JSON.parse(await setting(db, 'games') || 'null'); if (!scored(d.game) || !dayOk(d.day)) throw new Fail(400, 'datos');
      const D = new Date(d.day * DAY), hoy = gameOf(new Date(D.getUTCFullYear(), D.getUTCMonth(), D.getUTCDate()), g); if (d.game !== hoy && (g?.free === false || !inPlay(g).includes(d.game))) throw new Fail(403, 'fuera');
      await member(db, u); const r = await db.prepare(`INSERT OR IGNORE INTO plays (user_id, day, game, began) VALUES (?, ?, ?, ?)`).bind(u.id, d.day, d.game, Date.now()).run(); if (!r.meta.changes) throw new Fail(409, 'jugado'); return json({ ok: true });
    },
    async 'POST score'(req, env, db) {
      const u = await auth(req, db), d = await body(req); if (!scored(d.game) || !Number.isInteger(d.day)) throw new Fail(400, 'datos'); const p = await db.prepare(`SELECT began, done FROM plays WHERE user_id = ? AND day = ? AND game = ?`).bind(u.id, d.day, d.game).first();
      if (!p) throw new Fail(404, 'datos'); if (p.done) throw new Fail(409, 'jugado'); if (!possible(d.game, d.n, (Date.now() - p.began) / 1000)) throw new Fail(400, 'datos');
      const pts = pointsOf(d.game, d.n); await db.prepare(`UPDATE plays SET n = ?, pts = ?, done = ? WHERE user_id = ? AND day = ? AND game = ? AND done = 0`).bind(d.n, pts, Date.now(), u.id, d.day, d.game).run(); return json({ n: d.n, pts });
    },
    /* Con `game`, la mejor marca de cada persona en ese juego; sin él, la suma de puntos */
    async 'POST rank'(req, env, db) {
      const u = await auth(req, db), d = await body(req); if (!Number.isInteger(d.day) || d.game && !scored(d.game)) throw new Fail(400, 'datos'); const from = d.when === 'day' ? d.day : d.when === 'week' ? monday(d.day) : 0, to = d.when === 'day' ? d.day : 1e6;
      const { results: L } = await db.prepare(`WITH t AS (SELECT g.user_id, ${d.game ? 'MAX(g.n)' : 'SUM(g.pts)'} v, COUNT(*) c FROM plays g JOIN members m ON m.user_id = g.user_id WHERE g.day >= ?2 AND g.day <= ?3 AND (?4 = '' OR g.game = ?4) AND ${RANKED} GROUP BY g.user_id), r AS (SELECT *, RANK() OVER (ORDER BY v DESC) pos FROM t) SELECT r.v, r.c, r.pos, (r.user_id = ?1) mine, m.pid, m.handle, m.name, ${FACE('r.user_id')} FROM r JOIN members m ON m.user_id = r.user_id ORDER BY (r.pos > 50 AND r.user_id = ?1) DESC, r.pos, m.name LIMIT 51`).bind(u.id, from, to, d.game || '').all();
      const best = d.records ? (await db.prepare(`WITH t AS (SELECT g.game, g.n, g.user_id, ROW_NUMBER() OVER (PARTITION BY g.game ORDER BY g.n DESC, g.done) k FROM plays g JOIN members m ON m.user_id = g.user_id WHERE g.n > 0 AND ${RANKED}) SELECT t.game, t.n, m.pid, m.handle, m.name, ${FACE('t.user_id')} FROM t JOIN members m ON m.user_id = t.user_id WHERE t.k = 1`).bind(u.id).all()).results : [];
      return json({ list: L.map(r => ({ by: seen(r), v: r.v, c: r.c, pos: r.pos, mine: !!r.mine })).sort((a, b) => a.pos - b.pos), records: best.map(r => ({ game: r.game, n: r.n, by: seen(r) })).sort((a, b) => SLUGS.indexOf(a.game) - SLUGS.indexOf(b.game)) });
    },
    async 'POST rate'(req, env, db) { // de 0,5 a 5, de media en media; 0 quita la nota
      const u = await auth(req, db), d = await body(req), id = str(d.id, 20), n = d.n, p = await db.prepare(`SELECT p.user_id FROM posts p WHERE p.id = ?2 AND p.photo IS NOT NULL AND ${SEEN}`).bind(u.id, id).first(); if (typeof n !== 'number' || !Number.isInteger(n * 2) || n < 0 || n > 5) throw new Fail(400, 'datos'); if (!p) throw new Fail(404, 'post'); if (p.user_id === u.id) throw new Fail(403, 'propia');
      await can(db, u, 'rate'); await count(db, 'rate:' + u.id, 1000, DAY);
      await db.batch(n ? [db.prepare(`INSERT INTO rates VALUES (?1, ?2, ?3, ?4) ON CONFLICT (post_id, user_id) DO UPDATE SET n = ?3`).bind(id, u.id, n, Date.now()), event(db, p.user_id, u.id, 'rate', id)] : [db.prepare(`DELETE FROM rates WHERE post_id = ? AND user_id = ?`).bind(id, u.id), db.prepare(`DELETE FROM events WHERE by_id = ? AND kind = 'rate' AND ref = ?`).bind(u.id, id)]);
      const x = await db.prepare(`SELECT COUNT(*) votes, AVG(n) avg FROM rates WHERE post_id = ?`).bind(id).first(); return json({ votes: x.votes, avg: x.avg ? Math.round(x.avg * 10) / 10 : 0, gave: n });
    },
    /* Quién ha puntuado una foto de quien lleva la app, y cuánto. Solo las suyas. Las del Sábado se miran, pero no se cambian: compiten con las de los demás */
    async 'GET rates'(req, env, db, id) {
      const u = await boss(req, db), p = await db.prepare(`SELECT EXISTS (SELECT 1 FROM sats s WHERE s.post_id = p.id) sab FROM posts p WHERE p.id = ? AND p.user_id = ? AND p.photo IS NOT NULL`).bind(id || '', u.id).first(); if (!p) throw new Fail(404, 'post');
      const { results } = await db.prepare(`SELECT r.n, r.created, m.pid, m.handle, m.name, ${FACE('r.user_id')} FROM rates r JOIN members m ON m.user_id = r.user_id WHERE r.post_id = ? ORDER BY r.created DESC LIMIT 500`).bind(id).all(); return json({ fixed: !!p.sab, people: results.map(r => ({ ...seen(r), n: r.n, at: r.created })) });
    },
    async 'POST rates'(req, env, db) { // 0 la quita
      const u = await boss(req, db), d = await body(req), id = str(d.id, 20), n = d.n; if (typeof n !== 'number' || !Number.isInteger(n * 2) || n < 0 || n > 5) throw new Fail(400, 'datos');
      const p = await db.prepare(`SELECT EXISTS (SELECT 1 FROM sats s WHERE s.post_id = p.id) sab FROM posts p WHERE p.id = ? AND p.user_id = ? AND p.photo IS NOT NULL`).bind(id, u.id).first(); if (!p) throw new Fail(404, 'post'); if (p.sab) throw new Fail(409, 'sabado-nota');
      const w = await other(db, u.id, d); await count(db, 'rate:' + u.id, 1000, DAY);
      await db.batch(n ? [db.prepare(`UPDATE rates SET n = ? WHERE post_id = ? AND user_id = ?`).bind(n, id, w.user_id)] : [db.prepare(`DELETE FROM rates WHERE post_id = ? AND user_id = ?`).bind(id, w.user_id), db.prepare(`DELETE FROM events WHERE by_id = ? AND kind = 'rate' AND ref = ?`).bind(w.user_id, id)]);
      const x = await db.prepare(`SELECT COUNT(*) votes, AVG(n) avg FROM rates WHERE post_id = ?`).bind(id).first(); return json({ votes: x.votes, avg: x.avg ? Math.round(x.avg * 10) / 10 : 0, gave: 0 });
    },
    async 'GET mystats'(req, env, db) {
      const u = await auth(req, db), x = await db.prepare(`SELECT (SELECT COUNT(*) FROM posts WHERE user_id = ?1 AND photo IS NOT NULL) photos, (SELECT AVG(r.n) FROM rates r JOIN posts p ON p.id = r.post_id WHERE p.user_id = ?1) avg, (SELECT COUNT(*) FROM rates WHERE user_id = ?1) rated, (SELECT COUNT(*) FROM comments WHERE user_id = ?1) comments`).bind(u.id).first(); return json({ ...x, avg: x.avg ? Math.round(x.avg * 10) / 10 : 0 });
    },
    async 'GET post'(req, env, db, id) { const u = await auth(req, db), p = await db.prepare(`SELECT ${COLS} FROM posts p JOIN members m ON m.user_id = p.user_id WHERE p.id = ?2 AND ${SEEN}`).bind(u.id, id || '').first(); if (!p) throw new Fail(404, 'post'); return json({ post: out(p) }); },
    async 'GET comments'(req, env, db, id) {
      const u = await auth(req, db), p = await db.prepare(`SELECT p.user_id FROM posts p WHERE p.id = ?2 AND ${SEEN}`).bind(u.id, id || '').first(); if (!p) throw new Fail(404, 'post');
      const { results } = await db.prepare(`SELECT * FROM (SELECT c.*, m.pid, m.handle, m.name, ${FACE('c.user_id')}, (c.user_id = ?1) mine FROM comments c JOIN members m ON m.user_id = c.user_id WHERE c.post_id = ?2 AND ${HEARD} ORDER BY c.created DESC LIMIT 200) ORDER BY created`).bind(u.id, id).all(); return json({ comments: results.map(say), host: p.user_id === u.id });
    },
    async 'POST comment'(req, env, db) {
      const u = await auth(req, db), d = await body(req), post = str(d.post, 20), text = str(d.text, 400); await named(db, u); await can(db, u, 'talk'); if (!text) throw new Fail(400, 'vacio');
      if (!await db.prepare(`SELECT 1 x FROM posts p WHERE p.id = ?2 AND ${SEEN}`).bind(u.id, post).first()) throw new Fail(404, 'post');
      await count(db, 'talk:' + u.id, 200, DAY); const id = short(16); await db.prepare(`INSERT INTO comments VALUES (?, ?, ?, ?, ?)`).bind(id, post, u.id, text, Date.now()).run(); return json({ id });
    },
    async 'DELETE comment'(req, env, db, id) { // quien lo escribe, quien publicó o quien lleva la app
      const u = await auth(req, db), m = await member(db, u), c = await db.prepare(`SELECT c.user_id, p.user_id host FROM comments c JOIN posts p ON p.id = c.post_id WHERE c.id = ?`).bind(id || '').first(); if (!c) return json({ ok: true });
      if (c.user_id !== u.id && c.host !== u.id && !m.owner) throw new Fail(403, 'permiso'); await db.batch([db.prepare(`DELETE FROM comments WHERE id = ?`).bind(id), db.prepare(`DELETE FROM reports WHERE post_id = ?`).bind(id)]); return json({ ok: true });
    },
    async 'GET activity'(req, env, db) { const u = await auth(req, db), { results } = await db.prepare(`SELECT c.*, m.pid, m.handle, m.name, ${FACE('c.user_id')}, 0 mine FROM comments c JOIN posts p ON p.id = c.post_id JOIN members m ON m.user_id = c.user_id WHERE p.user_id = ?1 AND c.user_id != ?1 AND ${HEARD} ORDER BY c.created DESC LIMIT 40`).bind(u.id).all(); return json({ comments: results.map(say), notes: await notes(db, u.id, 40) }); },
    async 'POST post'(req, env, db) {
      const u = await auth(req, db), d = await body(req, 6e4); await named(db, u); await can(db, u, 'post');
      const text = str(d.text, 600), r = d.recipe ? recipe(d.recipe) : null, photo = /^[a-f0-9]{32}$/.test(d.photo || '') ? d.photo : null;
      if (d.recipe && !r) throw new Fail(400, 'receta'); if (!text && !r && !photo) throw new Fail(400, 'vacio');
      if (photo && !await db.prepare(`SELECT 1 x FROM photos WHERE id = ? AND user_id = ?`).bind(photo, u.id).first()) throw new Fail(400, 'foto');
      const sab = d.sab ? sabado(clock(req, env)) : null; if (sab) { if (!photo) throw new Fail(400, 'vacio'); if (sab.phase !== 'hoy') throw new Fail(409, 'sabado-no'); if (await db.prepare(`SELECT 1 x FROM sats WHERE user_id = ? AND day = ?`).bind(u.id, sab.day).first()) throw new Fail(409, 'sabado-ya'); }
      await count(db, 'post:' + u.id, 40, DAY); const id = short(16);
      if (sab) { await db.batch([db.prepare(`INSERT INTO sats (user_id, day, post_id) VALUES (?, ?, ?)`).bind(u.id, sab.day, id), db.prepare(`INSERT INTO posts VALUES (?, ?, ?, NULL, ?, 'all', ?)`).bind(id, u.id, text, photo, Date.now())]); return json({ id }); }
      await db.prepare(`INSERT INTO posts VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(id, u.id, text, r && JSON.stringify(r), photo, d.scope === 'friends' ? 'friends' : 'all', Date.now()).run(); if (photo && d.reto) await db.prepare(`INSERT OR IGNORE INTO entries VALUES (?, ?)`).bind(id, weekOf()).run(); return json({ id });
    },
    async 'DELETE post'(req, env, db, id) {
      const u = await auth(req, db), m = await member(db, u), p = await db.prepare(`SELECT user_id, photo FROM posts WHERE id = ?`).bind(id || '').first(); if (!p) return json({ ok: true });
      if (p.user_id !== u.id && !m.owner) throw new Fail(403, 'permiso');
      await db.batch([db.prepare(`DELETE FROM posts WHERE id = ?`).bind(id), ...['likes', 'rates', 'entries'].map(t => db.prepare(`DELETE FROM ${t} WHERE post_id = ?`).bind(id)), db.prepare(`DELETE FROM sats WHERE post_id = ? AND open = 1`).bind(id), db.prepare(`DELETE FROM events WHERE ref = ?`).bind(id), db.prepare(`DELETE FROM reports WHERE post_id = ?1 OR post_id IN (SELECT id FROM comments WHERE post_id = ?1)`).bind(id), db.prepare(`DELETE FROM comments WHERE post_id = ?`).bind(id), ...(p.photo ? [db.prepare(`DELETE FROM photos WHERE id = ? AND user_id = ?`).bind(p.photo, p.user_id)] : [])]); return json({ ok: true });
    },
    async 'POST like'(req, env, db) {
      const u = await auth(req, db), d = await body(req), id = str(d.id, 20); if (!await db.prepare(`SELECT 1 x FROM posts p WHERE p.id = ?2 AND ${SEEN}`).bind(u.id, id).first()) throw new Fail(404, 'post');
      await db.prepare(d.on ? `INSERT OR IGNORE INTO likes VALUES (?, ?)` : `DELETE FROM likes WHERE post_id = ? AND user_id = ?`).bind(id, u.id).run();
      await (d.on ? event(db, await db.prepare(`SELECT user_id FROM posts WHERE id = ?`).bind(id).first('user_id'), u.id, 'like', id) : db.prepare(`DELETE FROM events WHERE by_id = ? AND kind = 'like' AND ref = ?`).bind(u.id, id)).run(); return json({ ok: true });
    },
    async 'POST report'(req, env, db) {
      const u = await auth(req, db), id = str((await body(req)).id, 20); if (!await db.prepare(`SELECT 1 x FROM posts p WHERE p.id = ?2 AND p.user_id != ?1 AND ${SEEN} UNION ALL SELECT 1 FROM comments c JOIN posts p ON p.id = c.post_id WHERE c.id = ?2 AND c.user_id != ?1 AND ${SEEN}`).bind(u.id, id).first()) throw new Fail(404, 'post');
      await count(db, 'report:' + u.id, 30, DAY); await db.prepare(`INSERT OR IGNORE INTO reports VALUES (?, ?, ?)`).bind(id, u.id, Date.now()).run(); return json({ ok: true });
    },
    async 'GET reports'(req, env, db) { // solo quien lleva la app
      const u = await auth(req, db); if (!(await member(db, u)).owner) throw new Fail(403, 'permiso');
      const { results } = await db.prepare(`SELECT ${COLS}, (SELECT COUNT(*) FROM reports r WHERE r.post_id = p.id) flags FROM posts p JOIN members m ON m.user_id = p.user_id WHERE EXISTS (SELECT 1 FROM reports r WHERE r.post_id = p.id) ORDER BY p.created DESC LIMIT 100`).bind(u.id).all(), c = await db.prepare(`SELECT c.*, m.pid, m.handle, m.name, 0 mine, (SELECT COUNT(*) FROM reports r WHERE r.post_id = c.id) flags FROM comments c JOIN members m ON m.user_id = c.user_id WHERE EXISTS (SELECT 1 FROM reports r WHERE r.post_id = c.id) ORDER BY c.created DESC LIMIT 100`).all(); return json({ posts: results.map(out), comments: c.results.map(say) });
    },
    async 'POST reviewed'(req, env, db) { const u = await auth(req, db), id = str((await body(req)).id, 20); if (!(await member(db, u)).owner) throw new Fail(403, 'permiso'); await db.prepare(`DELETE FROM reports WHERE post_id = ?`).bind(id).run(); return json({ ok: true }); },
    async 'GET invite'(req, env, db, id) { await count(db, 'inv:' + ip(req), 200, DAY); const p = await db.prepare(`SELECT name FROM members WHERE code = ?`).bind(id || '').first(); if (!p) throw new Fail(404, 'persona'); return json({ name: p.name.split(/\s+/)[0] }); },
    /* El código de quien lleva la app no está en el repositorio: solo su huella, en OWNER_HASH */
    async 'POST owner'(req, env, db) {
      const u = await auth(req, db), d = await body(req); await count(db, 'owner:' + u.id, 10, DAY); await member(db, u);
      if (!isOwner(env, await sha(normCode(d.code)))) throw new Fail(401, 'codigo'); await crown(db, u); return json({ ok: true });
    },
    /* ¿Sigue valiendo este regalo? Se mira antes de enseñar la caja y no gasta nada */
    async 'POST gift-look'(req, env, db) {
      const u = await auth(req, db), code = normCode(str((await body(req)).code, 60)); await count(db, 'look:' + u.id, 10, DAY); const g = await db.prepare(`SELECT uses, (SELECT COUNT(*) FROM gift_uses WHERE code = ?1) used, EXISTS (SELECT 1 FROM gift_uses WHERE code = ?1 AND user_id = ?2) mine FROM gifts WHERE code = ?1`).bind(code, u.id).first();
      return json({ ok: !!g && (!g.uses || !!g.mine || g.used < g.uses) });
    },
    /* Un solo sitio para todos los códigos: el de quien lleva la app o uno de regalo */
    async 'POST code'(req, env, db) {
      const u = await auth(req, db), code = normCode(str((await body(req)).code, 60)); await count(db, 'owner:' + u.id, 10, DAY); const m = await member(db, u);
      if (isOwner(env, await sha(code))) { await crown(db, u); return json({ owner: true, items: [...OWN, ...GIFTS], premium: true }); }
      const g = await db.prepare(`SELECT * FROM gifts WHERE code = ?`).bind(code).first(); if (!g) throw new Fail(401, 'codigo');
      if (m.owner) return json({ items: gifted(JSON.parse(g.items)).filter(i => i !== 'premium'), premium: false }); // probar un código propio no lo gasta
      /* El tope se mira al apuntar el uso, en la misma orden, para que dos personas a la vez no lo pasen */
      await db.prepare(`INSERT OR IGNORE INTO gift_uses SELECT ?1, ?2 WHERE ?3 = 0 OR (SELECT COUNT(*) FROM gift_uses WHERE code = ?1) < ?3`).bind(code, u.id, g.uses).run();
      if (!await db.prepare(`SELECT 1 x FROM gift_uses WHERE code = ? AND user_id = ?`).bind(code, u.id).first()) throw new Fail(409, 'agotado');
      const all = gifted(JSON.parse(g.items)), items = all.filter(i => i !== 'premium'), premium = all.includes('premium');
      await db.batch([...items.map(i => db.prepare(`INSERT OR IGNORE INTO prizes VALUES (?, ?)`).bind(u.id, i)), ...(premium ? [db.prepare(`UPDATE members SET ai_until = ${FOREVER} WHERE user_id = ?`).bind(u.id)] : [])]); return json({ items, premium });
    },
    async 'GET gifts'(req, env, db) { await boss(req, db); const { results } = await db.prepare(`SELECT g.*, (SELECT COUNT(*) FROM gift_uses x WHERE x.code = g.code) used, (SELECT json_group_array(name) FROM (SELECT m.name FROM gift_uses x JOIN members m ON m.user_id = x.user_id WHERE x.code = g.code LIMIT 40)) who FROM gifts g ORDER BY g.created DESC LIMIT 200`).all(); return json({ gifts: results.map(g => ({ code: g.code, items: gifted(JSON.parse(g.items)), uses: g.uses, used: g.used, who: JSON.parse(g.who) })) }); },
    async 'POST gift'(req, env, db) {
      const u = await boss(req, db), d = await body(req), items = pick(d.items), uses = Math.floor(no(d.uses, 1e5) ?? 1), mineCode = normCode(str(d.code, 40)); if (!items.length) throw new Fail(400, 'regalo');
      if (str(d.code, 40) && !/^[A-Z0-9]{5,20}$/.test(mineCode)) throw new Fail(400, 'codigo-mal'); await count(db, 'gift:' + u.id, 100, DAY); const code = mineCode || 'SAT' + short(8).toUpperCase();
      if (isOwner(env, await sha(code)) || !(await db.prepare(`INSERT OR IGNORE INTO gifts VALUES (?, ?, ?, ?)`).bind(code, JSON.stringify(items), uses, Date.now()).run()).meta.changes) throw new Fail(409, 'repetido'); return json({ code });
    },
    /* Gestionar a una persona: lo que lleva, sus permisos y su perfil público. Nunca su correo, su contraseña ni sus cafés */
    async 'GET manage'(req, env, db, id) {
      const u = await boss(req, db), p = await other(db, u.id, { pid: id }), l = await limitsOf(db, p.user_id), { ai } = await perks0(db, { id: p.user_id, name: p.name }); return json({ since: await db.prepare(`SELECT created FROM users WHERE id = ?`).bind(p.user_id).first('created'), pid: p.pid, name: p.name, handle: p.handle, bio: p.bio, owner: !!p.owner, premium: ai && !l.ai, items: p.owner ? [] : await owned(db, p), limits: l, face: !!await db.prepare(`SELECT photo FROM profiles WHERE user_id = ?`).bind(p.user_id).first('photo'), posts: await db.prepare(`SELECT COUNT(*) n FROM posts WHERE user_id = ?`).bind(p.user_id).first('n') });
    },
    async 'POST manage'(req, env, db) {
      const u = await boss(req, db), d = await body(req), p = await other(db, u.id, d), id = p.user_id, Q = (q, ...v) => db.prepare(q).bind(...v), run = []; if (p.owner) throw new Fail(403, 'permiso'); await count(db, 'manage:' + u.id, 500, DAY);
      if ('name' in d) { const name = str(d.name, 40), handle = str(d.handle, 30).toLowerCase().replace(/^@/, ''); if (!name) throw new Fail(400, 'nombre'); if (!/^[a-z0-9_.]{3,20}$/.test(handle)) throw new Fail(400, 'usuario-mal'); try { await Q(`UPDATE members SET name = ?, handle = ?, bio = ? WHERE user_id = ?`, name, handle, str(d.bio, 160), id).run(); } catch (e) { if (/UNIQUE/i.test(String(e))) throw new Fail(409, 'ocupado'); throw e; } }
      if (d.limits && typeof d.limits === 'object') { const l = await limitsOf(db, id); for (const k of LIMITS) if (typeof d.limits[k] === 'boolean') { if (d.limits[k]) l[k] = 1; else delete l[k]; } run.push(Q(`INSERT INTO limits VALUES (?1, ?2) ON CONFLICT (user_id) DO UPDATE SET data = ?2`, id, JSON.stringify(l))); if (l.out) run.push(Q(`DELETE FROM sessions WHERE user_id = ?`, id)); if (d.limits.ai === false) run.push(Q(`UPDATE members SET ai_until = ${FOREVER} WHERE user_id = ?`, id)); }
      if (typeof d.take === 'string') { const L = (await db.prepare(`SELECT item FROM prizes WHERE user_id = ?`).bind(id).all()).results.map(x => x.item).filter(i => fit(i) === d.take); for (const i of L) run.push(Q(`DELETE FROM prizes WHERE user_id = ? AND item = ?`, id, i)); if (isFrame(d.take)) { const f = await Q(`SELECT frame FROM looks WHERE user_id = ?`, id).first('frame'); if (f && (f === d.take || fit(f).split('-')[0] === d.take)) run.push(Q(`DELETE FROM looks WHERE user_id = ?`, id)); } else if (baseOf(fit((await Q(`SELECT cover FROM profiles WHERE user_id = ?`, id).first('cover')) || '')) === baseOf(d.take)) run.push(Q(`UPDATE profiles SET cover = '' WHERE user_id = ?`, id)); }
      if (d.wipe === 'face') { const f = await Q(`SELECT photo FROM profiles WHERE user_id = ?`, id).first('photo'); run.push(Q(`UPDATE profiles SET photo = NULL WHERE user_id = ?`, id)); if (f) run.push(Q(`DELETE FROM photos WHERE id = ? AND user_id = ?`, f, id)); }
      if (d.wipe === 'posts') { const P = `(SELECT id FROM posts WHERE user_id = ?1)`; run.push(Q(`DELETE FROM reports WHERE post_id IN ${P} OR post_id IN (SELECT id FROM comments WHERE post_id IN ${P})`, id), ...['likes', 'rates', 'entries', 'comments'].map(t => Q(`DELETE FROM ${t} WHERE post_id IN ${P}`, id)), Q(`DELETE FROM events WHERE ref IN ${P}`, id), Q(`DELETE FROM photos WHERE user_id = ?1 AND id IN (SELECT photo FROM posts WHERE user_id = ?1)`, id), Q(`DELETE FROM posts WHERE user_id = ?1`, id)); }
      if (run.length) await db.batch(run); return json({ ok: true });
    },
    /* El taller: guarda o quita un diseño. Quien ya lo tenga de regalo se lo queda */
    /* La etiqueta junto a su nombre */
    async 'POST tag'(req, env, db) {
      const u = await boss(req, db), d = await body(req), t = str(d.text, 18), s = String(d.style); if (!['gold', 'white', 'line', 'text', 'none'].includes(s)) throw new Fail(400, 'etiqueta'); await count(db, 'gift:' + u.id, 100, DAY);
      await db.prepare(`INSERT OR REPLACE INTO tags VALUES (?, ?)`).bind(u.id, JSON.stringify({ t, s })).run(); return json({ ok: true });
    },
    /* La nota y los seguidores que enseña su perfil. Sin número, los de verdad; los seguidores nuevos siguen sumando */
    async 'POST figures'(req, env, db) {
      const u = await boss(req, db), d = await body(req), avg = no(d.avg, 5), fans = no(d.fans, 1e9); if ((d.avg != null && avg === undefined) || (d.fans != null && fans === undefined)) throw new Fail(400, 'datos'); await count(db, 'gift:' + u.id, 100, DAY);
      const real = await db.prepare(`SELECT COUNT(*) n FROM friends WHERE b = ? AND state = 'ok'`).bind(u.id).first('n'), f = JSON.parse(await db.prepare(`SELECT data FROM figures WHERE user_id = ?`).bind(u.id).first('data') || '{}');
      if ('fans' in d) f.extra = fans === undefined ? 0 : Math.round(fans) - real; if ('avg' in d) { if (avg === undefined) delete f.avg; else f.avg = Math.round(avg * 10) / 10; } // solo cambia lo que llega
      await db.prepare(`INSERT OR REPLACE INTO figures VALUES (?, ?)`).bind(u.id, JSON.stringify(f)).run(); return json({ ok: true });
    },
    async 'POST design'(req, env, db) {
      const u = await boss(req, db), d = await body(req), i = str(d.item, 80); if (!made(baseOf(i)) || fit(i, true) !== i) throw new Fail(400, 'regalo'); await count(db, 'gift:' + u.id, 100, DAY);
      /* Mejorar un diseño: cambia en quien lo tiene y en los códigos. Si pasa a llevar oro, solo en el de quien lleva la app */
      if (d.from) {
        const f = str(d.from, 80), all = !golden(made(baseOf(i))), Q = (q, ...v) => db.prepare(q).bind(...v), own = all ? '' : ` AND user_id = ?3`, v = all ? [i, f] : [i, f, u.id];
        if (f === i || isFrame(f) !== isFrame(i) || !await Q(`SELECT 1 x FROM prizes WHERE user_id = ?1 AND ${SAME('item', 2)}`, u.id, f).first()) throw new Fail(400, 'regalo');
        await db.batch([Q(`UPDATE OR REPLACE prizes SET item = ?1 WHERE ${SAME('item', 2)}${own}`, ...v), Q(`UPDATE looks SET frame = ?1 WHERE frame = ?2${own}`, ...v), Q(`UPDATE profiles SET cover = ?1 WHERE ${SAME('cover', 2)}${own}`, ...v), ...(all ? [Q(`UPDATE gifts SET items = replace(items, ?2, ?1)`, JSON.stringify(i), JSON.stringify(f))] : [])]); return json({ ok: true });
      }
      if (d.del) await db.prepare(`DELETE FROM prizes WHERE user_id = ?1 AND ${SAME('item', 2)}`).bind(u.id, i).run(); else await db.prepare(`INSERT OR IGNORE INTO prizes VALUES (?, ?)`).bind(u.id, i).run(); return json({ ok: true });
    },
    /* El panel de quien lleva la app */
    async 'GET panel'(req, env, db) {
      const u = await boss(req, db), now = Date.now(), wk = now - 7 * DAY;
      const x = await db.prepare(`SELECT (SELECT COUNT(*) FROM users) people, (SELECT COUNT(*) FROM users WHERE created > ?1) fresh, (SELECT COUNT(*) FROM users WHERE created > ?3) today, (SELECT COUNT(*) FROM posts WHERE photo IS NOT NULL AND created > ?1) photos, (SELECT COUNT(*) FROM rates WHERE created > ?1) rates, (SELECT COUNT(*) FROM members WHERE owner = 1 OR ai_until > ?2) premium, (SELECT COUNT(DISTINCT r.post_id) FROM reports r) reports, (SELECT COUNT(*) FROM voices) voices`).bind(wk, now, now - DAY).first(); return json({ ...x, last: await people(db, u.id, {}, 4), reto: await reto(db), paused: await paused(db), quiet: !!await setting(db, 'quiet:' + u.id), word: await db.prepare(`SELECT id, text, created at FROM bulletin ORDER BY created DESC LIMIT 1`).first() });
    },
    async 'POST give'(req, env, db) { // regalar sin código, a una persona concreta
      const u = await boss(req, db), d = await body(req), p = await other(db, u.id, d), items = pick(d.items); if (!items.length) throw new Fail(400, 'regalo'); await count(db, 'gift:' + u.id, 100, DAY);
      await db.batch([...items.filter(i => i !== 'premium').map(i => db.prepare(`INSERT OR IGNORE INTO prizes VALUES (?, ?)`).bind(p.user_id, i)), ...(items.includes('premium') ? [db.prepare(`UPDATE members SET ai_until = ${FOREVER} WHERE user_id = ?`).bind(p.user_id)] : []), db.prepare(`DELETE FROM events WHERE user_id = ? AND by_id = ? AND kind = 'gift'`).bind(p.user_id, u.id), event(db, p.user_id, u.id, 'gift')]); return json({ ok: true, name: p.name });
    },
    /* Todas las personas, de la más nueva a la más antigua. Sin su correo */
    async 'POST people'(req, env, db) { const u = await boss(req, db), d = await body(req), L = await people(db, u.id, d, 41); return json({ people: L.slice(0, 40), more: L.length > 40 }); },
    async 'POST settings'(req, env, db) { // solo cambia lo que llega
      const u = await boss(req, db), d = await body(req), run = []; await count(db, 'gift:' + u.id, 100, DAY);
      if (typeof d.paused === 'boolean') run.push(setTo(db, 'paused', d.paused ? '1' : '')); if (typeof d.quiet === 'boolean') run.push(setTo(db, 'quiet:' + u.id, d.quiet ? '1' : ''));
      if (typeof d.reto === 'string') { const t = str(d.reto, 30); run.push(setTo(db, 'reto', t && JSON.stringify({ week: weekOf(), t }))); } if (typeof d.sab === 'string') { const t = str(d.sab, 30); const day = sabado(clock(req, env)).next, own = JSON.parse(await setting(db, 'sab') || '{}'); delete own[day]; if (t) own[day] = t; run.push(setTo(db, 'sab', JSON.stringify(Object.fromEntries(Object.entries(own).sort().slice(-6))))); } if (d.games && typeof d.games === 'object') { const g = cleanGames(d.games); run.push(setTo(db, 'games', g && JSON.stringify(g))); } if (run.length) await db.batch(run); return json({ ok: true });
    },
    async 'POST tell'(req, env, db) { // un aviso solo para una persona
      const u = await boss(req, db), d = await body(req), p = await other(db, u.id, d), text = str(d.text, 200); if (!text) throw new Fail(400, 'vacio'); await count(db, 'tell:' + u.id, 200, DAY);
      await db.batch([db.prepare(`DELETE FROM events WHERE user_id = ? AND by_id = ? AND kind = 'msg' AND ref = ?`).bind(p.user_id, u.id, text), event(db, p.user_id, u.id, 'msg', text)]); return json({ ok: true, name: p.name });
    },
    /* Feedback anónimo. No se guarda quién escribe, ni la hora, y cada persona manda los que quiera */
    async 'POST feedback'(req, env, db) {
      await auth(req, db); const text = str((await body(req, 1e4)).text, 1000); if (!text) throw new Fail(400, 'vacio');
      await count(db, 'feedback', 5000, DAY); // entre todos, solo por si alguien lo hace con un programa
      await db.prepare(`INSERT INTO voices (id, text, day) VALUES (?, ?, ?)`).bind(short(12), text, new Date().toISOString().slice(0, 10)).run(); return json({ ok: true });
    },
    async 'GET feedback'(req, env, db) {
      await boss(req, db); const { results } = await db.prepare(`SELECT id, text, day, seen = 0 fresh FROM voices ORDER BY day DESC, id LIMIT 5000`).all(); await db.prepare(`UPDATE voices SET seen = 1 WHERE seen = 0`).run(); return json({ voices: results.map(v => ({ ...v, fresh: !!v.fresh })) });
    },
    async 'DELETE feedback'(req, env, db, id) { await boss(req, db); await db.prepare(`DELETE FROM voices WHERE id = ?`).bind(id || '').run(); return json({ ok: true }); },
    async 'POST word'(req, env, db) { // un mensaje para todos en Inicio; vacío lo quita
      await boss(req, db); const text = str((await body(req)).text, 200); await db.batch([db.prepare(`DELETE FROM bulletin`), ...(text ? [db.prepare(`INSERT INTO bulletin VALUES (?, ?, ?)`).bind(short(10), text, Date.now())] : [])]); return json({ ok: true });
    },
    async 'DELETE gift'(req, env, db, id) { await boss(req, db); await db.batch(['gifts', 'gift_uses'].map(t => db.prepare(`DELETE FROM ${t} WHERE code = ?`).bind(id || ''))); return json({ ok: true }); },
  };
}
