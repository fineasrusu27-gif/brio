// Prepara los datos del mapa a partir de Natural Earth (dominio público). Uso: node tools/geo.mjs countries-50m.json places.geojson topojson-client.js
import fs from 'node:fs';import {pathToFileURL} from 'node:url';import {createRequire} from 'node:module';
const [w,p,t]=process.argv.slice(2);const topo=createRequire(import.meta.url)(t);
const T=JSON.parse(fs.readFileSync(w)),r=n=>Math.round(n*50)/50;
const lines=topo.mesh(T,T.objects.countries).coordinates.map(l=>l.map(([x,y])=>[r(x),r(y)]).filter((c,i,a)=>!i||c[0]!==a[i-1][0]||c[1]!==a[i-1][1])).filter(l=>l.length>1);
fs.writeFileSync('public/geo/borders.json',JSON.stringify({type:'MultiLineString',coordinates:lines}));
const c=JSON.parse(fs.readFileSync(p)).features.map(({properties:a})=>[a.NAME_ES||a.NAME,a.ADM0NAME||a.SOV0NAME,+a.LATITUDE.toFixed(3),+a.LONGITUDE.toFixed(3),a.POP_MAX,a.NAME]);
c.sort((a,b)=>b[4]-a[4]);fs.writeFileSync('public/geo/cities.json','[\n'+c.map(x=>JSON.stringify([x[0],x[1],x[2],x[3],...(x[5]!==x[0]?[x[5]]:[])])).join(',\n')+'\n]');
