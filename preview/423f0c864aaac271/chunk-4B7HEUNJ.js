import{a as o}from"./chunk-MAZT6XKB.js";import{a as r}from"./chunk-WJGIBUM4.js";var h=Object.freeze({exposure:0,slope:[1,1,1],offset:[0,0,0],power:[1,1,1],saturation:1});var l={m1:2610/16384,m2:2523/4096*128,c1:3424/4096,c2:2413/4096*32,c3:2392/4096*32};var n=(t,e=1e3)=>(t/e)**(1/1.2),a=Object.freeze({sdr:0,pq:1,hlg:2});var m=`precision highp float;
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
}`,p={mode:{default:a.sdr,min:0,max:2},whiteNits:{default:203,min:10,max:1e3},peakNits:{default:1e3,min:100,max:1e4},tone:{default:1,min:0,max:1}};function u(t){return{mode:Math.round(t.mode),whiteNits:t.whiteNits,hlgScale:n(t.whiteNits,t.peakNits),tone:t.tone}}var M=t=>({mode:["sdr","pq","hlg"][Math.round(t.mode)],whiteNits:t.whiteNits,peakNits:t.peakNits,tone:t.tone>.5});function v(){let t=null;return o({name:"hdr-output",input:"linear",params:p,init(e){t=r(e,m,{uniforms:{mode:0,whiteNits:203,hlgScale:.26,tone:1}})},apply({source:e,target:i,params:s,frame:c}){t.draw(c.renderer,e,i,u(s))},dispose(){t&&t.dispose(),t=null}})}export{m as a,p as b,u as c,M as d,v as e};
