// Catálogos: métodos, molinos, listas de ayuda. Sin dependencias, lo usan la app y el servidor.
export const METHODS = {
  v60:      { name: 'V60', kind: 'pour', dose: 15, ratio: 16, temp: 93, time: 170, pours: 3, grind: ['v60', 'pour'], pos: .4, size: 'media-fina', filters: ['Papel cónico 02', 'Papel cónico 01', 'Cafec Abaca', 'Sibarist FAST'] },
  origami:  { name: 'Origami', kind: 'pour', dose: 15, ratio: 16, temp: 93, time: 160, pours: 3, grind: ['v60', 'pour'], pos: .45, size: 'media-fina', filters: ['Papel cónico', 'Papel ondulado (wave)', 'Sibarist FAST'] },
  orea:     { name: 'OREA V4', kind: 'pour', dose: 15, ratio: 16, temp: 93, time: 150, pours: 3, grind: ['v60', 'pour'], pos: .5, size: 'media-fina', filters: ['Papel plano OREA', 'Papel ondulado (wave)', 'Sibarist FLAT'] },
  chemex:   { name: 'Chemex', kind: 'pour', dose: 30, ratio: 16, temp: 94, time: 270, pours: 3, grind: ['chemex', 'pour'], pos: .8, size: 'media-gruesa', filters: ['Papel Chemex', 'Metálico'] },
  kalita:   { name: 'Kalita Wave', kind: 'pour', dose: 20, ratio: 16, temp: 93, time: 195, pours: 4, grind: ['pour', 'v60'], pos: .55, size: 'media', filters: ['Papel Wave 185', 'Papel Wave 155'] },
  aeropress:{ name: 'AeroPress', kind: 'press', dose: 15, ratio: 14, temp: 90, time: 120, pours: 1, grind: ['aeropress'], pos: .4, size: 'media-fina', filters: ['Papel AeroPress', 'Metálico', 'Doble papel'] },
  french:   { name: 'French Press', kind: 'immersion', dose: 30, ratio: 15, temp: 95, time: 480, pours: 1, grind: ['french'], pos: .35, size: 'gruesa', filters: ['Malla metálica'] },
  espresso: { name: 'Espresso', kind: 'espresso', dose: 18, ratio: 2.2, temp: 93, time: 28, pours: 0, grind: ['espresso'], pos: .5, size: 'fina', filters: ['Sin filtro', 'Papel inferior', 'Puck screen', 'Papel y puck screen'] },
};
/* Equipo prestado: el molino de otra casa viaja dentro de la receta, en su propio id, y no se guarda en Mi equipo.
   `cat:` es uno del catálogo; `otro:` es uno que no conocemos, así que no tiene márgenes y la app lo dice. */
export const lent = id => { const [, k, v] = /^(cat|otro):(.+)$/.exec(id || '') || [], c = k === 'cat' && GRINDERS.find(g => g.id === v); return c ? { ...c, id, catalog: v } : k === 'otro' ? { id, brand: '', model: v, unit: 'dial', min: 0, max: 100, step: .5, nudge: [1, .5], ranges: {}, noScale: true } : null; };
export const MACHINES = ['Linea Micra', 'Gaggia Classic', 'Sage Barista Express', 'Sage Bambino', 'Lelit Bianca', 'Rancilio Silvia', 'De’Longhi Dedica', 'Decent'];
/* Lo que la IA ha leído en una foto del equipo, comprobado. null si no hay nada que sirva */
export const cleanGear = a => {
  const s = (v, n = 60) => typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '', machine = s(a?.machine), mill = s(a?.grinder), cat = GRINDERS.find(g => g.id === a?.grinder_id), m = Object.hasOwn(METHODS, a?.method || '') ? a.method : '';
  const o = { machine, grinderId: cat ? 'cat:' + cat.id : mill ? 'otro:' + mill : '', method: m || (machine ? 'espresso' : ''), off: machine ? { pressure: a.pressure !== 'si', preinf: a.preinf !== 'si' } : null, sure: a?.sure === 'si', other: s(a?.other) };
  return o.machine || o.grinderId || o.method || o.other ? o : null;
};
export const methodOf = (id, custom = []) => {
  if (METHODS[id]) return { id, ...METHODS[id] };
  const c = custom.find(m => m.id === id);
  if (!c) return { id: 'v60', ...METHODS.v60, name: 'Método eliminado' };
  const base = c.kind === 'immersion' ? METHODS.french : c.kind === 'press' ? METHODS.aeropress : METHODS.v60;
  return { ...base, id, name: c.name, kind: c.kind || 'pour', dose: +c.dose || base.dose, ratio: +c.ratio || base.ratio, temp: +c.temp || base.temp, time: +c.time || base.time, pours: +c.pours || base.pours, filters: base.filters, custom: true };
};

/* Molinos. `ranges` solo contiene cifras publicadas, con su fuente. Donde no hay datos fiables, no hay rango y la app lo dice.
   `step`: mínimo ajuste de la escala. `nudge`: tamaño de una corrección [filtro, espresso]; es criterio de la app y se puede cambiar. */
const HCG = 'Honest Coffee Guide', CHB = 'Complete Home Barista';
export const GRINDERS = [
  { id: 'ode2', brand: 'Fellow', model: 'Ode Gen 2', type: 'Eléctrico', burrs: 'Planas, 64 mm', adj: 'Dial con 31 posiciones', unit: 'dial', min: 1, max: 11, step: 1/3, nudge: [2/3, 1/3], feat: 'Solo filtro. No llega a espresso.', noEspresso: true,
    ranges: { pour: [4, 8], aeropress: [3, 6], french: [8, 10] }, src: 'la guía de uso de Fellow' },
  { id: 'opus', brand: 'Fellow', model: 'Opus', type: 'Eléctrico', burrs: 'Cónicas, 40 mm', adj: 'Dial con 41 posiciones', unit: 'dial', min: 1, max: 11, step: .25, nudge: [.5, .25], feat: 'De espresso a prensa francesa.',
    ranges: { espresso: [1, 2.5], v60: [3, 6], pour: [3, 8.5], aeropress: [2, 8.75], french: [6, 11] }, src: HCG },
  { id: 'x64sd', brand: 'Mahlkönig', model: 'X64 SD', type: 'Eléctrico, de casa', burrs: 'Planas, 64 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 12, step: .1, nudge: [.5, .1], feat: 'De casa y de dosis única. De espresso a cold brew.',
    ranges: { espresso: [0, 2], pour: [2, 7], french: [7, 12] }, src: 'la guía de Mahlkönig (espresso, filtro y molienda gruesa)' },
  { id: 'x54', brand: 'Mahlkönig', model: 'X54', type: 'Eléctrico, de casa', burrs: 'Planas, 54 mm', adj: 'Sin pasos, escala de 35 marcas', unit: 'dial', min: 0, max: 35, step: .5, nudge: [1, .5], feat: 'De casa. Sirve para espresso y para filtro.',
    ranges: { espresso: [1, 5], pour: [15, 25], french: [25, 35] }, src: 'las preguntas frecuentes de Mahlkönig' },
  { id: 'e64ws', brand: 'Mahlkönig', model: 'E64 WS', type: 'Eléctrico, de casa', burrs: 'Planas, 64 mm', adj: 'Sin pasos, distancia entre muelas en micras', unit: 'dial', min: 0, max: 2000, step: 1, nudge: [10, 5], feat: 'De casa, para espresso. Dosifica por peso.', noScale: true, ranges: {} },
  { id: 'variohome', brand: 'Mahlkönig', model: 'Vario Home', type: 'Eléctrico, de casa', burrs: 'Planas cerámicas, 54 mm', adj: 'Dos palancas, macro y micro', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'De casa. Ya no se fabrica.', noScale: true, ranges: {} },
  { id: 'e65s', brand: 'Mahlkönig', model: 'E65S', type: 'Eléctrico, comercial', burrs: 'Planas, 65 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Para espresso.', noScale: true, ranges: {} },
  { id: 'e65sgbw', brand: 'Mahlkönig', model: 'E65S GbW', type: 'Eléctrico, comercial', burrs: 'Planas, 65 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Para espresso. Dosifica por peso.', noScale: true, ranges: {} },
  { id: 'e65wgbs', brand: 'Mahlkönig', model: 'E65W GbS', type: 'Eléctrico, comercial', burrs: 'Planas, 65 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Para espresso. Se coordina con la máquina.', noScale: true, ranges: {} },
  { id: 'e80s', brand: 'Mahlkönig', model: 'E80S', type: 'Eléctrico, comercial', burrs: 'Planas, 80 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Para espresso, con mucho volumen.', noScale: true, ranges: {} },
  { id: 'e80sup', brand: 'Mahlkönig', model: 'E80 Supreme', type: 'Eléctrico, comercial', burrs: 'Planas, 80 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Para espresso. Sucesor del Peak.', noScale: true, ranges: {} },
  { id: 'peak', brand: 'Mahlkönig', model: 'Peak', type: 'Eléctrico, comercial', burrs: 'Planas, 80 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Para espresso.', noScale: true, ranges: {} },
  { id: 'k30', brand: 'Mahlkönig', model: 'K30', type: 'Eléctrico, comercial', burrs: 'Planas, 65 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Para espresso. También vale para el K30 Vario y el Twin.', noScale: true, ranges: {} },
  { id: 'ek43s', brand: 'Mahlkönig', model: 'EK43 S', type: 'Eléctrico, comercial', burrs: 'Planas, 98 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'La versión baja del EK43.', noScale: true, ranges: {} },
  { id: 'ek43t', brand: 'Mahlkönig', model: 'EK43 T', type: 'Eléctrico, comercial', burrs: 'Planas, 98 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Con muelas de corte turco.', noScale: true, ranges: {} },
  { id: 'ekomnia', brand: 'Mahlkönig', model: 'EK Omnia', type: 'Eléctrico, comercial', burrs: 'Planas, 98 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Un EK para todos los métodos.', noScale: true, ranges: {} },
  { id: 'guatemala', brand: 'Mahlkönig', model: 'Guatemala', type: 'Eléctrico, comercial', burrs: 'Planas, 71 mm', adj: 'Con escala exterior', unit: 'dial', min: 0, max: 100, step: 0.1, nudge: [0.5, 0.1], feat: 'Molino de tienda, para filtro.', noScale: true, ranges: {} },
  { id: 'ek43', brand: 'Mahlkönig', model: 'EK43', type: 'Eléctrico, comercial', burrs: 'Planas, 98 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 16, step: .1, nudge: [.5, .1], feat: 'La numeración cambia según el año, el dial y la alineación.', ranges: {} },
  { id: 'c40', brand: 'Comandante', model: 'C40 MK4', type: 'Manual', burrs: 'Cónicas, 39 mm', adj: 'Clics desde cero, unas 30 µm por clic', unit: 'clics', min: 0, max: 45, step: 1, nudge: [2, 1], feat: 'Con Red Clix hay el doble de clics: estas cifras no valen.',
    ranges: { espresso: [7, 13], pour: [18, 35], v60: [15, 25], french: [26, 40] }, src: 'Comandante (espresso y filtro), ' + HCG + ' (V60) y Barista Life (prensa)' },
  { id: 'c2', brand: 'Timemore', model: 'Chestnut C2', type: 'Manual', burrs: 'Cónicas, 38 mm', adj: 'Clics desde cero', unit: 'clics', min: 0, max: 36, step: 1, nudge: [1, 1], feat: 'Pensado para filtro.',
    ranges: { espresso: [6, 12], v60: [13, 22], aeropress: [11, 30], french: [20, 24] }, src: HCG + ' y ' + CHB },
  { id: 'c3', brand: 'Timemore', model: 'Chestnut C3', type: 'Manual', burrs: 'Cónicas, 38 mm', adj: 'Clics desde cero', unit: 'clics', min: 0, max: 36, step: 1, nudge: [1, 1], feat: 'Pensado para filtro.',
    ranges: { espresso: [5, 10], v60: [11, 18], pour: [11, 24], aeropress: [9, 25], french: [19, 25] }, src: HCG },
  { id: 'c3esp', brand: 'Timemore', model: 'Chestnut C3 ESP', type: 'Manual', burrs: 'Cónicas, 38 mm', adj: 'Vueltas desde cero, unas 23 µm por paso', unit: 'vueltas', min: 0, max: 3, step: .05, nudge: [.1, .05], feat: 'Ajuste más fino que el C3, útil para espresso.',
    ranges: { espresso: [.6, 1], pour: [1.4, 2], french: [2, 2.3] }, src: 'Brew Coffee Home' },
  { id: 'kultra', brand: '1Zpresso', model: 'K-Ultra', type: 'Manual', burrs: 'Cónicas, 48 mm', adj: 'Externo, 100 clics por vuelta, 20 µm por clic', unit: 'clics', min: 0, max: 200, step: 1, nudge: [3, 1], feat: 'El dial tiene 10 números de 10 clics: el número 7 son 70 clics.', ranges: {} },
  { id: 'jultra', brand: '1Zpresso', model: 'J-Ultra', type: 'Manual', burrs: 'Cónicas, 48 mm', adj: 'Externo, 100 clics por vuelta, 8 µm por clic', unit: 'clics', min: 0, max: 500, step: 1, nudge: [8, 3], feat: 'Muy buena resolución para espresso.',
    ranges: { espresso: [74, 154] }, src: CHB },
  { id: 'jxpro', brand: '1Zpresso', model: 'JX-Pro', type: 'Manual', burrs: 'Cónicas, 48 mm', adj: 'Superior, 40 clics por vuelta, 12,5 µm por clic', unit: 'clics', min: 0, max: 200, step: 1, nudge: [4, 2], feat: 'Sirve para espresso y filtro.', ranges: {} },
  { id: 'q2', brand: '1Zpresso', model: 'Q2', type: 'Manual', burrs: 'Cónicas, 38 mm', adj: 'Interno, 30 clics por vuelta, 25 µm por clic', unit: 'clics', min: 0, max: 120, step: 1, nudge: [2, 1], feat: 'Pequeño, de viaje.', ranges: {} },
  { id: 'philos', brand: 'Mazzer', model: 'Philos', type: 'Eléctrico', burrs: 'Planas, 64 mm', adj: 'Con pasos de unas 6 µm o sin pasos', unit: 'dial', min: 0, max: 200, step: 1, nudge: [8, 1], feat: 'Se vende con muelas I200D o I189D.',
    ranges: { espresso: [18, 18] }, src: 'una receta de Jack Simpson en BeanScene' },
  { id: 'encoreesp', brand: 'Baratza', model: 'Encore ESP', type: 'Eléctrico', burrs: 'Cónicas, 40 mm', adj: '40 posiciones: 1 a 20 finas, 21 a 40 de filtro', unit: 'dial', min: 1, max: 40, step: 1, nudge: [2, 1], feat: 'Sus números no equivalen a los del Encore normal.',
    ranges: { espresso: [15, 15], aeropress: [22, 22], v60: [25, 25], chemex: [30, 30], french: [32, 32] }, src: 'el manual de Baratza' },
  { id: 'niche', brand: 'Niche', model: 'Zero', type: 'Eléctrico', burrs: 'Cónicas, 63 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 50, step: .5, nudge: [2, .5], feat: 'Dosis única.',
    ranges: { espresso: [10, 20], v60: [35, 45], french: [45, 50] }, src: 'la guía de Niche Coffee' },
  { id: 'df64', brand: 'DF', model: 'DF64', type: 'Eléctrico', burrs: 'Planas, 64 mm', adj: 'Sin pasos', unit: 'dial', min: 0, max: 90, step: .5, nudge: [4, .5], feat: 'Los números dependen mucho de las muelas y de la calibración.',
    ranges: { espresso: [10, 35] }, src: CHB + ', el margen es amplio' },
];
export const PROCESSES = ['Lavado', 'Natural', 'Honey', 'Anaeróbico', 'Co-fermentado', 'Maceración carbónica', 'Semilavado', 'Experimental'];
export const ORIGINS = ['Etiopía', 'Kenia', 'Colombia', 'Brasil', 'Guatemala', 'Costa Rica', 'Panamá', 'Honduras', 'El Salvador', 'Nicaragua', 'México', 'Perú', 'Bolivia', 'Ecuador', 'Ruanda', 'Burundi', 'Uganda', 'Tanzania', 'R. D. del Congo', 'Yemen', 'Indonesia', 'Papúa Nueva Guinea', 'India', 'China', 'Tailandia', 'Vietnam', 'Myanmar', 'Jamaica', 'Estados Unidos (Hawái)', 'Mezcla'];
export const VARIETIES = ['Gesha', 'Bourbon', 'Pink Bourbon', 'Red Bourbon', 'Yellow Bourbon', 'Typica', 'Caturra', 'Catuai', 'Castillo', 'Colombia', 'SL28', 'SL34', 'Ruiru 11', 'Batian', 'Heirloom', 'Kurume', '74110', '74112', 'Sidra', 'Wush Wush', 'Pacamara', 'Pacas', 'Maragogype', 'Mundo Novo', 'Java', 'Sudan Rume', 'Laurina', 'Tabi', 'Catimor', 'Robusta'];
export const NOTES = ['Melocotón', 'Albaricoque', 'Jazmín', 'Bergamota', 'Limón', 'Naranja', 'Mandarina', 'Pomelo', 'Fresa', 'Frambuesa', 'Arándano', 'Mora', 'Cereza', 'Uva', 'Manzana', 'Pera', 'Ciruela', 'Mango', 'Piña', 'Maracuyá', 'Lichi', 'Rosa', 'Té negro', 'Miel', 'Caramelo', 'Panela', 'Vainilla', 'Chocolate', 'Cacao', 'Avellana', 'Almendra', 'Canela', 'Vino tinto', 'Ron'];
export const PROFILES = ['Afrutado', 'Floral', 'Cítrico', 'Dulce', 'Achocolatado', 'Especiado', 'Fermentado', 'Limpio', 'Complejo'];
export const ROASTS = ['Claro', 'Medio claro', 'Medio', 'Medio oscuro', 'Oscuro'];
export const GOALS = { balance: 'Equilibrio', clarity: 'Claridad', sweet: 'Dulzor', body: 'Cuerpo' };
export const SIPS = ['Espresso', 'Filtro', 'Cortado', 'Cappuccino', 'Flat white', 'Latte', 'Cold brew'];
export const BASKETS = ['IMS / VST 18 g', 'IMS / VST 20 g', 'Precisión 15 g', 'De serie, doble', 'De serie, simple', 'Presurizada'];
export const TAGS = { sour: 'Demasiado ácido', bitter: 'Demasiado amargo', dry: 'Demasiado astringente', weak: 'Aguado', strong: 'Demasiado intenso', flat: 'Poco dulce', muddy: 'Sin claridad de sabores', fast: 'Extracción demasiado rápida', slow: 'Extracción demasiado lenta', perfect: 'Perfecto', other: 'Otro' };
