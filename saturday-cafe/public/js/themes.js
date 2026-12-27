// Colecciones de marcos y fondos. Marco y fondo se eligen por separado. Las leen la app y el servidor: aquí se añade una nueva
export const THEMES = [
  { id: 'founder', name: 'Fundador', own: true, frames: [['boss', 'Marco de oro']], covers: [['bossbg', 'Fondo fundador'], ['aurum', 'Oro'], ['ingot', 'Luz de oro'], ['ember', 'Luz cálida'], ['marble', 'Arco de oro'], ['dust', 'Línea de oro']] }, // solo de quien lleva la app
  { id: 'love', name: 'Pareja', frames: [], covers: [['blush', 'Rubor'], ['velvet', 'Vino'], ['petal', 'Ondas rosas'], ['spark', 'Destellos']] },
  { id: 'family', name: 'Familia', premium: true, frames: [], covers: [['glow', 'Hogar'], ['dawn', 'Amanecer'], ['nest', 'Círculos']] },
  { id: 'barista', name: 'Barista', frames: [], covers: [['latte', 'Café'], ['steam', 'Vapor'], ['crema', 'Ondas de café']] },
  { id: 'classic', name: 'Clásicos', frames: [], covers: [['silk', 'Plata fundida'], ['stripe', 'Línea de plata'], ['frost', 'Cielo de plata'], ['moonlit', 'Eclipse']] },
];
export const itemsOf = t => [...t.frames, ...t.covers].map(x => x[0]);
export const FRAMES = THEMES.flatMap(t => t.frames.map(x => x[0])), RARE = THEMES.flatMap(t => t.covers.map(x => x[0]));
export const OWN = THEMES.filter(t => t.own).flatMap(itemsOf), GIFTS = THEMES.filter(t => !t.own).flatMap(itemsOf);
export const themeOf = f => made(kindOf(f)) ? MADE : THEMES.find(t => itemsOf(t).includes(kindOf(f)));
/* Lo que se retiró pasa a lo más parecido, para que nadie pierda su regalo */
const OLD = { cine: 'silk', bokeh: 'silk', waves: 'silk' };
const plain = k => OWN.includes(k) ? RARE.includes(k) ? 'silk' : '' : k;
/* Solo hay dos marcos: el de oro, solo de quien lleva la app, y el clásico, un aro liso en el color que se elija. Los que había antes pasan al clásico del color más parecido */
const NEAR = { halo: 'gold', founder: 'gold', crown: 'gold', onyx: 'gold', duo: 'rose', hearts: 'rose', rosegold: 'rose', gauge: 'coffee', beans: 'coffee', china: 'blue', ink: 'pearl', vinyl: 'pearl', beat: 'pearl', silver: 'steel', gold: 'steel', film: 'steel', rec: 'steel', lens: 'steel', flash: 'steel' };
export const ringOf = m => `fx_${m}_plain_none_1_111_`;
/* Piezas a medida, del taller de quien lleva la app. Todo va en el nombre:
   «fx_blue…» es el clásico de ese color (ringOf); bx_material_acabado, un fondo. A un fondo se le añade un objeto detrás: «mist+heart2» */
export const MADE = { id: 'made', name: 'Edición Saturday' }, FREE = ['', 'mist', 'rings', 'dots', 'lines', 'light', 'halos', 'wave', 'sky', 'horizon', 'rays', 'grid'];
export const METALS = [['gold', 'Oro'], ['steel', 'Platino'], ['rose', 'Oro rosa'], ['copper', 'Cobre'], ['pearl', 'Perla'], ['onyx', 'Ónix'], ['coffee', 'Café'], ['ruby', 'Rubí'], ['green', 'Esmeralda'], ['blue', 'Zafiro']];
export const FINISH = [['glow', 'Luz'], ['fade', 'Fundido'], ['arc', 'Arco'], ['line', 'Línea'], ['beam', 'Haz'], ['halo', 'Círculos'], ['eclipse', 'Eclipse'], ['dawn', 'Amanecer'], ['wave', 'Ondas'], ['steam', 'Vapor'], ['sky', 'Cielo'], ['dot', 'Puntos'], ['rays', 'Rayos'], ['bars', 'Rayas'], ['grid', 'Cuadrícula']];
export const THINGS = [['heart', 'Corazón'], ['star', 'Estrella'], ['bean', 'Grano'], ['cup', 'Taza'], ['leaf', 'Hoja'], ['flower', 'Flor'], ['moon', 'Luna'], ['bolt', 'Rayo'], ['crown', 'Corona'], ['gem', 'Diamante']], RARE_THINGS = ['crown', 'gem'];
const has = (L, k) => L.some(x => x[0] === k);
export function made(k = '') {
  let m = /^fx_([a-z]+)(?:\.[a-z]+)?_[a-z]+_[a-z]+_[1248]_[0-2][01][01]_[A-ZÁÉÍÓÚÜÑ0-9 .&]{0,14}$/.exec(k); // acepta los diseños de antes: ahora son el clásico de su color
  if (m) return has(METALS, m[1]) ? { frame: true, metal: m[1], w: 1, m: 1, g: 1 } : null;
  m = /^bx_([a-z]+)_([a-z]+)$/.exec(k); return m && has(METALS, m[1]) && has(FINISH, m[2]) ? { metal: m[1], fin: m[2] } : null;
}
const B = (metal, fin) => ({ metal, fin }), BOSS = { frame: true, metal: 'gold', boss: true };
const SPEC = {
  bossbg: B('gold', 'boss'), aurum: B('gold', 'fade'), ingot: B('gold', 'glow'), ember: B('copper', 'glow'), marble: B('gold', 'arc'), dust: B('gold', 'line'), blush: B('rose', 'glow'), velvet: B('ruby', 'fade'), glow: B('copper', 'arc'), latte: B('coffee', 'fade'), silk: B('steel', 'fade'), stripe: B('steel', 'line'), petal: B('rose', 'wave'), spark: B('ruby', 'sky'), dawn: B('copper', 'dawn'), nest: B('copper', 'halo'), steam: B('coffee', 'steam'), crema: B('coffee', 'wave'), frost: B('steel', 'sky'), moonlit: B('steel', 'eclipse'), halos: B('ash', 'halo'), wave: B('ash', 'wave'), sky: B('ash', 'sky'), horizon: B('ash', 'dawn'), rays: B('ash', 'rays'), grid: B('ash', 'grid'), mist: B('ash', 'glow'), rings: B('ash', 'arc'), dots: B('ash', 'fade'), lines: B('ash', 'line') };
export const lookOf = k => { const b = baseOf(k), x = made(b), i = kindOf(b); return x || (i === 'boss' ? { ...BOSS, ...tuneOf(b) } : SPEC[i] || null); };
export const golden = d => d?.metal === 'gold';
/* Fondo y objeto, por separado */
export const baseOf = c => (c || '').split('+')[0], thingOf = c => { const m = /^([a-z]+)([12])$/.exec((c || '').split('+')[1] || ''); return m && has(THINGS, m[1]) ? { k: m[1], n: +m[2] } : null; };
export const withThing = (c, o) => baseOf(c) + (o ? `+${o.k}${o.n}` : '');
/* Un marco de colección lleva detrás sus retoques: grosor, giro y brillo. «boss-210» es grueso, girando y sin brillo */
export const kindOf = f => (f || '').split(/[-+]/)[0], tuneOf = f => { const x = made(f); if (x) return x; const [w = 1, m = 1, g = 1] = ((f || '').split('-')[1] || '').split('').map(Number); return { w, m, g }; };
export const tuned = (k, { w, m, g }) => w === 1 && m === 1 && g === 1 ? k : `${k}-${w}${m}${g}`;
export const isFrame = k => !!made(k)?.frame || FRAMES.includes(kindOf(k)), isCover = k => { const b = baseOf(k), x = made(b); return !!x && !x.frame || RARE.includes(b); };
/* Lo que puede enseñar cada persona: el oro es solo de quien lleva la app */
export const fit = (f, owner) => {
  if (FREE.includes(f)) return f;
  const o = thingOf(f), b = baseOf(f); if (o) { const c = FREE.includes(b) ? b : fit(b, owner); return c && isFrame(c) ? c : withThing(c, o); }
  const d = made(b); if (d) return golden(d) && (!owner || d.frame) ? owner ? 'boss' : '' : d.frame ? ringOf(d.metal) : b;
  const [k, t] = b.split('-'); if (!k) return ''; if (NEAR[k]) return NEAR[k] === 'gold' && owner ? 'boss' : ringOf(NEAR[k] === 'gold' ? 'steel' : NEAR[k]); let x = OLD[k] || k; if (!owner) x = plain(x); return !FRAMES.includes(x) && !RARE.includes(x) ? '' : FRAMES.includes(x) && /^[0-2][01][01]$/.test(t || '') ? `${x}-${t}` : x;
};
export const gifted = L => [...new Set(L.map(k => k === 'premium' ? k : fit(k)).filter(k => k && !FREE.includes(k)))];
