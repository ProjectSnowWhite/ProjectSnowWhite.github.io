import{a as o}from"./chunk-62SGIK57.js";var t=`precision highp float;
varying vec2 vUV;
uniform sampler2D tSource;
vec3 decode(vec3 v) { v = max(v, vec3(0.0)); return mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), v)); }
void main() {
  vec4 c = texture2D(tSource, vUV);
  gl_FragColor = vec4(decode(c.rgb), c.a);
}`;function a(){let e=null;return{init(c){e=o(c,t)},apply({renderer:c,source:r,target:v}){e.draw(c,r,v)},dispose(){e&&e.dispose(),e=null}}}export{t as a,a as b};
