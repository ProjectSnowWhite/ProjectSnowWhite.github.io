import"./chunk-5TBO732O.js";var c=1e3,g=.1,S=.5,v=`precision highp float;
precision highp int;
#include <splatDefines>
uniform float near;
uniform float far;
uniform float falloff;
out vec4 fragColor;
in vec4 vRgba;
in vec2 vSplatUv;
in vec3 vNdc;
flat in uint vSplatIndex;
flat in float adjustedStdDev;
void main() {
  float z2 = dot(vSplatUv, vSplatUv);
  if (z2 > adjustedStdDev * adjustedStdDev) discard;
  float a = vRgba.a;
  if (a <= 1.0) a = mix(a, a * exp(-0.5 * z2), falloff);
  else a = mix(1.0, 1.0 - pow(1.0 - exp(-0.5 * z2), exp((a * a - 1.0) / 2.718281828459045)), falloff);
  if (a < ${.1.toFixed(3)}) discard;
  fragColor = vec4(2.0 * near * far / (far + near - vNdc.z * (far - near)), 0.0, 0.0, 1.0);
}`;function x(u){let{THREE:a}=u,i=new a.Scene,f=new a.Color,t=null,r=null,e=null;return{draw(l,o,p,n){let s=Math.max(1,Math.round(n[0]*.5)),d=Math.max(1,Math.round(n[1]*.5));(!e||e.width!==s||e.height!==d)&&(e&&e.dispose(),e=new a.WebGLRenderTarget(s,d,{type:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!0,minFilter:a.NearestFilter,magFilter:a.NearestFilter})),r!==o&&(t&&(i.remove(t),t.material.dispose()),t=new a.Mesh(o.geometry,new a.ShaderMaterial({glslVersion:"300 es",vertexShader:o.material.vertexShader,fragmentShader:v,uniforms:o.uniforms,depthTest:!0,depthWrite:!0,blending:a.NoBlending,side:o.material.side,toneMapped:!1})),t.frustumCulled=!1,i.add(t),r=o);let h=l.getClearAlpha();l.getClearColor(f),l.setRenderTarget(e),l.setClearColor(new a.Color(1e3,0,0),1),l.clear();let m=l.autoClear;return l.autoClear=!1,l.render(i,p),l.autoClear=m,l.setClearColor(f,h),{texture:e.texture,target:e}},dispose(){t&&(i.remove(t),t.material.dispose()),e&&e.dispose(),t=r=e=null}}}export{v as DEPTH_FRAGMENT,S as DEPTH_SIZE,c as FAR,g as FIRST_ALPHA,x as depthPass};
