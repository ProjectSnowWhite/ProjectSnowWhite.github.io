var p=`varying vec2 vUV;
void main() {
  vUV = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function S(d,l,{source:r="tSource",uniforms:u={}}={}){let{THREE:s,FullScreenQuad:v}=d,e={[r]:{value:null}};for(let[n,t]of Object.entries(u))e[n]={value:t};let o=new s.ShaderMaterial({vertexShader:p,fragmentShader:l,uniforms:e,depthTest:!1,depthWrite:!1,blending:s.NoBlending,toneMapped:!1}),i=new v(o);return{material:o,draw(n,t,f,c={}){e[r].value=t&&t.texture?t.texture:t;for(let[a,h]of Object.entries(c)){if(!(a in e))throw new Error(`the shader has no uniform ${a} (it has ${Object.keys(e).join(", ")})`);e[a].value=h}n.setRenderTarget(f),i.render(n)},dispose(){i.dispose(),o.dispose()}}}export{S as a};
