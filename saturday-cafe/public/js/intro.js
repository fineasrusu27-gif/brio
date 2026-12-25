// Animación al abrir: color líquido y el logo letra a letra. Se salta con un toque o una tecla y se apaga en Perfil.
import { drawnLogo } from './logo.js';
const KEY = 'sc.intro', IN = 3000, OUT = 1300, WAIT = 6000;
export const introOn = () => { try { return localStorage.getItem(KEY) !== 'false'; } catch { return true; } };
export const rememberIntro = on => { try { localStorage.setItem(KEY, on ? 'true' : 'false'); } catch {} };
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;uniform vec2 r;uniform float t,o,s;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
vec3 c(float x){x=abs(fract(x*.5)*2.-1.)*4.999;vec3 a=vec3(.10,.95,.66),b=vec3(.0,.74,1.),d=vec3(.10,.22,1.),e=vec3(.48,.12,1.),f=vec3(1.,.08,.62),g=vec3(1.,.30,.22);
 float k=smoothstep(0.,1.,fract(x));return x<1.?mix(a,b,k):x<2.?mix(b,d,k):x<3.?mix(d,e,k):x<4.?mix(e,f,k):mix(f,g,k);}
void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*.62+s;float T=t*.2;
 vec2 q=vec2(fb(p+T),fb(p+vec2(5.2,1.3)-T*.8)),w=vec2(fb(p+1.9*q+vec2(1.7,9.2)+T*.7),fb(p+1.9*q+vec2(8.3,2.8)-T*.6));float f=fb(p+2.1*w);
 vec3 k=c(f*1.5+q.x*.9+T*.7+s*.13);float l=smoothstep(.27,.55,f*.55+w.x*.5);k=mix(vec3(.07,.0,.2)*l,k*1.15,l*l);k+=k*.7*pow(smoothstep(.5,.8,w.y),2.);
 float L=length((u-.5)*vec2(1.5,2.9));k*=1.-.55*exp(-L*L*1.6);k*=smoothstep(0.,.75,t+.3-.5*length(u-.5));k=k/(1.+.28*k);
 k+=(h(gl_FragCoord.xy+t)-.5)*.035;float m=mix(.08,1.,o),e=smoothstep(m-.1,m,f*.75+.38*(1.-length(u-.5)));if(o<=0.)e=1.;
 vec3 g=k*(1.+1.2*(1.-e))*(1.-.4*o);gl_FragColor=vec4(clamp(g,0.,1.)*e,e);}`;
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
// Variantes elegidas a mano: todas con varios colores y buen contraste con el logo. Rotan en cada apertura.
const SEEDS = [2.5, 8.5, 15.5, 10.5, 19.5, 7.5, 14.5], turn = () => { let n = Math.floor(Math.random() * SEEDS.length); try { n = (+localStorage.getItem(KEY + '.n') || 0) % SEEDS.length; localStorage.setItem(KEY + '.n', n + 1); } catch {} return SEEDS[n]; };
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
