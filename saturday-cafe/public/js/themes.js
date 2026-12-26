// Colecciones de marcos y fondos. Marco y fondo se eligen por separado. Las leen la app y el servidor: aquí se añade una nueva
export const THEMES = [
  { id: 'founder', name: 'Fundador', own: true, frames: [['halo', 'Anillo Saturday']], covers: [['aurum', 'Oro líquido'], ['ingot', 'Degradado de oro'], ['ember', 'Luz cálida'], ['marble', 'Mármol y oro'], ['dust', 'Polvo de oro']] }, // solo de quien lleva la app
  { id: 'love', name: 'Pareja', frames: [['duo', 'Dos anillos'], ['hearts', 'Corazones']], covers: [['blush', 'Rubor'], ['velvet', 'Terciopelo']] },
  { id: 'family', name: 'Familia', premium: true, frames: [['rosegold', 'Oro rosa']], covers: [['glow', 'Luces de casa']] },
  { id: 'barista', name: 'Barista', frames: [['gauge', 'Manómetro']], covers: [['latte', 'Latte art']] },
  { id: 'classic', name: 'Clásicos', frames: [['silver', 'Plata'], ['china', 'Porcelana'], ['ink', 'Tinta']], covers: [['silk', 'Seda negra'], ['stripe', 'Raya diplomática']] },
];
export const itemsOf = t => [...t.frames, ...t.covers].map(x => x[0]);
export const FRAMES = THEMES.flatMap(t => t.frames.map(x => x[0])), RARE = THEMES.flatMap(t => t.covers.map(x => x[0]));
export const OWN = THEMES.filter(t => t.own).flatMap(itemsOf), GIFTS = THEMES.filter(t => !t.own).flatMap(itemsOf);
export const themeOf = f => THEMES.find(t => itemsOf(t).includes(kindOf(f)));
/* Lo que se retiró pasa a lo más parecido, para que nadie pierda su regalo */
const OLD = { founder: 'halo', crown: 'halo', onyx: 'halo', gold: 'silver', film: 'silver', rec: 'silver', lens: 'silver', flash: 'silver', vinyl: 'ink', beat: 'ink', beans: 'gauge', cine: 'silk', bokeh: 'silk', waves: 'silk' };
const plain = k => OWN.includes(k) ? RARE.includes(k) ? 'silk' : 'silver' : k;
/* Un marco lleva detrás sus retoques: grosor, giro y brillo. «halo-210» es grueso, girando y sin brillo */
export const kindOf = f => (f || '').split('-')[0], tuneOf = f => { const [w = 1, m = 1, g = 1] = ((f || '').split('-')[1] || '').split('').map(Number); return { w, m, g }; };
export const tuned = (k, { w, m, g }) => w === 1 && m === 1 && g === 1 ? k : `${k}-${w}${m}${g}`;
/* Lo que puede enseñar cada persona: el oro es solo de quien lleva la app */
export const fit = (f, owner) => { const [k, t] = (f || '').split('-'); if (!k) return ''; let x = OLD[k] || k; if (!owner) x = plain(x); return !FRAMES.includes(x) && !RARE.includes(x) ? '' : FRAMES.includes(x) && /^[0-2][01][01]$/.test(t || '') ? `${x}-${t}` : x; };
export const gifted = L => [...new Set(L.map(k => k === 'premium' ? k : fit(k)).filter(Boolean))];
