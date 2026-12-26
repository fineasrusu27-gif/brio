// Colecciones de marcos y fondos. El tercer dato de un marco es su fondo a juego; si falta, el primero de la colección. Las leen la app y el servidor: aquí se añade una nueva
export const THEMES = [
  { id: 'founder', name: 'Fundador', own: true, frames: [['halo', 'Anillo Saturday'], ['founder', 'Sello de oro', 'marble'], ['crown', 'Corona', 'marble'], ['onyx', 'Ónix', 'marble']], covers: [['ember', 'Luz cálida'], ['marble', 'Mármol y oro']] }, // solo de quien lleva la app
  { id: 'family', name: 'Familia', premium: true, frames: [['hearts', 'Corazones'], ['rosegold', 'Oro rosa']], covers: [['glow', 'Luces de casa']] },
  { id: 'film', name: 'Audiovisual', frames: [['film', 'Película'], ['rec', 'Grabando']], covers: [['cine', 'Celuloide']] },
  { id: 'photo', name: 'Fotografía', frames: [['lens', 'Objetivo'], ['flash', 'Diafragma']], covers: [['bokeh', 'Bokeh']] },
  { id: 'music', name: 'Música', frames: [['vinyl', 'Vinilo'], ['beat', 'Ritmo']], covers: [['waves', 'Surcos']] },
  { id: 'barista', name: 'Barista', frames: [['beans', 'Granos'], ['gauge', 'Manómetro']], covers: [['latte', 'Latte art']] },
  { id: 'classic', name: 'Clásicos', frames: [['gold', 'Oro'], ['silver', 'Plata']], covers: [['aurum', 'Oro líquido'], ['dust', 'Polvo de oro'], ['silk', 'Seda negra']] },
];
export const itemsOf = t => [...t.frames, ...t.covers].map(x => x[0]);
export const FRAMES = THEMES.flatMap(t => t.frames.map(x => x[0])), RARE = THEMES.flatMap(t => t.covers.map(x => x[0]));
export const OWN = THEMES.filter(t => t.own).flatMap(itemsOf), GIFTS = THEMES.filter(t => !t.own).flatMap(itemsOf);
/* El fondo que va con un marco */
export const matching = (t, k) => t.frames.find(x => x[0] === k)?.[2] || t.covers[0]?.[0];
export const themeOf = k => THEMES.find(t => itemsOf(t).includes(k));
