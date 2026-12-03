import{a as u,b as c,c as m,d as x,e as l}from"./chunk-76YFBQL7.js";import{a as i}from"./chunk-OX3LJZE6.js";import{a as f,c as E}from"./chunk-YQVH7WXS.js";import"./chunk-EK7ODJWE.js";var b=`precision highp float;
varying vec2 vUV;
uniform sampler2D tSource;
uniform float exposure;
uniform vec3 slope;
uniform vec3 offset;
uniform vec3 power;
uniform float saturation;
void main() {
  vec4 c = texture2D(tSource, vUV);
  vec3 x = c.rgb * exp2(exposure) * slope + offset;
  x = pow(max(x, vec3(0.0)), power);
  float y = dot(x, vec3(0.2126, 0.7152, 0.0722));
  x = x + (saturation - 1.0) * (x - vec3(y));
  gl_FragColor = vec4(x, c.a);
}`,N={exposure:{default:0,min:-10,max:10},slopeR:{default:1,min:0,max:8},slopeG:{default:1,min:0,max:8},slopeB:{default:1,min:0,max:8},offsetR:{default:0,min:-1,max:1},offsetG:{default:0,min:-1,max:1},offsetB:{default:0,min:-1,max:1},powerR:{default:1,min:.1,max:8},powerG:{default:1,min:.1,max:8},powerB:{default:1,min:.1,max:8},saturation:{default:1,min:0,max:4}};function h(e){return{exposure:e.exposure,slope:[e.slopeR,e.slopeG,e.slopeB],offset:[e.offsetR,e.offsetG,e.offsetB],power:[e.powerR,e.powerG,e.powerB],saturation:e.saturation}}function w(){let e=null;return i({name:"grade",input:"linear",params:N,init(t){e=f(t,b,{uniforms:{exposure:0,slope:[1,1,1],offset:[0,0,0],power:[1,1,1],saturation:1}})},apply({source:t,target:o,params:n,frame:r}){let a=h(n);e.draw(r.renderer,t,o,{exposure:a.exposure,slope:a.slope,offset:a.offset,power:a.power,saturation:a.saturation})},dispose(){e&&e.dispose(),e=null}})}var j=Object.freeze({exposure:0,slope:[1,1,1],offset:[0,0,0],power:[1,1,1],saturation:1});var q={m1:2610/16384,m2:2523/4096*128,c1:3424/4096,c2:2413/4096*32,c3:2392/4096*32};var g=(e,t=1e3)=>(e/t)**(1/1.2),v=Object.freeze({sdr:0,pq:1,hlg:2});var R=`precision highp float;
varying vec2 vUV;
uniform sampler2D tSource;
uniform int mode;
uniform float whiteNits;
uniform float hlgScale;
uniform float tone;
const mat3 TO2020 = mat3(0.6274039, 0.0690973, 0.0163914,
                         0.3292830, 0.9195404, 0.0880133,
                         0.0433131, 0.0113623, 0.8955953);
vec3 aces(vec3 x) { x = max(x, vec3(0.0)); return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 srgb(vec3 x) { x = clamp(x, 0.0, 1.0); return mix(12.92 * x, 1.055 * pow(x, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), x)); }
vec3 pq(vec3 nits) {
  vec3 y = pow(clamp(nits, 0.0, 10000.0) / 10000.0, vec3(0.1593017578125));
  return pow((0.8359375 + 18.8515625 * y) / (1.0 + 18.6875 * y), vec3(78.84375));
}
vec3 hlg(vec3 e) {
  e = clamp(e, 0.0, 1.0);
  vec3 hi = 0.17883277 * log(max(12.0 * e - 0.28466892, 1e-6)) + 0.55991073;
  return mix(hi, sqrt(3.0 * e), step(e, vec3(1.0 / 12.0)));
}
void main() {
  vec4 c = texture2D(tSource, vUV);
  vec3 s;
  if (mode == 1) s = pq(TO2020 * c.rgb * whiteNits);
  else if (mode == 2) s = hlg(TO2020 * c.rgb * hlgScale);
  else s = srgb(tone > 0.5 ? aces(c.rgb) : clamp(c.rgb, 0.0, 1.0));
  gl_FragColor = vec4(clamp(s, 0.0, 1.0), c.a);
}`,M={mode:{default:v.sdr,min:0,max:2},whiteNits:{default:203,min:10,max:1e3},peakNits:{default:1e3,min:100,max:1e4},tone:{default:1,min:0,max:1}};function O(e){return{mode:Math.round(e.mode),whiteNits:e.whiteNits,hlgScale:g(e.whiteNits,e.peakNits),tone:e.tone}}var T=e=>({mode:["sdr","pq","hlg"][Math.round(e.mode)],whiteNits:e.whiteNits,peakNits:e.peakNits,tone:e.tone>.5});function S(){let e=null;return i({name:"hdr-output",input:"linear",params:M,init(t){e=f(t,R,{uniforms:{mode:0,whiteNits:203,hlgScale:.26,tone:1}})},apply({source:t,target:o,params:n,frame:r}){e.draw(r.renderer,t,o,O(n))},dispose(){e&&e.dispose(),e=null}})}var G=[`  c.rgb *= vec3(1.0 + 0.08 * warmth, 1.0, 1.0 - 0.08 * warmth);
`,`  c.rgb = (c.rgb - 0.5) * (1.0 + contrast) + 0.5;
`,`  c.rgb = lift + (1.0 - lift) * clamp(c.rgb, 0.0, 1.0);
`,`uniform float warmth;
`,`uniform float contrast;
`,`uniform float lift;
`];function L(e=x){let t=e;for(let o of G){if(t.split(o).length!==2)throw new Error(`projection.js's lens shader has changed: the colour line ${JSON.stringify(o.trim())} is not there once - the lens stage cuts the colour out of it and cannot`);t=t.replace(o,"")}return t}var y=L(),p={kind:{default:0,min:0,max:u.length-1},d:{default:c.d,min:0,max:8},k1:{default:0,min:-2,max:2},k2:{default:0,min:-2,max:2},vignette:{default:0,min:0,max:1},ca:{default:0,min:-.05,max:.05},letterbox:{default:0,min:0,max:8},dof:{default:0,min:0,max:4},bokeh:{default:0,min:0,max:m.length-1},catEye:{default:0,min:0,max:4},curvature:{default:0,min:0,max:1},focusX:{default:0,min:-2,max:2},focusY:{default:0,min:-2,max:2},focusPoint:{default:0,min:0,max:1},focusTX:{default:0,min:-8,max:8},focusTY:{default:0,min:-8,max:8}};function A(e={}){let t={...c,...e};if(!(t.kind in l))throw new Error(`lens kind ${JSON.stringify(t.kind)}: one of ${u.join(", ")}`);let o=m.indexOf(t.bokeh);if(o<0)throw new Error(`lens bokeh ${JSON.stringify(t.bokeh)}: one of ${m.join(", ")}`);let n={};for(let r of Object.keys(p))n[r]=r==="kind"?l[t.kind]:r==="bokeh"?o:t[r];return n}function D(e={}){let t={...c,...e};return{slopeR:1+.08*t.warmth,slopeB:1-.08*t.warmth,offsetR:t.lift,offsetG:t.lift,offsetB:t.lift,powerR:1+t.contrast,powerG:1+t.contrast,powerB:1+t.contrast}}var _=[0,0,0,1];function d(e,t){let[o,n]=t.size,r=t.view||{},a=r.fovY??1,s={kind:Math.round(e.kind),halfFov:a/2,tanRender:r.tanRender??Math.tan(a/2),aspect:o/n,d:e.d,k1:e.k1,k2:e.k2,vignette:e.vignette,ca:e.ca,letterbox:e.letterbox,background:r.background||_,dof:e.dof,bokeh:Math.round(e.bokeh),catEye:e.catEye,curvature:e.curvature,focusX:e.focusX,focusY:e.focusY,focusPoint:e.focusPoint,focusTX:e.focusTX,focusTY:e.focusTY,near:.1,far:1e3,halfZ:0};if(e.dof>0){if(!t.depth)throw new Error("the lens has depth of field on and the frame has no depth ({ texture, near, far, halfZ })");s.near=t.depth.near,s.far=t.depth.far,s.halfZ=t.depth.halfZ?1:0}return s}function k(){let e=null,t=null;return i({name:"lens",input:"linear",params:p,needs:o=>o.dof>0?["depth"]:[],init(o){t=new o.THREE.DataTexture(new Float32Array([1,0,0,0]),1,1,o.THREE.RGBAFormat,o.THREE.FloatType),t.needsUpdate=!0,e=f(o,y,{source:"textureSampler",uniforms:{depthSampler:t,...d({...Object.fromEntries(Object.entries(p).map(([n,r])=>[n,r.default]))},{size:[1,1]})}})},apply({source:o,target:n,params:r,frame:a}){let s=d(r,a);e.draw(a.renderer,o,n,{...s,depthSampler:r.dof>0?a.depth.texture:t})},dispose(){e&&e.dispose(),t&&t.dispose(),e=t=null}})}var W=Object.freeze(["lens","grade","hdr-output"]);function Q(){return[k(),w(),S()]}export{W as STAGE_ORDER,E as createDecode,w as createGrade,S as createHdrOutput,k as createLens,Q as createStages,h as gradeOf,T as hdrOptions,O as hdrUniforms,d as lensUniforms,D as lookOf,A as paramsOfLens};
