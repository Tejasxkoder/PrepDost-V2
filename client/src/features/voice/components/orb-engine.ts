export type OrbKind =
  | "dots"
  | "plasma"
  | "ring"
  | "aurora"
  | "core"
  | "bubble"
  | "glass"
  | "wire"
  | "speckle"
  | "halo"
  | "ribbon"
  | "pixel"
  | "pearl"
  | "bars";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

export interface OrbOptions {
  state?: OrbState;
  dpr?: number;
  t0?: number;
}

export interface OrbController {
  setState(state: OrbState): void;
  getState(): OrbState;
  setLevel(source: number | (() => number) | null): void;
  setPaused(paused: boolean): void;
  destroy(): void;
}

interface Geo {
  data: Float32Array;
  size: number;
  count: number;
  attr: string;
}
interface PassDef {
  kind: "quad" | "points";
  frag: string;
  vert?: string;
  geo?: () => Geo;
  blend?: "add" | "over";
}
interface OrbDef {
  scale: number;
  passes: PassDef[];
}
interface StateDef {
  speed: number;
  voice: number;
  think: number;
}

const NOISE = [
  "vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}",
  "vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}",
  "vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}",
  "vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}",
  "float snoise(vec3 v){",
  "  const vec2 C=vec2(1./6.,1./3.);",
  "  const vec4 D=vec4(0.,.5,1.,2.);",
  "  vec3 i=floor(v+dot(v,C.yyy));",
  "  vec3 x0=v-i+dot(i,C.xxx);",
  "  vec3 g=step(x0.yzx,x0.xyz);",
  "  vec3 l=1.-g;",
  "  vec3 i1=min(g.xyz,l.zxy);",
  "  vec3 i2=max(g.xyz,l.zxy);",
  "  vec3 x1=x0-i1+C.xxx;",
  "  vec3 x2=x0-i2+C.yyy;",
  "  vec3 x3=x0-D.yyy;",
  "  i=mod289(i);",
  "  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));",
  "  float n_=.142857142857;",
  "  vec3 ns=n_*D.wyz-D.xzx;",
  "  vec4 j=p-49.*floor(p*ns.z*ns.z);",
  "  vec4 x_=floor(j*ns.z);",
  "  vec4 y_=floor(j-7.*x_);",
  "  vec4 x=x_*ns.x+ns.yyyy;",
  "  vec4 y=y_*ns.x+ns.yyyy;",
  "  vec4 h=1.-abs(x)-abs(y);",
  "  vec4 b0=vec4(x.xy,y.xy);",
  "  vec4 b1=vec4(x.zw,y.zw);",
  "  vec4 s0=floor(b0)*2.+1.;",
  "  vec4 s1=floor(b1)*2.+1.;",
  "  vec4 sh=-step(h,vec4(0.));",
  "  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;",
  "  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;",
  "  vec3 p0=vec3(a0.xy,h.x);",
  "  vec3 p1=vec3(a0.zw,h.y);",
  "  vec3 p2=vec3(a1.xy,h.z);",
  "  vec3 p3=vec3(a1.zw,h.w);",
  "  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));",
  "  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;",
  "  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);",
  "  m=m*m;",
  "  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));",
  "}",
].join("\n");

const UNIFORMS =
  "uniform vec2 uRes; uniform vec2 uAsp; uniform float uTime; uniform float uLevel; uniform float uVoice; uniform float uThink; uniform float uDpr; uniform float uScale;\n";

const QUAD_VERT =
  "attribute vec2 aP; uniform vec2 uAsp; varying vec2 vP;\nvoid main(){ vP = aP * uAsp; gl_Position = vec4(aP, 0.0, 1.0); }";
const FRAG_HEAD =
  "precision highp float;\n" +
  UNIFORMS +
  "varying vec2 vP;\n" +
  NOISE +
  "\n" +
  "float hash21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }\n" +
  "vec4 emit(vec3 c){ c = clamp(c, 0.0, 1.0); return vec4(c, max(max(c.r,c.g),c.b)); }\n";
const POINT_VERT_HEAD = "precision highp float;\n" + UNIFORMS + NOISE + "\n";

const DOTS_VERT =
  POINT_VERT_HEAD +
  [
    "attribute vec2 aAng;",
    "varying float vDepth; varying float vAlpha; varying float vGlow;",
    "void main(){",
    "  float th = aAng.x; float ph = aAng.y; float t = uTime;",
    "  vec3 d = vec3(sin(th)*cos(ph), cos(th), sin(th)*sin(ph));",
    "  float n1 = snoise(d*1.25 + vec3(0.0, t*0.30, 0.0));",
    "  float n2 = snoise(d*2.5 + vec3(t*0.42, 0.0, 3.0));",
    "  float amp = 0.09 + 0.25*uLevel;",
    "  float lump = n1*amp + max(n2, 0.0)*amp*0.40;",
    "  float ripple = sin(th*10.0 - t*4.0) * 0.05 * uLevel * uVoice;",
    "  float scanPos = fract(t*0.28);",
    "  float scan = 1.0 - smoothstep(0.0, 0.10, abs(th/3.14159265 - scanPos));",
    "  float rad = 1.0 + lump + ripple + scan*0.10*uThink;",
    "  vec3 pos = d*rad; vec3 nrm = d;",
    "  float ry = t*0.24; float cy = cos(ry); float sy = sin(ry);",
    "  pos.xz = vec2(cy*pos.x + sy*pos.z, -sy*pos.x + cy*pos.z);",
    "  nrm.xz = vec2(cy*nrm.x + sy*nrm.z, -sy*nrm.x + cy*nrm.z);",
    "  float cx = 0.9553; float sx = 0.2955;",
    "  pos.yz = vec2(cx*pos.y - sx*pos.z, sx*pos.y + cx*pos.z);",
    "  nrm.yz = vec2(cx*nrm.y - sx*nrm.z, sx*nrm.y + cx*nrm.z);",
    "  float f = 1.0/(1.0 - pos.z*0.20);",
    "  gl_Position = vec4(pos.xy*f*uScale/uAsp, 0.0, 1.0);",
    "  float zn = clamp(pos.z/1.5*0.5 + 0.5, 0.0, 1.0);",
    "  float pole = smoothstep(0.0, 0.4, sin(th));",
    "  vDepth = zn;",
    "  vAlpha = (0.10 + 0.90*smoothstep(-0.30, 0.30, nrm.z)) * mix(0.28, 1.0, pole);",
    "  vGlow = scan*uThink + 0.35*uLevel*max(n1, 0.0);",
    "  gl_PointSize = uDpr * 3.3 * f * (0.55 + 0.65*zn) * mix(0.65, 1.0, pole);",
    "}",
  ].join("\n");
const DOTS_FRAG =
  "precision mediump float;\nvarying float vDepth; varying float vAlpha; varying float vGlow;\n" +
  [
    "void main(){",
    "  float d = length(gl_PointCoord - 0.5)*2.0;",
    "  if (d > 1.0) discard;",
    "  float a = 1.0 - smoothstep(0.55, 1.0, d);",
    "  vec3 back = vec3(0.16, 0.28, 1.0);",
    "  vec3 front = vec3(0.82, 0.08, 0.70);",
    "  vec3 col = mix(back, front, smoothstep(0.28, 0.78, vDepth));",
    "  col += vec3(0.25, 0.10, 0.25) * pow(1.0 - d, 3.0);",
    "  col = mix(col, vec3(1.0, 0.7, 1.0), clamp(vGlow, 0.0, 0.8));",
    "  float k = a * vAlpha;",
    "  gl_FragColor = vec4(min(col, 1.0)*k, k);",
    "}",
  ].join("\n");

const PLASMA_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float R = 0.60; float r = length(p)/R; float t = uTime;",
    "  vec3 col = vec3(0.0);",
    "  float halo = exp(-max(r - 1.0, 0.0)*4.5);",
    "  vec3 haloCol = mix(vec3(0.25, 0.20, 0.95), vec3(0.20, 0.70, 1.0), 0.5 + 0.5*sin(t*0.3));",
    "  if (r >= 1.0) { col = haloCol * halo * (0.10 + 0.20*uLevel + 0.08*uThink); }",
    "  else {",
    "    float z = sqrt(1.0 - r*r);",
    "    vec3 N = vec3(p/R, z);",
    "    float ca = cos(t*0.16); float sa = sin(t*0.16);",
    "    vec3 q = vec3(N.x*ca + N.z*sa, N.y, -N.x*sa + N.z*ca);",
    "    float amp = 0.55 + 0.70*uLevel;",
    "    vec3 w = q*0.95;",
    "    float f1 = snoise(w + vec3(0.0, t*0.22, 0.0));",
    "    float f2 = snoise(w*1.9 + f1*0.9 + vec3(t*0.18, 0.0, t*0.14));",
    "    float ridge = 1.0 - abs(snoise(w*1.5 + vec3(f1, f2, 0.0)*amp + vec3(0.0, 0.0, t*0.28)));",
    "    ridge = pow(max(ridge, 0.0), 3.4);",
    "    float ridge2 = 1.0 - abs(snoise(w*2.2 - vec3(f2, f1, 0.0)*0.8 + t*0.17));",
    "    ridge2 = pow(max(ridge2, 0.0), 6.0);",
    "    vec3 deep = vec3(0.06, 0.04, 0.36);",
    "    vec3 violet = vec3(0.52, 0.28, 1.0);",
    "    vec3 cyan = vec3(0.22, 0.85, 1.0);",
    "    float k = 0.5 + 0.5*f2;",
    "    vec3 c = mix(deep, violet*0.55, smoothstep(0.15, 0.95, k));",
    "    c += mix(violet, cyan, k) * ridge * (0.85 + 0.5*uLevel);",
    "    c += vec3(0.80, 0.92, 1.0) * ridge2 * (0.32 + 0.35*uThink);",
    "    float fr = pow(1.0 - z, 2.4);",
    "    c += mix(vec3(0.35, 0.40, 1.0), cyan, 0.5) * fr * (0.50 + 0.60*uLevel);",
    "    c *= 0.80 + 0.30*(1.0 - z);",
    "    c += uThink * 0.12 * (0.5 + 0.5*sin(t*3.0 - r*6.0));",
    "    col = c * (1.0 - smoothstep(0.975, 1.0, r)) + haloCol*0.12*smoothstep(0.975, 1.0, r);",
    "  }",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const RING_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime; float r = length(p);",
    "  float a = atan(p.y, p.x); vec2 ca = vec2(cos(a), sin(a));",
    "  float R = 0.55 + 0.035*uLevel*sin(t*3.0);",
    "  vec3 col = vec3(0.0);",
    "  float band = abs(r - R);",
    "  col += vec3(0.04, 0.12, 0.30) * exp(-pow(band/0.22, 2.0)) * (0.5 + 0.7*uLevel);",
    "  if (band < 0.30) {",
    "    float amp = 0.030 + 0.115*uLevel;",
    "    float arc = pow(max(cos(a - t*1.6), 0.0), 10.0);",
    "    for (int i = 0; i < 5; i++) {",
    "      float fi = float(i); float ph = fi*2.31;",
    "      float n1 = snoise(vec3(ca*1.3 + ph, t*0.35 + ph));",
    "      float n2 = snoise(vec3(ca*3.1 - ph, t*0.80 - ph));",
    "      float off = n1*amp + n2*amp*0.35;",
    "      float rr = R + off + (fi - 2.0)*0.016*(0.6 + uLevel);",
    "      float d = abs(r - rr);",
    "      float w = 0.0022 + 0.0042*(0.5 + 0.5*snoise(vec3(ca*2.0 + ph*1.3, t*0.5)));",
    "      float vis = 0.35 + 0.65*smoothstep(-0.55, 0.55, snoise(vec3(ca*1.1 + fi*3.0, t*0.3)));",
    "      float core = exp(-pow(d/w, 2.0));",
    "      float glow = 0.0035/(d + 0.0035);",
    "      vec3 sc = mix(vec3(0.10, 0.95, 1.0), vec3(0.14, 0.34, 1.0), fi/4.0);",
    "      sc = mix(sc, vec3(0.66, 0.26, 1.0), 0.40*(0.5 + 0.5*sin(a*2.0 + t*0.5 + fi)));",
    "      col += sc * (core*1.1 + glow*0.42) * vis * (1.0 + uThink*2.2*arc);",
    "    }",
    "  }",
    "  col = 1.0 - exp(-col*1.5);",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const AURORA_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime; float lv = uLevel;",
    "  float Rb = 0.40 + 0.13*lv + 0.02*sin(t*1.1);",
    "  vec2 w = p + 0.05*vec2(snoise(vec3(p*1.7, t*0.30)), snoise(vec3(p*1.7 + 7.0, t*0.30)));",
    "  vec3 acc = vec3(0.0); float ws = 0.0;",
    "  vec3 cols[4];",
    "  cols[0] = vec3(0.12, 0.92, 0.95);",
    "  cols[1] = vec3(0.96, 0.92, 1.00);",
    "  cols[2] = vec3(1.00, 0.30, 0.58);",
    "  cols[3] = vec3(0.28, 0.38, 1.00);",
    "  for (int i = 0; i < 4; i++) {",
    "    float fi = float(i);",
    "    float ang = t*(0.50 + 0.17*fi) + fi*1.9;",
    "    float rad = (0.12 + 0.09*lv + 0.04*uThink) * (0.7 + 0.3*sin(t*0.6 + fi*2.0));",
    "    vec2 c = rad*vec2(cos(ang), sin(ang*1.1 + fi));",
    "    float d = length(w - c);",
    "    float wi = exp(-d*d/(0.050 + 0.025*lv));",
    "    acc += cols[i]*wi; ws += wi;",
    "  }",
    "  vec3 c = acc/max(ws, 0.0001);",
    "  float m = exp(-pow(length(w)/Rb, 2.4));",
    "  c = mix(c, vec3(1.0), 0.14*exp(-dot(w,w)/0.020));",
    "  vec3 col = c*m*1.15;",
    "  col += c*exp(-length(p)*3.4)*0.14*(1.0 + lv);",
    "  col += (hash21(gl_FragCoord.xy + fract(t)*91.0) - 0.5)*0.03*m;",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const CORE_GLOW_FRAG =
  FRAG_HEAD +
  [
    "float ring(vec2 p, float rot, float ra, float rb){",
    "  float c = cos(rot); float s = sin(rot);",
    "  vec2 q = vec2(c*p.x + s*p.y, -s*p.x + c*p.y);",
    "  float e = length(vec2(q.x/ra, q.y/rb));",
    "  float d = abs(e - 1.0)*min(ra, rb);",
    "  return 0.0016/(d + 0.0016);",
    "}",
    "void main(){",
    "  vec2 p = vP; float t = uTime; float r = length(p);",
    "  float pulse = 0.65 + 0.9*uLevel + 0.25*uThink*(0.5 + 0.5*sin(t*4.0));",
    "  vec3 teal = vec3(0.10, 0.95, 0.82);",
    "  vec3 col = teal*exp(-r*r*(20.0 - 8.0*uLevel))*pulse;",
    "  col += vec3(0.8, 1.0, 1.0)*exp(-r*r*140.0)*pulse*0.9;",
    "  col += teal*exp(-r*3.2)*0.16*pulse;",
    "  float s = 1.0 + 0.06*uLevel;",
    "  col += vec3(0.25, 0.85, 0.9)*ring(p, t*0.20, 0.88*s, 0.62*s)*0.10;",
    "  col += vec3(0.45, 0.65, 1.00)*ring(p, -t*0.15 + 1.2, 0.74*s, 0.92*s)*0.08;",
    "  col = 1.0 - exp(-col*1.2);",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");
const CORE_VERT =
  POINT_VERT_HEAD +
  [
    "attribute vec3 aSeed;",
    "varying float vTint; varying float vTw; varying float vMag;",
    "void main(){",
    "  float t = uTime;",
    "  float cu = aSeed.x*2.0 - 1.0; float ph = aSeed.y*6.2831853; float s = sqrt(max(1.0 - cu*cu, 0.0));",
    "  vec3 d = vec3(s*cos(ph), cu, s*sin(ph));",
    "  float n = snoise(d*1.6 + vec3(0.0, t*0.30, aSeed.z*5.0));",
    "  float rad = (0.60 + 0.12*aSeed.z) * (1.0 + 0.20*n*(0.6 + uLevel*1.7));",
    "  rad *= 1.0 - 0.30*uThink;",
    "  rad += uLevel*uVoice*0.14*sin(aSeed.z*30.0 - t*6.0);",
    "  vec3 pos = d*rad;",
    "  float ry = t*0.14*(0.5 + aSeed.z); float cy = cos(ry); float sy = sin(ry);",
    "  pos.xz = vec2(cy*pos.x + sy*pos.z, -sy*pos.x + cy*pos.z);",
    "  float cx = 0.9553; float sx = 0.2955;",
    "  pos.yz = vec2(cx*pos.y - sx*pos.z, sx*pos.y + cx*pos.z);",
    "  float f = 1.0/(1.0 - pos.z*0.25);",
    "  gl_Position = vec4(pos.xy*f*uScale/uAsp, 0.0, 1.0);",
    "  vTint = aSeed.z;",
    "  vTw = 0.55 + 0.45*sin(t*2.2 + aSeed.z*271.0);",
    "  vMag = step(0.93, fract(aSeed.y*53.0 + aSeed.z*17.0));",
    "  gl_PointSize = uDpr * (1.1 + 2.0*aSeed.z) * f;",
    "}",
  ].join("\n");
const CORE_FRAG =
  "precision mediump float;\nvarying float vTint; varying float vTw; varying float vMag;\n" +
  [
    "void main(){",
    "  float d = length(gl_PointCoord - 0.5)*2.0;",
    "  if (d > 1.0) discard;",
    "  float a = (1.0 - smoothstep(0.2, 1.0, d)) * vTw * 0.9;",
    "  vec3 col = mix(vec3(0.10, 0.85, 0.75), vec3(0.70, 1.0, 1.0), vTint);",
    "  col = mix(col, vec3(0.90, 0.35, 0.95), vMag*0.8);",
    "  gl_FragColor = vec4(col*a, a);",
    "}",
  ].join("\n");

const BUBBLE_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float R = 0.56; float r = length(p)/R; float t = uTime;",
    "  vec3 col = vec3(0.0);",
    "  float aura = exp(-max(r - 1.0, 0.0)*3.4);",
    "  vec3 auraCol = mix(vec3(0.95, 0.12, 0.28), vec3(0.45, 0.25, 1.0), 0.5 + 0.5*sin(t*0.5));",
    "  if (r >= 1.0) { col = auraCol * aura * (0.07 + 0.13*uLevel); }",
    "  else {",
    "    float z = sqrt(1.0 - r*r);",
    "    vec3 N = vec3(p/R, z);",
    "    vec3 q = N*1.4 + vec3(0.0, 0.0, t*0.25);",
    "    vec3 Np = normalize(N + (0.14 + 0.30*uLevel)*vec3(snoise(q), snoise(q + 3.1), snoise(q + 7.7)));",
    "    float a1 = t*0.60;",
    "    float a2 = a1 + 3.14159*(1.0 - 0.78*uThink);",
    "    vec3 L1 = normalize(vec3(cos(a1)*0.8, sin(a1*0.7)*0.7 + 0.25, 0.60));",
    "    vec3 L2 = normalize(vec3(cos(a2)*0.8, sin(a2*0.7)*0.7 + 0.25, 0.60));",
    "    float d1 = max(dot(Np, L1), 0.0); float d2 = max(dot(Np, L2), 0.0);",
    "    vec3 red = vec3(1.0, 0.10, 0.28); vec3 blue = vec3(0.24, 0.44, 1.0);",
    "    float kk = 3.0 + 5.0*(1.0 - uLevel);",
    "    col += red*pow(d1, kk)*(1.1 + 0.6*uLevel) + blue*pow(d2, kk)*(1.0 + 0.6*uLevel);",
    "    col += vec3(1.0, 0.85, 0.9)*pow(d1, kk*3.0)*0.45;",
    "    float fr = pow(1.0 - z, 3.0);",
    "    col += mix(vec3(0.95, 0.20, 0.40), vec3(0.30, 0.40, 1.0), 0.5 + 0.5*sin(atan(p.y, p.x) + t*0.8))*fr*0.9;",
    "    float rim = 1.0 - smoothstep(0.0, 0.035, abs(r - 0.985));",
    "    col += vec3(0.7, 0.35, 0.6)*rim*0.35;",
    "    col += vec3(0.03, 0.0, 0.04);",
    "    col *= 1.0 - smoothstep(0.985, 1.0, r);",
    "  }",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const GLASS_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float R = 0.60; float r = length(p)/R; float t = uTime;",
    "  vec3 col = vec3(0.0);",
    "  float halo = exp(-max(r - 1.0, 0.0)*5.0);",
    "  if (r >= 1.0) { col = vec3(0.30, 0.28, 0.85)*halo*(0.06 + 0.14*uLevel); }",
    "  else {",
    "    float z = sqrt(1.0 - r*r);",
    "    vec3 N = vec3(p/R, z);",
    "    float ca = cos(t*0.12); float sa = sin(t*0.12);",
    "    vec3 q = vec3(N.x*ca + N.z*sa, N.y, -N.x*sa + N.z*ca);",
    "    float f1 = snoise(q*1.1 + vec3(0.0, t*0.15, 0.0));",
    "    float f2 = snoise(q*2.0 + f1*0.6 + vec3(t*0.10, 0.0, t*0.12));",
    "    float streak = smoothstep(0.35, 0.95, 1.0 - abs(f2 + 0.25*uLevel*snoise(q*3.0 + t*0.5)));",
    "    vec3 c = vec3(0.10, 0.09, 0.30)*(0.35 + 0.35*(1.0 - z));",
    "    c += vec3(0.45, 0.42, 0.95)*streak*0.32*(0.7 + uLevel);",
    "    c += vec3(0.30, 0.55, 1.0)*max(f1, 0.0)*0.18;",
    "    float fr = pow(1.0 - z, 2.0);",
    "    c += vec3(0.50, 0.45, 1.0)*fr*(0.55 + 0.5*uLevel);",
    "    vec3 L = normalize(vec3(-0.5, 0.6, 0.7));",
    "    c += vec3(0.9, 0.9, 1.0)*pow(max(dot(N, L), 0.0), 24.0)*0.55;",
    "    c += vec3(0.4, 0.3, 0.9)*uThink*0.15*(0.5 + 0.5*sin(t*3.0 - r*5.0));",
    "    col = c*(1.0 - smoothstep(0.975, 1.0, r));",
    "  }",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const WIRE_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime; float R = 0.58;",
    "  float ang = atan(p.y, p.x);",
    "  float lump = snoise(vec3(cos(ang)*1.2, sin(ang)*1.2, t*0.3))*0.035*(0.5 + 1.6*uLevel);",
    "  float Re = R*(1.0 + lump);",
    "  float r = length(p)/Re;",
    "  vec3 col = vec3(0.0);",
    "  float halo = exp(-max(r - 1.0, 0.0)*4.5);",
    "  if (r >= 1.0) { col = vec3(0.15, 0.30, 1.0)*halo*(0.08 + 0.16*uLevel); }",
    "  else {",
    "    float z = sqrt(1.0 - r*r);",
    "    vec3 N = vec3(p/Re, z);",
    "    float ca = cos(t*0.15); float sa = sin(t*0.15);",
    "    vec3 q = vec3(N.x*ca + N.z*sa, N.y, -N.x*sa + N.z*ca);",
    "    float f = snoise(q*1.3 + vec3(0.0, t*0.30, 0.0)) + 0.5*snoise(q*2.6 - vec3(t*0.35))*(0.4 + 1.2*uLevel);",
    "    float k = f*9.0 + q.y*14.0;",
    "    float d = abs(fract(k) - 0.5);",
    "    float lm = smoothstep(0.34, 0.5, d);",
    "    vec3 lc = mix(vec3(0.15, 0.30, 1.0), vec3(0.62, 0.38, 1.0), 0.5 + 0.5*f);",
    "    float fr = pow(1.0 - z, 2.0);",
    "    vec3 c = vec3(0.012, 0.02, 0.07);",
    "    c += lc*lm*(0.55 + 0.6*uLevel)*(0.45 + 0.55*z);",
    "    c += vec3(0.25, 0.55, 1.0)*fr*(0.45 + 0.5*uLevel);",
    "    c += vec3(0.8, 0.9, 1.0)*lm*uThink*0.25*(0.5 + 0.5*sin(q.y*8.0 - t*5.0));",
    "    col = c*(1.0 - smoothstep(0.975, 1.0, r));",
    "  }",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const SPECKLE_VERT =
  POINT_VERT_HEAD +
  [
    "attribute vec3 aSeed;",
    "varying vec3 vCol; varying float vA;",
    "void main(){",
    "  float t = uTime;",
    "  float cu = aSeed.x*2.0 - 1.0; float ph = aSeed.y*6.2831853; float s = sqrt(max(1.0 - cu*cu, 0.0));",
    "  vec3 d = vec3(s*cos(ph), cu, s*sin(ph));",
    "  float n = snoise(d*1.5 + vec3(0.0, t*0.25, aSeed.z*3.0));",
    "  float rad = (0.96 + 0.06*aSeed.z) * (1.0 + 0.07*n*(0.6 + uLevel*2.0));",
    "  rad += uLevel*uVoice*0.07*sin(aSeed.z*20.0 - t*7.0);",
    "  rad *= 1.0 - 0.10*uThink;",
    "  vec3 pos = d*rad; vec3 nrm = d;",
    "  float ry = t*0.18; float cy = cos(ry); float sy = sin(ry);",
    "  pos.xz = vec2(cy*pos.x + sy*pos.z, -sy*pos.x + cy*pos.z);",
    "  nrm.xz = vec2(cy*nrm.x + sy*nrm.z, -sy*nrm.x + cy*nrm.z);",
    "  float cx = 0.9553; float sx = 0.2955;",
    "  pos.yz = vec2(cx*pos.y - sx*pos.z, sx*pos.y + cx*pos.z);",
    "  nrm.yz = vec2(cx*nrm.y - sx*nrm.z, sx*nrm.y + cx*nrm.z);",
    "  float f = 1.0/(1.0 - pos.z*0.20);",
    "  gl_Position = vec4(pos.xy*f*uScale/uAsp, 0.0, 1.0);",
    "  float facing = smoothstep(-0.2, 0.35, nrm.z);",
    "  vA = (0.12 + 0.88*facing) * (0.55 + 0.45*sin(t*2.5 + aSeed.z*313.0));",
    "  float mv = clamp(0.5 + pos.x*0.55 + (aSeed.z - 0.5)*0.6, 0.0, 1.0);",
    "  vCol = mix(vec3(1.0, 0.18, 0.75), vec3(0.22, 0.38, 1.0), mv);",
    "  gl_PointSize = uDpr * (1.2 + 2.4*aSeed.z*aSeed.z) * f * (0.7 + 0.5*facing);",
    "}",
  ].join("\n");
const SPECKLE_FRAG =
  "precision mediump float;\nvarying vec3 vCol; varying float vA;\n" +
  [
    "void main(){",
    "  float d = length(gl_PointCoord - 0.5)*2.0;",
    "  if (d > 1.0) discard;",
    "  float a = (1.0 - smoothstep(0.25, 1.0, d)) * vA;",
    "  gl_FragColor = vec4(vCol*a, a);",
    "}",
  ].join("\n");

const HALO_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime; float r = length(p);",
    "  float a = atan(p.y, p.x); vec2 ca = vec2(cos(a), sin(a));",
    "  float R = 0.46 + 0.03*uLevel*sin(t*3.0);",
    "  float n = snoise(vec3(ca*1.4, t*0.4))*(0.02 + 0.06*uLevel) + snoise(vec3(ca*3.5 + 5.0, t*0.9))*0.012*(0.5 + uLevel*2.0);",
    "  float thick = 0.045 + 0.02*uLevel + 0.012*snoise(vec3(ca*2.0, t*0.5 + 3.0));",
    "  float d = r - (R + n); float ad = abs(d);",
    "  vec3 cOut = vec3(1.0, 0.25, 0.90); vec3 cIn = vec3(0.15, 0.85, 0.95);",
    "  float k = smoothstep(-thick, thick, d);",
    "  vec3 bc = mix(cIn, cOut, k);",
    "  float band = exp(-pow(ad/thick, 2.2));",
    "  float core = exp(-pow(ad/(thick*0.35), 2.0));",
    "  vec3 col = bc*band*1.1 + vec3(1.0, 0.9, 1.0)*core*0.5;",
    "  float glow = exp(-ad*7.0);",
    "  col += mix(cIn, cOut, smoothstep(-0.1, 0.1, d))*glow*0.28*(0.6 + uLevel);",
    "  float arc = pow(max(cos(a - t*2.0), 0.0), 6.0);",
    "  col *= 1.0 + uThink*1.8*arc;",
    "  col = 1.0 - exp(-col*1.3);",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const RIBBON_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime; float r = length(p); float a = atan(p.y, p.x);",
    "  float R = 0.46;",
    "  float amp = 0.04 + 0.09*uLevel;",
    "  vec3 col = vec3(0.0);",
    "  for (int i = 0; i < 3; i++) {",
    "    float fi = float(i); float ph = fi*2.094;",
    "    float wave = sin(a*3.0 + t*0.9 + ph)*amp + sin(a*5.0 - t*1.3 + ph*2.0)*amp*0.45;",
    "    float d = r - (R + wave);",
    "    float tw = 0.5 + 0.5*cos(a*2.0 + t*0.7 + ph*1.3);",
    "    float w = 0.006 + 0.05*tw*tw;",
    "    float edge = 1.0 - smoothstep(0.0, w, abs(d));",
    "    float body = pow(edge, 1.5);",
    "    float hue = 0.5 + 0.5*sin(a + t*0.4 + fi*2.0);",
    "    vec3 c = mix(vec3(1.0, 0.18, 0.12), vec3(1.0, 0.62, 0.12), hue);",
    "    c = mix(c, vec3(0.30, 0.35, 1.0), smoothstep(0.55, 1.0, 0.5 + 0.5*sin(a*1.3 - t*0.5 + fi*1.7)));",
    "    col += c*body*(0.45 + 0.9*tw);",
    "    col += c*0.012/(abs(d) + 0.012)*0.15;",
    "  }",
    "  col += vec3(0.5, 0.15, 0.35)*exp(-abs(r - R)*6.0)*0.12*(1.0 + uLevel);",
    "  col = 1.0 - exp(-col*1.4);",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const PIXEL_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime; float R = 0.52;",
    "  float yy = p.y/R*30.0; float rid = floor(yy); float rf = fract(yy);",
    "  float qy = (rid + 0.5)/30.0;",
    "  float shift = sin(rid*0.55 + t*3.0)*0.035*uLevel;",
    "  vec2 pq = vec2(p.x/R + shift, qy);",
    "  float r2 = dot(pq, pq);",
    "  float rr = length(p)/R;",
    "  vec3 col = vec3(0.0);",
    "  col += vec3(0.85, 0.25, 0.80)*exp(-max(rr - 1.0, 0.0)*3.8)*(0.06 + 0.12*uLevel)*step(1.0, rr);",
    "  if (r2 < 1.0) {",
    "    float z = sqrt(1.0 - r2);",
    "    vec3 N = vec3(pq, z);",
    "    float ca = cos(t*0.2); float sa = sin(t*0.2);",
    "    vec3 q = vec3(N.x*ca + N.z*sa, N.y, -N.x*sa + N.z*ca);",
    "    float f = snoise(q*1.3 + vec3(0.0, t*0.4, 0.0)) + 0.5*snoise(q*2.6 - vec3(t*0.5))*(0.5 + uLevel*1.2);",
    "    float flick = 0.82 + 0.18*sin(rid*1.7 + t*6.0);",
    "    float gap = smoothstep(0.0, 0.18, rf)*(1.0 - smoothstep(0.82, 1.0, rf));",
    "    vec3 c = mix(vec3(0.38, 0.10, 0.80), vec3(1.0, 0.36, 0.86), 0.5 + 0.5*f);",
    "    c = mix(c, vec3(1.0, 0.92, 1.0), pow(max(f, 0.0), 2.0)*0.55);",
    "    c *= (0.35 + 0.85*z)*flick*gap;",
    "    c += vec3(0.8, 0.3, 0.9)*pow(1.0 - z, 2.5)*0.35*gap;",
    "    col += c;",
    "  }",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const PEARL_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime;",
    "  float R = 0.46*(1.0 + 0.12*uLevel + 0.02*sin(t*2.0));",
    "  float r = length(p)/R;",
    "  vec3 pink = vec3(1.0, 0.35, 0.70); vec3 blue = vec3(0.25, 0.40, 1.0); vec3 mint = vec3(0.40, 0.95, 0.90);",
    "  vec3 col = vec3(0.0);",
    "  float halo = exp(-max(r - 1.0, 0.0)*3.5);",
    "  if (r >= 1.0) { col = mix(blue, pink, 0.5 + 0.5*sin(t*0.5))*halo*(0.10 + 0.20*uLevel); }",
    "  else {",
    "    float z = sqrt(1.0 - r*r);",
    "    vec3 N = vec3(p/R, z);",
    "    float ca = cos(t*0.25); float sa = sin(t*0.25);",
    "    vec3 q = vec3(N.x*ca + N.z*sa, N.y, -N.x*sa + N.z*ca);",
    "    float g = 0.5 + 0.5*snoise(q*1.1 + vec3(t*0.2, 0.0, 0.0));",
    "    vec3 base = mix(blue, pink, smoothstep(0.25, 0.75, g + q.x*0.35));",
    "    base = mix(base, mint, 0.35*smoothstep(0.6, 1.0, 0.5 + 0.5*snoise(q*1.8 + 9.0)));",
    "    vec3 L = normalize(vec3(-0.4, 0.55, 0.75));",
    "    float dif = 0.35 + 0.65*max(dot(N, L), 0.0);",
    "    vec3 c = base*dif;",
    "    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));",
    "    c += vec3(1.0)*pow(max(dot(N, H), 0.0), 60.0)*0.8;",
    "    c += mix(blue, pink, 0.5)*pow(1.0 - z, 2.5)*0.6;",
    "    c += uThink*0.12*(0.5 + 0.5*sin(t*3.0 - r*6.0));",
    "    col = c*(1.0 - smoothstep(0.985, 1.0, r));",
    "  }",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

const BARS_FRAG =
  FRAG_HEAD +
  [
    "void main(){",
    "  vec2 p = vP; float t = uTime; float r = length(p); float a = atan(p.y, p.x);",
    "  float N = 72.0;",
    "  float seg = (a + 3.14159265)/6.2831853*N;",
    "  float id = floor(seg); float fr = fract(seg);",
    "  float ac = (id + 0.5)/N*6.2831853 - 3.14159265;",
    "  float nb = snoise(vec3(cos(ac)*1.6, sin(ac)*1.6, t*1.4))*0.5 + 0.5;",
    "  float nb2 = snoise(vec3(cos(ac)*4.0 + 3.0, sin(ac)*4.0, t*2.8))*0.5 + 0.5;",
    "  float h = 0.03 + (0.04 + 0.30*uLevel)*(0.6*nb + 0.4*nb2);",
    "  h += uThink*0.07*pow(0.5 + 0.5*cos(ac - t*2.2), 3.0);",
    "  float R0 = 0.34;",
    "  float barW = 1.0 - smoothstep(0.30, 0.42, abs(fr - 0.5));",
    "  float rad = smoothstep(R0 - 0.004, R0, r)*(1.0 - smoothstep(R0 + h, R0 + h + 0.006, r));",
    "  vec3 c0 = vec3(1.0, 0.78, 0.25); vec3 c1 = vec3(1.0, 0.28, 0.45);",
    "  float u = clamp((r - R0)/max(h, 0.001), 0.0, 1.0);",
    "  vec3 col = mix(c0, c1, u)*barW*rad*1.1;",
    "  col += c0*exp(-pow((r - R0)/0.012, 2.0))*0.35;",
    "  col += mix(c0, c1, 0.5)*exp(-max(r - R0, 0.0)*8.0)*0.05*(1.0 + uLevel*2.0)*step(R0, r);",
    "  col = 1.0 - exp(-col*1.3);",
    "  gl_FragColor = emit(col);",
    "}",
  ].join("\n");

function dotsGeometry(): Geo {
  const NLAT = 60,
    NLON = 120;
  const out: number[] = [];
  for (let i = 0; i < NLAT; i++) {
    const th = ((i + 0.5) / NLAT) * Math.PI;
    for (let j = 0; j < NLON; j++) out.push(th, (j / NLON) * Math.PI * 2);
  }
  return { data: new Float32Array(out), size: 2, count: NLAT * NLON, attr: "aAng" };
}
function seedGeometry(N: number): Geo {
  const out: number[] = [];
  let a = 12345;
  function rnd() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  for (let i = 0; i < N; i++) out.push(rnd(), rnd(), rnd());
  return { data: new Float32Array(out), size: 3, count: N, attr: "aSeed" };
}
function coreGeometry(): Geo {
  return seedGeometry(2600);
}
function speckleGeometry(): Geo {
  return seedGeometry(9000);
}

const ORBS: Record<OrbKind, OrbDef> = {
  dots: {
    scale: 0.56,
    passes: [{ kind: "points", vert: DOTS_VERT, frag: DOTS_FRAG, geo: dotsGeometry, blend: "add" }],
  },
  plasma: { scale: 1.0, passes: [{ kind: "quad", frag: PLASMA_FRAG }] },
  ring: { scale: 1.0, passes: [{ kind: "quad", frag: RING_FRAG }] },
  aurora: { scale: 1.0, passes: [{ kind: "quad", frag: AURORA_FRAG }] },
  core: {
    scale: 0.82,
    passes: [
      { kind: "quad", frag: CORE_GLOW_FRAG },
      { kind: "points", vert: CORE_VERT, frag: CORE_FRAG, geo: coreGeometry, blend: "add" },
    ],
  },
  bubble: { scale: 1.0, passes: [{ kind: "quad", frag: BUBBLE_FRAG }] },
  glass: { scale: 1.0, passes: [{ kind: "quad", frag: GLASS_FRAG }] },
  wire: { scale: 1.0, passes: [{ kind: "quad", frag: WIRE_FRAG }] },
  speckle: {
    scale: 0.58,
    passes: [
      {
        kind: "points",
        vert: SPECKLE_VERT,
        frag: SPECKLE_FRAG,
        geo: speckleGeometry,
        blend: "add",
      },
    ],
  },
  halo: { scale: 1.0, passes: [{ kind: "quad", frag: HALO_FRAG }] },
  ribbon: { scale: 1.0, passes: [{ kind: "quad", frag: RIBBON_FRAG }] },
  pixel: { scale: 1.0, passes: [{ kind: "quad", frag: PIXEL_FRAG }] },
  pearl: { scale: 1.0, passes: [{ kind: "quad", frag: PEARL_FRAG }] },
  bars: { scale: 1.0, passes: [{ kind: "quad", frag: BARS_FRAG }] },
};

const STATES: Record<OrbState, StateDef> = {
  idle: { speed: 0.6, voice: 0.0, think: 0.0 },
  listening: { speed: 0.95, voice: 0.6, think: 0.0 },
  thinking: { speed: 1.7, voice: 0.0, think: 1.0 },
  speaking: { speed: 1.15, voice: 1.0, think: 0.0 },
};
function sstep(a: number, b: number, x: number): number {
  const k = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return k * k * (3 - 2 * k);
}
function envelope(state: OrbState, t: number): number {
  if (state === "idle") return 0.09 + 0.05 * Math.sin(t * 1.3);
  if (state === "thinking") return 0.16 + 0.06 * Math.sin(t * 2.2);
  if (state === "listening") {
    const a = Math.abs(Math.sin(t * 3.1 + Math.sin(t * 1.7) * 2.0));
    return 0.2 + 0.42 * a * (0.45 + 0.55 * Math.abs(Math.sin(t * 0.9 + 1.0)));
  }
  const phrase = 0.5 + 0.5 * Math.sin(t * 0.9);
  const word = Math.abs(Math.sin(t * 4.7)) * Math.abs(Math.sin(t * 2.9 + 1.3));
  return 0.24 + 0.66 * word * sstep(0.15, 0.5, phrase);
}

type GL = WebGLRenderingContext;

function compile(gl: GL, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error("[orb] shader error:", gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function link(gl: GL, vsSrc: string, fsSrc: string): WebGLProgram | null {
  const vs = compile(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const pr = gl.createProgram();
  if (!pr) return null;
  gl.attachShader(pr, vs);
  gl.attachShader(pr, fs);
  gl.linkProgram(pr);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
    console.error("[orb] link error:", gl.getProgramInfoLog(pr));
    gl.deleteProgram(pr);
    return null;
  }
  return pr;
}

interface Pass {
  kind: "quad" | "points";
  prog: WebGLProgram;
  blend: "add" | "over";
  loc: Record<string, WebGLUniformLocation | null>;
  buf: WebGLBuffer | null;
  size: number;
  count: number;
  attr: number;
}

const UNIFORM_NAMES = ["uRes", "uAsp", "uTime", "uLevel", "uVoice", "uThink", "uDpr", "uScale"];
const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);

export const ORB_KINDS = Object.keys(ORBS) as OrbKind[];
export const ORB_STATES = Object.keys(STATES) as OrbState[];

export function createOrb(
  canvas: HTMLCanvasElement,
  kind: OrbKind,
  opts: OrbOptions = {},
): OrbController | null {
  const def = ORBS[kind];
  if (!def || !canvas) return null;
  const gl = (canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
  }) || canvas.getContext("experimental-webgl")) as GL | null;
  if (!gl) return null;

  let reduce = false;
  try {
    reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  } catch {}

  let quadBuf: WebGLBuffer | null = null;
  let passes: Pass[] = [];

  const setup = (): boolean => {
    quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    passes = [];
    for (const d of def.passes) {
      const prog = link(gl, d.kind === "quad" ? QUAD_VERT : (d.vert as string), d.frag);
      if (!prog) return false;
      const pass: Pass = {
        kind: d.kind,
        prog,
        blend: d.blend ?? "over",
        loc: {},
        buf: null,
        size: 2,
        count: 4,
        attr: 0,
      };
      if (d.kind === "points" && d.geo) {
        const g = d.geo();
        pass.buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, pass.buf);
        gl.bufferData(gl.ARRAY_BUFFER, g.data, gl.STATIC_DRAW);
        pass.size = g.size;
        pass.count = g.count;
        pass.attr = gl.getAttribLocation(prog, g.attr);
      } else {
        pass.attr = gl.getAttribLocation(prog, "aP");
      }
      for (const n of UNIFORM_NAMES) pass.loc[n] = gl.getUniformLocation(prog, n);
      passes.push(pass);
    }
    return true;
  };

  const release = (): void => {
    for (const p of passes) {
      gl.deleteProgram(p.prog);
      if (p.buf) gl.deleteBuffer(p.buf);
    }
    if (quadBuf) gl.deleteBuffer(quadBuf);
    passes = [];
    quadBuf = null;
  };

  if (!setup()) {
    release();
    return null;
  }

  let state: OrbState = opts.state && STATES[opts.state] ? opts.state : "idle";
  const cur: StateDef = { ...STATES[state] };
  let level = envelope(state, 0);
  let T = opts.t0 ?? 0;
  let wall = 0;
  let last = 0;
  let raf = 0;
  let dead = false;
  let lost = false;
  let paused = false;
  let drewOnce = false;
  let ext: number | (() => number) | null = null;

  const size = (): number | null => {
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (!cw || !ch) return null;
    const dpr = Math.min(opts.dpr ?? window.devicePixelRatio ?? 1, 2);
    const w = Math.max(2, Math.round(cw * dpr));
    const h = Math.max(2, Math.round(ch * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return dpr;
  };

  const draw = (): boolean => {
    const dpr = size();
    if (dpr === null) return false;
    const w = canvas.width;
    const h = canvas.height;
    const m = Math.min(w, h);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    for (const p of passes) {
      if (p.blend === "add") gl.blendFunc(gl.ONE, gl.ONE);
      else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(p.prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, p.kind === "quad" ? quadBuf : p.buf);
      gl.enableVertexAttribArray(p.attr);
      gl.vertexAttribPointer(p.attr, p.kind === "quad" ? 2 : p.size, gl.FLOAT, false, 0, 0);
      const L = p.loc;
      gl.uniform2f(L.uRes ?? null, w, h);
      gl.uniform2f(L.uAsp ?? null, w / m, h / m);
      gl.uniform1f(L.uTime ?? null, T);
      gl.uniform1f(L.uLevel ?? null, level);
      gl.uniform1f(L.uVoice ?? null, cur.voice);
      gl.uniform1f(L.uThink ?? null, cur.think);
      gl.uniform1f(L.uDpr ?? null, dpr);
      gl.uniform1f(L.uScale ?? null, def.scale);
      if (p.kind === "quad") gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      else gl.drawArrays(gl.POINTS, 0, p.count);
      gl.disableVertexAttribArray(p.attr);
    }
    return true;
  };

  const schedule = (): void => {
    if (!raf && !dead && !lost) raf = requestAnimationFrame(frame);
  };

  const frame = (now: number): void => {
    raf = 0;
    if (dead || lost) return;
    if (document.hidden) {
      last = 0;
      schedule();
      return;
    }
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    wall += dt;
    const tgt = STATES[state];
    const ease = 1 - Math.exp(-dt * 3.5);
    cur.voice += (tgt.voice - cur.voice) * ease;
    cur.think += (tgt.think - cur.think) * ease;
    cur.speed += (tgt.speed - cur.speed) * ease;
    const env =
      ext === null
        ? envelope(state, wall)
        : Math.max(envelope("idle", wall), clamp01(typeof ext === "function" ? ext() : ext));
    level += (env - level) * (1 - Math.exp(-dt * (env > level ? 18 : 6)));
    T += dt * cur.speed * (reduce ? 0.4 : 1);
    if (draw()) drewOnce = true;
    if (paused && drewOnce) {
      last = 0;
      return;
    }
    schedule();
  };

  const onLost = (e: Event): void => {
    e.preventDefault();
    lost = true;
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const onRestored = (): void => {
    lost = false;
    passes = [];
    quadBuf = null;
    if (setup()) {
      last = 0;
      drewOnce = false;
      schedule();
    }
  };
  canvas.addEventListener("webglcontextlost", onLost, false);
  canvas.addEventListener("webglcontextrestored", onRestored, false);

  schedule();

  return {
    setState(s: OrbState): void {
      if (STATES[s]) state = s;
    },
    getState: () => state,
    setLevel(source: number | (() => number) | null): void {
      ext = source;
    },
    setPaused(p: boolean): void {
      paused = p;
      if (!p) schedule();
    },
    destroy(): void {
      if (dead) return;
      dead = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      canvas.removeEventListener("webglcontextlost", onLost, false);
      canvas.removeEventListener("webglcontextrestored", onRestored, false);
      if (!lost) release();
    },
  };
}
