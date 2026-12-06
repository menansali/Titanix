/*
 * The liquid field: domain-warped fbm shaded as a lit surface. One shader,
 * used three times: the fixed page background (SignalField), the guarantee
 * band and the footer wordmark (LiquidCanvas). Monochrome: the tint is a
 * warm grey, never an app colour.
 *
 * Uniforms: R resolution, T time (s), M light position (px, GL coords),
 * C tint, S strength.
 */

export const FS = `precision highp float;
uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 C;uniform float S;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<4;i++){v+=a*n(p);p=r*p*2.03;a*=.42;}return v;}
float F(vec2 p){vec2 q=vec2(fb(p+vec2(0.,T*.035)),fb(p+vec2(5.2,1.3)-T*.025));vec2 r=vec2(fb(p+3.*q+vec2(1.7,9.2)+T*.03),fb(p+3.*q+vec2(8.3,2.8)));return fb(p+2.4*r);}
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/R.y*.85;float e=.012;float f=F(p);float fx=F(p+vec2(e,0.));float fy=F(p+vec2(0.,e));
vec3 N=normalize(vec3((f-fx)/e*.16,(f-fy)/e*.16,1.));vec2 m=(M-.5*R)/R.y*.85;vec3 L=normalize(vec3(m-p,.7));
float dif=max(dot(N,L),0.);float sp=pow(max(dot(N,normalize(L+vec3(0,0,1))),0.),60.);float d=length(m-p);float fall=1./(1.+d*d*3.);
vec3 base=mix(vec3(.022,.022,.02),vec3(.07,.07,.066),smoothstep(.35,.85,f));
vec3 col=base+C*(dif*fall*.42+smoothstep(.6,.92,f)*.08)+vec3(1.)*sp*fall*.3;
vec2 uv=gl_FragCoord.xy/R;col*=S*(.55+.45*smoothstep(1.25,.25,length(uv-.5)*1.4));
col+=(h(gl_FragCoord.xy+fract(T)*91.)-.5)*.03;gl_FragColor=vec4(col,1.);}`;

const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

export interface LiquidOptions {
  /** Hex colour of the light, e.g. '#BDBBB5'. */
  tint: string;
  /** Brightness multiplier. */
  strength: number;
  /** Render resolution as a fraction of CSS pixels (default 0.5). */
  quality?: number;
  /** The light drifts on its own instead of following setLight(). */
  autoLight?: boolean;
  /** Phase offset (seconds) so several fields don't move in step. */
  t0?: number;
  /** One fixed frame (reduced motion): time is frozen, easing snaps. */
  still?: boolean;
}

export interface Liquid {
  /** Draw one frame; `t` is a rAF timestamp in ms. */
  draw(t: number): void;
  /** Target strength; eased towards unless `snap`. */
  setStrength(s: number, snap?: boolean): void;
  /** Light position as fractions of the canvas (0,0 top-left). Eased. */
  setLight(x: number, y: number): void;
  /** Switch between the self-drifting light and setLight(). */
  setAutoLight(on: boolean): void;
  destroy(): void;
}

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

/** Returns null without WebGL (or if the shader fails), so callers can bail. */
/** Upper bound on drawn pixels per canvas. */
const MAX_PIXELS = 600_000;

export function createLiquid(canvas: HTMLCanvasElement, o: LiquidOptions): Liquid | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VS);
  const fs = compile(gl.FRAGMENT_SHADER, FS);
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = {
    R: gl.getUniformLocation(prog, 'R'),
    T: gl.getUniformLocation(prog, 'T'),
    M: gl.getUniformLocation(prog, 'M'),
    C: gl.getUniformLocation(prog, 'C'),
    S: gl.getUniformLocation(prog, 'S'),
  };
  gl.uniform3fv(U.C, hex(o.tint));

  const q = o.quality ?? 0.5;
  const t0 = o.t0 ?? 0;
  const still = !!o.still;
  let auto = !!o.autoLight;
  let s = o.strength;
  let ts = o.strength;
  let mx = 0.7, my = 0.6, tx = 0.7, ty = 0.6;
  let lastT = 0;
  let dead = false;

  const autoTarget = (t: number) => {
    tx = 0.5 + 0.32 * Math.cos(t * 0.00011 + t0);
    ty = 0.5 + 0.28 * Math.sin(t * 0.00015 + t0);
  };
  if (still) {
    autoTarget(0);
    mx = tx;
    my = ty;
  }

  const draw = (t: number) => {
    if (dead) return;
    lastT = t;
    if (still) {
      s = ts;
      if (auto) autoTarget(0);
      mx = tx;
      my = ty;
    } else {
      s += (ts - s) * 0.045;
      if (auto) autoTarget(t);
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
    }
    const w = canvas.width, h = canvas.height;
    gl.uniform2f(U.R, w, h);
    gl.uniform1f(U.T, (still ? 40 : t * 0.001) + t0);
    gl.uniform2f(U.M, mx * w, (1 - my) * h);
    gl.uniform1f(U.S, s);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const size = () => {
    const r = canvas.getBoundingClientRect();
    // Cap the backing store: the field is soft, so ~0.6 MP is enough on any screen.
    const k = Math.min(q, Math.sqrt(MAX_PIXELS / Math.max(1, r.width * r.height)));
    canvas.width = Math.max(2, (r.width * k) | 0);
    canvas.height = Math.max(2, (r.height * k) | 0);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Resizing clears the canvas: put the last frame back.
    draw(lastT);
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(canvas);

  return {
    draw,
    setStrength(v, snap) {
      ts = v;
      if (snap) s = v;
    },
    setLight(x, y) {
      tx = x;
      ty = y;
    },
    setAutoLight(on) {
      auto = on;
    },
    destroy() {
      dead = true;
      ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
