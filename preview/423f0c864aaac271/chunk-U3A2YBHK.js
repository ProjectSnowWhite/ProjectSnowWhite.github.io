var c=["rectilinear","panini","stereographic","equisolid","equidistant","orthographic"],e=80*Math.PI/180,s=Object.freeze({kind:"rectilinear",d:1,k1:0,k2:0,vignette:0,ca:0,warmth:0,contrast:0,lift:0,letterbox:0,dof:0,bokeh:"disc",catEye:0,curvature:0,focusX:0,focusY:0,bloom:0,bloomThreshold:.7,halation:0,flare:0,streak:0,focusPoint:0,focusTX:0,focusTY:0}),m=["disc","oval","cat"];var t=4,r=.35;var v=`precision highp float;
varying vec2 vUV;
uniform sampler2D textureSampler;
uniform float bloom;
uniform float halation;
uniform float flare;
uniform float streak;
uniform float aspect;
void main(void) {
  vec3 tint = vec3(1.0 + 0.6 * halation, 1.0 - 0.25 * halation, 1.0 - 0.6 * halation);
  vec3 col = texture2D(textureSampler, vUV).rgb * bloom * tint;
  if (flare > 0.0) {
    vec3 tints[${t}];
    tints[0] = vec3(1.0, 0.8, 0.6); tints[1] = vec3(0.6, 0.8, 1.0); tints[2] = vec3(0.8, 1.0, 0.7); tints[3] = vec3(1.0, 0.6, 0.9);
    vec2 mirror = vec2(1.0) - vUV, gv = (vec2(0.5) - vUV) * ${r.toFixed(3)};
    for (int k = 0; k < ${t}; k++) {
      vec2 o = fract(mirror + gv * float(k));
      float w = pow(1.0 - length(vec2(0.5) - o) / 0.7071, 2.0);
      col += texture2D(textureSampler, o).rgb * w * tints[k] * flare * 2.0;
    }
    vec2 hv = normalize(vec2(0.5) - mirror + 1e-6) * 0.45;
    vec2 ho = fract(mirror + hv);
    float hw = pow(1.0 - length(vec2(0.5) - ho) / 0.7071, 5.0);
    col += texture2D(textureSampler, ho).rgb * hw * flare * 0.9;
  }
  if (streak > 0.0) {
    vec3 s = vec3(0.0);
    for (int k = 1; k <= 16; k++) {
      float dx = float(k) * 0.02 / aspect, w = 1.0 - float(k) / 17.0;
      s += (texture2D(textureSampler, vUV + vec2(dx, 0.0)).rgb + texture2D(textureSampler, vUV - vec2(dx, 0.0)).rgb) * w;
    }
    col += s / 8.0 * 3.0 * vec3(0.45, 0.65, 1.0) * streak;
  }
  gl_FragColor = vec4(col, 1.0);
}
`,p=`varying vUV: vec2f;
var textureSamplerSampler: sampler;
var textureSampler: texture_2d<f32>;
uniform bloom: f32;
uniform halation: f32;
uniform flare: f32;
uniform streak: f32;
uniform aspect: f32;
fn at(uv: vec2f) -> vec3f { return textureSampleLevel(textureSampler, textureSamplerSampler, uv, 0.0).rgb; }
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let tint = vec3f(1.0 + 0.6 * uniforms.halation, 1.0 - 0.25 * uniforms.halation, 1.0 - 0.6 * uniforms.halation);
  var col = at(input.vUV) * uniforms.bloom * tint;
  if (uniforms.flare > 0.0) {
    let tints = array<vec3f, ${t}>(vec3f(1.0, 0.8, 0.6), vec3f(0.6, 0.8, 1.0), vec3f(0.8, 1.0, 0.7), vec3f(1.0, 0.6, 0.9));
    let mirror = vec2f(1.0) - input.vUV;
    let gv = (vec2f(0.5) - input.vUV) * ${r.toFixed(3)};
    for (var k = 0; k < ${t}; k++) {
      let o = fract(mirror + gv * f32(k));
      let w = pow(max(0.0, 1.0 - length(vec2f(0.5) - o) / 0.7071), 2.0);
      col = col + at(o) * w * tints[k] * uniforms.flare * 2.0;
    }
    let hv = normalize(vec2f(0.5) - mirror + vec2f(1e-6)) * 0.45;
    let ho = fract(mirror + hv);
    let hw = pow(max(0.0, 1.0 - length(vec2f(0.5) - ho) / 0.7071), 5.0);
    col = col + at(ho) * hw * uniforms.flare * 0.9;
  }
  if (uniforms.streak > 0.0) {
    var s = vec3f(0.0);
    for (var k = 1; k <= 16; k++) {
      let dx = f32(k) * 0.02 / uniforms.aspect;
      let w = 1.0 - f32(k) / 17.0;
      s = s + (at(input.vUV + vec2f(dx, 0.0)) + at(input.vUV - vec2f(dx, 0.0))) * w;
    }
    col = col + s / 8.0 * 3.0 * vec3f(0.45, 0.65, 1.0) * uniforms.streak;
  }
  fragmentOutputs.color = vec4f(col, 1.0);
}
`;var o=40,f=.025,n=Math.PI*(3-Math.sqrt(5));var i=`
float depthAt(vec2 uv) {
  vec4 dd = texture2D(depthSampler, uv);
  if (dd.g < 0.5) return far;
  float zc = dd.r * (near + far) - near;
  return halfZ > 0.5 ? (zc * (far - near) + far * near) / far : (zc * (far - near) + 2.0 * far * near) / (far + near);
}
float cocOf(float z, float zf) { return min(1.0, abs(1.0 - zf / z) * dof); }
vec3 dofColor(vec2 uv, vec2 q, vec2 ur, vec2 ub) {
  vec2 qf = vec2(focusX * aspect, focusY);
  vec2 uf = focusPoint > 0.5 ? uvOf(vec2(focusTX, focusTY)) : uvOf(pinholeOf(undistortQ(qf)));
  float zf0 = 0.0;
  for (int k = 0; k < 5; k++) { vec2 o = k == 0 ? vec2(0.0) : 0.004 * vec2(k == 1 ? 1.0 : (k == 2 ? -1.0 : 0.0), k == 3 ? 1.0 : (k == 4 ? -1.0 : 0.0)); zf0 += depthAt(uf + o); }
  float rr = length(q) / sqrt(aspect * aspect + 1.0);
  float zf = zf0 / 5.0 * max(0.05, 1.0 - curvature * rr * rr);
  vec2 dir = length(q) > 1e-6 ? q / length(q) : vec2(1.0, 0.0);
  vec2 scale = DOFMAX * vec2(1.0 / aspect, 1.0);
  float zc = depthAt(uv), cc = cocOf(zc, zf);
  vec4 base = texture2D(textureSampler, uv);
  vec3 col = base.rgb;
  if (ca != 0.0) { col.r = texture2D(textureSampler, ur).r; col.b = texture2D(textureSampler, ub).b; }
  float probe = cc;                                           // in focus here and around: nothing to blur (the early exit)
  for (int k = 0; k < 4; k++) { vec2 o = vec2(k == 0 ? 1.0 : (k == 1 ? -1.0 : 0.0), k == 2 ? 1.0 : (k == 3 ? -1.0 : 0.0)); probe = max(probe, cocOf(depthAt(uv + o * scale), zf)); }
  if (probe < 0.04) return col;
  float tot = 1.0;
  for (int i = 0; i < DOFTAPS; i++) {
    float r = sqrt((float(i) + 0.5) / float(DOFTAPS)), a = float(i) * GOLDENA;
    vec2 p = r * vec2(cos(a), sin(a));
    if (bokeh == 1) p.x *= 0.5;
    if (bokeh == 2 && length(p + dir * catEye * rr) > 1.0) continue;
    vec2 off = p * scale;
    float sz = depthAt(uv + off), ss = cocOf(sz, zf);
    if (sz > zc) ss = min(ss, cc * 2.0);
    float m = smoothstep(r - 0.08, r + 0.08, ss);
    vec3 s = texture2D(textureSampler, uv + off).rgb;
    if (ca != 0.0) { s.r = texture2D(textureSampler, ur + off).r; s.b = texture2D(textureSampler, ub + off).b; }
    col += mix(col / tot, s, m);
    tot += 1.0;
  }
  return col / tot;
}
`,l=`
vec2 undistortQ(vec2 q) {
  if (k1 == 0.0 && k2 == 0.0) return q;
  float r2 = dot(q, q) / (aspect * aspect + 1.0), den = 1.0 + k1 * r2 + k2 * r2 * r2;
  if (!(den > 0.05)) return vec2(1e9);
  return q / den;
}
vec2 pinholeOf(vec2 q) {
  if (q.x > 1e8) return vec2(1e9);
  if (kind == 1) {
    float T = tan(halfFov), x = q.x * T, y = q.y * T;
    float k = x / (d + 1.0), R = sqrt(1.0 + k * k);
    float lam = atan(k) + asin(clamp(k * d / R, -1.0, 1.0));
    if (abs(lam) > MAXA) return vec2(1e9);
    float S = (d + 1.0) / (d + cos(lam));
    return vec2(tan(lam), (y / S) / cos(lam));
  }
  float r = length(q);
  if (r < 1e-9) return vec2(0.0);
  float th;
  if (kind == 2) th = 2.0 * atan(r * tan(halfFov * 0.5));
  else if (kind == 3) th = 2.0 * asin(min(1.0, r * sin(halfFov * 0.5)));
  else if (kind == 4) th = r * halfFov;
  else if (kind == 5) { float v = r * sin(halfFov); if (v > 1.0) return vec2(1e9); th = asin(v); }
  else th = atan(r * tan(halfFov));
  if (th > MAXA) return vec2(1e9);
  return q * (tan(th) / r);
}
vec2 uvOf(vec2 t) { return vec2(t.x / (tanRender * aspect), t.y / tanRender) * 0.5 + 0.5; }
bool outside(vec2 uv) { return any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0))); }
${i}`,h=`precision highp float;
varying vec2 vUV;
uniform sampler2D textureSampler;
uniform int kind;
uniform float halfFov;
uniform float tanRender;
uniform float aspect;
uniform float d;
uniform float k1;
uniform float k2;
uniform float vignette;
uniform float ca;
uniform float warmth;
uniform float contrast;
uniform float lift;
uniform float letterbox;
uniform vec4 background;
uniform sampler2D depthSampler;
uniform float dof;
uniform int bokeh;
uniform float catEye;
uniform float curvature;
uniform float focusX;
uniform float focusY;
uniform float focusPoint;
uniform float focusTX;
uniform float focusTY;
uniform float near;
uniform float far;
uniform float halfZ;
const float MAXA = ${e.toFixed(6)};
const int DOFTAPS = ${o};
const float DOFMAX = ${f.toFixed(4)};
const float GOLDENA = ${n.toFixed(8)};
${l}
void main(void) {
  vec2 q = vec2((vUV.x * 2.0 - 1.0) * aspect, vUV.y * 2.0 - 1.0);
  if (letterbox > 0.0 && abs(q.y) > aspect / letterbox) { gl_FragColor = background; return; }
  vec2 t = pinholeOf(undistortQ(q));
  vec2 uv = uvOf(t);
  if (outside(uv)) { gl_FragColor = background; return; }
  vec4 c = texture2D(textureSampler, uv);
  vec2 ur = uv, ub = uv;
  if (ca != 0.0) {                                           // red laid out larger, blue smaller: the fringes grow toward the edge
    ur = uvOf(pinholeOf(undistortQ(q * (1.0 + ca)))); ub = uvOf(pinholeOf(undistortQ(q * (1.0 - ca))));
    if (outside(ur)) ur = uv;
    if (outside(ub)) ub = uv;
    c.r = texture2D(textureSampler, ur).r;
    c.b = texture2D(textureSampler, ub).b;
  }
  if (dof > 0.0) c.rgb = dofColor(uv, q, ur, ub);
  if (vignette > 0.0) { float c2 = 1.0 / (1.0 + dot(t, t)); c.rgb *= mix(1.0, c2 * c2, vignette); }
  c.rgb *= vec3(1.0 + 0.08 * warmth, 1.0, 1.0 - 0.08 * warmth);
  c.rgb = (c.rgb - 0.5) * (1.0 + contrast) + 0.5;
  c.rgb = lift + (1.0 - lift) * clamp(c.rgb, 0.0, 1.0);
  gl_FragColor = c;
}
`,d=`varying vUV: vec2f;
var textureSamplerSampler: sampler;
var textureSampler: texture_2d<f32>;
uniform kind: i32;
uniform halfFov: f32;
uniform tanRender: f32;
uniform aspect: f32;
uniform d: f32;
uniform k1: f32;
uniform k2: f32;
uniform vignette: f32;
uniform ca: f32;
uniform warmth: f32;
uniform contrast: f32;
uniform lift: f32;
uniform letterbox: f32;
uniform background: vec4f;
var depthSamplerSampler: sampler;
var depthSampler: texture_2d<f32>;
uniform dof: f32;
uniform bokeh: i32;
uniform catEye: f32;
uniform curvature: f32;
uniform focusX: f32;
uniform focusY: f32;
uniform focusPoint: f32;
uniform focusTX: f32;
uniform focusTY: f32;
uniform near: f32;
uniform far: f32;
uniform halfZ: f32;
const MAXA: f32 = ${e.toFixed(6)};
const DOFTAPS: i32 = ${o};
const DOFMAX: f32 = ${f.toFixed(4)};
const GOLDENA: f32 = ${n.toFixed(8)};

fn undistortQ(q: vec2f) -> vec2f {
  if (uniforms.k1 == 0.0 && uniforms.k2 == 0.0) { return q; }
  let r2 = dot(q, q) / (uniforms.aspect * uniforms.aspect + 1.0);
  let den = 1.0 + uniforms.k1 * r2 + uniforms.k2 * r2 * r2;
  if (!(den > 0.05)) { return vec2f(1e9); }
  return q / den;
}

fn pinholeOf(q: vec2f) -> vec2f {
  if (q.x > 1e8) { return vec2f(1e9); }
  if (uniforms.kind == 1) {
    let T = tan(uniforms.halfFov);
    let x = q.x * T;
    let y = q.y * T;
    let k = x / (uniforms.d + 1.0);
    let R = sqrt(1.0 + k * k);
    let lam = atan(k) + asin(clamp(k * uniforms.d / R, -1.0, 1.0));
    if (abs(lam) > MAXA) { return vec2f(1e9); }
    let S = (uniforms.d + 1.0) / (uniforms.d + cos(lam));
    return vec2f(tan(lam), (y / S) / cos(lam));
  }
  let r = length(q);
  if (r < 1e-9) { return vec2f(0.0); }
  var th: f32;
  if (uniforms.kind == 2) { th = 2.0 * atan(r * tan(uniforms.halfFov * 0.5)); }
  else if (uniforms.kind == 3) { th = 2.0 * asin(min(1.0, r * sin(uniforms.halfFov * 0.5))); }
  else if (uniforms.kind == 4) { th = r * uniforms.halfFov; }
  else if (uniforms.kind == 5) { let v = r * sin(uniforms.halfFov); if (v > 1.0) { return vec2f(1e9); } th = asin(v); }
  else { th = atan(r * tan(uniforms.halfFov)); }
  if (th > MAXA) { return vec2f(1e9); }
  return q * (tan(th) / r);
}

fn uvOf(t: vec2f) -> vec2f { return vec2f(t.x / (uniforms.tanRender * uniforms.aspect), t.y / uniforms.tanRender) * 0.5 + 0.5; }
fn outside(uv: vec2f) -> bool { return any(uv < vec2f(0.0)) || any(uv > vec2f(1.0)); }

fn depthAt(uv: vec2f) -> f32 {
  let dd = textureSampleLevel(depthSampler, depthSamplerSampler, clamp(uv, vec2f(0.0), vec2f(1.0)), 0.0);
  if (dd.g < 0.5) { return uniforms.far; }
  let n = uniforms.near;
  let f = uniforms.far;
  let zc = dd.r * (n + f) - n;
  if (uniforms.halfZ > 0.5) { return (zc * (f - n) + f * n) / f; }
  return (zc * (f - n) + 2.0 * f * n) / (f + n);
}
fn cocOf(z: f32, zf: f32) -> f32 { return min(1.0, abs(1.0 - zf / z) * uniforms.dof); }
fn sampleAt(uv: vec2f) -> vec4f { return textureSampleLevel(textureSampler, textureSamplerSampler, clamp(uv, vec2f(0.0), vec2f(1.0)), 0.0); }
fn dofColor(uv: vec2f, q: vec2f, ur: vec2f, ub: vec2f, sharp: vec3f) -> vec3f {
  let qf = vec2f(uniforms.focusX * uniforms.aspect, uniforms.focusY);
  var uf = uvOf(pinholeOf(undistortQ(qf)));
  if (uniforms.focusPoint > 0.5) { uf = uvOf(vec2f(uniforms.focusTX, uniforms.focusTY)); }
  let zf0 = depthAt(uf) + depthAt(uf + vec2f(0.004, 0.0)) + depthAt(uf - vec2f(0.004, 0.0)) + depthAt(uf + vec2f(0.0, 0.004)) + depthAt(uf - vec2f(0.0, 0.004));
  let rr = length(q) / sqrt(uniforms.aspect * uniforms.aspect + 1.0);
  let zf = zf0 / 5.0 * max(0.05, 1.0 - uniforms.curvature * rr * rr);
  var dir = vec2f(1.0, 0.0);
  if (length(q) > 1e-6) { dir = q / length(q); }
  let scale = DOFMAX * vec2f(1.0 / uniforms.aspect, 1.0);
  let zc = depthAt(uv);
  let cc = cocOf(zc, zf);
  var probe = cc;
  probe = max(probe, cocOf(depthAt(uv + vec2f(1.0, 0.0) * scale), zf));
  probe = max(probe, cocOf(depthAt(uv - vec2f(1.0, 0.0) * scale), zf));
  probe = max(probe, cocOf(depthAt(uv + vec2f(0.0, 1.0) * scale), zf));
  probe = max(probe, cocOf(depthAt(uv - vec2f(0.0, 1.0) * scale), zf));
  if (probe < 0.04) { return sharp; }
  var col = sharp;
  var tot = 1.0;
  for (var i = 0; i < DOFTAPS; i++) {
    let r = sqrt((f32(i) + 0.5) / f32(DOFTAPS));
    let a = f32(i) * GOLDENA;
    var p = r * vec2f(cos(a), sin(a));
    if (uniforms.bokeh == 1) { p.x = p.x * 0.5; }
    if (uniforms.bokeh == 2 && length(p + dir * uniforms.catEye * rr) > 1.0) { continue; }
    let off = p * scale;
    let sz = depthAt(uv + off);
    var ss = cocOf(sz, zf);
    if (sz > zc) { ss = min(ss, cc * 2.0); }
    let m = smoothstep(r - 0.08, r + 0.08, ss);
    var s = sampleAt(uv + off).rgb;
    if (uniforms.ca != 0.0) { s.r = sampleAt(ur + off).r; s.b = sampleAt(ub + off).b; }
    col = col + mix(col / tot, s, m);
    tot = tot + 1.0;
  }
  return col / tot;
}

@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let q = vec2f((input.vUV.x * 2.0 - 1.0) * uniforms.aspect, input.vUV.y * 2.0 - 1.0);
  let t = pinholeOf(undistortQ(q));
  let uv = uvOf(t);
  // (every sample is taken before a branch: WGSL wants textureSample in uniform control flow)
  var c = textureSample(textureSampler, textureSamplerSampler, clamp(uv, vec2f(0.0), vec2f(1.0)));
  let ur = uvOf(pinholeOf(undistortQ(q * (1.0 + uniforms.ca))));
  let ub = uvOf(pinholeOf(undistortQ(q * (1.0 - uniforms.ca))));
  let cr = textureSample(textureSampler, textureSamplerSampler, clamp(ur, vec2f(0.0), vec2f(1.0))).r;
  let cb = textureSample(textureSampler, textureSamplerSampler, clamp(ub, vec2f(0.0), vec2f(1.0))).b;
  if ((uniforms.letterbox > 0.0 && abs(q.y) > uniforms.aspect / uniforms.letterbox) || outside(uv)) {
    fragmentOutputs.color = uniforms.background;
    return fragmentOutputs;
  }
  var urs = uv;
  var ubs = uv;
  if (uniforms.ca != 0.0) {
    if (!outside(ur)) { c.r = cr; urs = ur; }
    if (!outside(ub)) { c.b = cb; ubs = ub; }
  }
  if (uniforms.dof > 0.0) { c = vec4f(dofColor(uv, q, urs, ubs, c.rgb), c.a); }
  if (uniforms.vignette > 0.0) { let c2 = 1.0 / (1.0 + dot(t, t)); c = vec4f(c.rgb * mix(1.0, c2 * c2, uniforms.vignette), c.a); }
  var rgb = c.rgb * vec3f(1.0 + 0.08 * uniforms.warmth, 1.0, 1.0 - 0.08 * uniforms.warmth);
  rgb = (rgb - 0.5) * (1.0 + uniforms.contrast) + 0.5;
  rgb = uniforms.lift + (1.0 - uniforms.lift) * clamp(rgb, vec3f(0.0), vec3f(1.0));
  fragmentOutputs.color = vec4f(rgb, c.a);
}
`,x=Object.fromEntries(c.map((a,u)=>[a,u]));export{c as a,s as b,m as c,h as d,x as e};
