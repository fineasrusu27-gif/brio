// Colecciones de marcos y fondos. Marco y fondo se eligen por separado. Las leen la app y el servidor: aquí se añade una nueva
export const THEMES = [
  { id: 'founder', name: 'Fundador', own: true, frames: [['boss', 'Anillo fundador'], ['halo', 'Anillo Saturday']], covers: [['bossbg', 'Fondo fundador'], ['aurum', 'Oro'], ['ingot', 'Luz de oro'], ['ember', 'Luz cálida'], ['marble', 'Arco de oro'], ['dust', 'Línea de oro']] }, // solo de quien lleva la app
  { id: 'love', name: 'Pareja', frames: [['duo', 'Dos anillos'], ['hearts', 'Corazones']], covers: [['blush', 'Rubor'], ['velvet', 'Vino']] },
  { id: 'family', name: 'Familia', premium: true, frames: [['rosegold', 'Oro rosa']], covers: [['glow', 'Hogar']] },
  { id: 'barista', name: 'Barista', frames: [['gauge', 'Manómetro']], covers: [['latte', 'Café']] },
  { id: 'classic', name: 'Clásicos', frames: [['silver', 'Plata'], ['china', 'Porcelana'], ['ink', 'Tinta']], covers: [['silk', 'Plata fundida'], ['stripe', 'Línea de plata']] },
];
export const itemsOf = t => [...t.frames, ...t.covers].map(x => x[0]);
export const FRAMES = THEMES.flatMap(t => t.frames.map(x => x[0])), RARE = THEMES.flatMap(t => t.covers.map(x => x[0]));
export const OWN = THEMES.filter(t => t.own).flatMap(itemsOf), GIFTS = THEMES.filter(t => !t.own).flatMap(itemsOf);
export const themeOf = f => made(kindOf(f)) ? MADE : THEMES.find(t => itemsOf(t).includes(kindOf(f)));
/* Lo que se retiró pasa a lo más parecido, para que nadie pierda su regalo */
const OLD = { founder: 'halo', crown: 'halo', onyx: 'halo', gold: 'silver', film: 'silver', rec: 'silver', lens: 'silver', flash: 'silver', vinyl: 'ink', beat: 'ink', beans: 'gauge', cine: 'silk', bokeh: 'silk', waves: 'silk' };
const plain = k => OWN.includes(k) ? RARE.includes(k) ? 'silk' : 'silver' : k;
/* Piezas a medida, del taller de quien lleva la app. Todo va en el nombre:
   fx_material_dibujo_objeto_cuántos_retoques_GRABADO es un aro, y el material puede ser doble («rose.steel»); bx_material_acabado, un fondo. A un fondo se le añade un objeto detrás: «mist+heart2» */
export const MADE = { id: 'made', name: 'Edición Saturday' }, FREE = ['', 'mist', 'rings', 'dots', 'lines', 'light'];
export const METALS = [['gold', 'Oro'], ['steel', 'Platino'], ['rose', 'Oro rosa'], ['copper', 'Cobre'], ['pearl', 'Perla'], ['onyx', 'Ónix'], ['coffee', 'Café'], ['ruby', 'Rubí'], ['green', 'Esmeralda'], ['blue', 'Zafiro']];
export const CUTS = [['plain', 'Liso'], ['double', 'Doble'], ['rope', 'Cordón'], ['beads', 'Perlas'], ['pave', 'Brillantes'], ['coin', 'Moneda'], ['laurel', 'Laurel']];
const WAS = { line: 'plain', open: 'plain', dots: 'beads', ticks: 'coin' }; // dibujos retirados: quien los tenga ve el más parecido
export const FINISH = [['glow', 'Luz'], ['fade', 'Fundido'], ['arc', 'Arco'], ['line', 'Línea']];
export const THINGS = [['heart', 'Corazón'], ['star', 'Estrella'], ['bean', 'Grano'], ['cup', 'Taza'], ['leaf', 'Hoja'], ['flower', 'Flor'], ['moon', 'Luna'], ['bolt', 'Rayo'], ['crown', 'Corona'], ['gem', 'Diamante']], RARE_THINGS = ['crown', 'gem'];
const has = (L, k) => L.some(x => x[0] === k);
export function made(k = '') {
  let m = /^fx_([a-z]+(?:\.[a-z]+)?)_([a-z]+)_([a-z]+)_([1248])_([0-2])([01])([01])_([A-ZÁÉÍÓÚÜÑ0-9 .&]{0,14})$/.exec(k);
  if (m) { const [a, b = ''] = m[1].split('.'), cut = WAS[m[2]] || m[2]; return has(METALS, a) && (!b || (has(METALS, b) && b !== a)) && has(CUTS, cut) && (m[3] === 'none' || has(THINGS, m[3])) ? { frame: true, metal: a, two: b, cut, obj: m[3], n: +m[4], w: +m[5], m: +m[6], g: +m[7], text: m[8] } : null; }
  m = /^bx_([a-z]+)_([a-z]+)$/.exec(k); return m && has(METALS, m[1]) && has(FINISH, m[2]) ? { metal: m[1], fin: m[2] } : null;
}
/* Los aros de colección tienen su propio dibujo en frames.js; el de fundador se hace como los del taller. Los fondos son material y acabado */
const B = (metal, fin) => ({ metal, fin }), BOSS = { frame: true, metal: 'gold', two: 'steel', cut: 'plain', obj: 'none', n: 1, text: 'FUNDADOR' };
const SPEC = {
  bossbg: B('gold', 'boss'), aurum: B('gold', 'fade'), ingot: B('gold', 'glow'), ember: B('copper', 'glow'), marble: B('gold', 'arc'), dust: B('gold', 'line'), blush: B('rose', 'glow'), velvet: B('ruby', 'fade'), glow: B('copper', 'arc'), latte: B('coffee', 'fade'), silk: B('steel', 'fade'), stripe: B('steel', 'line'), mist: B('ash', 'glow'), rings: B('ash', 'arc'), dots: B('ash', 'fade'), lines: B('ash', 'line') };
export const lookOf = k => { const b = baseOf(k), x = made(b), i = kindOf(b); return x || (i === 'boss' ? { ...BOSS, ...tuneOf(b) } : FRAMES.includes(i) ? { frame: true, set: i, ...tuneOf(b) } : SPEC[i] || null); };
export const golden = d => !!d && (d.metal === 'gold' || d.two === 'gold');
export const makeFrame = d => `fx_${d.metal}${d.two && d.two !== d.metal ? '.' + d.two : ''}_${d.cut}_${d.obj}_${d.n}_${d.w}${d.m}${d.g}_${d.text}`;
/* Fondo y objeto, por separado */
export const baseOf = c => (c || '').split('+')[0], thingOf = c => { const m = /^([a-z]+)([12])$/.exec((c || '').split('+')[1] || ''); return m && has(THINGS, m[1]) ? { k: m[1], n: +m[2] } : null; };
export const withThing = (c, o) => baseOf(c) + (o ? `+${o.k}${o.n}` : '');
/* Un marco de colección lleva detrás sus retoques: grosor, giro y brillo. «halo-210» es grueso, girando y sin brillo */
export const kindOf = f => (f || '').split(/[-+]/)[0], tuneOf = f => { const x = made(f); if (x) return x; const [w = 1, m = 1, g = 1] = ((f || '').split('-')[1] || '').split('').map(Number); return { w, m, g }; };
export const tuned = (k, { w, m, g }) => w === 1 && m === 1 && g === 1 ? k : `${k}-${w}${m}${g}`;
export const isFrame = k => !!made(k)?.frame || FRAMES.includes(kindOf(k)), isCover = k => { const b = baseOf(k), x = made(b); return !!x && !x.frame || RARE.includes(b); };
/* Lo que puede enseñar cada persona: el oro es solo de quien lleva la app */
export const fit = (f, owner) => {
  if (FREE.includes(f)) return f;
  const o = thingOf(f), b = baseOf(f); if (o) { const c = FREE.includes(b) ? b : fit(b, owner); return c && isFrame(c) ? c : withThing(c, o); }
  const d = made(b); if (d) return golden(d) && !owner ? '' : b;
  const [k, t] = b.split('-'); if (!k) return ''; let x = OLD[k] || k; if (!owner) x = plain(x); return !FRAMES.includes(x) && !RARE.includes(x) ? '' : FRAMES.includes(x) && /^[0-2][01][01]$/.test(t || '') ? `${x}-${t}` : x;
};
export const gifted = L => [...new Set(L.map(k => k === 'premium' ? k : fit(k)).filter(k => k && !FREE.includes(k)))];
