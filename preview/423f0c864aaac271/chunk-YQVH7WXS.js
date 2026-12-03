var h=`varying vec2 vUV;
void main() {
  vUV = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function l(e,r,{source:n="tSource",uniforms:i={}}={}){let{THREE:c,FullScreenQuad:u}=e,t={[n]:{value:null}};for(let[a,o]of Object.entries(i))t[a]={value:o};let s=new c.ShaderMaterial({vertexShader:h,fragmentShader:r,uniforms:t,depthTest:!1,depthWrite:!1,blending:c.NoBlending,toneMapped:!1}),d=new u(s);return{material:s,draw(a,o,p,f={}){t[n].value=o&&o.texture?o.texture:o;for(let[v,m]of Object.entries(f)){if(!(v in t))throw new Error(`the shader has no uniform ${v} (it has ${Object.keys(t).join(", ")})`);t[v].value=m}a.setRenderTarget(p),d.render(a)},dispose(){d.dispose(),s.dispose()}}}var g=`precision highp float;
varying vec2 vUV;
uniform sampler2D tSource;
vec3 decode(vec3 v) { v = max(v, vec3(0.0)); return mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), v)); }
void main() {
  vec4 c = texture2D(tSource, vUV);
  gl_FragColor = vec4(decode(c.rgb), c.a);
}`;function w(){let e=null;return{init(r){e=l(r,g)},apply({renderer:r,source:n,target:i}){e.draw(r,n,i)},dispose(){e&&e.dispose(),e=null}}}export{l as a,g as b,w as c};
