// Café y leche en movimiento, en blanco y negro. Se dibuja en la gráfica del móvil, se para fuera de pantalla y se remueve con el dedo.
const VERT = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}';
const FRAG = `#version 300 es
precision highp float;uniform vec2 R,M,D;uniform float T,K,A;out vec4 o;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){return n(p)*.62+n(p*2.03+7.1)*.27+n(p*4.1+3.7)*.11;}
void main(){vec2 p=(gl_FragCoord.xy*2.-R)/min(R.x,R.y),e=p-M;p=M+rot(K*exp(-dot(e,e)*1.1))*e;
e=p-D;float d=length(e),w=sin(d*16.-A*9.)*exp(-d*1.6-A*1.5)*smoothstep(0.,.25,A);p+=e/max(d,.05)*w*.16;
p=rot(1.7*exp(-dot(p,p)*.55)+T*.09)*p;
vec2 q=vec2(f(p*1.15+vec2(0,T*.11)),f(p*1.15+vec2(5.2,-T*.09)));float v=f(p*.8+q*2.5+vec2(T*.05,0)),s=.5+.5*sin(v*17.+q.x*7.);
float m=smoothstep(.5,.93,s),g=clamp(-(dFdx(s)+dFdy(s))*min(R.x,R.y)*.035,-1.,1.);
float l=.035+.09*q.y+m*(.72+.2*q.x)+g*.17*(1.-m*.5)+w*.35;l+=(h(gl_FragCoord.xy+fract(T))-.5)*.05;o=vec4(vec3(clamp(l,0.,1.)),1);}`;
export function pour(cv, { sharp = 1.5, side = 640 } = {}) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, gl = cv.getContext('webgl2', { antialias: false, powerPreference: 'low-power' }), none = { stir() {}, drop() {}, stop() {} };
  if (!gl) return none;
  const P = gl.createProgram(), add = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(P, s); };
  add(gl.VERTEX_SHADER, VERT); add(gl.FRAGMENT_SHADER, FRAG); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return none; gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a'); const at = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['R', 'M', 'D', 'T', 'K', 'A'].map(k => [k, gl.getUniformLocation(P, k)])), m = { x: 0, y: 0, k: 0, to: 0, dx: 0, dy: 0, at: -1e6 }; let raf = 0, last = 0, seen = true, dead = false;
  const size = () => { const k = Math.min(sharp, devicePixelRatio || 1, side / Math.max(1, cv.clientWidth, cv.clientHeight) * sharp), w = Math.max(2, Math.round(cv.clientWidth * k)), h = Math.max(2, Math.round(cv.clientHeight * k)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } };
  const draw = now => { size(); m.to *= .986; m.k += (m.to - m.k) * .09; gl.uniform2f(U.R, cv.width, cv.height); gl.uniform2f(U.M, m.x, m.y); gl.uniform2f(U.D, m.dx, m.dy); gl.uniform1f(U.T, 20 + now / 1000 % 3600); gl.uniform1f(U.K, m.k); gl.uniform1f(U.A, Math.min(9, (now - m.at) / 1000)); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const run = now => { raf = 0; if (dead) return; if (now - last > 15) { last = now; draw(now); } if (seen && !calm && document.visibilityState === 'visible') raf = requestAnimationFrame(run); }, wake = () => { if (!raf && !dead) raf = requestAnimationFrame(run); };
  const io = new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) wake(); }), ro = new ResizeObserver(wake); io.observe(cv); ro.observe(cv); document.addEventListener('visibilitychange', wake); wake();
  const spot = e => { const b = cv.getBoundingClientRect(), s = Math.min(b.width, b.height); return [((e.clientX - b.left) * 2 - b.width) / s, (b.height - (e.clientY - b.top) * 2) / s]; };
  return {
    stir(e) { if (calm) return; const [x, y] = spot(e), dx = x - m.x, dy = y - m.y, r = Math.hypot(dx, dy); if (r < 1) m.to = Math.max(-7, Math.min(7, m.to + (x * dy - y * dx) * 5 + (Math.abs(dx) > Math.abs(dy) ? -dx : dy) * .7)); m.x += dx * .35; m.y += dy * .35; },
    drop(e) { if (calm) return; [m.dx, m.dy] = e ? spot(e) : [0, 0]; m.at = performance.now(); m.to += 1.6; },
    stop() { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', wake); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
