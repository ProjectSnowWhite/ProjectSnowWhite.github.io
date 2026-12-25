import{f as P}from"./chunk-YKYSU72L.js";import{a as S}from"./chunk-EE2QEU7T.js";import"./chunk-5TBO732O.js";var B=`precision highp float;
in vec3 position;
in vec2 uv;
out vec2 door_uv;
void main() { door_uv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function $(e,s){let c=e.steps.slice(0,s),u=e.reads.includes("depth"),l=`precision highp float;
precision highp int;
in vec2 door_uv;
out vec4 door_out;
uniform sampler2D door_picture;
uniform float door_tan;
uniform float aspect;
uniform float halfFov;
uniform float pixel;
uniform float moment;
uniform float focus;
${Object.keys(e.numbers).map(t=>`uniform float n_${t};`).join(`
`)}
bool door_in(vec2 u) { return all(greaterThanEqual(u, vec2(0.0))) && all(lessThanEqual(u, vec2(1.0))); }
vec2 door_at(vec2 t) { return vec2(t.x / (door_tan * aspect), t.y / door_tan) * 0.5 + 0.5; }
bool seen(vec2 t) { return door_in(door_at(t)); }
vec3 picture(vec2 t) { vec2 u = door_at(t); return door_in(u) ? textureLod(door_picture, u, 0.0).rgb : vec3(0.0); }
${u?`uniform sampler2D door_depth;
float depth(vec2 t) { return textureLod(door_depth, clamp(door_at(t), 0.0, 1.0), 0.0).r; }`:""}
vec3 toDisplay(vec3 c) { c = max(c, vec3(0.0)); return mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
vec3 toLight(vec3 v) { v = max(v, vec3(0.0)); return mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), v)); }
${c.map(t=>`uniform sampler2D door_step_${t.id};
vec4 step_${t.id}(vec2 p) { return textureLod(door_step_${t.id}, vec2(p.x / aspect, p.y) * 0.5 + 0.5, 0.0); }`).join(`
`)}
${e.ray?e.ray.glsl:"vec2 ray(vec2 p) { return p * tan(halfFov); }"}
`;return{text:`${l}${e.steps[s].glsl}
void main() {
  vec4 c = lens(vec2((door_uv.x * 2.0 - 1.0) * aspect, door_uv.y * 2.0 - 1.0));
  for (int i = 0; i < 4; i++) if (isnan(c[i]) || isinf(c[i])) c[i] = 0.0;
  door_out = c;
}`,line:l.split(`
`).length}}async function F(e,s){let c=e.getExtension("KHR_parallel_shader_compile"),u=[],l=(t,n)=>{let o=e.createShader(t);return e.shaderSource(o,`#version 300 es
${n}`),e.compileShader(o),o};try{for(let t=0;t<s.steps.length;t++){let{text:n,line:o}=$(s,t),a=l(e.VERTEX_SHADER,B),d=l(e.FRAGMENT_SHADER,n),p=e.createProgram();e.attachShader(p,a),e.attachShader(p,d),e.linkProgram(p),u.push({v:a,f:d,p,line:o,id:s.steps[t].id})}for(let t of u){for(;c&&!e.isContextLost()&&!e.getProgramParameter(t.p,c.COMPLETION_STATUS_KHR);)await new Promise(o=>setTimeout(o,10));if(e.isContextLost())return"the graphics card was reset";if(e.getProgramParameter(t.p,e.LINK_STATUS))continue;let n=(e.getShaderInfoLog(t.f)||e.getProgramInfoLog(t.p)||"").split(`
`).find(o=>o.trim())||"it does not compile";return`step ${t.id}: ${n.replace(/\0/g,"").replace(/^ERROR:\s*\d+:(\d+):\s*/,(o,a)=>+a-t.line>0?`line ${+a-t.line}: `:"")}`}return null}finally{for(let t of u)e.deleteProgram(t.p),e.deleteShader(t.v),e.deleteShader(t.f)}}function A(e){let s=null,c=null,u="",l=()=>{for(let t of c||[])t.target&&(t.target.dispose(),t.target=null)};return S({name:"film-lens",params:Object.fromEntries(Object.entries(e.numbers).map(([t,n])=>[t,{default:n.default,min:n.min,max:n.max}])),needs:e.reads,init(t){s=t,c=e.steps.map((n,o)=>{let a={};for(let p of["door_picture","door_tan","aspect","halfFov","pixel","moment","focus",...e.reads.includes("depth")?["door_depth"]:[],...Object.keys(e.numbers).map(v=>`n_${v}`),...e.steps.slice(0,o).map(v=>`door_step_${v.id}`)])a[p]={value:null};let d=new s.THREE.RawShaderMaterial({glslVersion:"300 es",vertexShader:B,fragmentShader:$(e,o).text,uniforms:a,depthTest:!1,depthWrite:!1,blending:s.THREE.NoBlending,toneMapped:!1});return{s:n,u:a,material:d,quad:new s.FullScreenQuad(d),target:null}})},apply({source:t,target:n,params:o,frame:a}){let[d,p]=a.size,v=a.view.fovY,g=`${d}x${p}`;g!==u&&(l(),u=g),c.forEach((r,i)=>{let y=i===c.length-1,f=Math.max(1,Math.round(d*r.s.size)),m=Math.max(1,Math.round(p*r.s.size));!y&&!r.target&&(r.target=new s.THREE.WebGLRenderTarget(f,m,{type:s.THREE.HalfFloatType,format:s.THREE.RGBAFormat,depthBuffer:!1}));let h={door_picture:t.texture,door_tan:a.view.tanRender??Math.tan(v/2),aspect:a.aspect??d/p,halfFov:v/2,pixel:2/m,moment:a.moment??0,focus:a.focus??0};e.reads.includes("depth")&&(h.door_depth=a.depth.texture);for(let[_,x]of Object.entries(o))h[`n_${_}`]=x;for(let _ of c.slice(0,i))h[`door_step_${_.s.id}`]=_.target.texture;for(let[_,x]of Object.entries(h))r.u[_].value=x;a.renderer.setRenderTarget(y?n:r.target),r.quad.render(a.renderer)})},dispose(){l();for(let t of c||[])t.quad.dispose(),t.material.dispose();c=null,u=""}})}var b=256,E=Math.tan(80*Math.PI/180),L=e=>{let s=e>>10&31,c=e&1023;return s===31?NaN:(e&32768?-1:1)*(s?2**(s-15)*(1+c/1024):2**-14*(c/1024))};function M(e,s){let c=A({...e,reads:[],steps:[{id:"edge",size:1,glsl:`vec4 lens(vec2 none) {
  float i = floor(gl_FragCoord.x), side = mod(i, 4.0), f = 2.0 * floor(i / 4.0) / ${(b/4-1).toFixed(1)} - 1.0;
  vec2 p = 1.02 * (side < 0.5 ? vec2(f * aspect, 1.0) : side < 1.5 ? vec2(f * aspect, -1.0) : side < 2.5 ? vec2(aspect, f) : vec2(-aspect, f));
  vec2 t = ray(p);
  return vec4(min(abs(t), vec2(1000.0)), 0.0, 1.0);
}`}]}),u=new Uint16Array(b*4);c.init(s);let l=new s.THREE.WebGLRenderTarget(b,1,{type:s.THREE.HalfFloatType,format:s.THREE.RGBAFormat,depthBuffer:!1}),t=null,n=null;return{at(o,a,d,p){let v=JSON.stringify([a,d,p]),g=Math.tan(d/2);if(t&&t.key===v)return t.tan;let r=o.getContext(),i=r.PIXEL_PACK_BUFFER,y=(f,m,h)=>{let _=0;for(let x=0;x<b;x++){let T=L(u[4*x]),w=L(u[4*x+1]);T<999&&w<999&&(_=Math.max(_,w,T/h))}t={key:f,own:m,tan:Math.min(_||m,E)}};if(n&&r.clientWaitSync(n.sync,0,0)!==r.TIMEOUT_EXPIRED){r.bindBuffer(i,n.buffer),r.getBufferSubData(i,0,u),r.bindBuffer(i,null);let{key:f,own:m,aspect:h}=n;if(n.drop(),n=null,y(f,m,h),f===v)return t.tan}if(!n){if(c.apply({source:{texture:null},target:l,params:a,frame:{size:[b,1],aspect:p,renderer:o,view:{fovY:d}}}),r.bindBuffer(i,null),!t)return o.readRenderTargetPixels(l,0,0,b,1,u),y(v,g,p),o.setRenderTarget(null),t.tan;let f=r.createBuffer();r.bindBuffer(i,f),r.bufferData(i,u.byteLength,r.STREAM_READ),r.readPixels(0,0,b,1,r.RGBA,r.HALF_FLOAT,0),r.bindBuffer(i,null);let m=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);r.flush(),n={key:v,own:g,aspect:p,buffer:f,sync:m,drop(){r.deleteBuffer(f),r.deleteSync(m)}},o.setRenderTarget(null)}return Math.min(E,t.tan*g/t.own)},dispose(){c.dispose(),l.dispose(),n&&n.drop(),n=null}}}async function D(e,s={}){let c=e.reads.includes("depth")?await import("./lens-depth-DEF3FPPT.js"):null,[{Pipeline:u},{createHdrOutput:l},{createDecode:t}]=await Promise.all([import("./pipeline-S3OROXNN.js"),import("./hdr-output-ZBN2I3XC.js"),import("./input-EUFFRMGB.js")]),n=P(e,s);return{lens:e,compile:o=>F(o,e),build(o,a){let d=new u({makeTarget:i=>new o.WebGLRenderTarget(i[0],i[1],{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1}),disposeTarget:i=>i.dispose()});d.add(A(e),n).add(l(),{mode:0,tone:0}),d.init({THREE:o,FullScreenQuad:a});let p=t();p.init({THREE:o,FullScreenQuad:a});let v=i=>{let y=[64,36],f=()=>new o.WebGLRenderTarget(...y,{type:o.HalfFloatType,format:o.RGBAFormat,depthBuffer:!1}),m=f(),h=f(),_=new Uint16Array(4),x=i.getContext(),T=0;x.bindBuffer(x.PIXEL_PACK_BUFFER,null);for(let R=0;R<2;R++)T=performance.now(),d.run({source:m,size:y,layers:new Set(["colour",...e.reads]),renderer:i,view:{fovY:1},depth:{texture:m.texture},output:h}),i.readRenderTargetPixels(h,0,0,1,1,_);let w=performance.now()-T;return i.setRenderTarget(null),m.dispose(),h.dispose(),w},g=e.ray?M(e,{THREE:o,FullScreenQuad:a}):null;return{pipeline:d,decode:p,lens:e,trial:v,wide:(i,y,f)=>g?g.at(i,d.get("film-lens").params,y,f):null,depthPass:()=>c.depthPass({THREE:o}),dispose(){d.dispose(),p.dispose(),g&&g.dispose()}}}}}export{B as VERTEX,F as compileLens,$ as glslOf,A as lensStage,D as prepareLens};
