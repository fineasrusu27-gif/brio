// Genera los PNG del icono a partir de icon.svg. Uso: node tools/icons.mjs
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), svg = fs.readFileSync('public/icon.svg', 'utf8');
for (const s of [180, 192, 512]) { const p = await b.newPage({ viewport: { width: s, height: s } }); await p.setContent(`<body style="margin:0">${svg.replace('<svg', `<svg width="${s}" height="${s}"`)}`); await p.screenshot({ path: `public/icon-${s}.png` }); } await b.close();
