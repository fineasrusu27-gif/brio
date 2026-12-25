// Animación al abrir: luz blanca sobre negro y el logo dibujándose. Se salta con un toque o una tecla y se apaga en Perfil.
import { drawnLogo } from './logo.js';
const KEY = 'sc.intro', IN = 3000, OUT = 1300, WAIT = 6000;
export const introOn = () => { try { return localStorage.getItem(KEY) !== 'false'; } catch { return true; } };
export const rememberIntro = on => { try { localStorage.setItem(KEY, on ? 'true' : 'false'); } catch {} };
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;uniform vec2 r;uniform float t,o,s;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){vec2 u=gl_FragCoord.xy/r,c=(u-.5)*2.,p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);float T=t*.3+s*7.,k=T*1.3;
 vec2 q=vec2(fb(p*.8+T*.5),fb(p*.8+vec2(5.2,1.3)-T*.4))-.47,z=c+q*1.9;float f=fb(p*vec2(.7,1.5)+q*2.6+T*.25);
 float g=.62+.42*smoothstep(0.,2.6,t);vec2 a=z-vec2(1.05*sin(k),-1.15+.2*cos(k*.8)),b=z-vec2(-1.1*sin(k*.9+.5),1.2);
 float l=1.5*exp(-dot(a,a)*1.5/(g*g))+1.1*exp(-dot(b,b)*2.1/(g*g));l*=.35+1.5*smoothstep(.22,.72,f);
 float C=length(c*vec2(.6,1.1));l*=1.-.95*exp(-C*C*C*1.9);l=1.-exp(-l*2.1);l*=smoothstep(0.,.9,t+.15);
 vec3 v=l*mix(vec3(.93,.965,1.),vec3(1.,.985,.96),smoothstep(-.12,.12,q.x));v+=(h(gl_FragCoord.xy+t)-.5)*(.035+.06*l*(1.-l*.6));
 float m=mix(.05,1.,o),e=smoothstep(m-.16,m,f*.7+.4*(1.-length(u-.5)));if(o<=0.)e=1.;gl_FragColor=vec4(clamp(v,0.,1.)*e,e);}`;
export function paint(cv, seed) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
  const P = gl.createProgram(); for (const [t, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(P, s); }
  gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null; gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); gl.useProgram(P); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = k => gl.getUniformLocation(P, k), r = U('r'), t = U('t'), o = U('o'); gl.uniform1f(U('s'), seed);
  const fit = () => { const k = Math.min(1, 620 / Math.max(innerWidth, innerHeight)); cv.width = innerWidth * k; cv.height = innerHeight * k; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(r, cv.width, cv.height); };
  fit(); addEventListener('resize', fit);
  return { draw(a, b) { gl.uniform1f(t, a); gl.uniform1f(o, b); gl.drawArrays(gl.TRIANGLES, 0, 3); }, end() { removeEventListener('resize', fit); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}
// Momentos de partida de la luz; rotan en cada apertura.
const SEEDS = [2, 1, 3, 1.5, 3.5], turn = () => { let n = Math.floor(Math.random() * SEEDS.length); try { n = (+localStorage.getItem(KEY + '.n') || 0) % SEEDS.length; localStorage.setItem(KEY + '.n', n + 1); } catch {} return SEEDS[n]; };
let live = false;
export function playIntro() {
  if (live) return; live = true;
  const box = document.createElement('div'), cv = document.createElement('canvas'), wm = document.createElement('p'); box.className = 'intro'; box.setAttribute('aria-hidden', 'true'); wm.className = 'wm';
  ['SATURDAY', 'CAFE'].forEach((w, j) => { const line = document.createElement('span'); [...w].forEach((l, i) => { const a = document.createElement('span'), b = document.createElement('i'); b.textContent = l; b.style.setProperty('--d', `${(j ? 1150 + i * 60 : 750 + i * 60)}ms`); a.style.setProperty('--x', `${j ? (1.5 - i) * .62 : 0}em`); a.append(b); line.append(a); }); wm.append(line); });
  const lock = document.createElement('div'); lock.className = 'lock'; lock.append(drawnLogo(), wm); box.append(cv, lock); document.body.append(box);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, g = calm ? null : paint(cv, turn()); if (!g) box.classList.add('flat');
  const t0 = performance.now(); let out = 0, raf;
  const leave = () => { if (!out) { out = performance.now(); box.classList.add('out'); } }, done = () => { cancelAnimationFrame(raf); g?.end(); box.remove(); removeEventListener('keydown', leave); live = false; };
  box.addEventListener('pointerdown', leave); addEventListener('keydown', leave);
  const tick = now => { const t = now - t0, ready = !document.querySelector('#app .boot'); if (!out && ((t > (calm ? 1100 : IN) && ready) || t > WAIT)) leave(); const o = out ? Math.min(1, (now - out) / OUT) : 0; g?.draw(t / 1000, o * o * (3 - 2 * o)); if (o >= 1) return done(); raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  setTimeout(() => live && box.isConnected && done(), WAIT + OUT + 1500); // si la pestaña se queda en segundo plano, nunca tapa la app
}
