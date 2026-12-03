import{A as Ti,C as Si,D as Ei,a as Ws,c as js,d as Qs,e as Xs,k as ba,l as oe,m as $n,o as Ks,p as Fa,q as gi,s as xi,t as vi,w as za,x as wi,y as bi,z as _i}from"./chunk-GBETQWFA.js";import{A as Lr,B as Zn,C as te,D as st,E as Ue,F as Hr,G as Ur,H as Ot,I as Ma,J as Aa,K as yt,L as Ra,M as Da,N as ti,O as Tt,Q as er,R as ni,S as Br,T as ri,U as ai,W as cn,X as Ne,_ as $a,a as Ys,b as Js,c as _a,ca as Cn,d as Ta,e as Yn,f as Ee,fa as St,g as Sa,ga as Ia,h as Zs,i as Je,ia as si,j as Cr,ja as ii,k as Ea,ka as Pt,l as Z,la as oi,m as mt,ma as li,n as Jn,na as ci,o as De,oa as ui,p as Pr,pa as di,q as In,qa as hi,r as ee,s as ka,t as qt,u as ei,v as Nt,w as Fn,x as Te,y as E,z as zn}from"./chunk-NIQKN7EE.js";import{a as pi,b as fi,c as mi,d as yi}from"./chunk-CGK5SIMT.js";import"./chunk-EK7ODJWE.js";var vh=new Pt(-1,1,1,-1,0,1),Ca=class extends ti{constructor(){super(),this.setAttribute("position",new Da([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Da([0,2,0,0,2,0],2))}},wh=new Ca,Yt=class{constructor(e){this._mesh=new Tt(wh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vh)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ki=Object.defineProperty,Ni=(t,e)=>{let n={};for(var r in t)ki(n,r,{get:t[r],enumerable:!0});return e||ki(n,Symbol.toStringTag,{value:"Module"}),n},Be=Uint8Array,Ln=Uint16Array,_h=Int32Array,Oi=new Be([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gi=new Be([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Th=new Be([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wi=function(t,e){for(var n=new Ln(31),r=0;r<31;++r)n[r]=e+=1<<t[r-1];for(var a=new _h(n[30]),r=1;r<30;++r)for(var s=n[r];s<n[r+1];++s)a[s]=s-n[r]<<5|r;return{b:n,r:a}},ji=Wi(Oi,2),Qi=ji.b,Sh=ji.r;Qi[28]=258,Sh[258]=28;var Xi=Wi(Gi,0),Eh=Xi.b;Xi.r;var Qa=new Ln(32768);for(ne=0;ne<32768;++ne)Gt=(ne&43690)>>1|(ne&21845)<<1,Gt=(Gt&52428)>>2|(Gt&13107)<<2,Gt=(Gt&61680)>>4|(Gt&3855)<<4,Qa[ne]=((Gt&65280)>>8|(Gt&255)<<8)>>1;var Gt,ne,ur=(function(t,e,n){for(var r=t.length,a=0,s=new Ln(e);a<r;++a)t[a]&&++s[t[a]-1];var i=new Ln(e);for(a=1;a<e;++a)i[a]=i[a-1]+s[a-1]<<1;var o;if(n){o=new Ln(1<<e);var l=15-e;for(a=0;a<r;++a)if(t[a])for(var c=a<<4|t[a],u=e-t[a],d=i[t[a]-1]++<<u,h=d|(1<<u)-1;d<=h;++d)o[Qa[d]>>l]=c}else for(o=new Ln(r),a=0;a<r;++a)t[a]&&(o[a]=Qa[i[t[a]-1]++]>>15-t[a]);return o}),gr=new Be(288);for(ne=0;ne<144;++ne)gr[ne]=8;var ne;for(ne=144;ne<256;++ne)gr[ne]=9;var ne;for(ne=256;ne<280;++ne)gr[ne]=7;var ne;for(ne=280;ne<288;++ne)gr[ne]=8;var ne,Ki=new Be(32);for(ne=0;ne<32;++ne)Ki[ne]=5;var ne,kh=ur(gr,9,1),Mh=ur(Ki,5,1),Pa=function(t){for(var e=t[0],n=1;n<t.length;++n)t[n]>e&&(e=t[n]);return e},Et=function(t,e,n){var r=e/8|0;return(t[r]|t[r+1]<<8)>>(e&7)&n},La=function(t,e){var n=e/8|0;return(t[n]|t[n+1]<<8|t[n+2]<<16)>>(e&7)},Yi=function(t){return(t+7)/8|0},Un=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new Be(t.subarray(e,n))},Ah=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ze=function(t,e,n){var r=new Error(e||Ah[t]);if(r.code=t,Error.captureStackTrace&&Error.captureStackTrace(r,Ze),!n)throw r;return r},Ji=function(t,e,n,r){var a=t.length,s=r?r.length:0;if(!a||e.f&&!e.l)return n||new Be(0);var i=!n,o=i||e.i!=2,l=e.i;i&&(n=new Be(a*3));var c=function(He){var Xe=n.length;if(He>Xe){var Xt=new Be(Math.max(Xe*2,He));Xt.set(n),n=Xt}},u=e.f||0,d=e.p||0,h=e.b||0,p=e.l,f=e.d,y=e.m,x=e.n,g=a*8;do{if(!p){u=Et(t,d,1);var v=Et(t,d+1,3);if(d+=3,v)if(v==1)p=kh,f=Mh,y=9,x=5;else if(v==2){var D=Et(t,d,31)+257,I=Et(t,d+10,15)+4,H=D+Et(t,d+5,31)+1;d+=14;for(var b=new Be(H),$=new Be(19),R=0;R<I;++R)$[Th[R]]=Et(t,d+R*3,7);d+=I*3;for(var P=Pa($),W=(1<<P)-1,ue=ur($,P,1),R=0;R<H;){var Q=ue[Et(t,d,W)];d+=Q&15;var w=Q>>4;if(w<16)b[R++]=w;else{var ae=0,we=0;for(w==16?(we=3+Et(t,d,3),d+=2,ae=b[R-1]):w==17?(we=3+Et(t,d,7),d+=3):w==18&&(we=11+Et(t,d,127),d+=7);we--;)b[R++]=ae}}var X=b.subarray(0,D),pe=b.subarray(D);y=Pa(X),x=Pa(pe),p=ur(X,y,1),f=ur(pe,x,1)}else Ze(1);else{var w=Yi(d)+4,T=t[w-4]|t[w-3]<<8,S=w+T;if(S>a){l&&Ze(0);break}o&&c(h+T),n.set(t.subarray(w,S),h),e.b=h+=T,e.p=d=S*8,e.f=u;continue}if(d>g){l&&Ze(0);break}}o&&c(h+131072);for(var J=(1<<y)-1,L=(1<<x)-1,Ae=d;;Ae=d){var ae=p[La(t,d)&J],xe=ae>>4;if(d+=ae&15,d>g){l&&Ze(0);break}if(ae||Ze(2),xe<256)n[h++]=xe;else if(xe==256){Ae=d,p=null;break}else{var We=xe-254;if(xe>264){var R=xe-257,qe=Oi[R];We=Et(t,d,(1<<qe)-1)+Qi[R],d+=qe}var je=f[La(t,d)&L],Vt=je>>4;je||Ze(3),d+=je&15;var pe=Eh[Vt];if(Vt>3){var qe=Gi[Vt];pe+=La(t,d)&(1<<qe)-1,d+=qe}if(d>g){l&&Ze(0);break}o&&c(h+131072);var Se=h+We;if(h<pe){var Re=s-pe,ke=Math.min(pe,Se);for(Re+h<0&&Ze(3);h<ke;++h)n[h]=r[Re+h]}for(;h<Se;++h)n[h]=n[h-pe]}}e.l=p,e.p=Ae,e.b=h,e.f=u,p&&(u=1,e.m=y,e.d=f,e.n=x)}while(!u);return h!=n.length&&i?Un(n,0,h):n.subarray(0,h)},Rh=new Be(0),Ht=function(t,e){return t[e]|t[e+1]<<8},At=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},Ha=function(t,e){return At(t,e)+At(t,e+4)*4294967296},Dh=function(t){(t[0]!=31||t[1]!=139||t[2]!=8)&&Ze(6,"invalid gzip data");var e=t[3],n=10;e&4&&(n+=(t[10]|t[11]<<8)+2);for(var r=(e>>3&1)+(e>>4&1);r>0;r-=!t[n++]);return n+(e&2)},Ua=(function(){function t(e,n){typeof e=="function"&&(n=e,e={}),this.ondata=n;var r=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:r?r.length:0},this.o=new Be(32768),this.p=new Be(0),r&&this.o.set(r)}return t.prototype.e=function(e){if(this.ondata||Ze(5),this.d&&Ze(4),!this.p.length)this.p=e;else if(e.length){var n=new Be(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length),this.p=n}},t.prototype.c=function(e){this.s.i=+(this.d=e||!1);var n=this.s.b,r=Ji(this.p,this.s,this.o);this.ondata(Un(r,n,this.s.b),this.d),this.o=Un(r,this.s.b-32768),this.s.b=this.o.length,this.p=Un(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(e,n){this.e(e),this.c(n)},t})();function $h(t,e){return Ji(t,{i:2},e&&e.out,e&&e.dictionary)}var Ih=(function(){function t(e,n){this.v=1,this.r=0,Ua.call(this,e,n)}return t.prototype.push=function(e,n){if(Ua.prototype.e.call(this,e),this.r+=e.length,this.v){var r=this.p.subarray(this.v-1),a=r.length>3?Dh(r):4;if(a>r.length){if(!n)return}else this.v>1&&this.onmember&&this.onmember(this.r-r.length);this.p=r.subarray(a),this.v=0}Ua.prototype.c.call(this,n),this.s.f&&!this.s.l&&!n&&(this.v=Yi(this.s.p)+9,this.s={i:0},this.o=new Be(0),this.push(new Be(0),n))},t})(),Xa=typeof TextDecoder<"u"&&new TextDecoder;try{Xa.decode(Rh,{stream:!0})}catch{}var Fh=function(t){for(var e="",n=0;;){var r=t[n++],a=(r>127)+(r>223)+(r>239);if(n+a>t.length)return{s:e,r:Un(t,n-1)};a?a==3?(r=((r&15)<<18|(t[n++]&63)<<12|(t[n++]&63)<<6|t[n++]&63)-65536,e+=String.fromCharCode(55296|r>>10,56320|r&1023)):a&1?e+=String.fromCharCode((r&31)<<6|t[n++]&63):e+=String.fromCharCode((r&15)<<12|(t[n++]&63)<<6|t[n++]&63):e+=String.fromCharCode(r)}};function zh(t,e){if(e){for(var n="",r=0;r<t.length;r+=16384)n+=String.fromCharCode.apply(null,t.subarray(r,r+16384));return n}else{if(Xa)return Xa.decode(t);var a=Fh(t),s=a.s,n=a.r;return n.length&&Ze(8),s}}var Ch=function(t,e){return e+30+Ht(t,e+26)+Ht(t,e+28)},Ph=function(t,e,n){var r=Ht(t,e+28),a=zh(t.subarray(e+46,e+46+r),!(Ht(t,e+8)&2048)),s=e+46+r,i=At(t,e+20),o=n&&i==4294967295?Lh(t,s):[i,At(t,e+24),At(t,e+42)],l=o[0],c=o[1],u=o[2];return[Ht(t,e+10),l,c,a,s+Ht(t,e+30)+Ht(t,e+32),u]},Lh=function(t,e){for(;Ht(t,e)!=1;e+=4+Ht(t,e+2));return[Ha(t,e+12),Ha(t,e+4),Ha(t,e+20)]};function Hh(t,e){for(var n={},r=t.length-22;At(t,r)!=101010256;--r)(!r||t.length-r>65558)&&Ze(13);var a=Ht(t,r+8);if(!a)return{};var s=At(t,r+16),i=s==4294967295||a==65535;if(i){var o=At(t,r-12);i=At(t,o)==101075792,i&&(a=At(t,o+32),s=At(t,o+48))}for(var l=e&&e.filter,c=0;c<a;++c){var u=Ph(t,s,i),d=u[0],h=u[1],p=u[2],f=u[3],y=u[4],x=u[5],g=Ch(t,x);s=y,(!l||l({name:f,size:h,originalSize:p,compression:d}))&&(d?d==8?n[f]=$h(t.subarray(g,g+h),{out:new Be(p)}):Ze(14,"unknown compression type "+d):n[f]=Un(t,g,g+h))}return n}var j0=Math.exp(-12),Q0=Math.exp(9),Bn=Math.exp(-30),V=2048,xt=2048;var gt=(function(t){return t.PLY="ply",t.SPZ="spz",t.SPLAT="splat",t.KSPLAT="ksplat",t.PCSOGS="pcsogs",t.PCSOGSZIP="pcsogszip",t.RAD="rad",t})({}),xn={rgbMin:0,rgbMax:1,lnScaleMin:-12,lnScaleMax:9,sh1Max:1,sh2Max:1,sh3Max:1,lodOpacity:!1};function Sn(t){return t==="bool"||t==="bvec2"||t==="bvec3"||t==="bvec4"}function En(t){return t==="int"||t==="uint"||t==="float"}function Oe(t){return t==="int"||t==="ivec2"||t==="ivec3"||t==="ivec4"}function Ge(t){return t==="uint"||t==="uvec2"||t==="uvec3"||t==="uvec4"}function xr(t){return t==="float"||t==="vec2"||t==="vec3"||t==="vec4"}function Zi(t){return t==="mat2"||t==="mat2x2"||t==="mat2x3"||t==="mat2x4"||t==="mat3"||t==="mat3x2"||t==="mat3x3"||t==="mat3x4"||t==="mat4"||t==="mat4x2"||t==="mat4x3"||t==="mat4x4"}function en(t){return xr(t)||Zi(t)}function On(t){return t==="vec2"||t==="ivec2"||t==="uvec2"}function Gn(t){return t==="vec3"||t==="ivec3"||t==="uvec3"}function vr(t){return t==="vec4"||t==="ivec4"||t==="uvec4"}function Uh(t){return On(t)||Gn(t)||vr(t)}function dn(t){return t==="mat2"||t==="mat2x2"}function hn(t){return t==="mat3"||t==="mat3x3"}function pn(t){return t==="mat4"||t==="mat4x4"}function eo(t){switch(t){case"vec2":return"float";case"vec3":return"float";case"vec4":return"float";case"ivec2":return"int";case"ivec3":return"int";case"ivec4":return"int";case"uvec2":return"uint";case"uvec3":return"uint";case"uvec4":return"uint";default:throw new Error(`Invalid vector type: ${t}`)}}function to(t){switch(t){case"vec2":case"ivec2":case"uvec2":return 2;case"vec3":case"ivec3":case"uvec3":return 3;case"vec4":case"ivec4":case"uvec4":return 4;default:throw new Error(`Invalid vector type: ${t}`)}}function Bh(t){if(En(t))return"float";if(On(t))return"vec2";if(Gn(t))return"vec3";if(vr(t))return"vec4";throw new Error(`Invalid vector type: ${t}`)}function no(t){if(En(t))return"uint";if(On(t))return"uvec2";if(Gn(t))return"uvec3";if(vr(t))return"uvec4";throw new Error(`Invalid vector type: ${t}`)}function Vh(t){if(En(t))return"int";if(On(t))return"ivec2";if(Gn(t))return"ivec3";if(vr(t))return"ivec4";throw new Error(`Invalid vector type: ${t}`)}function ro(t){if(typeof t=="string")return t;if(typeof t=="object"&&t.type)return t.type;throw new Error(`Invalid DynoType: ${String(t)}`)}function $e(t){return Math.trunc(t).toString()}function Ie(t){return`${Math.max(0,Math.trunc(t)).toString()}u`}function K(t){return t===Number.POSITIVE_INFINITY?"INFINITY":t===Number.NEGATIVE_INFINITY?"-INFINITY":Number.isInteger(t)?t.toFixed(1):t.toString()}function re(t){return t instanceof Zt?t.type:t.dynoOut().type}var Zt=class{constructor(t){this.__isDynoValue=!0,this.type=t}},G=class extends Zt{constructor(t,e){super(t.outTypes[e]),this.dyno=t,this.key=e}},Vn=class extends Zt{constructor(t,e){super(t),this.literal=e}getLiteral(){return this.literal}};function qh(t,e){return new Vn(t,e)}var ao=class extends Vn{constructor(t,e){super(t,""),this.value=e}getLiteral(){let{type:t,value:e}=this;switch(t){case"bool":return e?"true":"false";case"uint":return Ie(e);case"int":return $e(e);case"float":return K(e);case"bvec2":{let n=e;return`bvec2(${n[0]}, ${n[1]})`}case"uvec2":{if(e instanceof Fn)return`uvec2(${Ie(e.x)}, ${Ie(e.y)})`;let n=e;return`uvec2(${Ie(n[0])}, ${Ie(n[1])})`}case"ivec2":{if(e instanceof Fn)return`ivec2(${$e(e.x)}, ${$e(e.y)})`;let n=e;return`ivec2(${$e(n[0])}, ${$e(n[1])})`}case"vec2":{if(e instanceof Fn)return`vec2(${K(e.x)}, ${K(e.y)})`;let n=e;return`vec2(${K(n[0])}, ${K(n[1])})`}case"bvec3":{let n=e;return`bvec3(${n[0]}, ${n[1]}, ${n[2]})`}case"uvec3":{if(e instanceof E)return`uvec3(${Ie(e.x)}, ${Ie(e.y)}, ${Ie(e.z)})`;let n=e;return`uvec3(${Ie(n[0])}, ${Ie(n[1])}, ${Ie(n[2])})`}case"ivec3":{if(e instanceof E)return`ivec3(${$e(e.x)}, ${$e(e.y)}, ${$e(e.z)})`;let n=e;return`ivec3(${$e(n[0])}, ${$e(n[1])}, ${$e(n[2])})`}case"vec3":{if(e instanceof E)return`vec3(${K(e.x)}, ${K(e.y)}, ${K(e.z)})`;let n=e;return`vec3(${K(n[0])}, ${K(n[1])}, ${K(n[2])})`}case"bvec4":{let n=e;return`bvec4(${n[0]}, ${n[1]}, ${n[2]}, ${n[3]})`}case"uvec4":{if(e instanceof te)return`uvec4(${Ie(e.x)}, ${Ie(e.y)}, ${Ie(e.z)}, ${Ie(e.w)})`;let n=e;return`uvec4(${Ie(n[0])}, ${Ie(n[1])}, ${Ie(n[2])}, ${Ie(n[3])})`}case"ivec4":{if(e instanceof te)return`ivec4(${$e(e.x)}, ${$e(e.y)}, ${$e(e.z)}, ${$e(e.w)})`;let n=e;return`ivec4(${$e(n[0])}, ${$e(n[1])}, ${$e(n[2])}, ${$e(n[3])})`}case"vec4":{if(e instanceof te)return`vec4(${K(e.x)}, ${K(e.y)}, ${K(e.z)}, ${K(e.w)})`;if(e instanceof Te)return`vec4(${K(e.x)}, ${K(e.y)}, ${K(e.z)}, ${K(e.w)})`;let n=e;return`vec4(${K(n[0])}, ${K(n[1])}, ${K(n[2])}, ${K(n[3])})`}case"mat2":case"mat2x2":{let n=e,r=n instanceof ci?n.elements:e;return`${t}(${new Array(4).fill(0).map((a,s)=>K(r[s])).join(", ")})`}case"mat2x3":{let n=e;return`${t}(${new Array(6).fill(0).map((r,a)=>K(n[a])).join(", ")})`}case"mat2x4":{let n=e;return`${t}(${new Array(8).fill(0).map((r,a)=>K(n[a])).join(", ")})`}case"mat3":case"mat3x3":{let n=e,r=n instanceof zn?n.elements:e;return`${t}(${new Array(9).fill(0).map((a,s)=>K(r[s])).join(", ")})`}case"mat3x2":{let n=e;return`${t}(${new Array(6).fill(0).map((r,a)=>K(n[a])).join(", ")})`}case"mat3x4":{let n=e;return`${t}(${new Array(12).fill(0).map((r,a)=>K(n[a])).join(", ")})`}case"mat4":case"mat4x4":{let n=e,r=n instanceof Ot?n.elements:e;return`${t}(${new Array(16).fill(0).map((a,s)=>K(r[s])).join(", ")})`}case"mat4x2":{let n=e;return`${t}(${new Array(8).fill(0).map((r,a)=>K(n[a])).join(", ")})`}case"mat4x3":{let n=e;return`${t}(${new Array(12).fill(0).map((r,a)=>K(n[a])).join(", ")})`}default:throw new Error(`Type not implemented: ${String(t)}`)}}};function jt(t,e){return new ao(t,e)}function ar(t){let e=String(t);if(Sn(t))return`${e}(false)`;if(en(t))return`${e}(0.0)`;if(Oe(t))return`${e}(0)`;if(Ge(t))return`${e}(0u)`;throw new Error(`Type not implemented: ${e}`)}function Nh(t){let e=String(t);if(Sn(t))return`${e}(true)`;if(en(t))return`${e}(1.0)`;if(Oe(t))return`${e}(1)`;if(Ge(t))return`${e}(1u)`;throw new Error(`Type not implemented: ${e}`)}function Oh(t){let e=String(t);if(Sn(t))return`${e}(true)`;if(en(t))return`${e}(-1.0)`;if(Oe(t))return`${e}(-1)`;if(Ge(t))return`${e}(0xFFFFFFFFu)`;throw new Error(`Type not implemented: ${e}`)}var Mi="    ",so=class{constructor({indent:t}={}){this.globals=new Set,this.statements=[],this.uniforms={},this.declares=new Set,this.updaters=[],this.sequence=0,this.indent=Mi,this.indent=t??Mi}nextSequence(){return this.sequence++}},U=class{constructor({inTypes:t,outTypes:e,inputs:n,update:r,globals:a,statements:s,generate:i}){this.inTypes=t??{},this.outTypes=e??{},this.inputs=n??{},this.update=r,this.globals=a,this.statements=s,this.generate=i??(({inputs:o,outputs:l,compile:c})=>({globals:this.globals?.({inputs:o,outputs:l,compile:c}),statements:this.statements?.({inputs:o,outputs:l,compile:c})}))}get outputs(){let t={};for(let e in this.outTypes)t[e]=new G(this,e);return t}apply(t){return Object.assign(this.inputs,t),this.outputs}compile({inputs:t,outputs:e,compile:n}){let r=[`// ${this.constructor.name}(${Object.values(t).join(", ")}) => (${Object.values(e).join(", ")})`],a=[];for(let l in e){let c=e[l];c&&!n.declares.has(c)&&(n.declares.add(c),a.push(l))}let{globals:s,statements:i,uniforms:o}=this.generate({inputs:t,outputs:e,compile:n});for(let l of s??[])n.globals.add(l);for(let l in o)n.uniforms[l]=o[l];this.update&&n.updaters.push(this.update);for(let l of a){let c=e[l];c&&(n.uniforms[c]||r.push(`${hs(c,this.outTypes[l])};`))}return i?.length&&(r.push("{"),r.push(...i.map(l=>n.indent+l)),r.push("}")),r}},Ut=class extends U{constructor({inTypes:t,outTypes:e,inputs:n,update:r,globals:a,construct:s}){super({inTypes:t,outTypes:e,inputs:n,update:r,globals:a,generate:i=>this.generateBlock(i)}),this.construct=s}generateBlock({inputs:t,outputs:e,compile:n}){let r={},a={};for(let h in t)t[h]!=null&&(r[h]=new Vn(this.inTypes[h],t[h]));for(let h in e)e[h]!=null&&(a[h]=new Zt(this.outTypes[h]));let s={roots:[]},i=this.construct(r,a,s);for(let h of this.globals?.({inputs:t,outputs:e,compile:n})??[])n.globals.add(h);let o=[],l=new Map;function c(h,p,f){let y=l.get(h);if(!y){y={sequence:n.nextSequence(),outNames:new Map,newOuts:new Set},l.set(h,y);for(let x in h.inputs){let g=h.inputs[x];for(;g;){if(g instanceof Zt){g instanceof G&&c(g.dyno,g.key);break}if(typeof g.dynoOut!="function")throw new Error(`dynoOut is not a function for ${g.constructor.name}`);g=g.dynoOut()}}o.push(h)}p&&(f||y.newOuts.add(p),y.outNames.set(p,f??`${p}_${y.sequence}`))}for(let h of s.roots)c(h);for(let h in a){let p=i?.[h]??a[h];for(;p;){if(p instanceof Zt){p instanceof G&&c(p.dyno,p.key,e[h]);break}p=p.dynoOut()}a[h]=p}let u=[];for(let h of o){let p={},f={};for(let g in h.inputs){let v=h.inputs[g];for(;v;){if(v instanceof Zt){if(v instanceof Vn)p[g]=v.getLiteral();else if(v instanceof G){let w=l.get(v.dyno)?.outNames.get(v.key);if(!w)throw new Error(`Source not found for ${v.dyno.constructor.name}.${v.key}`);p[g]=w}break}v=v.dynoOut()}}let y=l.get(h)??{outNames:new Map};for(let[g,v]of y.outNames.entries())f[g]=v;let x=h.compile({inputs:p,outputs:f,compile:n});u.push(x)}let d=[];for(let h in e)a[h]instanceof Vn&&d.push(`${e[h]} = ${a[h].getLiteral()};`);return d.length>0&&u.push(d),{statements:u.flatMap((h,p)=>p===0?h:["",...h])}}};function ot(t,e,n,{update:r,globals:a}={}){return new Ut({inTypes:t,outTypes:e,construct:n,update:r,globals:a})}function ds({inTypes:t,outTypes:e,inputs:n,update:r,globals:a,statements:s,generate:i}){return new U({inTypes:t,outTypes:e,inputs:n,update:r,globals:a,statements:s,generate:i})}function hs(t,e,n){let r=typeof e=="string"?e:e.type;if(!r)throw new Error(`Invalid DynoType: ${String(e)}`);return`${r} ${t}${n!=null?`[${n}]`:""}`}function Y(t){let e=!1,n=t.split(`
`).map(s=>{let i=s.trimEnd();return e?i:i.length>0?(e=!0,i):null}).filter(s=>s!=null);for(;n.length>0&&n[n.length-1].length===0;)n.pop();if(n.length===0)return[];let r=n[0].match(/^\s*/)?.[0];if(!r)return n;let a=new RegExp(`^${r}`);return n.map(s=>s.replace(a,""))}function fe(t){return Y(t).join(`
`)}var C=class extends U{constructor({a:t,outKey:e,outTypeFunc:n}){let r={a:re(t)},a=n(re(t));super({inTypes:r,outTypes:{[e]:a},inputs:{a:t}}),this.outKey=e}dynoOut(){return new G(this,this.outKey)}},se=class extends U{constructor({a:t,b:e,outKey:n,outTypeFunc:r}){let a={a:re(t),b:re(e)},s=r(re(t),re(e));super({inTypes:a,outTypes:{[n]:s},inputs:{a:t,b:e}}),this.outKey=n}dynoOut(){return new G(this,this.outKey)}},kn=class extends U{constructor({a:t,b:e,c:n,outKey:r,outTypeFunc:a}){let s={a:re(t),b:re(e),c:re(n)},i=a(re(t),re(e),re(n));super({inTypes:s,outTypes:{[r]:i},inputs:{a:t,b:e,c:n}}),this.outKey=r}dynoOut(){return new G(this,this.outKey)}},wr=Ni({DataCache:()=>Jh,FreeList:()=>tp,GunzipReader:()=>$p,IDENT_VERTEX_SHADER:()=>fo,Sint8ToFloat:()=>Yh,Uint8ToFloat:()=>Kh,averagePositions:()=>pp,averageQuaternions:()=>fp,coinciDist:()=>mo,computeMaxSplats:()=>lp,coorientDist:()=>yo,decodeExtRgb:()=>Mp,decodeExtSplat:()=>Kr,decodeQuatEulerXyz888:()=>Tp,decodeQuatOctXy1010R12:()=>vo,decodeQuatOctXy88R8:()=>go,decodeQuatXyz888:()=>wp,decompressPartialGzip:()=>wo,encodeExt3Rgb:()=>Dp,encodeExtRgb:()=>vn,encodeExtSh12Rgb:()=>Rp,encodeExtSh1Rgb:()=>Ap,encodeExtSplat:()=>Ya,encodeQuatEulerXyz888:()=>_p,encodeQuatOctXy1010R12:()=>xo,encodeQuatOctXy88R8:()=>gs,encodeQuatXyz888:()=>vp,encodeSh1Rgb:()=>Sp,encodeSh2Rgb:()=>Ep,encodeSh3Rgb:()=>kp,epsilonSign:()=>xp,flipPixels:()=>up,floatBitsToUint:()=>Wr,floatToSint8:()=>Qr,floatToUint8:()=>lt,fromHalf:()=>Mt,getTextureSize:()=>le,getTransferable:()=>co,isAndroid:()=>ho,isIos:()=>Zr,isMobile:()=>Jr,isOculus:()=>ys,isQuest2:()=>cp,isVisionPro:()=>po,mapFilterObject:()=>ep,mapObject:()=>Zh,newArray:()=>Ka,normalize:()=>Gh,omitUndefined:()=>hp,pixelsToPngUrl:()=>dp,removeWhere:()=>fn,setPackedSplat:()=>Ja,setPackedSplatCenter:()=>np,setPackedSplatOpacity:()=>op,setPackedSplatQuat:()=>ap,setPackedSplatRgb:()=>ip,setPackedSplatRgba:()=>sp,setPackedSplatScales:()=>rp,threeMrtArray:()=>oo,threeRevision:()=>io,toHalf:()=>nt,uintBitsToFloat:()=>jr,unpackSplat:()=>Yr,uploadU32DataTextureRows:()=>ea,withinCoinciDist:()=>yp,withinCoorientDist:()=>gp,withinDist:()=>mp}),io=Number.parseInt("180"),oo=io>=179,br=new Float32Array(1),sa=new Uint32Array(br.buffer),ps="Float16Array"in globalThis,fs=ps?new globalThis.Float16Array(1):null,lo=new Uint16Array(fs?.buffer);function Gh(t){let e=Math.sqrt(t.reduce((n,r)=>n+r*r,0));return t.map(n=>n/e)}function Wr(t){return br[0]=t,sa[0]}function jr(t){return sa[0]=t,br[0]}var nt=ps?Wh:jh,Mt=ps?Qh:Xh;function Wh(t){return fs[0]=t,lo[0]}function jh(t){br[0]=t;let e=sa[0],n=e>>31&1,r=e>>23&255,a=e&8388607,s=n<<15;if(r===255)return a!==0?s|32767:s|31744;let i=r-127+15;if(i>=31)return s|31744;if(i<=0)return i<-10?s:s|(a|8388608)>>1-i+13;let o=a>>13;return s|i<<10|o}function Qh(t){return lo[0]=t,fs[0]}function Xh(t){let e=t>>15&1,n=t>>10&31,r=t&1023,a;if(n===0)if(r===0)a=e<<31;else{let s=r,i=-14;for(;(s&1024)===0;)s<<=1,i--;s&=1023;let o=i+127,l=s<<13;a=e<<31|o<<23|l}else if(n===31)r===0?a=e<<31|2139095040:a=e<<31|2143289344;else{let s=n-15+127,i=r<<13;a=e<<31|s<<23|i}return sa[0]=a,br[0]}function lt(t){return Math.max(0,Math.min(255,Math.round(t*255)))}function Qr(t){return Math.max(-127,Math.min(127,Math.round(t*127)))}function Kh(t){return t/255}function Yh(t){return t/127}var Jh=class{constructor({asyncFetch:t,dispose:e,maxItems:n=5}){this.asyncFetch=t,this.dispose=e,this.maxItems=n,this.items=[],this.pending=new Map}has(t){return this.items.some(e=>e.key===t)}getImmediate(t){let e=this.items.findIndex(n=>n.key===t);if(e>=0){let n=this.items.splice(e,1)[0];return this.items.push(n),n.data}}async getFetch(t){let e=this.getImmediate(t);if(e!==void 0)return e;let n=this.pending.get(t);return n||(n=this.asyncFetch(t).then(r=>{for(this.pending.delete(t),this.items.push({key:t,data:r});this.items.length>this.maxItems;){let a=this.items.shift();a&&this.dispose&&this.dispose(a.data)}return r}),this.pending.set(t,n),n)}};function Zh(t,e){let n=Object.entries(t).map(([r,a])=>[r,e(a,r)]);return Object.fromEntries(n)}function ep(t,e){let n=Object.entries(t).map(([r,a])=>[r,e(a,r)]).filter(([r,a])=>a!==void 0);return Object.fromEntries(n)}function co(t){let e=[],n=new Set;function r(a){a&&typeof a=="object"&&!n.has(a)&&(n.add(a),a instanceof ArrayBuffer?e.push(a):ArrayBuffer.isView(a)?e.push(a.buffer):Array.isArray(a)?a.forEach(r):Object.values(a).forEach(r))}return r(t),e}function Ka(t,e){return new Array(t).fill(null).map((n,r)=>e(r))}function fn(t,e){let n=0;for(let r of t)e(r)||(t[n++]=r);t.length=n}var tp=class{constructor({allocate:t,dispose:e,valid:n}){this.items=[],this.allocate=t,this.dispose=e,this.valid=n}alloc(t){for(;;){let e=this.items.pop();if(!e)break;if(this.valid(e,t))return e;this.dispose&&this.dispose(e)}return this.allocate(t)}free(t){this.items.push(t)}disposeAll(){let t;for(t=this.items.pop();t;)this.dispose&&this.dispose(t),t=this.items.pop()}};function Ya(t,e,n,r,a,s,i,o,l,c,u,d,h,p,f,y){let x=e*4,[g,v]=t;g[x]=Wr(n),g[x+1]=Wr(r),g[x+2]=Wr(a),g[x+3]=nt(h),v[x]=nt(p)|nt(f)<<16,v[x+1]=nt(y)|nt(Math.log(s))<<16,v[x+2]=nt(Math.log(i))|nt(Math.log(o))<<16,v[x+3]=xo(l,c,u,d)}function Kr(t,e){let n=ms,r=e*4,[a,s]=t;return n.center.x=jr(a[r]),n.center.y=jr(a[r+1]),n.center.z=jr(a[r+2]),n.opacity=Mt(a[r+3]&65535),n.color.r=Mt(s[r]&65535),n.color.g=Mt(s[r]>>>16),n.color.b=Mt(s[r+1]&65535),n.scales.x=Math.exp(Mt(s[r+1]>>>16)),n.scales.y=Math.exp(Mt(s[r+2]&65535)),n.scales.z=Math.exp(Mt(s[r+2]>>>16)),vo(s[r+3],n.quaternion),n}function Ja(t,e,n,r,a,s,i,o,l,c,u,d,h,p,f,y,x){let g=x?.rgbMin??0,v=(x?.rgbMax??1)-g,w=lt((p-g)/v),T=lt((f-g)/v),S=lt((y-g)/v),D=lt(x?.lodOpacity?.5*h:h),I=gs(uo.set(l,c,u,d)),H=I&255,b=I>>>8&255,$=I>>>16&255,R=x?.lnScaleMin??-12,P=254/((x?.lnScaleMax??9)-R),W=s<Bn?0:Math.min(255,Math.max(1,Math.round((Math.log(s)-R)*P)+1)),ue=i<Bn?0:Math.min(255,Math.max(1,Math.round((Math.log(i)-R)*P)+1)),Q=o<Bn?0:Math.min(255,Math.max(1,Math.round((Math.log(o)-R)*P)+1)),ae=nt(n),we=nt(r),X=nt(a),pe=e*4;t[pe]=w|T<<8|S<<16|D<<24,t[pe+1]=ae|we<<16,t[pe+2]=X|H<<16|b<<24,t[pe+3]=W|ue<<8|Q<<16|$<<24}function np(t,e,n,r,a){let s=nt(n),i=nt(r),o=nt(a),l=e*4;t[l+1]=s|i<<16,t[l+2]=o|t[l+2]&4294901760}function rp(t,e,n,r,a,s){let i=s?.lnScaleMin??-12,o=254/((s?.lnScaleMax??9)-i),l=n<Bn?0:Math.min(255,Math.max(1,Math.round((Math.log(n)-i)*o)+1)),c=r<Bn?0:Math.min(255,Math.max(1,Math.round((Math.log(r)-i)*o)+1)),u=a<Bn?0:Math.min(255,Math.max(1,Math.round((Math.log(a)-i)*o)+1)),d=e*4;t[d+3]=l|c<<8|u<<16|t[d+3]&4278190080}var uo=new Te;function ap(t,e,n,r,a,s){let i=gs(uo.set(n,r,a,s)),o=i&255,l=i>>>8&255,c=i>>>16&255,u=e*4;t[u+2]=t[u+2]&65535|o<<16|l<<24,t[u+3]=t[u+3]&16777215|c<<24}function sp(t,e,n,r,a,s,i){let o=i?.rgbMin??0,l=(i?.rgbMax??1)-o,c=lt((n-o)/l),u=lt((r-o)/l),d=lt((a-o)/l),h=lt(i?.lodOpacity?.5*s:s),p=e*4;t[p]=c|u<<8|d<<16|h<<24}function ip(t,e,n,r,a,s){let i=s?.rgbMin??0,o=(s?.rgbMax??1)-i,l=lt((n-i)/o),c=lt((r-i)/o),u=lt((a-i)/o),d=e*4;t[d]=l|c<<8|u<<16|t[d]&4278190080}function op(t,e,n,r){let a=lt(r?.lodOpacity?.5*n:n),s=e*4;t[s]=t[s]&16777215|a<<24}var ms={center:new E,scales:new E,quaternion:new Te,color:new yt,opacity:0};function Yr(t,e,n){let r=ms,a=e*4,s=t[a],i=t[a+1],o=t[a+2],l=t[a+3],c=n?.rgbMin??0,u=(n?.rgbMax??1)-c;r.color.set(c+(s&255)/255*u,c+(s>>>8&255)/255*u,c+(s>>>16&255)/255*u),r.opacity=(s>>>24&255)/255,n?.lodOpacity&&(r.opacity=2*r.opacity),r.center.set(Mt(i&65535),Mt(i>>>16&65535),Mt(o&65535));let d=n?.lnScaleMin??-12,h=((n?.lnScaleMax??9)-d)/254,p=l&255;r.scales.x=p===0?0:Math.exp(d+(p-1)*h);let f=l>>>8&255;r.scales.y=f===0?0:Math.exp(d+(f-1)*h);let y=l>>>16&255;return r.scales.z=y===0?0:Math.exp(d+(y-1)*h),go(o>>>16&65535|l>>>8&16711680,r.quaternion),r}function le(t){let e=V,n=Math.max(1,Math.min(xt,Math.ceil(t/e))),r=Math.ceil(t/(e*n));return{width:e,height:n,depth:r,maxSplats:e*n*r}}function lp(t){let e=V,n=Math.max(1,Math.min(xt,Math.ceil(t/e))),r=Math.ceil(t/(e*n));return e*n*r}function Jr(){return navigator.platform.toLowerCase().startsWith("win")?!1:navigator.maxTouchPoints>0?!0:/Mobi|Android|iPhone|iPad|iPod|Opera Mini|IEMobile/.test(navigator.userAgent)}function ho(){return/Android/.test(navigator.userAgent)||/Tizen/.test(navigator.userAgent)}function ys(){return!!navigator.xr&&/Oculus/.test(navigator.userAgent)}function cp(){return ys()&&/Quest 2/.test(navigator.userAgent)}function Zr(){return/iPhone|iPad/.test(navigator.userAgent)}function po(){return!!navigator.xr&&Zr()&&/Safari/.test(navigator.userAgent)&&Jr()}function up(t,e,n){let r=new Uint8Array(e*4);for(let a=0;a<n/2;a++){let s=a*e*4,i=(n-1-a)*e*4;r.set(t.subarray(s,s+e*4)),t.set(t.subarray(i,i+e*4),s),t.set(r,i)}return t}function dp(t,e,n){let r=document.createElement("canvas");r.width=e,r.height=n;let a=r.getContext("2d");if(!a)throw new Error("Can't get 2d context");let s=a.createImageData(e,n);return s.data.set(t),a.putImageData(s,0,0),r.toDataURL("image/png")}function hp(t){return Object.fromEntries(Object.entries(t).filter(([e,n])=>n!==void 0))}var fo=fe(`
  precision highp float;

  in vec3 position;

  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`);function pp(t){let e=new E;for(let n of t)e.add(n);return e.divideScalar(t.length)}function fp(t){if(t.length===0)return new Te;let e=t[0].clone();for(let n=1;n<t.length;n++)t[n].dot(t[0])<0?(e.x-=t[n].x,e.y-=t[n].y,e.z-=t[n].z,e.w-=t[n].w):(e.x+=t[n].x,e.y+=t[n].y,e.z+=t[n].z,e.w+=t[n].w);return e.normalize()}function mo(t,e){let n=new E(0,0,0).applyMatrix4(t),r=new E(0,0,0).applyMatrix4(e),a=new E(0,0,-1).applyMatrix4(t).sub(n).normalize(),s=new E(0,0,-1).applyMatrix4(e).sub(r).normalize();return{distance:n.distanceTo(r),coincidence:a.dot(s)}}function mp({matrix1:t,matrix2:e,maxDistance:n}){let r=new E(0,0,0).applyMatrix4(t),a=new E(0,0,0).applyMatrix4(e);return r.distanceTo(a)<=n}function yp({matrix1:t,matrix2:e,maxDistance:n,minCoincidence:r}){let{distance:a,coincidence:s}=mo(t,e);return a<=n&&(r==null||s>=r)}function yo(t,e){let[n,r]=[new E,new Te],[a,s]=[new E,new Te];return t.decompose(n,r,new E),e.decompose(a,s,new E),{distance:n.distanceTo(a),coorient:Math.abs(r.dot(s))}}function gp({matrix1:t,matrix2:e,maxDistance:n,minCoorient:r}){let{distance:a,coorient:s}=yo(t,e);return a<=n&&(r==null||s>=r)}function xp(t,e=.001){return Math.abs(t)<e?0:Math.sign(t)}function vp(t){let e=t.w<0,n=Qr(e?-t.x:t.x),r=Qr(e?-t.y:t.y),a=Qr(e?-t.z:t.z),s=n&255,i=r&255,o=a&255;return s|i<<8|o<<16}function wp(t,e){let n=t<<24>>24,r=t<<16>>24,a=t<<8>>24;e.set(n/127,r/127,a/127,0);let s=e.x*e.x+e.y*e.y+e.z*e.z;return e.w=Math.sqrt(Math.max(0,1-s)),e}var bp=new Te,Za=new E;function gs(t){let e=bp.copy(t).normalize();e.w<0&&e.set(-e.x,-e.y,-e.z,-e.w);let n=2*Math.acos(e.w),r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z),a=r<1e-6?Za.set(1,0,0):Za.set(e.x,e.y,e.z).divideScalar(r),s=Math.abs(a.x)+Math.abs(a.y)+Math.abs(a.z),i=a.x/s,o=a.y/s;if(a.z<0){let h=i;i=(1-Math.abs(o))*(i>=0?1:-1),o=(1-Math.abs(h))*(o>=0?1:-1)}let l=i*.5+.5,c=o*.5+.5,u=Math.round(l*255),d=Math.round(c*255);return Math.round(n*(255/Math.PI))<<16|d<<8|u}function go(t,e){let n=t&255,r=t>>>8&255,a=t>>>16&255,s=n/255,i=r/255,o=(s-.5)*2,l=(i-.5)*2,c=1-(Math.abs(o)+Math.abs(l)),u=Math.max(-c,0);o+=o>=0?-u:u,l+=l>=0?-u:u;let d=Za.set(o,l,c).normalize(),h=a/255*Math.PI*.5,p=Math.sin(h),f=Math.cos(h);return e.set(d.x*p,d.y*p,d.z*p,f),e}function _p(t){let e=t.clone().normalize(),n=2*(e.w*e.x+e.y*e.z),r=1-2*(e.x*e.x+e.y*e.y),a=Math.atan2(n,r),s=2*(e.w*e.y-e.z*e.x),i=Math.abs(s)>=1?Math.sign(s)*(Math.PI/2):Math.asin(s),o=2*(e.w*e.z+e.x*e.y),l=1-2*(e.y*e.y+e.z*e.z),c=Math.atan2(o,l),u=(a+Math.PI)/(2*Math.PI),d=(i+Math.PI)/(2*Math.PI),h=(c+Math.PI)/(2*Math.PI),p=Math.round(u*255),f=Math.round(d*255);return Math.round(h*255)<<16|f<<8|p}function Tp(t,e){let n=t&255,r=t>>>8&255,a=t>>>16&255,s=n/255,i=r/255,o=a/255,l=s*(2*Math.PI)-Math.PI,c=i*(2*Math.PI)-Math.PI,u=o*(2*Math.PI)-Math.PI,d=Math.cos(l*.5),h=Math.sin(l*.5),p=Math.cos(c*.5),f=Math.sin(c*.5),y=Math.cos(u*.5),x=Math.sin(u*.5);return e.w=d*p*y+h*f*x,e.x=h*p*y-d*f*x,e.y=d*f*y+h*p*x,e.z=d*p*x-h*f*y,e.normalize(),e}function xo(t,e,n,r){let a=Math.sqrt(t*t+e*e+n*n+r*r),s=(r<0?-t:t)/a,i=(r<0?-e:e)/a,o=(r<0?-n:n)/a,l=(r<0?-r:r)/a,c=2*Math.acos(l),u=Math.sqrt(s*s+i*i+o*o),d=u<1e-6?1:s/u,h=u<1e-6?0:i/u,p=u<1e-6?0:o/u,f=Math.abs(d)+Math.abs(h)+Math.abs(p),y=d/f,x=h/f;if(p<0){let S=y;y=(1-Math.abs(x))*(y>=0?1:-1),x=(1-Math.abs(S))*(x>=0?1:-1)}let g=y*.5+.5,v=x*.5+.5,w=Math.round(g*1023),T=Math.round(v*1023);return Math.round(c*(4095/Math.PI))<<20|T<<10|w}function vo(t,e){let n=t&1023,r=t>>>10&1023,a=t>>>20&4095,s=n/1023,i=r/1023,o=(s-.5)*2,l=(i-.5)*2,c=1-(Math.abs(o)+Math.abs(l)),u=Math.max(-c,0);o+=o>=0?-u:u,l+=l>=0?-u:u;let d=Math.sqrt(o*o+l*l+c*c),h=d<1e-6?0:o/d,p=d<1e-6?0:l/d,f=d<1e-6?0:c/d,y=a/4095*Math.PI*.5,x=Math.sin(y),g=Math.cos(y);return e.set(h*x,p*x,f*x,g),e}function Vr(t,e,n,r){let a=Math.round(Math.max(-127,Math.min(127,t*127))),s=Math.round(Math.max(-127,Math.min(127,e*127))),i=Math.round(Math.max(-127,Math.min(127,n*127))),o=Math.round(Math.max(-127,Math.min(127,r*127)));return a&255|(s&255)<<8|(i&255)<<16|(o&255)<<24}function Sp(t,e,n,r){let a=63/(r?.sh1Max??1),s=e*2;for(let i=0;i<9;++i){let o=n[i]*a,l=Math.round(Math.max(-63,Math.min(63,o)))&127,c=i*7,u=c+7,d=Math.floor(c/32),h=c-d*32,p=l<<h&4294967295;if(t[s+d]|=p,u>d*32+32){let f=l>>>32-h&4294967295;t[s+d+1]|=f}}}function Ep(t,e,n,r){let a=1/(r?.sh2Max??1);t[e*4+0]=Vr(n[0]*a,n[1]*a,n[2]*a,n[3]*a),t[e*4+1]=Vr(n[4]*a,n[5]*a,n[6]*a,n[7]*a),t[e*4+2]=Vr(n[8]*a,n[9]*a,n[10]*a,n[11]*a),t[e*4+3]=Vr(n[12]*a,n[13]*a,n[14]*a,0)}function kp(t,e,n,r){let a=31/(r?.sh3Max??1),s=e*4;for(let i=0;i<21;++i){let o=n[i]*a,l=Math.round(Math.max(-31,Math.min(31,o)))&63,c=i*6,u=c+6,d=Math.floor(c/32),h=c-d*32,p=l<<h&4294967295;if(t[s+d]|=p,u>d*32+32){let f=l>>>32-h&4294967295;t[s+d+1]|=f}}}function vn(t,e,n){let r=Math.abs(t),a=Math.abs(e),s=Math.abs(n),i=Math.max(0,Math.min(31,Math.floor(Math.log2(Math.max(r,a,s)))+16)),o=2**(i-15)/255,l=Math.round(Math.max(0,Math.min(255,r/o))),c=Math.round(Math.max(0,Math.min(255,a/o))),u=Math.round(Math.max(0,Math.min(255,s/o))),d=i<<3|((t<0?1:0)|(e<0?2:0)|(n<0?4:0));return l|c<<8|u<<16|d<<24}function Mp(t){let e=ms.color,n=2**((t>>>27&31)-15)/255,r=(t&255)*n,a=(t>>>8&255)*n,s=(t>>>16&255)*n;return e.r=t&16777216?-r:r,e.g=t&33554432?-a:a,e.b=t&67108864?-s:s,e}function Ap(t,e,n){let r=e*4;for(let a=0;a<3;++a){let s=a*3;t[r+a]=vn(n[s],n[s+1],n[s+2])}}function Rp(t,e,n,r,a){let s=n*4;for(let i=0;i<3;++i){let o=i*3;t[s+i]=vn(r[o],r[o+1],r[o+2])}t[s+3]=vn(a[0],a[1],a[2]);for(let i=1;i<5;++i){let o=i*5;e[s+(i-1)]=vn(a[o],a[o+1],a[o+2])}}function Dp(t,e,n,r){let a=n*4;for(let s=0;s<4;++s){let i=s*3;t[a+s]=vn(r[i],r[i+1],r[i+2])}for(let s=4;s<7;++s){let i=s*3;e[a+(s-4)]=vn(r[i],r[i+1],r[i+2])}}function wo(t,e){let n=[],r=0,a=null,s=new Ih((l,c)=>{if(n.push(l),r+=l.length,c||r>=e){let u=new Uint8Array(r),d=0;for(let h of n)u.set(h,d),d+=h.length;a=u.slice(0,e)}}),i=1024,o=0;for(;a==null&&o<t.length;){let l=t.slice(o,o+i);s.push(l,!1),o+=i}if(a==null&&(s.push(new Uint8Array,!0),a==null))throw new Error("Failed to decompress partial gzip");return a}var $p=class{constructor({fileBytes:t,chunkBytes:e=65536}){this.fileBytes=t,this.chunkBytes=e,this.chunks=[],this.totalBytes=0;let n=new DecompressionStream("gzip"),r=new Blob([t]).stream().pipeThrough(n);this.reader=r.getReader()}async read(t){for(;this.totalBytes<t;){let{value:a,done:s}=await this.reader.read();if(s)break;this.chunks.push(a),this.totalBytes+=a.length}if(this.totalBytes<t)throw new Error(`Unexpected EOF: needed ${t}, got ${this.totalBytes}`);let e=new Uint8Array(this.totalBytes),n=0;for(let a of this.chunks)e.set(a,n),n+=a.length;let r=e.subarray(0,t);return this.chunks=[e.subarray(t)],this.totalBytes-=t,r}};function ea(t,e,n,r,a){let s=t.getContext(),i=t.properties.get(e)?.__webglTexture;if(!i)throw new Error("texture not found");let o=s.getParameter(s.UNPACK_FLIP_Y_WEBGL),l=s.getParameter(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL);t.state.activeTexture(s.TEXTURE0),t.state.bindTexture(s.TEXTURE_2D,i),s.bindBuffer(s.PIXEL_UNPACK_BUFFER,null),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texSubImage2D(s.TEXTURE_2D,0,0,0,n,r,s.RGBA_INTEGER,s.UNSIGNED_INT,a),t.state.unbindTexture(),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,o),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l)}var Ai=class bo{static __wrap(e){e=e>>>0;let n=Object.create(bo.prototype);return n.__wbg_ptr=e,Di.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,Di.unregister(this),e}free(){let e=this.__destroy_into_raw();z.__wbg_chunkdecoder_free(e,0)}finish(){let e=this.__destroy_into_raw(),n=z.chunkdecoder_finish(e);if(n[2])throw ge(n[1]);return ge(n[0])}push(e){let n=z.chunkdecoder_push(this.__wbg_ptr,e);if(n[1])throw ge(n[0])}};Symbol.dispose&&(Ai.prototype[Symbol.dispose]=Ai.prototype.free);var es=class _o{static __wrap(e){e=e>>>0;let n=Object.create(_o.prototype);return n.__wbg_ptr=e,$i.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,$i.unregister(this),e}free(){let e=this.__destroy_into_raw();z.__wbg_csplatarray_free(e,0)}bhatt_lod(e){z.csplatarray_bhatt_lod(this.__wbg_ptr,e)}has_lod(){return z.csplatarray_has_lod(this.__wbg_ptr)!==0}inject_rgba8(e){z.csplatarray_inject_rgba8(this.__wbg_ptr,e)}len(){return z.csplatarray_len(this.__wbg_ptr)>>>0}tiny_lod(e,n){z.csplatarray_tiny_lod(this.__wbg_ptr,e,n)}to_extsplats(){let e=z.csplatarray_to_extsplats(this.__wbg_ptr);if(e[2])throw ge(e[1]);return ge(e[0])}to_extsplats_lod(){let e=z.csplatarray_to_extsplats_lod(this.__wbg_ptr);if(e[2])throw ge(e[1]);return ge(e[0])}to_packedsplats(){let e=z.csplatarray_to_packedsplats(this.__wbg_ptr);if(e[2])throw ge(e[1]);return ge(e[0])}to_packedsplats_lod(){let e=z.csplatarray_to_packedsplats_lod(this.__wbg_ptr);if(e[2])throw ge(e[1]);return ge(e[0])}get maxShDegree(){return z.__wbg_get_csplatarray_maxShDegree(this.__wbg_ptr)>>>0}get numSplats(){return z.__wbg_get_csplatarray_numSplats(this.__wbg_ptr)>>>0}set maxShDegree(e){z.__wbg_set_csplatarray_maxShDegree(this.__wbg_ptr,e)}set numSplats(e){z.__wbg_set_csplatarray_numSplats(this.__wbg_ptr,e)}};Symbol.dispose&&(es.prototype[Symbol.dispose]=es.prototype.free);var ts=class ns{static __wrap(e){e=e>>>0;let n=Object.create(ns.prototype);return n.__wbg_ptr=e,Ii.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,Ii.unregister(this),e}free(){let e=this.__destroy_into_raw();z.__wbg_gsplatarray_free(e,0)}get maxShDegree(){return z.__wbg_get_gsplatarray_maxShDegree(this.__wbg_ptr)>>>0}get numSplats(){return z.__wbg_get_gsplatarray_numSplats(this.__wbg_ptr)>>>0}bhatt_lod(e){z.gsplatarray_bhatt_lod(this.__wbg_ptr,e)}concat(e){Hp(e,ns);let n=z.gsplatarray_concat(this.__wbg_ptr,e.__wbg_ptr);if(n[1])throw ge(n[0])}encode_to_spz(e,n,r){let a=this.__destroy_into_raw(),s=z.gsplatarray_encode_to_spz(a,e,n,cr(r)?4294967297:r>>>0);if(s[2])throw ge(s[1]);return ge(s[0])}has_lod(){return z.gsplatarray_has_lod(this.__wbg_ptr)!==0}inject_rgba8(e){z.gsplatarray_inject_rgba8(this.__wbg_ptr,e)}len(){return z.gsplatarray_len(this.__wbg_ptr)>>>0}tiny_lod(e,n){z.gsplatarray_tiny_lod(this.__wbg_ptr,e,n)}to_extsplats(){let e=z.gsplatarray_to_extsplats(this.__wbg_ptr);if(e[2])throw ge(e[1]);return ge(e[0])}to_extsplats_lod(){let e=z.gsplatarray_to_extsplats_lod(this.__wbg_ptr);if(e[2])throw ge(e[1]);return ge(e[0])}to_packedsplats(e){let n=z.gsplatarray_to_packedsplats(this.__wbg_ptr,e);if(n[2])throw ge(n[1]);return ge(n[0])}to_packedsplats_lod(e){let n=z.gsplatarray_to_packedsplats_lod(this.__wbg_ptr,e);if(n[2])throw ge(n[1]);return ge(n[0])}transform(e){let n=z.gsplatarray_transform(this.__wbg_ptr,e);if(n[1])throw ge(n[0])}set maxShDegree(e){z.__wbg_set_gsplatarray_maxShDegree(this.__wbg_ptr,e)}set numSplats(e){z.__wbg_set_gsplatarray_numSplats(this.__wbg_ptr,e)}};Symbol.dispose&&(ts.prototype[Symbol.dispose]=ts.prototype.free);function Ri(t){let e=z.decode_rad_header(t);if(e[2])throw ge(e[1]);return ge(e[0])}function Ip(){return z.get_raycast_buffer()}function Fp(){return z.get_raycast_buffer2()}function zp(t,e,n,r,a,s,i,o,l,c){return z.raycast_ext_buffers(t,e,n,r,a,s,i,o,l,c)}function Cp(t,e,n,r,a,s,i,o,l,c,u,d,h){return z.raycast_packed_buffer(t,e,n,r,a,s,i,o,l,c,u,d,h)}function Pp(){return{__proto__:null,"./spark_rs_bg.js":{__proto__:null,__wbg_Error_2e59b1b37a9a34c3:function(t,e){return Error(qr(t,e))},__wbg___wbindgen_boolean_get_a86c216575a75c30:function(t){let e=t,n=typeof e=="boolean"?e:void 0;return cr(n)?16777215:n?1:0},__wbg___wbindgen_debug_string_dd5d2d07ce9e6c57:function(t,e){let n=Va(rs(e),z.__wbindgen_malloc,z.__wbindgen_realloc),r=pr;Jt().setInt32(t+4,r,!0),Jt().setInt32(t+0,n,!0)},__wbg___wbindgen_in_4bd7a57e54337366:function(t,e){return t in e},__wbg___wbindgen_is_falsy_c6ddfae1bb56d5ef:function(t){return!t},__wbg___wbindgen_is_function_49868bde5eb1e745:function(t){return typeof t=="function"},__wbg___wbindgen_is_object_40c5a80572e8f9d3:function(t){let e=t;return typeof e=="object"&&e!==null},__wbg___wbindgen_is_undefined_c0cca72b82b86f4d:function(t){return t===void 0},__wbg___wbindgen_jsval_loose_eq_3a72ae764d46d944:function(t,e){return t==e},__wbg___wbindgen_number_get_7579aab02a8a620c:function(t,e){let n=e,r=typeof n=="number"?n:void 0;Jt().setFloat64(t+8,cr(r)?0:r,!0),Jt().setInt32(t+0,!cr(r),!0)},__wbg___wbindgen_string_get_914df97fcfa788f2:function(t,e){let n=e,r=typeof n=="string"?n:void 0;var a=cr(r)?0:Va(r,z.__wbindgen_malloc,z.__wbindgen_realloc),s=pr;Jt().setInt32(t+4,s,!0),Jt().setInt32(t+0,a,!0)},__wbg___wbindgen_throw_81fc77679af83bc6:function(t,e){throw new Error(qr(t,e))},__wbg_call_7f2987183bb62793:function(){return tr(function(t,e){return t.call(e)},arguments)},__wbg_csplatarray_new:function(t){return es.__wrap(t)},__wbg_done_547d467e97529006:function(t){return t.done},__wbg_error_a6fa202b58aa1cd3:function(t,e){let n,r;try{n=t,r=e,console.error(qr(t,e))}finally{z.__wbindgen_free(n,r,1)}},__wbg_get_4848e350b40afc16:function(t,e){return t[e>>>0]},__wbg_get_ed0642c4b9d31ddf:function(){return tr(function(t,e){return Reflect.get(t,e)},arguments)},__wbg_get_f96702c6245e4ef9:function(){return tr(function(t,e){return Reflect.get(t,e)},arguments)},__wbg_get_unchecked_7d7babe32e9e6a54:function(t,e){return t[e>>>0]},__wbg_get_with_ref_key_6412cf3094599694:function(t,e){return t[e]},__wbg_gsplatarray_new:function(t){return ts.__wrap(t)},__wbg_instanceof_ArrayBuffer_ff7c1337a5e3b33a:function(t){let e;try{e=t instanceof ArrayBuffer}catch{e=!1}return e},__wbg_instanceof_Uint8Array_4b8da683deb25d72:function(t){let e;try{e=t instanceof Uint8Array}catch{e=!1}return e},__wbg_isArray_db61795ad004c139:function(t){return Array.isArray(t)},__wbg_iterator_de403ef31815a3e6:function(){return Symbol.iterator},__wbg_length_0c32cb8543c8e4c8:function(t){return t.length},__wbg_length_1e701798fdcaa3b4:function(t){return t.length},__wbg_length_6e821edde497a532:function(t){return t.length},__wbg_length_a4ca9e78359b5f1f:function(t){return t.length},__wbg_length_fd4646b401926788:function(t){return t.length},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_4f9fafbb3909af72:function(){return new Object},__wbg_new_a560378ea1240b14:function(t){return new Uint8Array(t)},__wbg_new_f3c9df4f38f3f798:function(){return new Array},__wbg_new_from_slice_2580ff33d0d10520:function(t,e){return new Uint8Array(zi(t,e))},__wbg_new_with_length_26bffbe236bf73f9:function(t){return new Float32Array(t>>>0)},__wbg_new_with_length_41a22191b9bdfd66:function(t){return new Uint32Array(t>>>0)},__wbg_next_01132ed6134b8ef5:function(t){return t.next},__wbg_next_b3713ec761a9dbfd:function(){return tr(function(t){return t.next()},arguments)},__wbg_prototypesetcall_3e05eb9545565046:function(t,e,n){Uint8Array.prototype.set.call(zi(t,e),n)},__wbg_prototypesetcall_64c287a27cc24d27:function(t,e,n){Uint16Array.prototype.set.call(Up(t,e),n)},__wbg_prototypesetcall_e42275e601e14eeb:function(t,e,n){Uint32Array.prototype.set.call(Ba(t,e),n)},__wbg_push_6bdbc990be5ac37b:function(t,e){return t.push(e)},__wbg_set_448126769bf7c181:function(t,e,n){t.set(Ba(e,n))},__wbg_set_6be42768c690e380:function(t,e,n){t[e]=n},__wbg_set_6c60b2e8ad0e9383:function(t,e,n){t[e>>>0]=n},__wbg_set_81b4174352e6a095:function(t,e,n){t.set(e,n>>>0)},__wbg_set_8ee2d34facb8466e:function(){return tr(function(t,e,n){return Reflect.set(t,e,n)},arguments)},__wbg_set_a98c8da6557e63de:function(t,e,n){t.set(Fi(e,n))},__wbg_set_index_338a66e40fc45dee:function(t,e,n){t[e>>>0]=n>>>0},__wbg_stack_3b0d974bbf31e44f:function(t,e){let n=e.stack,r=Va(n,z.__wbindgen_malloc,z.__wbindgen_realloc),a=pr;Jt().setInt32(t+4,a,!0),Jt().setInt32(t+0,r,!0)},__wbg_subarray_0f98d3fb634508ad:function(t,e,n){return t.subarray(e>>>0,n>>>0)},__wbg_subarray_517cd0f1811ab872:function(t,e,n){return t.subarray(e>>>0,n>>>0)},__wbg_subarray_d51e89458b3fdbf6:function(t,e,n){return t.subarray(e>>>0,n>>>0)},__wbg_value_7f6052747ccf940f:function(t){return t.value},__wbindgen_cast_0000000000000001:function(t){return t},__wbindgen_cast_0000000000000002:function(t,e){return Fi(t,e)},__wbindgen_cast_0000000000000003:function(t,e){return Ba(t,e)},__wbindgen_cast_0000000000000004:function(t,e){return qr(t,e)},__wbindgen_cast_0000000000000005:function(t){return BigInt.asUintN(64,t)},__wbindgen_init_externref_table:function(){let t=z.__wbindgen_externrefs,e=t.grow(4);t.set(0,void 0),t.set(e+0,void 0),t.set(e+1,null),t.set(e+2,!0),t.set(e+3,!1)}}}}var Di=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(t=>z.__wbg_chunkdecoder_free(t>>>0,1)),$i=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(t=>z.__wbg_csplatarray_free(t>>>0,1)),Ii=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(t=>z.__wbg_gsplatarray_free(t>>>0,1));function Lp(t){let e=z.__externref_table_alloc();return z.__wbindgen_externrefs.set(e,t),e}function Hp(t,e){if(!(t instanceof e))throw new Error(`expected instance of ${e.name}`)}function rs(t){let e=typeof t;if(e=="number"||e=="boolean"||t==null)return`${t}`;if(e=="string")return`"${t}"`;if(e=="symbol"){let a=t.description;return a==null?"Symbol":`Symbol(${a})`}if(e=="function"){let a=t.name;return typeof a=="string"&&a.length>0?`Function(${a})`:"Function"}if(Array.isArray(t)){let a=t.length,s="[";a>0&&(s+=rs(t[0]));for(let i=1;i<a;i++)s+=", "+rs(t[i]);return s+="]",s}let n=/\[object ([^\]]+)\]/.exec(toString.call(t)),r;if(n&&n.length>1)r=n[1];else return toString.call(t);if(r=="Object")try{return"Object("+JSON.stringify(t)+")"}catch{return"Object"}return t instanceof Error?`${t.name}: ${t.message}
${t.stack}`:r}function Fi(t,e){return t=t>>>0,Bp().subarray(t/4,t/4+e)}function Up(t,e){return t=t>>>0,Vp().subarray(t/2,t/2+e)}function Ba(t,e){return t=t>>>0,qp().subarray(t/4,t/4+e)}function zi(t,e){return t=t>>>0,dr().subarray(t/1,t/1+e)}var mn=null;function Jt(){return(mn===null||mn.buffer.detached===!0||mn.buffer.detached===void 0&&mn.buffer!==z.memory.buffer)&&(mn=new DataView(z.memory.buffer)),mn}var sr=null;function Bp(){return(sr===null||sr.byteLength===0)&&(sr=new Float32Array(z.memory.buffer)),sr}function qr(t,e){return t=t>>>0,Op(t,e)}var ir=null;function Vp(){return(ir===null||ir.byteLength===0)&&(ir=new Uint16Array(z.memory.buffer)),ir}var or=null;function qp(){return(or===null||or.byteLength===0)&&(or=new Uint32Array(z.memory.buffer)),or}var lr=null;function dr(){return(lr===null||lr.byteLength===0)&&(lr=new Uint8Array(z.memory.buffer)),lr}function tr(t,e){try{return t.apply(this,e)}catch(n){let r=Lp(n);z.__wbindgen_exn_store(r)}}function cr(t){return t==null}function Va(t,e,n){if(n===void 0){let o=hr.encode(t),l=e(o.length,1)>>>0;return dr().subarray(l,l+o.length).set(o),pr=o.length,l}let r=t.length,a=e(r,1)>>>0,s=dr(),i=0;for(;i<r;i++){let o=t.charCodeAt(i);if(o>127)break;s[a+i]=o}if(i!==r){i!==0&&(t=t.slice(i)),a=n(a,r,r=i+t.length*3,1)>>>0;let o=dr().subarray(a+i,a+r),l=hr.encodeInto(t,o);i+=l.written,a=n(a,r,i,1)>>>0}return pr=i,a}function ge(t){let e=z.__wbindgen_externrefs.get(t);return z.__externref_table_dealloc(t),e}var Xr=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Xr.decode();var Np=2146435072,qa=0;function Op(t,e){return qa+=e,qa>=Np&&(Xr=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Xr.decode(),qa=e),Xr.decode(dr().subarray(t,t+e))}var hr=new TextEncoder;"encodeInto"in hr||(hr.encodeInto=function(t,e){let n=hr.encode(t);return e.set(n),{read:t.length,written:n.length}});var pr=0,z;function Gp(t,e){return z=t.exports,mn=null,sr=null,ir=null,or=null,lr=null,z.__wbindgen_start(),z}async function Wp(t,e){if(typeof Response=="function"&&t instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(t,e)}catch(a){if(t.ok&&n(t.type)&&t.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",a);else throw a}let r=await t.arrayBuffer();return await WebAssembly.instantiate(r,e)}else{let r=await WebAssembly.instantiate(t,e);return r instanceof WebAssembly.Instance?{instance:r,module:t}:r}function n(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}async function jp(t){if(z!==void 0)return z;t!==void 0&&(Object.getPrototypeOf(t)===Object.prototype?{module_or_path:t}=t:console.warn("using deprecated parameters for the initialization function; pass a single object instead"));let e=Pp();(typeof t=="string"||typeof Request=="function"&&t instanceof Request||typeof URL=="function"&&t instanceof URL)&&(t=fetch(t));let{instance:n,module:r}=await Wp(await t,e);return Gp(n,r)}var Na=new URL("./spark_rs_bg.wasm",import.meta.url);async function Qp(){if(Na.protocol==="file:"&&typeof process<"u"&&process.versions&&process.versions.node)return WebAssembly.compile(process.getBuiltinModule("fs").readFileSync(Na));let t=await fetch(Na);if(!t.ok)throw new Error("spark_rs_bg.wasm: "+t.status);return(t.headers.get("content-type")||"").startsWith("application/wasm")?WebAssembly.compileStreaming(t):WebAssembly.compile(await t.arrayBuffer())}var Xp=null;function To(){return Xp??=Qp()}var So=!1,Kp=null;function Yp(){return Kp??=jp({module_or_path:To()}).then(t=>{So=!0})}function Jp(){return So}var Eo=`(function() {
	//#region rust/spark-rs/pkg/spark_rs.js
	var ChunkDecoder = class ChunkDecoder {
		static __wrap(ptr) {
			ptr = ptr >>> 0;
			const obj = Object.create(ChunkDecoder.prototype);
			obj.__wbg_ptr = ptr;
			ChunkDecoderFinalization.register(obj, obj.__wbg_ptr, obj);
			return obj;
		}
		__destroy_into_raw() {
			const ptr = this.__wbg_ptr;
			this.__wbg_ptr = 0;
			ChunkDecoderFinalization.unregister(this);
			return ptr;
		}
		free() {
			const ptr = this.__destroy_into_raw();
			wasm.__wbg_chunkdecoder_free(ptr, 0);
		}
		/**
		* @returns {any}
		*/
		finish() {
			const ptr = this.__destroy_into_raw();
			const ret = wasm.chunkdecoder_finish(ptr);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @param {Uint8Array} bytes
		*/
		push(bytes) {
			const ret = wasm.chunkdecoder_push(this.__wbg_ptr, bytes);
			if (ret[1]) throw takeFromExternrefTable0(ret[0]);
		}
	};
	if (Symbol.dispose) ChunkDecoder.prototype[Symbol.dispose] = ChunkDecoder.prototype.free;
	var CsplatArray = class CsplatArray {
		static __wrap(ptr) {
			ptr = ptr >>> 0;
			const obj = Object.create(CsplatArray.prototype);
			obj.__wbg_ptr = ptr;
			CsplatArrayFinalization.register(obj, obj.__wbg_ptr, obj);
			return obj;
		}
		__destroy_into_raw() {
			const ptr = this.__wbg_ptr;
			this.__wbg_ptr = 0;
			CsplatArrayFinalization.unregister(this);
			return ptr;
		}
		free() {
			const ptr = this.__destroy_into_raw();
			wasm.__wbg_csplatarray_free(ptr, 0);
		}
		/**
		* @param {number} lod_base
		*/
		bhatt_lod(lod_base) {
			wasm.csplatarray_bhatt_lod(this.__wbg_ptr, lod_base);
		}
		/**
		* @returns {boolean}
		*/
		has_lod() {
			return wasm.csplatarray_has_lod(this.__wbg_ptr) !== 0;
		}
		/**
		* @param {Uint8Array} rgba
		*/
		inject_rgba8(rgba) {
			wasm.csplatarray_inject_rgba8(this.__wbg_ptr, rgba);
		}
		/**
		* @returns {number}
		*/
		len() {
			return wasm.csplatarray_len(this.__wbg_ptr) >>> 0;
		}
		/**
		* @param {number} lod_base
		* @param {boolean} merge_filter
		*/
		tiny_lod(lod_base, merge_filter) {
			wasm.csplatarray_tiny_lod(this.__wbg_ptr, lod_base, merge_filter);
		}
		/**
		* @returns {object}
		*/
		to_extsplats() {
			const ret = wasm.csplatarray_to_extsplats(this.__wbg_ptr);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @returns {object}
		*/
		to_extsplats_lod() {
			const ret = wasm.csplatarray_to_extsplats_lod(this.__wbg_ptr);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @returns {object}
		*/
		to_packedsplats() {
			const ret = wasm.csplatarray_to_packedsplats(this.__wbg_ptr);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @returns {object}
		*/
		to_packedsplats_lod() {
			const ret = wasm.csplatarray_to_packedsplats_lod(this.__wbg_ptr);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @returns {number}
		*/
		get maxShDegree() {
			return wasm.__wbg_get_csplatarray_maxShDegree(this.__wbg_ptr) >>> 0;
		}
		/**
		* @returns {number}
		*/
		get numSplats() {
			return wasm.__wbg_get_csplatarray_numSplats(this.__wbg_ptr) >>> 0;
		}
		/**
		* @param {number} arg0
		*/
		set maxShDegree(arg0) {
			wasm.__wbg_set_csplatarray_maxShDegree(this.__wbg_ptr, arg0);
		}
		/**
		* @param {number} arg0
		*/
		set numSplats(arg0) {
			wasm.__wbg_set_csplatarray_numSplats(this.__wbg_ptr, arg0);
		}
	};
	if (Symbol.dispose) CsplatArray.prototype[Symbol.dispose] = CsplatArray.prototype.free;
	var GsplatArray = class GsplatArray {
		static __wrap(ptr) {
			ptr = ptr >>> 0;
			const obj = Object.create(GsplatArray.prototype);
			obj.__wbg_ptr = ptr;
			GsplatArrayFinalization.register(obj, obj.__wbg_ptr, obj);
			return obj;
		}
		__destroy_into_raw() {
			const ptr = this.__wbg_ptr;
			this.__wbg_ptr = 0;
			GsplatArrayFinalization.unregister(this);
			return ptr;
		}
		free() {
			const ptr = this.__destroy_into_raw();
			wasm.__wbg_gsplatarray_free(ptr, 0);
		}
		/**
		* @returns {number}
		*/
		get maxShDegree() {
			return wasm.__wbg_get_gsplatarray_maxShDegree(this.__wbg_ptr) >>> 0;
		}
		/**
		* @returns {number}
		*/
		get numSplats() {
			return wasm.__wbg_get_gsplatarray_numSplats(this.__wbg_ptr) >>> 0;
		}
		/**
		* @param {number} lod_base
		*/
		bhatt_lod(lod_base) {
			wasm.gsplatarray_bhatt_lod(this.__wbg_ptr, lod_base);
		}
		/**
		* @param {GsplatArray} other
		*/
		concat(other) {
			_assertClass(other, GsplatArray);
			const ret = wasm.gsplatarray_concat(this.__wbg_ptr, other.__wbg_ptr);
			if (ret[1]) throw takeFromExternrefTable0(ret[0]);
		}
		/**
		* @param {number} max_sh
		* @param {number} fractional_bits
		* @param {number | null} [version]
		* @returns {Uint8Array}
		*/
		encode_to_spz(max_sh, fractional_bits, version) {
			const ptr = this.__destroy_into_raw();
			const ret = wasm.gsplatarray_encode_to_spz(ptr, max_sh, fractional_bits, isLikeNone(version) ? 4294967297 : version >>> 0);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @returns {boolean}
		*/
		has_lod() {
			return wasm.gsplatarray_has_lod(this.__wbg_ptr) !== 0;
		}
		/**
		* @param {Uint8Array} rgba
		*/
		inject_rgba8(rgba) {
			wasm.gsplatarray_inject_rgba8(this.__wbg_ptr, rgba);
		}
		/**
		* @returns {number}
		*/
		len() {
			return wasm.gsplatarray_len(this.__wbg_ptr) >>> 0;
		}
		/**
		* @param {number} lod_base
		* @param {boolean} merge_filter
		*/
		tiny_lod(lod_base, merge_filter) {
			wasm.gsplatarray_tiny_lod(this.__wbg_ptr, lod_base, merge_filter);
		}
		/**
		* @returns {object}
		*/
		to_extsplats() {
			const ret = wasm.gsplatarray_to_extsplats(this.__wbg_ptr);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @returns {object}
		*/
		to_extsplats_lod() {
			const ret = wasm.gsplatarray_to_extsplats_lod(this.__wbg_ptr);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @param {any} encoding
		* @returns {object}
		*/
		to_packedsplats(encoding) {
			const ret = wasm.gsplatarray_to_packedsplats(this.__wbg_ptr, encoding);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @param {any} encoding
		* @returns {object}
		*/
		to_packedsplats_lod(encoding) {
			const ret = wasm.gsplatarray_to_packedsplats_lod(this.__wbg_ptr, encoding);
			if (ret[2]) throw takeFromExternrefTable0(ret[1]);
			return takeFromExternrefTable0(ret[0]);
		}
		/**
		* @param {any} transform
		*/
		transform(transform) {
			const ret = wasm.gsplatarray_transform(this.__wbg_ptr, transform);
			if (ret[1]) throw takeFromExternrefTable0(ret[0]);
		}
		/**
		* @param {number} arg0
		*/
		set maxShDegree(arg0) {
			wasm.__wbg_set_gsplatarray_maxShDegree(this.__wbg_ptr, arg0);
		}
		/**
		* @param {number} arg0
		*/
		set numSplats(arg0) {
			wasm.__wbg_set_gsplatarray_numSplats(this.__wbg_ptr, arg0);
		}
	};
	if (Symbol.dispose) GsplatArray.prototype[Symbol.dispose] = GsplatArray.prototype.free;
	/**
	* @param {number} num_splats
	* @param {Uint32Array} ext1
	* @param {Uint32Array} ext2
	* @param {object | null | undefined} extra
	* @param {number} lod_base
	* @param {Uint8Array | null} [rgba]
	* @returns {object}
	*/
	function bhatt_lod_extsplats(num_splats, ext1, ext2, extra, lod_base, rgba) {
		const ret = wasm.bhatt_lod_extsplats(num_splats, ext1, ext2, isLikeNone(extra) ? 0 : addToExternrefTable0(extra), lod_base, isLikeNone(rgba) ? 0 : addToExternrefTable0(rgba));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} num_splats
	* @param {Uint32Array} packed
	* @param {object | null | undefined} extra
	* @param {number} lod_base
	* @param {Uint8Array | null | undefined} rgba
	* @param {any} encoding
	* @returns {object}
	*/
	function bhatt_lod_packedsplats(num_splats, packed, extra, lod_base, rgba, encoding) {
		const ret = wasm.bhatt_lod_packedsplats(num_splats, packed, isLikeNone(extra) ? 0 : addToExternrefTable0(extra), lod_base, isLikeNone(rgba) ? 0 : addToExternrefTable0(rgba), encoding);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {string | null | undefined} file_type
	* @param {string | null | undefined} path_name
	* @param {any} encoding
	* @returns {ChunkDecoder}
	*/
	function decode_to_csplatarray(file_type, path_name, encoding) {
		var ptr0 = isLikeNone(file_type) ? 0 : passStringToWasm0(file_type, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(path_name) ? 0 : passStringToWasm0(path_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.decode_to_csplatarray(ptr0, len0, ptr1, len1, encoding);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return ChunkDecoder.__wrap(ret[0]);
	}
	/**
	* @param {string | null} [file_type]
	* @param {string | null} [path_name]
	* @param {Uint32Array | null} [sh1_codes]
	* @param {Uint32Array | null} [sh2_codes]
	* @param {Array<any> | null} [sh3_codes]
	* @returns {ChunkDecoder}
	*/
	function decode_to_extsplats(file_type, path_name, sh1_codes, sh2_codes, sh3_codes) {
		var ptr0 = isLikeNone(file_type) ? 0 : passStringToWasm0(file_type, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(path_name) ? 0 : passStringToWasm0(path_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.decode_to_extsplats(ptr0, len0, ptr1, len1, isLikeNone(sh1_codes) ? 0 : addToExternrefTable0(sh1_codes), isLikeNone(sh2_codes) ? 0 : addToExternrefTable0(sh2_codes), isLikeNone(sh3_codes) ? 0 : addToExternrefTable0(sh3_codes));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return ChunkDecoder.__wrap(ret[0]);
	}
	/**
	* @param {string | null} [file_type]
	* @param {string | null} [path_name]
	* @returns {ChunkDecoder}
	*/
	function decode_to_gsplatarray(file_type, path_name) {
		var ptr0 = isLikeNone(file_type) ? 0 : passStringToWasm0(file_type, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(path_name) ? 0 : passStringToWasm0(path_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.decode_to_gsplatarray(ptr0, len0, ptr1, len1);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return ChunkDecoder.__wrap(ret[0]);
	}
	/**
	* @param {string | null | undefined} file_type
	* @param {string | null | undefined} path_name
	* @param {any} encoding
	* @param {Uint32Array | null} [sh1_codes]
	* @param {Uint32Array | null} [sh2_codes]
	* @param {Uint32Array | null} [sh3_codes]
	* @returns {ChunkDecoder}
	*/
	function decode_to_packedsplats(file_type, path_name, encoding, sh1_codes, sh2_codes, sh3_codes) {
		var ptr0 = isLikeNone(file_type) ? 0 : passStringToWasm0(file_type, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(path_name) ? 0 : passStringToWasm0(path_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.decode_to_packedsplats(ptr0, len0, ptr1, len1, encoding, isLikeNone(sh1_codes) ? 0 : addToExternrefTable0(sh1_codes), isLikeNone(sh2_codes) ? 0 : addToExternrefTable0(sh2_codes), isLikeNone(sh3_codes) ? 0 : addToExternrefTable0(sh3_codes));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return ChunkDecoder.__wrap(ret[0]);
	}
	/**
	* @param {number} lod_id
	*/
	function dispose_lod_tree(lod_id) {
		wasm.dispose_lod_tree(lod_id);
	}
	/**
	* @param {number} max_splats
	* @param {number} pixel_scale_limit
	* @param {number | null | undefined} _last_pixel_limit
	* @param {Uint32Array} lod_ids
	* @param {Uint32Array} root_pages
	* @param {Float32Array} view_to_objects
	* @param {Float32Array} lod_scales
	* @param {Float32Array} behind_foveates
	* @param {Float32Array} cone_foveates
	* @param {Float32Array} cone_fov0s
	* @param {Float32Array} cone_fovs
	* @returns {object}
	*/
	function dynamic_traverse_lod_trees(max_splats, pixel_scale_limit, _last_pixel_limit, lod_ids, root_pages, view_to_objects, lod_scales, behind_foveates, cone_foveates, cone_fov0s, cone_fovs) {
		const ptr0 = passArray32ToWasm0(lod_ids, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		const ptr1 = passArray32ToWasm0(root_pages, wasm.__wbindgen_malloc);
		const len1 = WASM_VECTOR_LEN;
		const ptr2 = passArrayF32ToWasm0(view_to_objects, wasm.__wbindgen_malloc);
		const len2 = WASM_VECTOR_LEN;
		const ptr3 = passArrayF32ToWasm0(lod_scales, wasm.__wbindgen_malloc);
		const len3 = WASM_VECTOR_LEN;
		const ptr4 = passArrayF32ToWasm0(behind_foveates, wasm.__wbindgen_malloc);
		const len4 = WASM_VECTOR_LEN;
		const ptr5 = passArrayF32ToWasm0(cone_foveates, wasm.__wbindgen_malloc);
		const len5 = WASM_VECTOR_LEN;
		const ptr6 = passArrayF32ToWasm0(cone_fov0s, wasm.__wbindgen_malloc);
		const len6 = WASM_VECTOR_LEN;
		const ptr7 = passArrayF32ToWasm0(cone_fovs, wasm.__wbindgen_malloc);
		const len7 = WASM_VECTOR_LEN;
		const ret = wasm.dynamic_traverse_lod_trees(max_splats, pixel_scale_limit, isLikeNone(_last_pixel_limit) ? 4294967297 : Math.fround(_last_pixel_limit), ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, ptr6, len6, ptr7, len7);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} lod_id
	* @param {number} level
	* @returns {object}
	*/
	function get_lod_tree_level(lod_id, level) {
		const ret = wasm.get_lod_tree_level(lod_id, level);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} num_splats
	* @param {Uint32Array} lod_tree
	* @returns {object}
	*/
	function init_lod_tree(num_splats, lod_tree) {
		const ret = wasm.init_lod_tree(num_splats, lod_tree);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} capacity
	* @returns {object}
	*/
	function new_lod_tree(capacity) {
		const ret = wasm.new_lod_tree(capacity);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} orig_lod_id
	* @returns {object}
	*/
	function new_shared_lod_tree(orig_lod_id) {
		const ret = wasm.new_shared_lod_tree(orig_lod_id);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} num_splats
	* @param {Uint32Array} readback
	* @param {Uint32Array} ordering
	* @returns {number}
	*/
	function sort32_splats(num_splats, readback, ordering) {
		return wasm.sort32_splats(num_splats, readback, ordering) >>> 0;
	}
	/**
	* @param {number} num_splats
	* @param {Uint16Array} readback
	* @param {Uint32Array} ordering
	* @returns {number}
	*/
	function sort_splats(num_splats, readback, ordering) {
		return wasm.sort_splats(num_splats, readback, ordering) >>> 0;
	}
	/**
	* @param {number} num_splats
	* @param {Uint32Array} ext1
	* @param {Uint32Array} ext2
	* @param {object | null | undefined} extra
	* @param {number} lod_base
	* @param {boolean} merge_filter
	* @param {Uint8Array | null} [rgba]
	* @returns {object}
	*/
	function tiny_lod_extsplats(num_splats, ext1, ext2, extra, lod_base, merge_filter, rgba) {
		const ret = wasm.tiny_lod_extsplats(num_splats, ext1, ext2, isLikeNone(extra) ? 0 : addToExternrefTable0(extra), lod_base, merge_filter, isLikeNone(rgba) ? 0 : addToExternrefTable0(rgba));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} num_splats
	* @param {Uint32Array} packed
	* @param {object | null | undefined} extra
	* @param {number} lod_base
	* @param {boolean} merge_filter
	* @param {Uint8Array | null | undefined} rgba
	* @param {any} encoding
	* @returns {object}
	*/
	function tiny_lod_packedsplats(num_splats, packed, extra, lod_base, merge_filter, rgba, encoding) {
		const ret = wasm.tiny_lod_packedsplats(num_splats, packed, isLikeNone(extra) ? 0 : addToExternrefTable0(extra), lod_base, merge_filter, isLikeNone(rgba) ? 0 : addToExternrefTable0(rgba), encoding);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {number} max_splats
	* @param {number} pixel_scale_limit
	* @param {number | null | undefined} _last_pixel_limit
	* @param {Uint32Array} lod_ids
	* @param {Uint32Array} root_pages
	* @param {Float32Array} view_to_objects
	* @param {Float32Array} lod_scales
	* @param {Float32Array} behind_foveates
	* @param {Float32Array} cone_foveates
	* @param {Float32Array} cone_fov0s
	* @param {Float32Array} cone_fovs
	* @returns {object}
	*/
	function traverse_lod_trees(max_splats, pixel_scale_limit, _last_pixel_limit, lod_ids, root_pages, view_to_objects, lod_scales, behind_foveates, cone_foveates, cone_fov0s, cone_fovs) {
		const ptr0 = passArray32ToWasm0(lod_ids, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		const ptr1 = passArray32ToWasm0(root_pages, wasm.__wbindgen_malloc);
		const len1 = WASM_VECTOR_LEN;
		const ptr2 = passArrayF32ToWasm0(view_to_objects, wasm.__wbindgen_malloc);
		const len2 = WASM_VECTOR_LEN;
		const ptr3 = passArrayF32ToWasm0(lod_scales, wasm.__wbindgen_malloc);
		const len3 = WASM_VECTOR_LEN;
		const ptr4 = passArrayF32ToWasm0(behind_foveates, wasm.__wbindgen_malloc);
		const len4 = WASM_VECTOR_LEN;
		const ptr5 = passArrayF32ToWasm0(cone_foveates, wasm.__wbindgen_malloc);
		const len5 = WASM_VECTOR_LEN;
		const ptr6 = passArrayF32ToWasm0(cone_fov0s, wasm.__wbindgen_malloc);
		const len6 = WASM_VECTOR_LEN;
		const ptr7 = passArrayF32ToWasm0(cone_fovs, wasm.__wbindgen_malloc);
		const len7 = WASM_VECTOR_LEN;
		const ret = wasm.traverse_lod_trees(max_splats, pixel_scale_limit, isLikeNone(_last_pixel_limit) ? 4294967297 : Math.fround(_last_pixel_limit), ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, ptr6, len6, ptr7, len7);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {Uint32Array} lod_ids
	* @param {Uint32Array} page_bases
	* @param {Uint32Array} chunk_bases
	* @param {Uint32Array} counts
	* @param {Array<any>} lod_trees
	* @returns {object}
	*/
	function update_lod_trees(lod_ids, page_bases, chunk_bases, counts, lod_trees) {
		const ptr0 = passArray32ToWasm0(lod_ids, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		const ptr1 = passArray32ToWasm0(page_bases, wasm.__wbindgen_malloc);
		const len1 = WASM_VECTOR_LEN;
		const ptr2 = passArray32ToWasm0(chunk_bases, wasm.__wbindgen_malloc);
		const len2 = WASM_VECTOR_LEN;
		const ptr3 = passArray32ToWasm0(counts, wasm.__wbindgen_malloc);
		const len3 = WASM_VECTOR_LEN;
		const ret = wasm.update_lod_trees(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, lod_trees);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	function __wbg_get_imports() {
		return {
			__proto__: null,
			"./spark_rs_bg.js": {
				__proto__: null,
				__wbg_Error_2e59b1b37a9a34c3: function(arg0, arg1) {
					return Error(getStringFromWasm0(arg0, arg1));
				},
				__wbg___wbindgen_boolean_get_a86c216575a75c30: function(arg0) {
					const v = arg0;
					const ret = typeof v === "boolean" ? v : void 0;
					return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
				},
				__wbg___wbindgen_debug_string_dd5d2d07ce9e6c57: function(arg0, arg1) {
					const ptr1 = passStringToWasm0(debugString(arg1), wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
					const len1 = WASM_VECTOR_LEN;
					getDataViewMemory0().setInt32(arg0 + 4, len1, true);
					getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
				},
				__wbg___wbindgen_in_4bd7a57e54337366: function(arg0, arg1) {
					return arg0 in arg1;
				},
				__wbg___wbindgen_is_falsy_c6ddfae1bb56d5ef: function(arg0) {
					return !arg0;
				},
				__wbg___wbindgen_is_function_49868bde5eb1e745: function(arg0) {
					return typeof arg0 === "function";
				},
				__wbg___wbindgen_is_object_40c5a80572e8f9d3: function(arg0) {
					const val = arg0;
					return typeof val === "object" && val !== null;
				},
				__wbg___wbindgen_is_undefined_c0cca72b82b86f4d: function(arg0) {
					return arg0 === void 0;
				},
				__wbg___wbindgen_jsval_loose_eq_3a72ae764d46d944: function(arg0, arg1) {
					return arg0 == arg1;
				},
				__wbg___wbindgen_number_get_7579aab02a8a620c: function(arg0, arg1) {
					const obj = arg1;
					const ret = typeof obj === "number" ? obj : void 0;
					getDataViewMemory0().setFloat64(arg0 + 8, isLikeNone(ret) ? 0 : ret, true);
					getDataViewMemory0().setInt32(arg0 + 0, !isLikeNone(ret), true);
				},
				__wbg___wbindgen_string_get_914df97fcfa788f2: function(arg0, arg1) {
					const obj = arg1;
					const ret = typeof obj === "string" ? obj : void 0;
					var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
					var len1 = WASM_VECTOR_LEN;
					getDataViewMemory0().setInt32(arg0 + 4, len1, true);
					getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
				},
				__wbg___wbindgen_throw_81fc77679af83bc6: function(arg0, arg1) {
					throw new Error(getStringFromWasm0(arg0, arg1));
				},
				__wbg_call_7f2987183bb62793: function() {
					return handleError(function(arg0, arg1) {
						return arg0.call(arg1);
					}, arguments);
				},
				__wbg_csplatarray_new: function(arg0) {
					return CsplatArray.__wrap(arg0);
				},
				__wbg_done_547d467e97529006: function(arg0) {
					return arg0.done;
				},
				__wbg_error_a6fa202b58aa1cd3: function(arg0, arg1) {
					let deferred0_0;
					let deferred0_1;
					try {
						deferred0_0 = arg0;
						deferred0_1 = arg1;
						console.error(getStringFromWasm0(arg0, arg1));
					} finally {
						wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
					}
				},
				__wbg_get_4848e350b40afc16: function(arg0, arg1) {
					return arg0[arg1 >>> 0];
				},
				__wbg_get_ed0642c4b9d31ddf: function() {
					return handleError(function(arg0, arg1) {
						return Reflect.get(arg0, arg1);
					}, arguments);
				},
				__wbg_get_f96702c6245e4ef9: function() {
					return handleError(function(arg0, arg1) {
						return Reflect.get(arg0, arg1);
					}, arguments);
				},
				__wbg_get_unchecked_7d7babe32e9e6a54: function(arg0, arg1) {
					return arg0[arg1 >>> 0];
				},
				__wbg_get_with_ref_key_6412cf3094599694: function(arg0, arg1) {
					return arg0[arg1];
				},
				__wbg_gsplatarray_new: function(arg0) {
					return GsplatArray.__wrap(arg0);
				},
				__wbg_instanceof_ArrayBuffer_ff7c1337a5e3b33a: function(arg0) {
					let result;
					try {
						result = arg0 instanceof ArrayBuffer;
					} catch (_) {
						result = false;
					}
					return result;
				},
				__wbg_instanceof_Uint8Array_4b8da683deb25d72: function(arg0) {
					let result;
					try {
						result = arg0 instanceof Uint8Array;
					} catch (_) {
						result = false;
					}
					return result;
				},
				__wbg_isArray_db61795ad004c139: function(arg0) {
					return Array.isArray(arg0);
				},
				__wbg_iterator_de403ef31815a3e6: function() {
					return Symbol.iterator;
				},
				__wbg_length_0c32cb8543c8e4c8: function(arg0) {
					return arg0.length;
				},
				__wbg_length_1e701798fdcaa3b4: function(arg0) {
					return arg0.length;
				},
				__wbg_length_6e821edde497a532: function(arg0) {
					return arg0.length;
				},
				__wbg_length_a4ca9e78359b5f1f: function(arg0) {
					return arg0.length;
				},
				__wbg_length_fd4646b401926788: function(arg0) {
					return arg0.length;
				},
				__wbg_new_227d7c05414eb861: function() {
					return /* @__PURE__ */ new Error();
				},
				__wbg_new_4f9fafbb3909af72: function() {
					return /* @__PURE__ */ new Object();
				},
				__wbg_new_a560378ea1240b14: function(arg0) {
					return new Uint8Array(arg0);
				},
				__wbg_new_f3c9df4f38f3f798: function() {
					return new Array();
				},
				__wbg_new_from_slice_2580ff33d0d10520: function(arg0, arg1) {
					return new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
				},
				__wbg_new_with_length_26bffbe236bf73f9: function(arg0) {
					return new Float32Array(arg0 >>> 0);
				},
				__wbg_new_with_length_41a22191b9bdfd66: function(arg0) {
					return new Uint32Array(arg0 >>> 0);
				},
				__wbg_next_01132ed6134b8ef5: function(arg0) {
					return arg0.next;
				},
				__wbg_next_b3713ec761a9dbfd: function() {
					return handleError(function(arg0) {
						return arg0.next();
					}, arguments);
				},
				__wbg_prototypesetcall_3e05eb9545565046: function(arg0, arg1, arg2) {
					Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
				},
				__wbg_prototypesetcall_64c287a27cc24d27: function(arg0, arg1, arg2) {
					Uint16Array.prototype.set.call(getArrayU16FromWasm0(arg0, arg1), arg2);
				},
				__wbg_prototypesetcall_e42275e601e14eeb: function(arg0, arg1, arg2) {
					Uint32Array.prototype.set.call(getArrayU32FromWasm0(arg0, arg1), arg2);
				},
				__wbg_push_6bdbc990be5ac37b: function(arg0, arg1) {
					return arg0.push(arg1);
				},
				__wbg_set_448126769bf7c181: function(arg0, arg1, arg2) {
					arg0.set(getArrayU32FromWasm0(arg1, arg2));
				},
				__wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
					arg0[arg1] = arg2;
				},
				__wbg_set_6c60b2e8ad0e9383: function(arg0, arg1, arg2) {
					arg0[arg1 >>> 0] = arg2;
				},
				__wbg_set_81b4174352e6a095: function(arg0, arg1, arg2) {
					arg0.set(arg1, arg2 >>> 0);
				},
				__wbg_set_8ee2d34facb8466e: function() {
					return handleError(function(arg0, arg1, arg2) {
						return Reflect.set(arg0, arg1, arg2);
					}, arguments);
				},
				__wbg_set_a98c8da6557e63de: function(arg0, arg1, arg2) {
					arg0.set(getArrayF32FromWasm0(arg1, arg2));
				},
				__wbg_set_index_338a66e40fc45dee: function(arg0, arg1, arg2) {
					arg0[arg1 >>> 0] = arg2 >>> 0;
				},
				__wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
					const ret = arg1.stack;
					const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
					const len1 = WASM_VECTOR_LEN;
					getDataViewMemory0().setInt32(arg0 + 4, len1, true);
					getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
				},
				__wbg_subarray_0f98d3fb634508ad: function(arg0, arg1, arg2) {
					return arg0.subarray(arg1 >>> 0, arg2 >>> 0);
				},
				__wbg_subarray_517cd0f1811ab872: function(arg0, arg1, arg2) {
					return arg0.subarray(arg1 >>> 0, arg2 >>> 0);
				},
				__wbg_subarray_d51e89458b3fdbf6: function(arg0, arg1, arg2) {
					return arg0.subarray(arg1 >>> 0, arg2 >>> 0);
				},
				__wbg_value_7f6052747ccf940f: function(arg0) {
					return arg0.value;
				},
				__wbindgen_cast_0000000000000001: function(arg0) {
					return arg0;
				},
				__wbindgen_cast_0000000000000002: function(arg0, arg1) {
					return getArrayF32FromWasm0(arg0, arg1);
				},
				__wbindgen_cast_0000000000000003: function(arg0, arg1) {
					return getArrayU32FromWasm0(arg0, arg1);
				},
				__wbindgen_cast_0000000000000004: function(arg0, arg1) {
					return getStringFromWasm0(arg0, arg1);
				},
				__wbindgen_cast_0000000000000005: function(arg0) {
					return BigInt.asUintN(64, arg0);
				},
				__wbindgen_init_externref_table: function() {
					const table = wasm.__wbindgen_externrefs;
					const offset = table.grow(4);
					table.set(0, void 0);
					table.set(offset + 0, void 0);
					table.set(offset + 1, null);
					table.set(offset + 2, true);
					table.set(offset + 3, false);
				}
			}
		};
	}
	const ChunkDecoderFinalization = typeof FinalizationRegistry === "undefined" ? {
		register: () => {},
		unregister: () => {}
	} : new FinalizationRegistry((ptr) => wasm.__wbg_chunkdecoder_free(ptr >>> 0, 1));
	const CsplatArrayFinalization = typeof FinalizationRegistry === "undefined" ? {
		register: () => {},
		unregister: () => {}
	} : new FinalizationRegistry((ptr) => wasm.__wbg_csplatarray_free(ptr >>> 0, 1));
	const GsplatArrayFinalization = typeof FinalizationRegistry === "undefined" ? {
		register: () => {},
		unregister: () => {}
	} : new FinalizationRegistry((ptr) => wasm.__wbg_gsplatarray_free(ptr >>> 0, 1));
	function addToExternrefTable0(obj) {
		const idx = wasm.__externref_table_alloc();
		wasm.__wbindgen_externrefs.set(idx, obj);
		return idx;
	}
	function _assertClass(instance, klass) {
		if (!(instance instanceof klass)) throw new Error(\`expected instance of \${klass.name}\`);
	}
	function debugString(val) {
		const type = typeof val;
		if (type == "number" || type == "boolean" || val == null) return \`\${val}\`;
		if (type == "string") return \`"\${val}"\`;
		if (type == "symbol") {
			const description = val.description;
			if (description == null) return "Symbol";
			else return \`Symbol(\${description})\`;
		}
		if (type == "function") {
			const name = val.name;
			if (typeof name == "string" && name.length > 0) return \`Function(\${name})\`;
			else return "Function";
		}
		if (Array.isArray(val)) {
			const length = val.length;
			let debug = "[";
			if (length > 0) debug += debugString(val[0]);
			for (let i = 1; i < length; i++) debug += ", " + debugString(val[i]);
			debug += "]";
			return debug;
		}
		const builtInMatches = /\\[object ([^\\]]+)\\]/.exec(toString.call(val));
		let className;
		if (builtInMatches && builtInMatches.length > 1) className = builtInMatches[1];
		else return toString.call(val);
		if (className == "Object") try {
			return "Object(" + JSON.stringify(val) + ")";
		} catch (_) {
			return "Object";
		}
		if (val instanceof Error) return \`\${val.name}: \${val.message}\\n\${val.stack}\`;
		return className;
	}
	function getArrayF32FromWasm0(ptr, len) {
		ptr = ptr >>> 0;
		return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
	}
	function getArrayU16FromWasm0(ptr, len) {
		ptr = ptr >>> 0;
		return getUint16ArrayMemory0().subarray(ptr / 2, ptr / 2 + len);
	}
	function getArrayU32FromWasm0(ptr, len) {
		ptr = ptr >>> 0;
		return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
	}
	function getArrayU8FromWasm0(ptr, len) {
		ptr = ptr >>> 0;
		return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
	}
	let cachedDataViewMemory0 = null;
	function getDataViewMemory0() {
		if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
		return cachedDataViewMemory0;
	}
	let cachedFloat32ArrayMemory0 = null;
	function getFloat32ArrayMemory0() {
		if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
		return cachedFloat32ArrayMemory0;
	}
	function getStringFromWasm0(ptr, len) {
		ptr = ptr >>> 0;
		return decodeText(ptr, len);
	}
	let cachedUint16ArrayMemory0 = null;
	function getUint16ArrayMemory0() {
		if (cachedUint16ArrayMemory0 === null || cachedUint16ArrayMemory0.byteLength === 0) cachedUint16ArrayMemory0 = new Uint16Array(wasm.memory.buffer);
		return cachedUint16ArrayMemory0;
	}
	let cachedUint32ArrayMemory0 = null;
	function getUint32ArrayMemory0() {
		if (cachedUint32ArrayMemory0 === null || cachedUint32ArrayMemory0.byteLength === 0) cachedUint32ArrayMemory0 = new Uint32Array(wasm.memory.buffer);
		return cachedUint32ArrayMemory0;
	}
	let cachedUint8ArrayMemory0 = null;
	function getUint8ArrayMemory0() {
		if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
		return cachedUint8ArrayMemory0;
	}
	function handleError(f, args) {
		try {
			return f.apply(this, args);
		} catch (e) {
			const idx = addToExternrefTable0(e);
			wasm.__wbindgen_exn_store(idx);
		}
	}
	function isLikeNone(x) {
		return x === void 0 || x === null;
	}
	function passArray32ToWasm0(arg, malloc) {
		const ptr = malloc(arg.length * 4, 4) >>> 0;
		getUint32ArrayMemory0().set(arg, ptr / 4);
		WASM_VECTOR_LEN = arg.length;
		return ptr;
	}
	function passArrayF32ToWasm0(arg, malloc) {
		const ptr = malloc(arg.length * 4, 4) >>> 0;
		getFloat32ArrayMemory0().set(arg, ptr / 4);
		WASM_VECTOR_LEN = arg.length;
		return ptr;
	}
	function passStringToWasm0(arg, malloc, realloc) {
		if (realloc === void 0) {
			const buf = cachedTextEncoder.encode(arg);
			const ptr = malloc(buf.length, 1) >>> 0;
			getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
			WASM_VECTOR_LEN = buf.length;
			return ptr;
		}
		let len = arg.length;
		let ptr = malloc(len, 1) >>> 0;
		const mem = getUint8ArrayMemory0();
		let offset = 0;
		for (; offset < len; offset++) {
			const code = arg.charCodeAt(offset);
			if (code > 127) break;
			mem[ptr + offset] = code;
		}
		if (offset !== len) {
			if (offset !== 0) arg = arg.slice(offset);
			ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
			const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
			const ret = cachedTextEncoder.encodeInto(arg, view);
			offset += ret.written;
			ptr = realloc(ptr, len, offset, 1) >>> 0;
		}
		WASM_VECTOR_LEN = offset;
		return ptr;
	}
	function takeFromExternrefTable0(idx) {
		const value = wasm.__wbindgen_externrefs.get(idx);
		wasm.__externref_table_dealloc(idx);
		return value;
	}
	let cachedTextDecoder = new TextDecoder("utf-8", {
		ignoreBOM: true,
		fatal: true
	});
	cachedTextDecoder.decode();
	const MAX_SAFARI_DECODE_BYTES = 2146435072;
	let numBytesDecoded = 0;
	function decodeText(ptr, len) {
		numBytesDecoded += len;
		if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
			cachedTextDecoder = new TextDecoder("utf-8", {
				ignoreBOM: true,
				fatal: true
			});
			cachedTextDecoder.decode();
			numBytesDecoded = len;
		}
		return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
	}
	const cachedTextEncoder = new TextEncoder();
	if (!("encodeInto" in cachedTextEncoder)) cachedTextEncoder.encodeInto = function(arg, view) {
		const buf = cachedTextEncoder.encode(arg);
		view.set(buf);
		return {
			read: arg.length,
			written: buf.length
		};
	};
	let WASM_VECTOR_LEN = 0;
	let wasm;
	function __wbg_finalize_init(instance, module) {
		wasm = instance.exports;
		cachedDataViewMemory0 = null;
		cachedFloat32ArrayMemory0 = null;
		cachedUint16ArrayMemory0 = null;
		cachedUint32ArrayMemory0 = null;
		cachedUint8ArrayMemory0 = null;
		wasm.__wbindgen_start();
		return wasm;
	}
	async function __wbg_load(module, imports) {
		if (typeof Response === "function" && module instanceof Response) {
			if (typeof WebAssembly.instantiateStreaming === "function") try {
				return await WebAssembly.instantiateStreaming(module, imports);
			} catch (e) {
				if (module.ok && expectedResponseType(module.type) && module.headers.get("Content-Type") !== "application/wasm") console.warn("\`WebAssembly.instantiateStreaming\` failed because your server does not serve Wasm with \`application/wasm\` MIME type. Falling back to \`WebAssembly.instantiate\` which is slower. Original error:\\n", e);
				else throw e;
			}
			const bytes = await module.arrayBuffer();
			return await WebAssembly.instantiate(bytes, imports);
		} else {
			const instance = await WebAssembly.instantiate(module, imports);
			if (instance instanceof WebAssembly.Instance) return {
				instance,
				module
			};
			else return instance;
		}
		function expectedResponseType(type) {
			switch (type) {
				case "basic":
				case "cors":
				case "default": return true;
			}
			return false;
		}
	}
	async function __wbg_init(module_or_path) {
		if (wasm !== void 0) return wasm;
		if (module_or_path !== void 0) {
			if (Object.getPrototypeOf(module_or_path) === Object.prototype) ({module_or_path} = module_or_path);
			else console.warn("using deprecated parameters for the initialization function; pass a single object instead");
		}
		const imports = __wbg_get_imports();
		if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) module_or_path = fetch(module_or_path);
		const { instance, module } = await __wbg_load(await module_or_path, imports);
		return __wbg_finalize_init(instance, module);
	}
	//#endregion
	//#region src/worker.ts
	const rpcHandlers = {
		sortSplats16,
		sortSplats32,
		loadPackedSplats,
		loadExtSplats,
		tinyLodPackedSplats,
		qualityLodPackedSplats,
		tinyLodExtSplats,
		qualityLodExtSplats,
		newLodTree,
		newSharedLodTree,
		initLodTree,
		disposeLodTree,
		updateLodTrees,
		traverseLodTrees,
		getLodTreeLevel,
		nextChunk
	};
	async function onMessage(event) {
		const { id, name, args } = event.data;
		try {
			const handler = rpcHandlers[name];
			if (!handler) throw new Error(\`Unknown worker RPC: \${name}\`);
			const sendStatus = (data) => {
				self.postMessage({
					id,
					status: data
				}, { transfer: getTransferable(data) });
			};
			const result = await handler(args, { sendStatus });
			self.postMessage({
				id,
				result
			}, { transfer: getTransferable(result) });
		} catch (error) {
			console.warn(\`Worker error: \${error}\`);
			self.postMessage({
				id,
				error
			}, { transfer: getTransferable(error) });
		}
	}
	function sortSplats16({ numSplats, readback, ordering }) {
		return {
			activeSplats: sort_splats(numSplats, readback, ordering),
			readback,
			ordering
		};
	}
	function sortSplats32({ numSplats, readback, ordering }) {
		return {
			activeSplats: sort32_splats(numSplats, readback, ordering),
			readback,
			ordering
		};
	}
	async function decodeBytesUrl({ decoder, fileBytes, url, requestHeader, withCredentials, chunked, chunkedLength, sendStatus }) {
		let readStream;
		let streamLength = 0;
		if (fileBytes) {
			readStream = new ReadableStream({ start(controller) {
				controller.enqueue(fileBytes);
				controller.close();
			} });
			streamLength = fileBytes.length;
		} else if (url) {
			const request = new Request(url, {
				headers: requestHeader ? new Headers(requestHeader) : void 0,
				credentials: withCredentials ? "include" : "same-origin"
			});
			const response = await fetch(request);
			if (!response.ok || !response.body) throw new Error(\`Failed to fetch "\${url}": \${response.status} \${response.statusText}\`);
			readStream = response.body;
			const contentLength = Number.parseInt(response.headers.get("Content-Length") || "0");
			streamLength = Number.isNaN(contentLength) ? 0 : contentLength;
		} else if (chunked) {
			readStream = new ReadableStream({ async start(controller) {
				async function readNext() {
					const readNextChunk = new Promise((resolve) => {
						nextChunkWaiter = resolve;
					});
					sendStatus({ nextChunk: true });
					const nextChunk = await readNextChunk;
					if (nextChunk.length === 0) {
						controller.close();
						return true;
					}
					controller.enqueue(nextChunk);
					return false;
				}
				let final;
				do
					final = await readNext();
				while (!final);
			} });
			streamLength = chunkedLength ?? 0;
		} else throw new Error("No url or fileBytes provided");
		const reader = readStream.getReader();
		let loaded = 0;
		while (true) {
			const { done, value } = await reader.read();
			if (done) {
				reader.releaseLock();
				break;
			}
			loaded += value.length;
			sendStatus({
				loaded,
				total: streamLength
			});
			decoder.push(value);
		}
		return decoder.finish();
	}
	function toPackedResult(packed) {
		return {
			numSplats: packed.numSplats,
			packedArray: packed.packed,
			extra: {
				sh1: packed.sh1,
				sh2: packed.sh2,
				sh3: packed.sh3,
				sh1Codes: packed.sh1Codes,
				sh2Codes: packed.sh2Codes,
				sh3Codes: packed.sh3Codes,
				lodTree: packed.lodTree
			},
			splatEncoding: packed.splatEncoding
		};
	}
	async function loadPackedSplats({ url, requestHeader, withCredentials, fileBytes, fileType, pathName, chunked, chunkedLength, encoding, lod, lodBase, lodAbove, nonLod, sh1Codes, sh2Codes, sh3Codes }, { sendStatus }) {
		if (!lod) {
			const result = toPackedResult(await decodeBytesUrl({
				decoder: decode_to_packedsplats(fileType, pathName ?? url, encoding, sh1Codes, sh2Codes, sh3Codes),
				fileBytes,
				url,
				requestHeader,
				withCredentials,
				chunked,
				chunkedLength,
				sendStatus
			}));
			if (result.splatEncoding.lodOpacity) return { lodSplats: result };
			return result;
		}
		const decoded = await decodeBytesUrl({
			decoder: decode_to_csplatarray(fileType, pathName ?? url, encoding),
			fileBytes,
			url,
			requestHeader,
			withCredentials,
			chunked,
			chunkedLength,
			sendStatus
		});
		if (decoded.has_lod()) return { lodSplats: toPackedResult(decoded.to_packedsplats_lod()) };
		if (lodAbove !== void 0) {
			if (decoded.len() < lodAbove) return toPackedResult(decoded.to_packedsplats());
		}
		let result = {};
		if (nonLod) result = toPackedResult(decoded.to_packedsplats());
		const initialSplats = decoded.len();
		const lodName = lod === "quality" ? "Bhatt" : "Tiny";
		console.log(\`Loaded \${initialSplats} splats. Starting \${lodName} LoD build...\`);
		const lodStart = performance.now();
		if (lod === "quality") {
			const base = Math.max(1.1, Math.min(2, lodBase ?? 1.25));
			decoded.bhatt_lod(base);
		} else {
			const base = Math.max(1.1, Math.min(2, lodBase ?? 1.5));
			decoded.tiny_lod(base, false);
		}
		const lodDuration = performance.now() - lodStart;
		console.log(\`\${lodName} LoD: \${initialSplats} -> \${decoded.len()} (\${lodDuration} ms)\`);
		const lodPacked = decoded.to_packedsplats_lod();
		result.lodSplats = toPackedResult(lodPacked);
		return result;
	}
	function toExtResult(packed) {
		return {
			numSplats: packed.numSplats,
			extArrays: [packed.ext0, packed.ext1],
			extra: {
				sh1: packed.sh1,
				sh2: packed.sh2,
				sh3a: packed.sh3a,
				sh3b: packed.sh3b,
				sh1Codes: packed.sh1Codes,
				sh2Codes: packed.sh2Codes,
				sh3Codes: packed.sh3Codes,
				lodTree: packed.lodTree
			}
		};
	}
	async function loadExtSplats({ url, requestHeader, withCredentials, fileBytes, fileType, pathName, chunked, chunkedLength, lod, lodBase, lodAbove, nonLod, sh1Codes, sh2Codes, sh3Codes }, { sendStatus }) {
		if (!lod) {
			const result = toExtResult(await decodeBytesUrl({
				decoder: decode_to_extsplats(fileType, pathName ?? url, sh1Codes, sh2Codes, sh3Codes),
				fileBytes,
				url,
				requestHeader,
				withCredentials,
				chunked,
				chunkedLength,
				sendStatus
			}));
			if (result.extra.lodTree) return { lodSplats: result };
			return result;
		}
		const decoded = await decodeBytesUrl({
			decoder: decode_to_gsplatarray(fileType, pathName ?? url),
			fileBytes,
			url,
			requestHeader,
			withCredentials,
			chunked,
			chunkedLength,
			sendStatus
		});
		if (decoded.has_lod()) return { lodSplats: toExtResult(decoded.to_extsplats_lod()) };
		if (lodAbove !== void 0) {
			if (decoded.len() < lodAbove) return toExtResult(decoded.to_extsplats());
		}
		let result = {};
		if (nonLod) result = toExtResult(decoded.to_extsplats());
		const initialSplats = decoded.len();
		const lodName = lod === "quality" ? "Bhatt" : "Tiny";
		console.log(\`Loaded \${initialSplats} splats. Starting \${lodName} LoD build...\`);
		const lodStart = performance.now();
		if (lod === "quality") {
			const base = Math.max(1.1, Math.min(2, lodBase ?? 1.75));
			decoded.bhatt_lod(base);
		} else {
			const base = Math.max(1.1, Math.min(2, lodBase ?? 1.5));
			decoded.tiny_lod(base, false);
		}
		const lodDuration = performance.now() - lodStart;
		console.log(\`\${lodName} LoD: \${initialSplats} -> \${decoded.len()} (\${lodDuration} ms)\`);
		const lodPacked = decoded.to_extsplats_lod();
		result.lodSplats = toExtResult(lodPacked);
		return result;
	}
	async function tinyLodPackedSplats({ numSplats, packedArray, extra, lodBase, rgba, encoding }) {
		const base = Math.max(1.1, Math.min(2, lodBase ?? 1.5));
		const lodStart = performance.now();
		const decoded = tiny_lod_packedsplats(numSplats, packedArray, extra, base, false, rgba, encoding);
		const lodDuration = performance.now() - lodStart;
		const result = toPackedResult(decoded);
		console.log(\`Tiny LoD: \${numSplats} -> \${result.numSplats} (\${lodDuration} ms)\`);
		return result;
	}
	async function qualityLodPackedSplats({ numSplats, packedArray, extra, lodBase, rgba, encoding }) {
		const base = Math.max(1.1, Math.min(2, lodBase ?? 1.75));
		const lodStart = performance.now();
		const decoded = bhatt_lod_packedsplats(numSplats, packedArray, extra, base, rgba, encoding);
		const lodDuration = performance.now() - lodStart;
		const result = toPackedResult(decoded);
		console.log(\`Bhatt LoD: \${numSplats} -> \${result.numSplats} (\${lodDuration} ms)\`);
		return result;
	}
	async function tinyLodExtSplats({ numSplats, extArrays, extra, lodBase, rgba, encoding }) {
		const base = Math.max(1.1, Math.min(2, lodBase ?? 1.5));
		const lodStart = performance.now();
		const decoded = tiny_lod_extsplats(numSplats, extArrays[0], extArrays[1], extra, base, false, rgba);
		const lodDuration = performance.now() - lodStart;
		const result = toExtResult(decoded);
		console.log(\`Tiny LoD: \${numSplats} -> \${result.numSplats} (\${lodDuration} ms)\`);
		return result;
	}
	async function qualityLodExtSplats({ numSplats, extArrays, extra, lodBase, rgba, encoding }) {
		const base = Math.max(1.1, Math.min(2, lodBase ?? 1.75));
		const lodStart = performance.now();
		const decoded = bhatt_lod_extsplats(numSplats, extArrays[0], extArrays[1], extra, base, rgba);
		const lodDuration = performance.now() - lodStart;
		const result = toExtResult(decoded);
		console.log(\`Bhatt LoD: \${numSplats} -> \${result.numSplats} (\${lodDuration} ms)\`);
		return result;
	}
	function newLodTree({ capacity }) {
		const { lodId } = new_lod_tree(capacity);
		return { lodId };
	}
	function newSharedLodTree({ lodId }) {
		const { lodId: newLodId } = new_shared_lod_tree(lodId);
		return { lodId: newLodId };
	}
	function initLodTree({ numSplats, lodTree }) {
		const { lodId, chunkToPage } = init_lod_tree(numSplats, lodTree);
		return {
			lodId,
			chunkToPage
		};
	}
	function disposeLodTree({ lodId }) {
		dispose_lod_tree(lodId);
	}
	function updateLodTrees({ ranges }) {
		update_lod_trees(new Uint32Array(ranges.map(({ lodId }) => lodId)), new Uint32Array(ranges.map(({ pageBase }) => pageBase)), new Uint32Array(ranges.map(({ chunkBase }) => chunkBase)), new Uint32Array(ranges.map(({ count }) => count)), ranges.map(({ lodTreeData }) => lodTreeData));
	}
	function traverseLodTrees({ maxSplats, pixelScaleLimit, lastPixelLimit, instances, traverseMode }) {
		const keyInstances = Object.entries(instances);
		const lodIds = new Uint32Array(keyInstances.map(([_key, instance]) => instance.lodId));
		const rootPages = new Uint32Array(keyInstances.map(([_key, instance]) => instance.rootPage ?? 4294967295));
		const viewToObjects = new Float32Array(keyInstances.flatMap(([_key, instance]) => {
			if (instance.viewToObjectCols.length !== 16) throw new Error("Incorrect array size for viewToObjectCols");
			return instance.viewToObjectCols;
		}));
		const lodScales = new Float32Array(keyInstances.map(([_key, instance]) => instance.lodScale));
		const behindFoveates = new Float32Array(keyInstances.map(([_key, instance]) => instance.behindFoveate));
		const coneFov0s = new Float32Array(keyInstances.map(([_key, instance]) => instance.coneFov0));
		const coneFovs = new Float32Array(keyInstances.map(([_key, instance]) => instance.coneFov));
		const coneFoveates = new Float32Array(keyInstances.map(([_key, instance]) => instance.coneFoveate));
		const { instanceIndices, chunks, pixelLimit } = (traverseMode === "dynamic" ? dynamic_traverse_lod_trees : traverse_lod_trees)(maxSplats, pixelScaleLimit, lastPixelLimit, lodIds, rootPages, viewToObjects, lodScales, behindFoveates, coneFoveates, coneFov0s, coneFovs);
		return {
			keyIndices: keyInstances.reduce((indices, [key, _instance], index) => {
				indices[key] = instanceIndices[index];
				return indices;
			}, {}),
			chunks,
			pixelLimit
		};
	}
	function getLodTreeLevel({ lodId, level }) {
		return get_lod_tree_level(lodId, level);
	}
	let nextChunkWaiter = (_chunk) => {};
	async function nextChunk({ chunk }) {
		nextChunkWaiter(chunk);
	}
	function getTransferable(ctx) {
		const buffers = [];
		const seen = /* @__PURE__ */ new Set();
		function traverse(obj) {
			if (obj && typeof obj === "object" && !seen.has(obj)) {
				seen.add(obj);
				if (obj instanceof ArrayBuffer) buffers.push(obj);
				else if (ArrayBuffer.isView(obj)) buffers.push(obj.buffer);
				else if (Array.isArray(obj)) obj.forEach(traverse);
				else Object.values(obj).forEach(traverse);
			}
		}
		traverse(ctx);
		return buffers;
	}
	async function initialize() {
		let resolveWaitForModule;
		const waitForModule = new Promise((resolve) => {
			resolveWaitForModule = resolve;
		});
		const pending = [];
		const bufferMessage = (event) => {
			if (event.data.name === "init-wasm") {
				resolveWaitForModule(event.data.module);
				return;
			}
			pending.push(event);
		};
		self.addEventListener("message", bufferMessage);
		await __wbg_init({ module_or_path: await waitForModule });
		self.removeEventListener("message", bufferMessage);
		self.addEventListener("message", onMessage);
		for (const event of pending) onMessage(event);
		pending.length = 0;
	}
	initialize().catch(console.error);
	//#endregion
})();

//# sourceMappingURL=worker-Bqh5sdus.js.map`,Ci=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",Eo],{type:"text/javascript;charset=utf-8"});function Zp(t){let e;try{if(e=Ci&&(self.URL||self.webkitURL).createObjectURL(Ci),!e)throw"";let n=new Worker(e,{name:t?.name});return n.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),n}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(Eo),{name:t?.name})}}var as=class ko{static{this.currentId=0}constructor(){this.queue=null,this.messages={},this.worker=new Zp,this.worker.onmessage=e=>this.onMessage(e),To().then(e=>{this.worker.postMessage({name:"init-wasm",module:e})})}onMessage(e){let{id:n,result:r,error:a,status:s}=e.data,i=this.messages[n];i&&(a!==void 0?(delete this.messages[n],i.reject(a)):s!==void 0?i.onStatus?.(s):(delete this.messages[n],i.resolve(r)))}tryExclusive(e){return this.queue==null?this.exclusive(e):null}async exclusive(e){let n=this.queue;n!=null?await new Promise(r=>{n.push(()=>r(void 0))}):this.queue=[];try{return await e(this)}finally{this.queue!=null&&(this.queue.length===0?this.queue=null:this.queue.shift()())}}async call(e,n,r={}){let a=++ko.currentId,s=new Promise((i,o)=>{this.messages[a]={resolve:i,reject:o,onStatus:r.onStatus}});return this.worker.postMessage({id:a,name:e,args:n},{transfer:co(n)}),await s}dispose(){this.worker.terminate();let e=Object.values(this.messages);this.messages={};for(let n of e)n.reject(new Error("Worker terminate"))}},ef=class{constructor(t=4){this.numWorkers=0,this.freelist=[],this.queue=[],this.maxWorkers=t}async withWorker(t){let e=await this.allocWorker();try{return await t(e)}finally{this.freeWorker(e)}}async allocWorker(){let t=this.freelist.pop();if(t)return t;if(this.numWorkers<this.maxWorkers){let e=new as;return this.numWorkers+=1,e}return new Promise(e=>{this.queue.push(e)})}freeWorker(t){if(this.numWorkers>this.maxWorkers){this.numWorkers-=1;return}let e=this.queue.shift();if(e){e(t);return}this.freelist.push(t)}},ia=new ef,he={type:"Gsplat"},Ve={type:"CovSplat"},oa={type:"PackedSplats"},xs={type:"ExtSplats"},Mo={type:"CovSplats"},tf=t=>new Io({packedSplats:t}),Ao=(t,e)=>new zo({packedSplats:t,index:e}),Ro=(t,e,n,r)=>new Co({packedSplats:t,index:e,base:n,count:r}),nf=t=>new Po({extSplats:t}),Do=(t,e)=>new Lo({extSplats:t,index:e}),rf=t=>new Ho({covsplats:t}),af=(t,e)=>new Uo({covSplats:t,index:e}),ta=t=>new Bo({gsplat:t}),ct=t=>new Vo({gsplat:t}),bn=({gsplat:t,flags:e,index:n,center:r,scales:a,quaternion:s,rgba:i,rgb:o,opacity:l,x:c,y:u,z:d,r:h,g:p,b:f})=>new qo({gsplat:t,flags:e,index:n,center:r,scales:a,quaternion:s,rgba:i,rgb:o,opacity:l,x:c,y:u,z:d,r:h,g:p,b:f}),sf=t=>new Oo({gsplat:t}),of=t=>new Go({gsplat:t}),lf=t=>new Wo({gsplat:t}),cf=t=>new jo({gsplat:t}),$o=(t,{scale:e,rotate:n,translate:r,recolor:a})=>new Qo({gsplat:t,scale:e,rotate:n,translate:r,recolor:a}),vs=t=>new Yo({index:t}),ss=t=>new Jo({index:t}),Le=fe(`
  struct Gsplat {
    vec3 center;
    uint flags;
    vec3 scales;
    int index;
    vec4 quaternion;
    vec4 rgba;
  };
  const uint GSPLAT_FLAG_ACTIVE = 1u << 0u;

  bool isGsplatActive(uint flags) {
    return (flags & GSPLAT_FLAG_ACTIVE) != 0u;
  }
`),nn=fe(`
  struct CovSplat {
    vec3 center;
    uint flags;
    vec4 rgba;
    vec3 xxyyzz;
    int index;
    vec3 xyxzyz;
  };

  bool isCovSplatActive(uint flags) {
    return (flags & GSPLAT_FLAG_ACTIVE) != 0u;
  }
`),la=fe(`
  struct PackedSplats {
    usampler2DArray textureArray;
    int numSplats;
    vec4 rgbMinMaxLnScaleMinMax;
    bool lodOpacity;
  };
`),Io=class extends C{constructor({packedSplats:t}){super({a:t,outKey:"numSplats",outTypeFunc:()=>"int"}),this.statements=({inputs:e,outputs:n})=>[`${n.numSplats} = ${e.a}.numSplats;`]}},Fo=fe(`
  bool readPackedArray(usampler2DArray texture, int numSplats, vec4 rgbMinMaxLnScaleMinMax, int index, out Gsplat gsplat) {
    if ((index >= 0) && (index < numSplats)) {
      uvec4 packedData = texelFetch(texture, splatTexCoord(index), 0);
      unpackSplatEncoding(packedData, gsplat.center, gsplat.scales, gsplat.quaternion, gsplat.rgba, rgbMinMaxLnScaleMinMax);
      return true;
    } else {
      return false;
    }
  }
`),zo=class extends U{constructor({packedSplats:t,index:e}){super({inTypes:{packedSplats:oa,index:"int"},outTypes:{gsplat:he},inputs:{packedSplats:t,index:e},globals:()=>[Le,la,Fo],statements:({inputs:n,outputs:r})=>{let{gsplat:a}=r;if(!a)return[];let{packedSplats:s,index:i}=n,o;return s&&i?o=Y(`
            ${a}.flags = 0u;
            if (readPackedArray(${s}.textureArray, ${s}.numSplats, ${s}.rgbMinMaxLnScaleMinMax, ${i}, ${a})) {
              if (${s}.lodOpacity) {
                ${a}.rgba.a = 2.0 * ${a}.rgba.a;
              }
              bool zeroSize = all(equal(${a}.scales, vec3(0.0, 0.0, 0.0)));
              ${a}.flags = zeroSize ? 0u : GSPLAT_FLAG_ACTIVE;
            }
          `):o=[`${a}.flags = 0u;`],o.push(`${a}.index = ${i??"0"};`),o}})}dynoOut(){return new G(this,"gsplat")}},Co=class extends U{constructor({packedSplats:t,index:e,base:n,count:r}){super({inTypes:{packedSplats:oa,index:"int",base:"int",count:"int"},outTypes:{gsplat:he},inputs:{packedSplats:t,index:e,base:n,count:r},globals:()=>[Le,la,Fo],statements:({inputs:a,outputs:s})=>{let{gsplat:i}=s;if(!i)return[];let{packedSplats:o,index:l,base:c,count:u}=a,d;return o&&l&&c&&u?d=Y(`
            ${i}.flags = 0u;
            if (readPackedArray(${o}.textureArray, ${o}.numSplats, ${o}.rgbMinMaxLnScaleMinMax, ${l}, ${i})) {
              if (${o}.lodOpacity) {
                ${i}.rgba.a = 2.0 * ${i}.rgba.a;
              }
              bool zeroSize = all(equal(${i}.scales, vec3(0.0, 0.0, 0.0)));
              ${i}.flags = zeroSize ? 0u : GSPLAT_FLAG_ACTIVE;
            }
          `):d=[`${i}.flags = 0u;`],d.push(`${i}.index = ${l??"0"};`),d}})}dynoOut(){return new G(this,"gsplat")}},ws=fe(`
  struct ExtSplats {
    usampler2DArray textureArray1;
    usampler2DArray textureArray2;
    int numSplats;
  };
`),Po=class extends C{constructor({extSplats:t}){super({a:t,outKey:"numSplats",outTypeFunc:()=>"int"}),this.statements=({inputs:e,outputs:n})=>[`${n.numSplats} = ${e.a}.numSplats;`]}},uf=fe(`
  void readExtArrays(usampler2DArray texture1, usampler2DArray texture2, int numSplats, int index, out Gsplat gsplat) {
    gsplat.flags = 0u;
    if ((index >= 0) && (index < numSplats)) {
      ivec3 coord = splatTexCoord(index);
      uvec4 packed1 = texelFetch(texture1, coord, 0);
      uvec4 packed2 = texelFetch(texture2, coord, 0);
      unpackSplatExt(packed1, packed2, gsplat.center, gsplat.scales, gsplat.quaternion, gsplat.rgba);
      gsplat.flags = all(equal(gsplat.scales, vec3(0.0, 0.0, 0.0))) ? 0u : GSPLAT_FLAG_ACTIVE;
      gsplat.index = index;
    }
  }
`),Lo=class extends U{constructor({extSplats:t,index:e}){super({inTypes:{extSplats:xs,index:"int"},outTypes:{gsplat:he},inputs:{extSplats:t,index:e},globals:()=>[Le,ws,uf],statements:({inputs:n,outputs:r})=>{let{gsplat:a}=r;if(!a)return[`${a}.flags = 0u;`];let{extSplats:s,index:i}=n;return s&&i?Y(`
            readExtArrays(${s}.textureArray1, ${s}.textureArray2, ${s}.numSplats, ${i}, ${a});
          `):[`${a}.flags = 0u;`]}})}dynoOut(){return new G(this,"gsplat")}},Ho=class extends C{constructor({covsplats:t}){super({a:t,outKey:"numSplats",outTypeFunc:()=>"int"}),this.statements=({inputs:e,outputs:n})=>[`${n.numSplats} = ${e.a}.numSplats;`]}},df=fe(`
  void readCovArrays(usampler2DArray texture1, usampler2DArray texture2, int numSplats, int index, out CovSplat covsplat) {
    covsplat.flags = 0u;
    if ((index >= 0) && (index < numSplats)) {
      ivec3 coord = splatTexCoord(index);
      uvec4 packed1 = texelFetch(texture1, coord, 0);
      uvec4 packed2 = texelFetch(texture2, coord, 0);
      unpackSplatExtCov(packed1, packed2, covsplat.center, covsplat.rgba, covsplat.xxyyzz, covsplat.xyxzyz);
      covsplat.flags = (all(equal(covsplat.xxyyzz, vec3(0.0))) && all(equal(covsplat.xyxzyz, vec3(0.0)))) ? 0u : GSPLAT_FLAG_ACTIVE;
      gsplat.index = index;
    }
  }
`),Uo=class extends U{constructor({covSplats:t,index:e}){super({inTypes:{covSplats:Mo,index:"int"},outTypes:{covsplat:Ve},inputs:{covSplats:t,index:e},globals:()=>[Le,nn,df],statements:({inputs:n,outputs:r})=>{let{covsplat:a}=r;if(!a)return[`${a}.flags = 0u;`];let{covSplats:s,index:i}=n;return s&&i?Y(`
            readCovArrays(${s}.textureArray, ${s}.numSplats, ${i}, ${a});
          `):[`${a}.flags = 0u;`]}})}dynoOut(){return new G(this,"covsplat")}},Bo=class extends U{constructor({gsplat:t}){super({inTypes:{gsplat:he},outTypes:{covsplat:Ve},inputs:{gsplat:t},globals:()=>[Le,nn],statements:({inputs:e,outputs:n})=>{let{gsplat:r}=e,{covsplat:a}=n;return r?Y(`
          ${a}.flags = 0u;
          if (isGsplatActive(${r}.flags)) {
            ${a}.flags = ${r}.flags;
            ${a}.index = ${r}.index;
            ${a}.rgba = ${r}.rgba;
            ${a}.center = ${r}.center;
            mat3 m = scaleQuaternionToMatrix(${r}.scales, ${r}.quaternion);
            m = m * transpose(m);
            ${a}.xxyyzz = vec3(m[0][0], m[1][1], m[2][2]);
            ${a}.xyxzyz = vec3(m[0][1], m[0][2], m[1][2]);
          }
        `):[`${a}.flags = 0u;`]}})}dynoOut(){return new G(this,"covsplat")}},Vo=class extends U{constructor({gsplat:t}){super({inTypes:{gsplat:he},outTypes:{flags:"uint",active:"bool",index:"int",center:"vec3",scales:"vec3",quaternion:"vec4",rgba:"vec4",rgb:"vec3",opacity:"float",x:"float",y:"float",z:"float",r:"float",g:"float",b:"float"},inputs:{gsplat:t},globals:()=>[Le],statements:({inputs:e,outputs:n})=>{let{gsplat:r}=e,{flags:a,active:s,index:i,center:o,scales:l,quaternion:c,rgba:u,rgb:d,opacity:h,x:p,y:f,z:y,r:x,g,b:v}=n;return[a?`${a} = ${r?`${r}.flags`:"0u"};`:null,s?`${s} = isGsplatActive(${r?`${r}.flags`:"0u"});`:null,i?`${i} = ${r?`${r}.index`:"0"};`:null,o?`${o} = ${r?`${r}.center`:"vec3(0.0, 0.0, 0.0)"};`:null,l?`${l} = ${r?`${r}.scales`:"vec3(0.0, 0.0, 0.0)"};`:null,c?`${c} = ${r?`${r}.quaternion`:"vec4(0.0, 0.0, 0.0, 1.0)"};`:null,u?`${u} = ${r?`${r}.rgba`:"vec4(0.0, 0.0, 0.0, 0.0)"};`:null,d?`${d} = ${r?`${r}.rgba.rgb`:"vec3(0.0, 0.0, 0.0)"};`:null,h?`${h} = ${r?`${r}.rgba.a`:"0.0"};`:null,p?`${p} = ${r?`${r}.center.x`:"0.0"};`:null,f?`${f} = ${r?`${r}.center.y`:"0.0"};`:null,y?`${y} = ${r?`${r}.center.z`:"0.0"};`:null,x?`${x} = ${r?`${r}.rgba.r`:"0.0"};`:null,g?`${g} = ${r?`${r}.rgba.g`:"0.0"};`:null,v?`${v} = ${r?`${r}.rgba.b`:"0.0"};`:null].filter(Boolean)}})}},qo=class extends U{constructor({gsplat:t,flags:e,index:n,center:r,scales:a,quaternion:s,rgba:i,rgb:o,opacity:l,x:c,y:u,z:d,r:h,g:p,b:f}){super({inTypes:{gsplat:he,flags:"uint",index:"int",center:"vec3",scales:"vec3",quaternion:"vec4",rgba:"vec4",rgb:"vec3",opacity:"float",x:"float",y:"float",z:"float",r:"float",g:"float",b:"float"},outTypes:{gsplat:he},inputs:{gsplat:t,flags:e,index:n,center:r,scales:a,quaternion:s,rgba:i,rgb:o,opacity:l,x:c,y:u,z:d,r:h,g:p,b:f},globals:()=>[Le],statements:({inputs:y,outputs:x})=>{let{gsplat:g}=x;if(!g)return[];let{gsplat:v,flags:w,index:T,center:S,scales:D,quaternion:I,rgba:H,rgb:b,opacity:$,x:R,y:P,z:W,r:ue,g:Q,b:ae}=y;return[`${g}.flags = ${w??(v?`${v}.flags`:"0u")};`,`${g}.index = ${T??(v?`${v}.index`:"0")};`,`${g}.center = ${S??(v?`${v}.center`:"vec3(0.0, 0.0, 0.0)")};`,`${g}.scales = ${D??(v?`${v}.scales`:"vec3(0.0, 0.0, 0.0)")};`,`${g}.quaternion = ${I??(v?`${v}.quaternion`:"vec4(0.0, 0.0, 0.0, 1.0)")};`,`${g}.rgba = ${H??(v?`${v}.rgba`:"vec4(0.0, 0.0, 0.0, 0.0)")};`,b?`${g}.rgba.rgb = ${b};`:null,$?`${g}.rgba.a = ${$};`:null,R?`${g}.center.x = ${R};`:null,P?`${g}.center.y = ${P};`:null,W?`${g}.center.z = ${W};`:null,ue?`${g}.rgba.r = ${ue};`:null,Q?`${g}.rgba.g = ${Q};`:null,ae?`${g}.rgba.b = ${ae};`:null].filter(Boolean)}})}dynoOut(){return new G(this,"gsplat")}},No=fe(`
  vec3 gsplatNormal(vec3 scales, vec4 quaternion) {
    float minScale = min(scales.x, min(scales.y, scales.z));
    vec3 normal;
    if (scales.z == minScale) {
      normal = vec3(0.0, 0.0, 1.0);
    } else if (scales.y == minScale) {
      normal = vec3(0.0, 1.0, 0.0);
    } else {
      normal = vec3(1.0, 0.0, 0.0);
    }
    return quatVec(quaternion, normal);
  }
`),Oo=class extends C{constructor({gsplat:t}){super({a:t,outKey:"normal",outTypeFunc:()=>"vec3"}),this.globals=()=>[Le,No],this.statements=({inputs:e,outputs:n})=>[`${n.normal} = gsplatNormal(${e.a}.scales, ${e.a}.quaternion);`]}},Go=class extends C{constructor({gsplat:t}){super({a:t,outKey:"xaxis",outTypeFunc:()=>"vec3"}),this.globals=()=>[Le],this.statements=({inputs:e,outputs:n})=>[`${n.xaxis} = quatVec(${e.a}.quaternion, vec3(1.0, 0.0, 0.0));`]}},Wo=class extends C{constructor({gsplat:t}){super({a:t,outKey:"yaxis",outTypeFunc:()=>"vec3"}),this.globals=()=>[Le],this.statements=({inputs:e,outputs:n})=>[`${n.yaxis} = quatVec(${e.a}.quaternion, vec3(0.0, 1.0, 0.0));`]}},jo=class extends C{constructor({gsplat:t}){super({a:t,outKey:"zaxis",outTypeFunc:()=>"vec3"}),this.globals=()=>[Le],this.statements=({inputs:e,outputs:n})=>[`${n.zaxis} = quatVec(${e.a}.quaternion, vec3(0.0, 0.0, 1.0));`]}},Qo=class extends U{constructor({gsplat:t,scale:e,rotate:n,translate:r,recolor:a}){super({inTypes:{gsplat:he,scale:"float",rotate:"vec4",translate:"vec3",recolor:"vec4"},outTypes:{gsplat:he},inputs:{gsplat:t,scale:e,rotate:n,translate:r,recolor:a},globals:()=>[Le],statements:({inputs:s,outputs:i,compile:o})=>{let{gsplat:l}=i;if(!l||!s.gsplat)return[];let{scale:c,rotate:u,translate:d,recolor:h}=s,p=o.indent;return[`${l} = ${s.gsplat};`,`if (isGsplatActive(${l}.flags)) {`,c?`${p}${l}.center *= ${c};`:null,u?`${p}${l}.center = quatVec(${u}, ${l}.center);`:null,d?`${p}${l}.center += ${d};`:null,c?`${p}${l}.scales *= ${c};`:null,u?`${p}${l}.quaternion = quatQuat(${u}, ${l}.quaternion);`:null,h?`${p}${l}.rgba *= ${h};`:null,"}"].filter(Boolean)}})}dynoOut(){return new G(this,"gsplat")}},na=t=>new Xo({covsplat:t}),bs=({covsplat:t,flags:e,index:n,center:r,rgba:a,rgb:s,opacity:i,x:o,y:l,z:c,r:u,g:d,b:h})=>new Ko({covsplat:t,flags:e,index:n,center:r,rgba:a,rgb:s,opacity:i,x:o,y:l,z:c,r:u,g:d,b:h}),Xo=class extends U{constructor({covsplat:t}){super({inTypes:{covsplat:Ve},outTypes:{flags:"uint",active:"bool",index:"int",center:"vec3",rgba:"vec4",rgb:"vec3",opacity:"float",x:"float",y:"float",z:"float",r:"float",g:"float",b:"float"},inputs:{covsplat:t},globals:()=>[nn],statements:({inputs:e,outputs:n})=>{let{covsplat:r}=e,{flags:a,active:s,index:i,center:o,rgba:l,rgb:c,opacity:u,x:d,y:h,z:p,r:f,g:y,b:x}=n;return[a?`${a} = ${r?`${r}.flags`:"0u"};`:null,s?`${s} = isCovSplatActive(${r?`${r}.flags`:"0u"});`:null,i?`${i} = ${r?`${r}.index`:"0"};`:null,o?`${o} = ${r?`${r}.center`:"vec3(0.0, 0.0, 0.0)"};`:null,l?`${l} = ${r?`${r}.rgba`:"vec4(0.0, 0.0, 0.0, 0.0)"};`:null,c?`${c} = ${r?`${r}.rgba.rgb`:"vec3(0.0, 0.0, 0.0)"};`:null,u?`${u} = ${r?`${r}.rgba.a`:"0.0"};`:null,d?`${d} = ${r?`${r}.center.x`:"0.0"};`:null,h?`${h} = ${r?`${r}.center.y`:"0.0"};`:null,p?`${p} = ${r?`${r}.center.z`:"0.0"};`:null,f?`${f} = ${r?`${r}.rgba.r`:"0.0"};`:null,y?`${y} = ${r?`${r}.rgba.g`:"0.0"};`:null,x?`${x} = ${r?`${r}.rgba.b`:"0.0"};`:null].filter(Boolean)}})}},Ko=class extends U{constructor({covsplat:t,flags:e,index:n,center:r,rgba:a,rgb:s,opacity:i,x:o,y:l,z:c,r:u,g:d,b:h}){super({inTypes:{covsplat:Ve,flags:"uint",index:"int",center:"vec3",rgba:"vec4",rgb:"vec3",opacity:"float",x:"float",y:"float",z:"float",r:"float",g:"float",b:"float"},outTypes:{covsplat:Ve},inputs:{covsplat:t,flags:e,index:n,center:r,rgba:a,rgb:s,opacity:i,x:o,y:l,z:c,r:u,g:d,b:h},globals:()=>[nn],statements:({inputs:p,outputs:f})=>{let{covsplat:y}=f;if(!y)return[];let{covsplat:x,flags:g,index:v,center:w,rgba:T,rgb:S,opacity:D,x:I,y:H,z:b,r:$,g:R,b:P}=p;return[`${y}.flags = ${g??(x?`${x}.flags`:"0u")};`,`${y}.index = ${v??(x?`${x}.index`:"0")};`,`${y}.center = ${w??(x?`${x}.center`:"vec3(0.0, 0.0, 0.0)")};`,`${y}.rgba = ${T??(x?`${x}.rgba`:"vec4(0.0, 0.0, 0.0, 0.0)")};`,S?`${y}.rgba.rgb = ${S};`:null,D?`${y}.rgba.a = ${D};`:null,I?`${y}.center.x = ${I};`:null,H?`${y}.center.y = ${H};`:null,b?`${y}.center.z = ${b};`:null,$?`${y}.rgba.r = ${$};`:null,R?`${y}.rgba.g = ${R};`:null,P?`${y}.rgba.b = ${P};`:null,`${y}.xxyyzz = ${x?`${x}.xxyyzz`:"vec3(0.0, 0.0, 0.0)"};`,`${y}.xyxzyz = ${x?`${x}.xyxzyz`:"vec3(0.0, 0.0, 0.0)"};`].filter(Boolean)}})}dynoOut(){return new G(this,"covsplat")}},Yo=class extends U{constructor({index:t}){super({inTypes:{index:"int"},outTypes:{coord:"ivec3"},inputs:{index:t},statements:({inputs:e,outputs:n})=>{let{index:r}=e,{coord:a}=n;return!r||!a?[]:[`${a} = splatTexCoord(${r});`]}})}dynoOut(){return new G(this,"coord")}},Jo=class extends U{constructor({index:t}){super({inTypes:{index:"int"},outTypes:{coord:"ivec3"},inputs:{index:t},statements:({inputs:e,outputs:n})=>{let{index:r}=e,{coord:a}=n;return!r||!a?[]:[`${a} = pagedSplatTexCoord(${r});`]}})}dynoOut(){return new G(this,"coord")}},_s=(t,e)=>new rl({gsplat:t,rgbMinMaxLnScaleMinMax:e}),Zo=(t,e)=>new al({covsplat:t,rgbMinMaxLnScaleMinMax:e}),el=t=>new sl({gsplat:t}),is=t=>new il({covsplat:t}),tl=(t,e,n,r)=>new pf({gsplat:t,viewCenter:e,viewDir:n,sortRadial:r}),nl=(t,e,n,r)=>new ff({covsplat:t,viewCenter:e,viewDir:n,sortRadial:r}),hf=t=>new Ts({rgba8:t}),rl=class extends U{constructor({gsplat:t,rgbMinMaxLnScaleMinMax:e}){super({inTypes:{gsplat:he,rgbMinMaxLnScaleMinMax:"vec4"},inputs:{gsplat:t,rgbMinMaxLnScaleMinMax:e},globals:()=>[Le],statements:({inputs:n,outputs:r})=>{let{gsplat:a,rgbMinMaxLnScaleMinMax:s}=n;return a&&s?Y(`
            if (isGsplatActive(${a}.flags)) {
              target = packSplatEncoding(${a}.center, ${a}.scales, ${a}.quaternion, ${a}.rgba, ${s});
            } else {
              target = uvec4(0u, 0u, 0u, 0u);
            }
          `):["target = uvec4(0u, 0u, 0u, 0u);"]}})}},al=class extends U{constructor({covsplat:t,rgbMinMaxLnScaleMinMax:e}){super({inTypes:{covsplat:Ve,rgbMinMaxLnScaleMinMax:"vec4"},inputs:{covsplat:t,rgbMinMaxLnScaleMinMax:e},globals:()=>[nn],statements:({inputs:n})=>{let{covsplat:r,rgbMinMaxLnScaleMinMax:a}=n;return r&&a?Y(`
            if (isCovSplatActive(${r}.flags)) {
              target = packSplatCovEncoding(${r}.center, ${r}.rgba, ${r}.xxyyzz, ${r}.xyxzyz, ${a});
            } else {
              target = uvec4(0u);
            }
          `):["target = uvec4(0u);"]}})}},sl=class extends U{constructor({gsplat:t}){super({inTypes:{gsplat:he},inputs:{gsplat:t},globals:()=>[Le],statements:({inputs:e})=>{let{gsplat:n}=e;return n?Y(`
            if (isGsplatActive(${n}.flags)) {
              packSplatExt(target, target2, ${n}.center, ${n}.scales, ${n}.quaternion, ${n}.rgba);
            } else {
              target = uvec4(0u);
              target2 = uvec4(0u);
            }
          `):["target = uvec4(0u);","target2 = uvec4(0u);"]}})}},il=class extends U{constructor({covsplat:t}){super({inTypes:{covsplat:Ve},inputs:{covsplat:t},globals:()=>[nn],statements:({inputs:e})=>{let{covsplat:n}=e;return n?Y(`
            if (isCovSplatActive(${n}.flags)) {
              packSplatExtCov(target, target2, ${n}.center, ${n}.rgba, ${n}.xxyyzz, ${n}.xyxzyz);
            } else {
              target = uvec4(0u);
              target2 = uvec4(0u);
            }
          `):["target = uvec4(0u);","target2 = uvec4(0u);"]}})}},pf=class extends U{constructor({gsplat:t,viewCenter:e,viewDir:n,sortRadial:r}){super({inTypes:{gsplat:he,viewCenter:"vec3",viewDir:"vec3",sortRadial:"bool"},inputs:{gsplat:t,viewCenter:e,viewDir:n,sortRadial:r},globals:()=>[Le],statements:({inputs:a})=>{let{gsplat:s,viewCenter:i,viewDir:o,sortRadial:l}=a;return s&&i&&o&&l?Y(`
            float metric = 1.0 / 0.0;
            if (isGsplatActive(${s}.flags)) {
              vec3 center = ${s}.center - ${i};
              if (${l}) {
                metric = length(center);
              } else {
                float bias = 100.0; // reduce popping
                metric = dot(center, ${o}) + bias;
              }
            }
            target3 = floatToVec4(metric);
          `):[]}})}},ff=class extends U{constructor({covsplat:t,viewCenter:e,viewDir:n,sortRadial:r}){super({inTypes:{covsplat:Ve,viewCenter:"vec3",viewDir:"vec3",sortRadial:"bool"},inputs:{covsplat:t,viewCenter:e,viewDir:n,sortRadial:r},globals:()=>[nn],statements:({inputs:a})=>{let{covsplat:s,viewCenter:i,viewDir:o,sortRadial:l}=a;return s&&i&&o&&l?Y(`
            float metric = 1.0 / 0.0;
            if (isCovSplatActive(${s}.flags)) {
              vec3 center = ${s}.center - ${i};
              if (${l}) {
                metric = length(center);
              } else {
                float bias = 100.0; // reduce popping
                metric = dot(center, ${o}) + bias;
              }
            }
            target3 = floatToVec4(metric);
          `):[]}})}},Ts=class extends U{constructor({rgba8:t}){super({inTypes:{rgba8:"vec4"},inputs:{rgba8:t},statements:({inputs:e,outputs:n})=>[`target = ${e.rgba8??"vec4(0.0, 0.0, 0.0, 0.0)"};`]})}dynoOut(){return new G(this,"rgba8")}},mf=(t,e,n)=>new B({key:t,type:e,value:n}),yf=(t=!1,e)=>new _r({key:e,value:t}),gf=(t=0,e)=>new ol({key:e,value:t}),xf=(t=0,e)=>new Rt({key:e,value:t}),vf=(t=0,e)=>new qn({key:e,value:t}),wf=(t,e)=>new ll({key:e,value:t}),bf=(t,e)=>new cl({key:e,value:t}),_f=(t,e)=>new ul({key:e,value:t}),Tf=(t,e)=>new dl({key:e,value:t}),Sf=(t,e)=>new hl({key:e,value:t}),Ef=(t,e)=>new pl({key:e,value:t}),kf=(t,e)=>new fl({key:e,value:t}),Mf=(t,e)=>new tn({key:e,value:t}),Af=(t,e)=>new ml({key:e,value:t}),Rf=(t,e)=>new yl({key:e,value:t}),Df=(t,e)=>new gl({key:e,value:t}),$f=(t,e)=>new Wn({key:e,value:t}),If=(t,e)=>new xl({key:e,value:t}),Ff=(t,e)=>new vl({key:e,value:t}),zf=(t,e)=>new wl({key:e,value:t}),Cf=(t,e)=>new bl({key:e,value:t}),Pf=(t,e)=>new Ss({key:e,value:t}),Lf=(t,e)=>new _l({key:e,value:t}),Hf=(t,e)=>new Tl({key:e,value:t}),Uf=(t,e)=>new Sl({key:e,value:t}),Bf=(t,e)=>new El({key:e,value:t}),Vf=(t,e)=>new kl({key:e,value:t}),qf=(t,e)=>new Ml({key:e,value:t}),Nf=(t,e)=>new Al({key:e,value:t}),Of=(t,e)=>new ca({key:e,value:t}),Gf=(t,e)=>new Rl({key:e,value:t}),Wf=(t,e)=>new Dl({key:e,value:t}),jf=(t,e)=>new rt({key:e,value:t}),Qf=(t,e)=>new $l({key:t,value:e}),Xf=(t,e)=>new Il({key:e,value:t}),Kf=(t,e)=>new Fl({key:e,value:t}),Yf=(t,e)=>new zl({key:e,value:t}),Jf=(t,e)=>new Cl({key:e,value:t}),Zf=(t,e)=>new Pl({key:e,value:t}),em=(t,e)=>new Ll({key:e,value:t}),tm=(t,e)=>new Hl({key:e,value:t}),nm=(t,e)=>new Ul({key:e,value:t}),rm=(t,e)=>new Bl({key:e,value:t}),am=(t,e)=>new Vl({key:e,value:t}),B=class extends U{constructor({key:t,type:e,count:n,value:r,update:a,globals:s}){t=t??"value",super({outTypes:{[t]:e},update:()=>{if(a){let i=a(this.value);i!==void 0&&(this.value=i)}this.uniform.value=this.value},generate:({inputs:i,outputs:o})=>{let l=s?.({inputs:i,outputs:o})??[],c={},u=o[t];return u&&(l.push(`uniform ${hs(u,e,n)};`),c[u]=this.uniform),{globals:l,uniforms:c}}}),this.type=e,this.count=n,this.value=r,this.uniform={value:r},this.outKey=t}dynoOut(){return new G(this,this.outKey)}},_r=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"bool",value:e,update:n})}},ol=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"uint",value:e,update:n})}},Rt=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"int",value:e,update:n})}},qn=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"float",value:e,update:n})}},ll=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"bvec2",value:e,update:n})}},cl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"uvec2",value:e,update:n})}},ul=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"ivec2",value:e,update:n})}},dl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"vec2",value:e,update:n})}},hl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"bvec3",value:e,update:n})}},pl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"uvec3",value:e,update:n})}},fl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"ivec3",value:e,update:n})}},tn=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"vec3",value:e,update:n})}},ml=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"bvec4",value:e,update:n})}},yl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"uvec4",value:e,update:n})}},gl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"ivec4",value:e,update:n})}},Wn=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"vec4",value:e,update:n})}},xl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat2",value:e,update:n})}},vl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat2x2",value:e,update:n})}},wl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat2x3",value:e,update:n})}},bl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat2x4",value:e,update:n})}},Ss=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat3",value:e,update:n})}},_l=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat3x2",value:e,update:n})}},Tl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat3x3",value:e,update:n})}},Sl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat3x4",value:e,update:n})}},El=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat4",value:e,update:n})}},kl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat4x2",value:e,update:n})}},Ml=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat4x3",value:e,update:n})}},Al=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"mat4x4",value:e,update:n})}},ca=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"usampler2D",value:e,update:n})}},Rl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"isampler2D",value:e,update:n})}},Dl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"sampler2D",value:e,update:n})}},rt=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"usampler2DArray",value:e,update:n})}},$l=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"isampler2DArray",value:e,update:n})}},Il=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"sampler2DArray",value:e,update:n})}},Fl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"usampler3D",value:e,update:n})}},zl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"isampler3D",value:e,update:n})}},Cl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"sampler3D",value:e,update:n})}},Pl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"usamplerCube",value:e,update:n})}},Ll=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"isamplerCube",value:e,update:n})}},Hl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"samplerCube",value:e,update:n})}},Ul=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"sampler2DShadow",value:e,update:n})}},Bl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"sampler2DArrayShadow",value:e,update:n})}},Vl=class extends B{constructor({key:t,value:e,update:n}){super({key:t,type:"samplerCubeShadow",value:e,update:n})}},ua=class{constructor({graph:t,inputs:e,outputs:n,template:r,consoleLog:a}){this.graph=t,this.template=r,this.inputs=e??{},this.outputs=n??{};let s=new so({indent:this.template.indent});for(let o in this.outputs)this.outputs[o]&&s.declares.add(this.outputs[o]);let i=t.compile({inputs:this.inputs,outputs:this.outputs,compile:s});this.shader=r.generate({globals:s.globals,statements:i}),this.uniforms=s.uniforms,this.updaters=s.updaters,a&&(console.log("*** COMPILED SHADER",this.shader),console.log("*** UNIFORMS",this.uniforms))}prepareMaterial(){return sm(this)}update(){for(let t of this.updaters)t()}},fr=class{constructor(t){let e=t.match(/^([ \t]*)\{\{\s*GLOBALS\s*\}\}/m),n=t.match(/^([ \t]*)\{\{\s*STATEMENTS\s*\}\}/m);if(!e||!n)throw new Error("Template must contain {{ GLOBALS }} and {{ STATEMENTS }}");this.before=t.substring(0,e.index),this.between=t.substring(e.index+e[0].length,n.index),this.after=t.substring(n.index+n[0].length),this.indent=n[1]}generate({globals:t,statements:e}){return this.before+Array.from(t).join(`

`)+this.between+e.map(n=>this.indent+n).join(`
`)+this.after}},Pi=new WeakMap;function sm(t){let e=Pi.get(t);return e||(e=new St({glslVersion:Nt,vertexShader:fo,fragmentShader:t.shader,uniforms:t.uniforms}),Pi.set(t,e),e)}function Es(t,e,n="add"){let r=()=>{throw new Error(`Invalid ${n} types: ${t}, ${e}`)};if(t===e)return t;if(t==="int"){if(Oe(e))return e;r()}if(e==="int"){if(Oe(t))return t;r()}if(t==="uint"){if(Ge(e))return e;r()}if(e==="uint"){if(Ge(t))return t;r()}if(t==="float"){if(en(e))return e;r()}if(e==="float"){if(en(t))return t;r()}throw new Error(`Invalid ${n} types: ${t}, ${e}`)}function im(t,e){return Es(t,e,"sub")}function om(t,e){let n=()=>{throw new Error(`Invalid mul types: ${t}, ${e}`)},r=a=>a;if(t==="int"){if(Oe(e))return r(e);n()}if(e==="int"){if(Oe(t))return r(t);n()}if(t==="uint"){if(Ge(e))return r(e);n()}if(e==="uint"){if(Ge(t))return r(t);n()}if(t==="float"){if(en(e))return r(e);n()}if(e==="float"){if(en(t))return r(t);n()}if(Oe(t)||Ge(t)||Oe(e)||Ge(e)){if(t===e)return r(t);n()}if(t==="vec2"){if(e==="vec2"||dn(e))return r("vec2");if(e==="mat3x2")return r("vec3");if(e==="mat4x2")return r("vec4");n()}if(t==="vec3"){if(e==="mat2x3")return r("vec2");if(e==="vec3"||hn(e))return r("vec3");if(e==="mat4x3")return r("vec4");n()}if(t==="vec4"){if(e==="mat2x4")return r("vec2");if(e==="mat3x4")return r("vec3");if(e==="vec4"||pn(e))return r("vec4");n()}if(e==="vec2"){if(dn(t))return r("vec2");if(t==="mat2x3")return r("vec3");if(t==="mat2x4")return r("vec4");n()}if(e==="vec3"){if(t==="mat3x2")return r("vec2");if(hn(t))return r("vec3");if(t==="mat3x4")return r("vec4");n()}if(e==="vec4"){if(t==="mat4x2")return r("vec2");if(t==="mat4x3")return r("vec3");if(pn(t))return r("vec4");n()}if(dn(t)){if(dn(e))return r("mat2");if(e==="mat3x2")return r("mat3x2");if(e==="mat4x2")return r("mat4x2");n()}if(t==="mat2x3"){if(dn(e))return r("mat2x3");if(e==="mat3x2")return r("mat3");if(e==="mat4x2")return r("mat4x3");n()}if(t==="mat2x4"){if(dn(e))return r("mat2x4");if(e==="mat3x2")return r("mat3x4");if(e==="mat4x2")return r("mat4");n()}if(t==="mat3x2"){if(e==="mat2x3")return r("mat2");if(hn(e))return r("mat3x2");if(e==="mat4x3")return r("mat4x2");n()}if(hn(t)){if(e==="mat2x3")return r("mat2x3");if(hn(e))return r("mat3");if(e==="mat4x3")return r("mat4x3");n()}if(t==="mat3x4"){if(e==="mat2x3")return r("mat2x4");if(hn(e))return r("mat3x4");if(e==="mat4x3")return r("mat4");n()}if(t==="mat4x2"){if(e==="mat2x4")return r("mat2");if(e==="mat3x4")return r("mat3x2");if(pn(e))return r("mat4x2");n()}if(t==="mat4x3"){if(e==="mat2x4")return r("mat2x3");if(e==="mat3x4")return r("mat3");if(pn(e))return r("mat4x3");n()}if(pn(t)){if(e==="mat2x4")return r("mat2x4");if(e==="mat3x4")return r("mat3x4");if(pn(e))return r("mat4");n()}throw new Error(`Invalid mul types: ${t}, ${e}`)}function lm(t,e){return Es(t,e,"div")}function cm(t,e){if(t===e)return t;if(t==="int"){if(Oe(e))return e}else if(e==="int"){if(Oe(t))return t}else if(t==="uint"){if(Ge(e))return e}else if(e==="uint"&&Ge(t))return t;throw new Error(`Invalid imod types: ${t}, ${e}`)}function um(t,e){if(t===e||e==="float")return t;throw new Error(`Invalid mod types: ${t}, ${e}`)}function dm(t){return t}function hm(t){return t}function pm(t){return t}function fm(t){return t}function mm(t){return t}function ym(t){return t}function gm(t){return t}function xm(t){return t}function vm(t){return t}function wm(t){return t}function bm(t){return t}function _m(t){return t}function Tm(t){return t}function Sm(t){return t}function Em(t){return t}function km(t){return t}function ql(t,e,n="min"){if(t===e)return t;if(e==="float"){if(xr(t))return t}else if(e==="int"){if(Oe(t))return t}else if(e==="uint"&&Ge(t))return t;throw new Error(`Invalid ${n} types: ${t}, ${e}`)}function Mm(t,e){return ql(t,e,"max")}function Am(t,e,n){if(e==="float"){if(xr(t))return t}else if(e==="int"){if(Oe(t))return t}else if(e==="uint"&&Ge(t))return t;throw new Error(`Invalid clamp types: ${t}, ${e}`)}function Rm(t,e,n){if(n===t||n==="float"||n==="bool"&&t==="float"||n==="bvec2"&&t==="vec2"||n==="bvec3"&&t==="vec3"||n==="bvec4"&&t==="vec4")return t;throw new Error(`Invalid mix types: ${t}, ${e}, ${n}`)}function Dm(t,e){if(t===e||e==="float")return e;throw new Error(`Invalid step types: ${t}, ${e}`)}function $m(t,e,n){if(t===e&&(t===n||t==="float"))return n;throw new Error(`Invalid smoothstep types: ${t}, ${e}, ${n}`)}function Nl(t,e="isNan"){if(t==="float")return"bool";if(t==="vec2")return"bvec2";if(t==="vec3")return"bvec3";if(t==="vec4")return"bvec4";throw new Error(`Invalid ${e} types: ${t}`)}function Im(t){return Nl(t,"isInf")}var _n=(t,e)=>new Ol({a:t,b:e}),Tn=(t,e)=>new Gl({a:t,b:e}),Dt=(t,e)=>new Wl({a:t,b:e}),Fm=(t,e)=>new jl({a:t,b:e}),zm=(t,e)=>new Ql({a:t,b:e}),Cm=(t,e)=>new Xl({a:t,b:e}),Pm=t=>new Kl({a:t}).outputs,Lm=t=>new Yl({a:t}),Hm=t=>new Jl({a:t}),Um=t=>new Zl({a:t}),Bm=t=>new ec({a:t}),Vm=t=>new tc({a:t}),qm=t=>new nc({a:t}),Nm=t=>new rc({a:t}),Om=t=>new ac({a:t}),Gm=(t,e)=>new sc({a:t,b:e}),Wm=t=>new ic({a:t}),jm=t=>new oc({a:t}),Qm=t=>new lc({a:t}),Xm=t=>new cc({a:t}),Km=t=>new uc({a:t}),Ym=t=>new dc({a:t}),Jm=t=>new hc({a:t}),Zm=(t,e)=>new pc({a:t,b:e}),ey=(t,e)=>new fc({a:t,b:e}),ty=(t,e,n)=>new mc({a:t,min:e,max:n}),ny=(t,e,n)=>new yc({a:t,b:e,t:n}),ry=(t,e)=>new gc({edge:t,x:e}),ay=(t,e,n)=>new xc({edge0:t,edge1:e,x:n}),sy=t=>new vc({a:t}),iy=t=>new wc({a:t}),Ol=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"sum",outTypeFunc:Es}),this.statements=({inputs:n,outputs:r})=>[`${r.sum} = ${n.a} + ${n.b};`]}},Gl=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"difference",outTypeFunc:im}),this.statements=({inputs:n,outputs:r})=>[`${r.difference} = ${n.a} - ${n.b};`]}},Wl=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"product",outTypeFunc:om}),this.statements=({inputs:n,outputs:r})=>[`${r.product} = ${n.a} * ${n.b};`]}},jl=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"quotient",outTypeFunc:lm}),this.statements=({inputs:n,outputs:r})=>[`${r.quotient} = ${n.a} / ${n.b};`]}},Ql=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"remainder",outTypeFunc:cm}),this.statements=({inputs:n,outputs:r})=>[`${r.remainder} = ${n.a} % ${n.b};`]}},Xl=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"remainder",outTypeFunc:um}),this.statements=({inputs:n,outputs:r})=>[`${r.remainder} = mod(${n.a}, ${n.b});`]}},Kl=class extends U{constructor({a:t}){let e={a:re(t)},n=e.a;super({inTypes:e,outTypes:{fract:n,integer:n},inputs:{a:t}}),this.statements=({inputs:r,outputs:a})=>[`${a.fract} = modf(${r.a}, ${a.integer});`]}},Yl=class extends C{constructor({a:t}){super({a:t,outKey:"neg",outTypeFunc:dm}),this.statements=({inputs:e,outputs:n})=>[`${n.neg} = -${e.a};`]}},Jl=class extends C{constructor({a:t}){super({a:t,outKey:"abs",outTypeFunc:hm}),this.statements=({inputs:e,outputs:n})=>[`${n.abs} = abs(${e.a});`]}},Zl=class extends C{constructor({a:t}){super({a:t,outKey:"sign",outTypeFunc:pm}),this.statements=({inputs:e,outputs:n})=>[`${n.sign} = sign(${e.a});`]}},ec=class extends C{constructor({a:t}){super({a:t,outKey:"floor",outTypeFunc:fm}),this.statements=({inputs:e,outputs:n})=>[`${n.floor} = floor(${e.a});`]}},tc=class extends C{constructor({a:t}){super({a:t,outKey:"ceil",outTypeFunc:mm}),this.statements=({inputs:e,outputs:n})=>[`${n.ceil} = ceil(${e.a});`]}},nc=class extends C{constructor({a:t}){super({a:t,outKey:"trunc",outTypeFunc:ym}),this.statements=({inputs:e,outputs:n})=>[`${n.trunc} = trunc(${e.a});`]}},rc=class extends C{constructor({a:t}){super({a:t,outKey:"round",outTypeFunc:gm}),this.statements=({inputs:e,outputs:n})=>[`${n.round} = round(${e.a});`]}},ac=class extends C{constructor({a:t}){super({a:t,outKey:"fract",outTypeFunc:xm}),this.statements=({inputs:e,outputs:n})=>[`${n.fract} = fract(${e.a});`]}},sc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"power",outTypeFunc:vm}),this.statements=({inputs:n,outputs:r})=>[`${r.power} = pow(${n.a}, ${n.b});`]}},ic=class extends C{constructor({a:t}){super({a:t,outKey:"exp",outTypeFunc:wm}),this.statements=({inputs:e,outputs:n})=>[`${n.exp} = exp(${e.a});`]}},oc=class extends C{constructor({a:t}){super({a:t,outKey:"exp2",outTypeFunc:bm}),this.statements=({inputs:e,outputs:n})=>[`${n.exp2} = exp2(${e.a});`]}},lc=class extends C{constructor({a:t}){super({a:t,outKey:"log",outTypeFunc:_m}),this.statements=({inputs:e,outputs:n})=>[`${n.log} = log(${e.a});`]}},cc=class extends C{constructor({a:t}){super({a:t,outKey:"log2",outTypeFunc:Tm}),this.statements=({inputs:e,outputs:n})=>[`${n.log2} = log2(${e.a});`]}},uc=class extends C{constructor({a:t}){super({a:t,outKey:"sqr",outTypeFunc:Sm}),this.statements=({inputs:e,outputs:n})=>[`${n.sqr} = ${e.a} * ${e.a};`]}},dc=class extends C{constructor({a:t}){super({a:t,outKey:"sqrt",outTypeFunc:Em}),this.statements=({inputs:e,outputs:n})=>[`${n.sqrt} = sqrt(${e.a});`]}},hc=class extends C{constructor({a:t}){super({a:t,outKey:"inversesqrt",outTypeFunc:km}),this.statements=({inputs:e,outputs:n})=>[`${n.inversesqrt} = inversesqrt(${e.a});`]}},pc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"min",outTypeFunc:ql}),this.statements=({inputs:n,outputs:r})=>[`${r.min} = min(${n.a}, ${n.b});`]}},fc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"max",outTypeFunc:Mm}),this.statements=({inputs:n,outputs:r})=>[`${r.max} = max(${n.a}, ${n.b});`]}},mc=class extends kn{constructor({a:t,min:e,max:n}){super({a:t,b:e,c:n,outKey:"clamp",outTypeFunc:Am}),this.statements=({inputs:r,outputs:a})=>{let{a:s,b:i,c:o}=r;return[`${a.clamp} = clamp(${s}, ${i}, ${o});`]}}},yc=class extends kn{constructor({a:t,b:e,t:n}){super({a:t,b:e,c:n,outKey:"mix",outTypeFunc:Rm}),this.statements=({inputs:r,outputs:a})=>{let{a:s,b:i,c:o}=r;return[`${a.mix} = mix(${s}, ${i}, ${o});`]}}},gc=class extends se{constructor({edge:t,x:e}){super({a:t,b:e,outKey:"step",outTypeFunc:Dm}),this.statements=({inputs:n,outputs:r})=>{let{a,b:s}=n;return[`${r.step} = step(${a}, ${s});`]}}},xc=class extends kn{constructor({edge0:t,edge1:e,x:n}){super({a:t,b:e,c:n,outKey:"smoothstep",outTypeFunc:$m}),this.statements=({inputs:r,outputs:a})=>{let{a:s,b:i,c:o}=r;return[`${a.smoothstep} = smoothstep(${s}, ${i}, ${o});`]}}},vc=class extends C{constructor({a:t}){super({a:t,outKey:"isNan",outTypeFunc:Nl}),this.statements=({inputs:e,outputs:n})=>[`${n.isNan} = isNan(${e.a});`]}},wc=class extends C{constructor({a:t}){super({a:t,outKey:"isInf",outTypeFunc:Im}),this.statements=({inputs:e,outputs:n})=>[`${n.isInf} = isInf(${e.a});`]}},oy=(t,e)=>new bc({a:t,b:e}),ly=(t,e)=>new _c({a:t,b:e}),cy=(t,e)=>new Tc({a:t,b:e}),uy=t=>new Sc({a:t}),dy=(t,e)=>new Pc({a:t,b:e}),hy=(t,e)=>new Lc({a:t,b:e}),py=(t,e)=>new Ec({a:t,b:e}),fy=(t,e)=>new kc({a:t,b:e}),my=(t,e)=>new Mc({a:t,b:e}),yy=(t,e)=>new Ac({a:t,b:e}),gy=(t,e)=>new Rc({a:t,b:e}),xy=(t,e)=>new Dc({a:t,b:e}),vy=t=>new $c({a:t}),wy=t=>new Ic({a:t}),by=(t,e,n)=>new Fc({cond:t,t:e,f:n}),_y=t=>new Cc({a:t}),bc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>n,outKey:"and"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.and==="bool"?[`${r.and} = ${n.a} && ${n.b};`]:[`${r.and} = ${n.a} & ${n.b};`]}},_c=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>n,outKey:"or"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.or==="bool"?[`${r.or} = ${n.a} || ${n.b};`]:[`${r.or} = ${n.a} | ${n.b};`]}},Tc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>n,outKey:"xor"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.xor==="bool"?[`${r.xor} = ${n.a} ^^ ${n.b};`]:[`${r.xor} = ${n.a} ^ ${n.b};`]}},Sc=class extends C{constructor({a:t}){super({a:t,outTypeFunc:e=>e,outKey:"not"}),this.statements=({inputs:e,outputs:n})=>this.outTypes.not==="bool"?[`${n.not} = !${e.a};`]:[`${n.not} = not(${e.a});`]}},Ec=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>da(n,"lessThan"),outKey:"lessThan"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.lessThan==="bool"?[`${r.lessThan} = ${n.a} < ${n.b};`]:[`${r.lessThan} = lessThan(${n.a}, ${n.b});`]}},kc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>da(n,"lessThanEqual"),outKey:"lessThanEqual"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.lessThanEqual==="bool"?[`${r.lessThanEqual} = ${n.a} <= ${n.b};`]:[`${r.lessThanEqual} = lessThanEqual(${n.a}, ${n.b});`]}},Mc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>da(n,"greaterThan"),outKey:"greaterThan"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.greaterThan==="bool"?[`${r.greaterThan} = ${n.a} > ${n.b};`]:[`${r.greaterThan} = greaterThan(${n.a}, ${n.b});`]}},Ac=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>da(n,"greaterThanEqual"),outKey:"greaterThanEqual"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.greaterThanEqual==="bool"?[`${r.greaterThanEqual} = ${n.a} >= ${n.b};`]:[`${r.greaterThanEqual} = greaterThanEqual(${n.a}, ${n.b});`]}},Rc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:zc,outKey:"equal"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.equal==="bool"?[`${r.equal} = ${n.a} == ${n.b};`]:[`${r.equal} = equal(${n.a}, ${n.b});`]}},Dc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:Ty,outKey:"notEqual"}),this.statements=({inputs:n,outputs:r})=>this.outTypes.notEqual==="bool"?[`${r.notEqual} = ${n.a} != ${n.b};`]:[`${r.notEqual} = notEqual(${n.a}, ${n.b});`]}},$c=class extends C{constructor({a:t}){super({a:t,outTypeFunc:e=>"bool",outKey:"any"}),this.statements=({inputs:e,outputs:n})=>[`${n.any} = any(${e.a});`]}},Ic=class extends C{constructor({a:t}){super({a:t,outTypeFunc:e=>"bool",outKey:"all"}),this.statements=({inputs:e,outputs:n})=>[`${n.all} = all(${e.a});`]}},Fc=class extends kn{constructor({cond:t,t:e,f:n}){super({a:t,b:e,c:n,outKey:"select",outTypeFunc:(r,a,s)=>a}),this.statements=({inputs:r,outputs:a})=>{let{a:s,b:i,c:o}=r;return[`${a.select} = (${s}) ? (${i}) : (${o});`]}}};function da(t,e){if(En(t))return"bool";if(t==="ivec2"||t==="uvec2"||t==="vec2")return"bvec2";if(t==="ivec3"||t==="uvec3"||t==="vec3")return"bvec3";if(t==="ivec4"||t==="uvec4"||t==="vec4")return"bvec4";throw new Error(`Invalid ${e} type: ${t}`)}function zc(t,e="equal"){if(En(t))return"bool";if(Sn(t))return t;if(t==="ivec2"||t==="uvec2"||t==="vec2")return"bvec2";if(t==="ivec3"||t==="uvec3"||t==="vec3")return"bvec3";if(t==="ivec4"||t==="uvec4"||t==="vec4")return"bvec4";throw new Error(`Invalid ${e} type: ${t}`)}function Ty(t){return zc(t,"notEqual")}function Sy(t){if(Sn(t))return"bool";if(Oe(t))return"int";if(Ge(t))return"uint";throw new Error(`Invalid compXor type: ${t}`)}var Cc=class extends C{constructor({a:t}){let e=Sy(re(t));super({a:t,outTypeFunc:n=>e,outKey:"compXor"}),this.statements=({inputs:n,outputs:r})=>{if(En(this.outTypes.compXor))return[`${r.compXor} = ${n.a};`];let a=(On(e)?["x","y"]:Gn(e)?["x","y","z"]:["x","y","z","w"]).map(i=>`${n.a}.${i}`),s=Sn(e)?"^^":"^";return[`${r.compXor} = ${a.join(` ${s} `)};`]}}},Pc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>n,outKey:"shr"}),this.statements=({inputs:n,outputs:r})=>[`${r.shr} = ${n.a} >> ${n.b};`]}},Lc=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outTypeFunc:(n,r)=>n,outKey:"shl"}),this.statements=({inputs:n,outputs:r})=>[`${r.shl} = ${n.a} << ${n.b};`]}},Ey=t=>new qc({value:t}),ky=t=>new Nc({value:t}),My=t=>new Oc({value:t}),Hc=t=>new Gc({value:t}),Ay=t=>new Wc({value:t}),Ry=t=>new jc({value:t}),Dy=t=>new Qc({value:t}),$y=t=>new Xc({value:t}),Iy=t=>new Kc({value:t}),Fy=t=>new Yc({value:t}),zy=t=>new Jc({value:t}),Cy=t=>new Zc({value:t}),Py=t=>new eu({value:t}),Uc=t=>new tu({value:t}),Bc=t=>new nu({value:t}),Vc=t=>new ru({value:t}),Ly=t=>new au({value:t}),Hy=t=>new su({value:t}),Uy=t=>new iu({value:t}),By=t=>new ou({value:t}),Vy=t=>new lu({value:t}),qy=t=>new cu({value:t}),Ny=t=>new uu({value:t}),Oy=t=>new du({value:t}),Gy=t=>new hu({value:t}),Wy=t=>new pu({value:t}),jy=t=>new fu({value:t}),Qy=t=>new mu({value:t}),Xy=t=>new yu({value:t}),Ky=t=>new gu({value:t}),Fe=class extends C{constructor({value:t,outType:e,outKey:n}){super({a:t,outTypeFunc:()=>e,outKey:n}),this.statements=({inputs:r,outputs:a})=>[`${a[n]} = ${ro(e)}(${r.a});`]}},qc=class extends Fe{constructor({value:t}){super({value:t,outType:"bool",outKey:"bool"})}},Nc=class extends Fe{constructor({value:t}){super({value:t,outType:"int",outKey:"int"})}},Oc=class extends Fe{constructor({value:t}){super({value:t,outType:"uint",outKey:"uint"})}},Gc=class extends Fe{constructor({value:t}){super({value:t,outType:"float",outKey:"float"})}},Wc=class extends Fe{constructor({value:t}){super({value:t,outType:"bvec2",outKey:"bvec2"})}},jc=class extends Fe{constructor({value:t}){super({value:t,outType:"bvec3",outKey:"bvec3"})}},Qc=class extends Fe{constructor({value:t}){super({value:t,outType:"bvec4",outKey:"bvec4"})}},Xc=class extends Fe{constructor({value:t}){super({value:t,outType:"ivec2",outKey:"ivec2"})}},Kc=class extends Fe{constructor({value:t}){super({value:t,outType:"ivec3",outKey:"ivec3"})}},Yc=class extends Fe{constructor({value:t}){super({value:t,outType:"ivec4",outKey:"ivec4"})}},Jc=class extends Fe{constructor({value:t}){super({value:t,outType:"uvec2",outKey:"uvec2"})}},Zc=class extends Fe{constructor({value:t}){super({value:t,outType:"uvec3",outKey:"uvec3"})}},eu=class extends Fe{constructor({value:t}){super({value:t,outType:"uvec4",outKey:"uvec4"})}},tu=class extends Fe{constructor({value:t}){super({value:t,outType:"vec2",outKey:"vec2"})}},nu=class extends Fe{constructor({value:t}){super({value:t,outType:"vec3",outKey:"vec3"})}},ru=class extends Fe{constructor({value:t}){super({value:t,outType:"vec4",outKey:"vec4"})}},au=class extends Fe{constructor({value:t}){super({value:t,outType:"mat2",outKey:"mat2"})}},su=class extends Fe{constructor({value:t}){super({value:t,outType:"mat3",outKey:"mat3"})}},iu=class extends Fe{constructor({value:t}){super({value:t,outType:"mat4",outKey:"mat4"})}},ou=class extends C{constructor({value:t}){super({a:t,outKey:"int",outTypeFunc:()=>"int"}),this.statements=({inputs:e,outputs:n})=>[`${n.int} = floatBitsToInt(${e.a});`]}},lu=class extends C{constructor({value:t}){super({a:t,outKey:"uint",outTypeFunc:()=>"uint"}),this.statements=({inputs:e,outputs:n})=>[`${n.uint} = floatBitsToUint(${e.a});`]}},cu=class extends C{constructor({value:t}){super({a:t,outKey:"float",outTypeFunc:()=>"float"}),this.statements=({inputs:e,outputs:n})=>[`${n.float} = intBitsToFloat(${e.a});`]}},uu=class extends C{constructor({value:t}){super({a:t,outKey:"float",outTypeFunc:()=>"float"}),this.statements=({inputs:e,outputs:n})=>[`${n.float} = uintBitsToFloat(${e.a});`]}},du=class extends C{constructor({value:t}){super({a:t,outKey:"uint",outTypeFunc:()=>"uint"}),this.statements=({inputs:e,outputs:n})=>[`${n.uint} = packSnorm2x16(${e.a});`]}},hu=class extends C{constructor({value:t}){super({a:t,outKey:"vec2",outTypeFunc:()=>"vec2"}),this.statements=({inputs:e,outputs:n})=>[`${n.vec2} = unpackSnorm2x16(${e.a});`]}},pu=class extends C{constructor({value:t}){super({a:t,outKey:"uint",outTypeFunc:()=>"uint"}),this.statements=({inputs:e,outputs:n})=>[`${n.uint} = packUnorm2x16(${e.a});`]}},fu=class extends C{constructor({value:t}){super({a:t,outKey:"vec2",outTypeFunc:()=>"vec2"}),this.statements=({inputs:e,outputs:n})=>[`${n.vec2} = unpackUnorm2x16(${e.a});`]}},mu=class extends C{constructor({value:t}){super({a:t,outKey:"uint",outTypeFunc:()=>"uint"}),this.statements=({inputs:e,outputs:n})=>[`${n.uint} = packHalf2x16(${e.a});`]}},yu=class extends C{constructor({value:t}){super({a:t,outKey:"vec2",outTypeFunc:()=>"vec2"}),this.statements=({inputs:e,outputs:n})=>[`${n.vec2} = unpackHalf2x16(${e.a});`]}},gu=class extends C{constructor({value:t}){super({a:t,outKey:"rgba8",outTypeFunc:()=>"vec4"}),this.statements=({inputs:e,outputs:n})=>[`uvec4 uRgba = uvec4(${e.a} & 0xffu, (${e.a} >> 8u) & 0xffu, (${e.a} >> 16u) & 0xffu, (${e.a} >> 24u) & 0xffu);`,`${n.rgba8} = vec4(uRgba) / 255.0;`]}},Yy=t=>new xu({a:t}),Jy=(t,e)=>new vu({a:t,b:e}),Zy=(t,e)=>new wu({a:t,b:e}),eg=(t,e)=>new bu({a:t,b:e}),mr=t=>new _u({a:t}),tg=(t,e,n)=>new Eu({a:t,b:e,c:n}),ng=(t,e)=>new ku({incident:t,normal:e}),rg=(t,e,n)=>new Mu({incident:t,normal:e,eta:n}),ag=t=>new Fu({vector:t}),ha=({vector:t,vectorType:e,x:n,y:r,z:a,w:s,r:i,g:o,b:l,a:c})=>new zu({vector:t,vectorType:e,x:n,y:r,z:a,w:s,r:i,g:o,b:l,a:c}),sg=t=>new Tu({a:t}),ig=(t,e)=>new Su({a:t,b:e}),og=(t,e)=>new Cu({vector:t,select:e}),lg=(t,e)=>new Au({a:t,b:e}),cg=(t,e)=>new Ru({a:t,b:e}),ug=t=>new Du({a:t}),dg=t=>new $u({a:t}),hg=t=>new Iu({a:t}),xu=class extends C{constructor({a:t}){super({a:t,outTypeFunc:e=>"float",outKey:"length"}),this.statements=({inputs:e,outputs:n})=>[`${n.length} = length(${e.a});`]}},vu=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"distance",outTypeFunc:(n,r)=>"float"}),this.statements=({inputs:n,outputs:r})=>[`${r.distance} = distance(${n.a}, ${n.b});`]}},wu=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"dot",outTypeFunc:(n,r)=>"float"}),this.statements=({inputs:n,outputs:r})=>[`${r.dot} = dot(${n.a}, ${n.b});`]}},bu=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"cross",outTypeFunc:(n,r)=>"vec3"}),this.statements=({inputs:n,outputs:r})=>[`${r.cross} = cross(${n.a}, ${n.b});`]}},_u=class extends C{constructor({a:t}){super({a:t,outTypeFunc:e=>e,outKey:"normalize"}),this.statements=({inputs:e,outputs:n})=>[`${n.normalize} = normalize(${e.a});`]}};function pg(t){if(t==="vec3")return"vec2";if(t==="vec4")return"vec3";throw new Error("Invalid type")}var Tu=class extends C{constructor({a:t}){super({a:t,outTypeFunc:e=>pg(e),outKey:"projected"}),this.statements=({inputs:e,outputs:n})=>{if(this.inTypes.a==="vec3")return[`${n.projected} = ${e.a}.xy / ${e.a}.z;`];if(this.inTypes.a==="vec4")return[`${n.projected} = ${e.a}.xyz / ${e.a}.w;`];throw new Error("Invalid type")}}};function fg(t){if(t==="float")return"vec2";if(t==="vec2")return"vec3";if(t==="vec3")return"vec4";throw new Error("Invalid type")}var Su=class extends se{constructor({a:t,b:e}){let n=fg(re(t));super({a:t,b:e,outKey:"extend",outTypeFunc:()=>n}),this.statements=({inputs:r,outputs:a})=>[`${a.extend} = ${n}(${r.a}, ${r.b});`]}},Eu=class extends kn{constructor({a:t,b:e,c:n}){super({a:t,b:e,c:n,outKey:"forward",outTypeFunc:(r,a,s)=>r}),this.statements=({inputs:r,outputs:a})=>[`${a.forward} = faceforward(${r.a}, ${r.b}, ${r.c});`]}},ku=class extends se{constructor({incident:t,normal:e}){super({a:t,b:e,outKey:"reflection",outTypeFunc:(n,r)=>n}),this.statements=({inputs:n,outputs:r})=>[`${r.reflection} = reflect(${n.a}, ${n.b});`]}},Mu=class extends kn{constructor({incident:t,normal:e,eta:n}){super({a:t,b:e,c:n,outKey:"refraction",outTypeFunc:(r,a,s)=>r}),this.statements=({inputs:r,outputs:a})=>[`${a.refraction} = refract(${r.a}, ${r.b}, ${r.c});`]}},Au=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"product",outTypeFunc:(n,r)=>n}),this.statements=({inputs:n,outputs:r})=>[`${r.product} = matrixCompMult(${t}, ${e});`]}};function mg(t,e){if(t==="vec2"){if(e==="vec2")return"mat2";if(e==="vec3")return"mat3x2";if(e==="vec4")return"mat4x2"}if(t==="vec3"){if(e==="vec2")return"mat2x3";if(e==="vec3")return"mat3";if(e==="vec4")return"mat4x3"}if(t==="vec4"){if(e==="vec2")return"mat2x4";if(e==="vec3")return"mat3x4";if(e==="vec4")return"mat4"}throw new Error(`Invalid outer type: ${t}, ${e}`)}var Ru=class extends se{constructor({a:t,b:e}){super({a:t,b:e,outKey:"outer",outTypeFunc:mg}),this.statements=({inputs:n,outputs:r})=>[`${r.outer} = outerProduct(${n.a}, ${n.b});`]}};function yg(t){if(t==="mat2")return"mat2";if(t==="mat3")return"mat3";if(t==="mat4")return"mat4";if(t==="mat2x2")return"mat2x2";if(t==="mat2x3")return"mat3x2";if(t==="mat2x4")return"mat4x2";if(t==="mat3x2")return"mat2x3";if(t==="mat3x3")return"mat3x3";if(t==="mat3x4")return"mat4x3";if(t==="mat4x2")return"mat2x4";if(t==="mat4x3")return"mat3x4";if(t==="mat4x4")return"mat4x4";throw new Error(`Invalid transpose type: ${t}`)}var Du=class extends C{constructor({a:t}){super({a:t,outKey:"transpose",outTypeFunc:yg}),this.statements=({inputs:e,outputs:n})=>[`${n.transpose} = transpose(${e.a});`]}},$u=class extends C{constructor({a:t}){super({a:t,outKey:"det",outTypeFunc:e=>"float"}),this.statements=({inputs:e,outputs:n})=>[`${n.det} = determinant(${e.a});`]}},Iu=class extends C{constructor({a:t}){super({a:t,outKey:"inverse",outTypeFunc:e=>e}),this.statements=({inputs:e,outputs:n})=>[`${n.inverse} = inverse(${t});`]}};function gg(t){let e=n=>n;switch(t){case"vec2":return e({x:"float",y:"float",r:"float",g:"float"});case"vec3":return e({x:"float",y:"float",z:"float",r:"float",g:"float",b:"float"});case"vec4":return e({x:"float",y:"float",z:"float",w:"float",r:"float",g:"float",b:"float",a:"float"});case"ivec2":return e({x:"int",y:"int",r:"int",g:"int"});case"ivec3":return e({x:"int",y:"int",z:"int",r:"int",g:"int",b:"int"});case"ivec4":return e({x:"int",y:"int",z:"int",w:"int",r:"int",g:"int",b:"int",a:"int"});case"uvec2":return e({x:"uint",y:"uint",r:"uint",g:"uint"});case"uvec3":return e({x:"uint",y:"uint",z:"uint",r:"uint",g:"uint",b:"uint"});case"uvec4":return e({x:"uint",y:"uint",z:"uint",w:"uint",r:"uint",g:"uint",b:"uint",a:"uint"});default:throw new Error(`Invalid vector type: ${t}`)}}var Fu=class extends U{constructor({vector:t}){let e={vector:re(t)},n=gg(e.vector);super({inTypes:e,outTypes:n,inputs:{vector:t}}),this.statements=({inputs:r,outputs:a})=>{let{x:s,y:i,z:o,w:l,r:c,g:u,b:d,a:h}=a,{vector:p}=r;return[s?`${s} = ${p}.x;`:null,i?`${i} = ${p}.y;`:null,o?`${o} = ${p}.z;`:null,l?`${l} = ${p}.w;`:null,c?`${c} = ${p}.r;`:null,u?`${u} = ${p}.g;`:null,d?`${d} = ${p}.b;`:null,h?`${h} = ${p}.a;`:null].filter(Boolean)}}},zu=class extends U{constructor({vector:t,vectorType:e,x:n,y:r,z:a,w:s,r:i,g:o,b:l,a:c}){if(!t&&!e)throw new Error("Either vector or vectorType must be provided");let u=e??re(t),d=eo(u),h=to(u),p={vector:u,x:d,y:d,r:d,g:d},f={vector:t,x:n,y:r,r:i,g:o};h>=3&&(Object.assign(p,{z:d,b:d}),Object.assign(f,{z:a,b:l})),h>=4&&(Object.assign(p,{w:d,a:d}),Object.assign(f,{w:s,a:c})),super({inTypes:p,outTypes:{vector:u},inputs:f}),this.statements=({inputs:y,outputs:x})=>{let{vector:g}=x,{vector:v,x:w,y:T,z:S,w:D,r:I,g:H,b,a:$}=y,R=[`${g}.x = ${w??I??(v?`${v}.x`:ar(d))};`,`${g}.y = ${T??H??(v?`${v}.y`:ar(d))};`];return h>=3&&R.push(`${g}.z = ${S??b??(v?`${v}.z`:ar(d))};`),h>=4&&R.push(`${g}.w = ${D??$??(v?`${v}.w`:ar(d))};`),R}}dynoOut(){return new G(this,"vector")}};function xg(t,e){let n=null;if(xr(t)?n=e.length===1?"float":e.length===2?"vec2":e.length===3?"vec3":e.length===4?"vec4":null:Oe(t)?n=e.length===1?"int":e.length===2?"ivec2":e.length===3?"ivec3":e.length===4?"ivec4":null:Ge(t)&&(n=e.length===1?"uint":e.length===2?"uvec2":e.length===3?"uvec3":e.length===4?"uvec4":null),n==null)throw new Error(`Invalid swizzle: ${e}`);return n}var Cu=class extends C{constructor({vector:t,select:e}){super({a:t,outKey:"swizzle",outTypeFunc:n=>xg(n,e)}),this.statements=({inputs:n,outputs:r})=>[`${r.swizzle} = ${n.a}.${e};`]}},vg=(t,e,n)=>new Bu({index:t,from:e,to:n}),wg=t=>new jn({value:t}),bg=t=>new vt({state:t}),_g=t=>new wt({state:t}),Pu=t=>new Vu({value:t}),Lu=t=>new qu({value:t}),Hu=t=>new Nu({value:t}),Uu=t=>new Ou({value:t}),Tg=t=>new Gu({value:t}),Sg=t=>new Wu({value:t}),Eg=t=>new ju({value:t}),kg=t=>new Qu({value:t}),Mg=(t,e,n)=>new Xu({z:t,zNear:e,zFar:n}).outputs.depth,Ag=t=>new Ku({index:t}),Bu=class extends U{constructor({from:t,to:e,index:n}){super({inTypes:{from:"int",to:"int",index:"int"},outTypes:{index:"int"},inputs:{from:t,to:e,index:n},statements:({inputs:r,outputs:a})=>[`${a.index} = ${r.index} - ${r.from} + ${r.to};`]})}dynoOut(){return new G(this,"index")}},vt=class extends U{constructor({state:t}){let e=re(t);super({inTypes:{state:e},outTypes:{state:"uint"},inputs:{state:t},globals:()=>[fe(`
          uint pcg_next(uint state) {
            return state * 747796405u + 2891336453u;
          }
        `)],statements:({inputs:n,outputs:r})=>{let a=e==="uint"?`${n.state}`:e==="int"?`uint(${n.state})`:`floatBitsToUint(${n.state})`;return[`${r.state} = pcg_next(${a});`]}})}dynoOut(){return new G(this,"state")}},wt=class extends U{constructor({state:t}){super({inTypes:{state:"uint"},outTypes:{hash:"uint"},inputs:{state:t},globals:()=>[fe(`
          uint pcg_hash(uint state) {
            uint hash = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
            return (hash >> 22u) ^ hash;
          }
        `)],statements:({inputs:e,outputs:n})=>[`${n.hash} = pcg_hash(${e.state});`]})}dynoOut(){return new G(this,"hash")}},jn=class extends U{constructor({value:t}){let e=re(t),n=no(e);super({inTypes:{value:e},outTypes:{state:"uint"},inputs:{value:t},globals:()=>[fe(`
          uint pcg_mix(uint value) {
            return value;
          }
          uint pcg_mix(uvec2 value) {
            return value.x + 0x9e3779b9u * value.y;
          }
          uint pcg_mix(uvec3 value) {
            return value.x + 0x9e3779b9u * value.y + 0x85ebca6bu * value.z;
          }
          uint pcg_mix(uvec4 value) {
            return value.x + 0x9e3779b9u * value.y + 0x85ebca6bu * value.z + 0xc2b2ae35u * value.w;
          }
        `)],statements:({inputs:r,outputs:a})=>{let s=Ge(e)?`${r.value}`:Oe(e)?`${n}(${r.value})`:`floatBitsToUint(${r.value})`;return[`${n} bits = ${s};`,`${a.state} = pcg_mix(bits);`]}})}dynoOut(){return new G(this,"state")}},Vu=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"uint"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");let n=new jn({value:e}).outputs.state;return n=new vt({state:n}).outputs.state,new wt({state:n}).outputs}})}dynoOut(){return new G(this,"hash")}},qu=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"uvec2"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");let n=new jn({value:e}).outputs.state;n=new vt({state:n}).outputs.state;let r=new wt({state:n}).outputs.hash;n=new vt({state:n}).outputs.state;let a=new wt({state:n}).outputs.hash;return{hash:ha({vectorType:"uvec2",x:r,y:a})}}})}dynoOut(){return new G(this,"hash")}},Nu=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"uvec3"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");let n=new jn({value:e}).outputs.state;n=new vt({state:n}).outputs.state;let r=new wt({state:n}).outputs.hash;n=new vt({state:n}).outputs.state;let a=new wt({state:n}).outputs.hash;n=new vt({state:n}).outputs.state;let s=new wt({state:n}).outputs.hash;return{hash:ha({vectorType:"uvec3",x:r,y:a,z:s})}}})}dynoOut(){return new G(this,"hash")}},Ou=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"uvec4"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");let n=new jn({value:e}).outputs.state;n=new vt({state:n}).outputs.state;let r=new wt({state:n}).outputs.hash;n=new vt({state:n}).outputs.state;let a=new wt({state:n}).outputs.hash;n=new vt({state:n}).outputs.state;let s=new wt({state:n}).outputs.hash;n=new vt({state:n}).outputs.state;let i=new wt({state:n}).outputs.hash;return{hash:ha({vectorType:"uvec4",x:r,y:a,z:s,w:i})}}})}dynoOut(){return new G(this,"hash")}},Gu=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"float"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");return{hash:Dt(Hc(Pu(e)),jt("float",1/2**32))}}})}dynoOut(){return new G(this,"hash")}},Wu=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"vec2"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");return{hash:Dt(Uc(Lu(e)),jt("float",1/2**32))}}})}dynoOut(){return new G(this,"hash")}},ju=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"vec3"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");return{hash:Dt(Bc(Hu(e)),jt("float",1/2**32))}}})}dynoOut(){return new G(this,"hash")}},Qu=class extends Ut{constructor({value:t}){super({inTypes:{value:re(t)},outTypes:{hash:"vec4"},inputs:{value:t},construct:({value:e})=>{if(!e)throw new Error("value is required");return{hash:Dt(Vc(Uu(e)),jt("float",1/2**32))}}})}dynoOut(){return new G(this,"hash")}},Xu=class extends U{constructor({z:t,zNear:e,zFar:n}){super({inTypes:{z:"float",zNear:"float",zFar:"float"},outTypes:{depth:"float"},inputs:{z:t,zNear:e,zFar:n},statements:({inputs:r,outputs:a})=>[`float clamped = clamp(${r.z}, ${r.zNear}, ${r.zFar});`,`${a.depth} = (log2(clamped + 1.0) - log2(${r.zNear} + 1.0)) / (log2(${r.zFar} + 1.0) - log2(${r.zNear} + 1.0));`]})}dynoOut(){return new G(this,"depth")}},Ku=class extends U{constructor({index:t}){super({inTypes:{index:"int"},outTypes:{color:"vec3"},inputs:{index:t},statements:({inputs:e,outputs:n})=>[`${n.color} = debugColorHue(uint(${e.index}));`]})}dynoOut(){return new G(this,"color")}},Yu=(t,{scale:e,scales:n,rotate:r,translate:a})=>new Zu({position:t,scale:e,scales:n,rotate:r,translate:a}).outputs.position,Ju=(t,{scale:e,scales:n,rotate:r})=>new ed({dir:t,scale:e,scales:n,rotate:r}).outputs.dir,Rg=(t,{rotate:e})=>new td({quaternion:t,rotate:e}).outputs.quaternion,Zu=class extends U{constructor({position:t,scale:e,scales:n,rotate:r,translate:a}){super({inTypes:{position:"vec3",scale:"float",scales:"vec3",rotate:"vec4",translate:"vec3"},outTypes:{position:"vec3"},inputs:{position:t,scale:e,scales:n,rotate:r,translate:a},statements:({inputs:s,outputs:i})=>{let{position:o}=i;if(!o)return[];let{scale:l,scales:c,rotate:u,translate:d}=s;return[`${o} = ${s.position??"vec3(0.0, 0.0, 0.0)"};`,l?`${o} *= ${l};`:null,c?`${o} *= ${c};`:null,u?`${o} = quatVec(${u}, ${o});`:null,d?`${o} += ${d};`:null].filter(Boolean)}})}},ed=class extends U{constructor({dir:t,scale:e,scales:n,rotate:r}){super({inTypes:{dir:"vec3",scale:"float",scales:"vec3",rotate:"vec4"},outTypes:{dir:"vec3"},inputs:{dir:t,scale:e,scales:n,rotate:r},statements:({inputs:a,outputs:s})=>{let{dir:i}=s;if(!i)return[];let{scale:o,scales:l,rotate:c}=a;return[`${i} = ${a.dir??"vec3(0.0, 0.0, 0.0)"};`,o?`${i} *= ${o};`:null,l?`${i} *= ${l};`:null,c?`${i} = quatVec(${c}, ${i});`:null].filter(Boolean)}})}},td=class extends U{constructor({quaternion:t,rotate:e}){super({inTypes:{quaternion:"vec4",rotate:"vec4"},outTypes:{quaternion:"vec4"},inputs:{quaternion:t,rotate:e},statements:({inputs:n,outputs:r})=>{let{quaternion:a}=r;return a?[`${a} = ${n.quaternion??"vec4(0.0, 0.0, 0.0, 1.0)"};`,e?`${a} = quatQuat(${n.rotate}, ${a});`:null].filter(Boolean):[]}})}},Dg=()=>{throw new Error("Not implemented")},$g=()=>{throw new Error("Not implemented")},Ig=()=>{throw new Error("Not implemented")},Fg=()=>{throw new Error("Not implemented")},zg=()=>{throw new Error("Not implemented")},Cg=()=>{throw new Error("Not implemented")},Pg=(t,e)=>new nd({texture:t,lod:e}),Lg=(t,e,n)=>new rd({texture:t,coord:e,bias:n}),Hg=(t,e,n)=>new ad({texture:t,coord:e,lod:n}),nd=class extends U{constructor({texture:t,lod:e}){let n=re(t);super({inTypes:{texture:n,lod:"int"},outTypes:{size:sd(n)},inputs:{texture:t,lod:e},statements:({inputs:r,outputs:a})=>[`${a.size} = textureSize(${r.texture}, ${r.lod??"0"});`]})}dynoOut(){return new G(this,"size")}},rd=class extends U{constructor({texture:t,coord:e,bias:n}){let r=re(t);super({inTypes:{texture:r,coord:Ug(r),bias:"float"},outTypes:{sample:id(r)},inputs:{texture:t,coord:e,bias:n},statements:({inputs:a,outputs:s})=>[`${s.sample} = texture(${a.texture}, ${a.coord}${a.bias?`, ${a.bias}`:""});`]})}dynoOut(){return new G(this,"sample")}},ad=class extends U{constructor({texture:t,coord:e,lod:n}){let r=re(t);super({inTypes:{texture:r,coord:sd(r),lod:"int"},outTypes:{texel:id(r)},inputs:{texture:t,coord:e,lod:n},statements:({inputs:a,outputs:s})=>[`${s.texel} = texelFetch(${a.texture}, ${a.coord}, ${a.lod??"0"});`]})}dynoOut(){return new G(this,"texel")}};function sd(t){switch(t){case"sampler2D":case"usampler2D":case"isampler2D":case"samplerCube":case"usamplerCube":case"isamplerCube":case"sampler2DShadow":case"samplerCubeShadow":return"ivec2";case"sampler3D":case"usampler3D":case"isampler3D":case"sampler2DArray":case"usampler2DArray":case"isampler2DArray":case"sampler2DArrayShadow":return"ivec3";default:throw new Error(`Invalid texture type: ${t}`)}}function Ug(t){switch(t){case"sampler2D":case"usampler2D":case"isampler2D":return"vec2";case"sampler3D":case"usampler3D":case"isampler3D":case"samplerCube":case"usamplerCube":case"isamplerCube":case"sampler2DArray":case"usampler2DArray":case"isampler2DArray":case"sampler2DShadow":return"vec3";case"samplerCubeShadow":case"sampler2DArrayShadow":return"vec4";default:throw new Error(`Invalid texture type: ${t}`)}}function id(t){switch(t){case"sampler2D":case"sampler2DArray":case"sampler3D":case"samplerCube":case"sampler2DShadow":return"vec4";case"usampler2D":case"usampler2DArray":case"usampler3D":case"usamplerCube":return"uvec4";case"isampler2D":case"isampler2DArray":case"isampler3D":case"isamplerCube":return"ivec4";case"samplerCubeShadow":case"sampler2DArrayShadow":return"float";default:throw new Error(`Invalid texture type: ${t}`)}}var Bg=t=>new od({degrees:t}),Vg=t=>new ld({radians:t}),qg=t=>new cd({radians:t}),Ng=t=>new ud({radians:t}),Og=t=>new dd({radians:t}),Gg=t=>new hd({sin:t}),Wg=t=>new pd({cos:t}),jg=t=>new fd({tan:t}),Qg=(t,e)=>new md({y:t,x:e}),Xg=t=>new yd({x:t}),Kg=t=>new gd({x:t}),Yg=t=>new xd({x:t}),Jg=t=>new vd({x:t}),Zg=t=>new wd({x:t}),ex=t=>new bd({x:t}),od=class extends C{constructor({degrees:t}){super({a:t,outTypeFunc:e=>e,outKey:"radians"}),this.statements=({inputs:e,outputs:n})=>[`${n.radians} = radians(${e.a});`]}},ld=class extends C{constructor({radians:t}){super({a:t,outTypeFunc:e=>e,outKey:"degrees"}),this.statements=({inputs:e,outputs:n})=>[`${n.degrees} = degrees(${e.a});`]}},cd=class extends C{constructor({radians:t}){super({a:t,outTypeFunc:e=>e,outKey:"sin"}),this.statements=({inputs:e,outputs:n})=>[`${n.sin} = sin(${e.a});`]}},ud=class extends C{constructor({radians:t}){super({a:t,outTypeFunc:e=>e,outKey:"cos"}),this.statements=({inputs:e,outputs:n})=>[`${n.cos} = cos(${e.a});`]}},dd=class extends C{constructor({radians:t}){super({a:t,outTypeFunc:e=>e,outKey:"tan"}),this.statements=({inputs:e,outputs:n})=>[`${n.tan} = tan(${e.a});`]}},hd=class extends C{constructor({sin:t}){super({a:t,outTypeFunc:e=>e,outKey:"asin"}),this.statements=({inputs:e,outputs:n})=>[`${n.asin} = asin(${e.a});`]}},pd=class extends C{constructor({cos:t}){super({a:t,outTypeFunc:e=>e,outKey:"acos"}),this.statements=({inputs:e,outputs:n})=>[`${n.acos} = acos(${e.a});`]}},fd=class extends C{constructor({tan:t}){super({a:t,outTypeFunc:e=>e,outKey:"atan"}),this.statements=({inputs:e,outputs:n})=>[`${n.atan} = atan(${e.a});`]}},md=class extends se{constructor({y:t,x:e}){super({a:t,b:e,outTypeFunc:(n,r)=>n,outKey:"atan2"}),this.statements=({inputs:n,outputs:r})=>[`${r.atan2} = atan2(${n.a}, ${n.b});`]}},yd=class extends C{constructor({x:t}){super({a:t,outTypeFunc:e=>e,outKey:"sinh"}),this.statements=({inputs:e,outputs:n})=>[`${n.sinh} = sinh(${e.a});`]}},gd=class extends C{constructor({x:t}){super({a:t,outTypeFunc:e=>e,outKey:"cosh"}),this.statements=({inputs:e,outputs:n})=>[`${n.cosh} = cosh(${e.a});`]}},xd=class extends C{constructor({x:t}){super({a:t,outTypeFunc:e=>e,outKey:"tanh"}),this.statements=({inputs:e,outputs:n})=>[`${n.tanh} = tanh(${e.a});`]}},vd=class extends C{constructor({x:t}){super({a:t,outTypeFunc:e=>e,outKey:"asinh"}),this.statements=({inputs:e,outputs:n})=>[`${n.asinh} = asinh(${e.a});`]}},wd=class extends C{constructor({x:t}){super({a:t,outTypeFunc:e=>e,outKey:"acosh"}),this.statements=({inputs:e,outputs:n})=>[`${n.acosh} = acosh(${e.a});`]}},bd=class extends C{constructor({x:t}){super({a:t,outTypeFunc:e=>e,outKey:"atanh"}),this.statements=({inputs:e,outputs:n})=>[`${n.atanh} = atanh(${e.a});`]}},ce=Ni({Abs:()=>Jl,Acos:()=>pd,Acosh:()=>wd,Add:()=>Ol,All:()=>Ic,And:()=>bc,Any:()=>$c,Asin:()=>hd,Asinh:()=>vd,Atan:()=>fd,Atan2:()=>md,Atanh:()=>bd,BVec2:()=>Wc,BVec3:()=>jc,BVec4:()=>Qc,BinaryOp:()=>se,Bool:()=>qc,Ceil:()=>tc,Clamp:()=>mc,Combine:()=>zu,CombineCovSplat:()=>Ko,CombineGsplat:()=>qo,CompMult:()=>Au,CompXor:()=>Cc,Compilation:()=>so,Cos:()=>ud,Cosh:()=>gd,CovSplat:()=>Ve,Cross:()=>bu,DebugColorHue:()=>Ku,Degrees:()=>ld,Determinant:()=>$u,Distance:()=>vu,Div:()=>jl,Dot:()=>wu,Dyno:()=>U,DynoBlock:()=>Ut,DynoBool:()=>_r,DynoBvec2:()=>ll,DynoBvec3:()=>hl,DynoBvec4:()=>ml,DynoConst:()=>ao,DynoFloat:()=>qn,DynoInt:()=>Rt,DynoIsampler2D:()=>Rl,DynoIsampler2DArray:()=>$l,DynoIsampler3D:()=>zl,DynoIsamplerCube:()=>Ll,DynoIvec2:()=>ul,DynoIvec3:()=>fl,DynoIvec4:()=>gl,DynoLiteral:()=>Vn,DynoMat2:()=>xl,DynoMat2x2:()=>vl,DynoMat2x3:()=>wl,DynoMat2x4:()=>bl,DynoMat3:()=>Ss,DynoMat3x2:()=>_l,DynoMat3x3:()=>Tl,DynoMat3x4:()=>Sl,DynoMat4:()=>El,DynoMat4x2:()=>kl,DynoMat4x3:()=>Ml,DynoMat4x4:()=>Al,DynoOutput:()=>G,DynoProgram:()=>ua,DynoProgramTemplate:()=>fr,DynoRemapIndex:()=>Bu,DynoSampler2D:()=>Dl,DynoSampler2DArray:()=>Il,DynoSampler2DArrayShadow:()=>Bl,DynoSampler2DShadow:()=>Ul,DynoSampler3D:()=>Cl,DynoSamplerCube:()=>Hl,DynoSamplerCubeShadow:()=>Vl,DynoUint:()=>ol,DynoUniform:()=>B,DynoUsampler2D:()=>ca,DynoUsampler2DArray:()=>rt,DynoUsampler3D:()=>Fl,DynoUsamplerCube:()=>Pl,DynoUvec2:()=>cl,DynoUvec3:()=>pl,DynoUvec4:()=>yl,DynoValue:()=>Zt,DynoVec2:()=>dl,DynoVec3:()=>tn,DynoVec4:()=>Wn,Equal:()=>Rc,Exp:()=>ic,Exp2:()=>oc,ExtendVec:()=>Su,FaceForward:()=>Eu,Float:()=>Gc,FloatBitsToInt:()=>ou,FloatBitsToUint:()=>lu,Floor:()=>ec,Fract:()=>ac,GreaterThan:()=>Mc,GreaterThanEqual:()=>Ac,Gsplat:()=>he,GsplatNormal:()=>Oo,GsplatToCovSplat:()=>Bo,GsplatXAxis:()=>Go,GsplatYAxis:()=>Wo,GsplatZAxis:()=>jo,Hash:()=>Vu,Hash2:()=>qu,Hash3:()=>Nu,Hash4:()=>Ou,HashFloat:()=>Gu,HashVec2:()=>Wu,HashVec3:()=>ju,HashVec4:()=>Qu,IMod:()=>Ql,IVec2:()=>Xc,IVec3:()=>Kc,IVec4:()=>Yc,Int:()=>Nc,IntBitsToFloat:()=>cu,Inverse:()=>Iu,InverseSqrt:()=>hc,IsInf:()=>wc,IsNan:()=>vc,Length:()=>xu,LessThan:()=>Ec,LessThanEqual:()=>kc,Log:()=>lc,Log2:()=>cc,Mat2:()=>au,Mat3:()=>su,Mat4:()=>iu,Max:()=>fc,Min:()=>pc,Mix:()=>yc,Mod:()=>Xl,Modf:()=>Kl,Mul:()=>Wl,Neg:()=>Yl,Normalize:()=>_u,NormalizedDepth:()=>Xu,Not:()=>Sc,NotEqual:()=>Dc,NumCovSplats:()=>Ho,NumExtSplats:()=>Po,NumPackedSplats:()=>Io,Or:()=>_c,Outer:()=>Ru,OutputCovSplat:()=>al,OutputExtCovSplat:()=>il,OutputExtendedSplat:()=>sl,OutputPackedSplat:()=>rl,OutputRgba8:()=>Ts,PackHalf2x16:()=>mu,PackSnorm2x16:()=>du,PackUnorm2x16:()=>pu,PagedSplatTexCoord:()=>Jo,PcgHash:()=>wt,PcgMix:()=>jn,PcgNext:()=>vt,Pow:()=>sc,ProjectH:()=>Tu,Radians:()=>od,ReadCovSplat:()=>Uo,ReadExtSplat:()=>Lo,ReadPackedSplat:()=>zo,ReadPackedSplatRange:()=>Co,ReflectVec:()=>ku,RefractVec:()=>Mu,Round:()=>rc,Select:()=>Fc,Shl:()=>Lc,Shr:()=>Pc,Sign:()=>Zl,SimpleCast:()=>Fe,Sin:()=>cd,Sinh:()=>yd,Smoothstep:()=>xc,SplatTexCoord:()=>Yo,Split:()=>Fu,SplitCovSplat:()=>Xo,SplitGsplat:()=>Vo,Sqr:()=>uc,Sqrt:()=>dc,Step:()=>gc,Sub:()=>Gl,Swizzle:()=>Cu,TCovSplats:()=>Mo,TExtSplats:()=>xs,TPackedSplats:()=>oa,Tan:()=>dd,Tanh:()=>xd,TexelFetch:()=>ad,Texture:()=>rd,TextureSize:()=>nd,TransformDir:()=>ed,TransformGsplat:()=>Qo,TransformPosition:()=>Zu,TransformQuaternion:()=>td,Transpose:()=>Du,TrinaryOp:()=>kn,Trunc:()=>nc,UVec2:()=>Jc,UVec3:()=>Zc,UVec4:()=>eu,Uint:()=>Oc,UintBitsToFloat:()=>uu,UintToRgba8:()=>gu,UnaryOp:()=>C,UnpackHalf2x16:()=>yu,UnpackSnorm2x16:()=>hu,UnpackUnorm2x16:()=>fu,Vec2:()=>tu,Vec3:()=>nu,Vec4:()=>ru,Xor:()=>Tc,abs:()=>Hm,acos:()=>Wg,acosh:()=>Zg,add:()=>_n,all:()=>wy,and:()=>oy,any:()=>vy,arrayIndex:()=>zg,arrayLength:()=>Cg,asin:()=>Gg,asinh:()=>Jg,atan:()=>jg,atan2:()=>Qg,atanh:()=>ex,bool:()=>Ey,bvec2:()=>Ay,bvec3:()=>Ry,bvec4:()=>Dy,ceil:()=>Vm,clamp:()=>ty,combine:()=>ha,combineCovSplat:()=>bs,combineGsplat:()=>bn,comment:()=>Fg,compMult:()=>lg,compXor:()=>_y,cos:()=>Ng,cosh:()=>Kg,cross:()=>eg,debugColorHue:()=>Ag,defineCovSplat:()=>nn,defineExtSplats:()=>ws,defineGsplat:()=>Le,defineGsplatNormal:()=>No,definePackedSplats:()=>la,degrees:()=>Vg,determinant:()=>dg,distance:()=>Jy,div:()=>Fm,dot:()=>Zy,dyno:()=>ds,dynoBlock:()=>ot,dynoBool:()=>yf,dynoBvec2:()=>wf,dynoBvec3:()=>Sf,dynoBvec4:()=>Af,dynoConst:()=>jt,dynoDeclare:()=>hs,dynoFloat:()=>vf,dynoFor:()=>Ig,dynoIf:()=>Dg,dynoInt:()=>xf,dynoIsampler2D:()=>Gf,dynoIsampler2DArray:()=>Qf,dynoIsampler3D:()=>Yf,dynoIsamplerCube:()=>em,dynoIvec2:()=>_f,dynoIvec3:()=>kf,dynoIvec4:()=>Df,dynoLiteral:()=>qh,dynoMat2:()=>If,dynoMat2x2:()=>Ff,dynoMat2x3:()=>zf,dynoMat2x4:()=>Cf,dynoMat3:()=>Pf,dynoMat3x2:()=>Lf,dynoMat3x3:()=>Hf,dynoMat3x4:()=>Uf,dynoMat4:()=>Bf,dynoMat4x2:()=>Vf,dynoMat4x3:()=>qf,dynoMat4x4:()=>Nf,dynoSampler2D:()=>Wf,dynoSampler2DArray:()=>Xf,dynoSampler2DArrayShadow:()=>rm,dynoSampler2DShadow:()=>nm,dynoSampler3D:()=>Jf,dynoSamplerCube:()=>tm,dynoSamplerCubeShadow:()=>am,dynoSwitch:()=>$g,dynoUint:()=>gf,dynoUsampler2D:()=>Of,dynoUsampler2DArray:()=>jf,dynoUsampler3D:()=>Kf,dynoUsamplerCube:()=>Zf,dynoUvec2:()=>bf,dynoUvec3:()=>Ef,dynoUvec4:()=>Rf,dynoVec2:()=>Tf,dynoVec3:()=>Mf,dynoVec4:()=>$f,equal:()=>gy,exp:()=>Wm,exp2:()=>jm,extendVec:()=>ig,faceforward:()=>tg,float:()=>Hc,floatBitsToInt:()=>By,floatBitsToUint:()=>Vy,floor:()=>Bm,fract:()=>Om,greaterThan:()=>my,greaterThanEqual:()=>yy,gsplatNormal:()=>sf,gsplatToCovSplat:()=>ta,gsplatXAxis:()=>of,gsplatYAxis:()=>lf,gsplatZAxis:()=>cf,hash:()=>Pu,hash2:()=>Lu,hash3:()=>Hu,hash4:()=>Uu,hashFloat:()=>Tg,hashVec2:()=>Sg,hashVec3:()=>Eg,hashVec4:()=>kg,imod:()=>zm,int:()=>ky,intBitsToFloat:()=>qy,inverse:()=>hg,inversesqrt:()=>Jm,isAllFloatType:()=>en,isBoolType:()=>Sn,isFloatType:()=>xr,isInf:()=>iy,isIntType:()=>Oe,isMat2:()=>dn,isMat3:()=>hn,isMat4:()=>pn,isMatFloatType:()=>Zi,isNan:()=>sy,isScalarType:()=>En,isUintType:()=>Ge,isVector2Type:()=>On,isVector3Type:()=>Gn,isVector4Type:()=>vr,isVectorType:()=>Uh,ivec2:()=>$y,ivec3:()=>Iy,ivec4:()=>Fy,length:()=>Yy,lessThan:()=>py,lessThanEqual:()=>fy,literalNegOne:()=>Oh,literalOne:()=>Nh,literalZero:()=>ar,log:()=>Qm,log2:()=>Xm,mat2:()=>Ly,mat3:()=>Hy,mat4:()=>Uy,max:()=>ey,min:()=>Zm,mix:()=>ny,mod:()=>Cm,modf:()=>Pm,mul:()=>Dt,neg:()=>Lm,normalize:()=>mr,normalizedDepth:()=>Mg,not:()=>uy,notEqual:()=>xy,numCovSplats:()=>rf,numExtSplats:()=>nf,numPackedSplats:()=>tf,numberAsFloat:()=>K,numberAsInt:()=>$e,numberAsUint:()=>Ie,or:()=>ly,outer:()=>cg,outputCovSplat:()=>Zo,outputCovSplatDepth:()=>nl,outputExtCovSplat:()=>is,outputExtendedSplat:()=>el,outputPackedSplat:()=>_s,outputRgba8:()=>hf,outputSplatDepth:()=>tl,packHalf2x16:()=>Qy,packSnorm2x16:()=>Oy,packUnorm2x16:()=>Wy,pagedSplatTexCoord:()=>ss,pcgHash:()=>_g,pcgMix:()=>wg,pcgNext:()=>bg,pow:()=>Gm,projectH:()=>sg,radians:()=>Bg,readCovSplat:()=>af,readExtSplat:()=>Do,readPackedSplat:()=>Ao,readPackedSplatRange:()=>Ro,reflectVec:()=>ng,refractVec:()=>rg,remapIndex:()=>vg,round:()=>Nm,sameSizeIvec:()=>Vh,sameSizeUvec:()=>no,sameSizeVec:()=>Bh,select:()=>by,shl:()=>hy,shr:()=>dy,sign:()=>Um,sin:()=>qg,sinh:()=>Xg,smoothstep:()=>ay,splatTexCoord:()=>vs,split:()=>ag,splitCovSplat:()=>na,splitGsplat:()=>ct,sqr:()=>Km,sqrt:()=>Ym,step:()=>ry,sub:()=>Tn,swizzle:()=>og,tan:()=>Og,tanh:()=>Yg,texelFetch:()=>Hg,texture:()=>Lg,textureSize:()=>Pg,transformDir:()=>Ju,transformGsplat:()=>$o,transformPos:()=>Yu,transformQuat:()=>Rg,transpose:()=>ug,trunc:()=>qm,typeLiteral:()=>ro,uint:()=>My,uintBitsToFloat:()=>Ny,uintToRgba8:()=>Ky,uniform:()=>mf,unindent:()=>fe,unindentLines:()=>Y,unpackHalf2x16:()=>Xy,unpackSnorm2x16:()=>Gy,unpackUnorm2x16:()=>jy,uvec2:()=>zy,uvec3:()=>Cy,uvec4:()=>Py,valType:()=>re,vec2:()=>Uc,vec3:()=>Bc,vec4:()=>Vc,vectorDim:()=>to,vectorElementType:()=>eo,xor:()=>cy}),tx=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
precision highp isampler2D;
precision highp sampler2DArray;
precision highp usampler2DArray;
precision highp isampler2DArray;
precision highp sampler3D;
precision highp usampler3D;
precision highp isampler3D;

#include <splatDefines>

uniform uint targetLayer;
uniform int targetBase;
uniform int targetCount;

out uvec4 target;

{{ GLOBALS }}

void produceSplat(int _index) {
    {{ STATEMENTS }}
}

void main() {
    int targetIndex = int(targetLayer << SPLAT_TEX_LAYER_BITS) + int(uint(gl_FragCoord.y) << SPLAT_TEX_WIDTH_BITS) + int(gl_FragCoord.x);
    int index = targetIndex - targetBase;

    target = uvec4(0u, 0u, 0u, 0u);
    if ((index >= 0) && (index < targetCount)) {
        produceSplat(index);
    }
}`,nx=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
precision highp isampler2D;
precision highp sampler2DArray;
precision highp usampler2DArray;
precision highp isampler2DArray;
precision highp sampler3D;
precision highp usampler3D;
precision highp isampler3D;

#include <splatDefines>

uniform uint targetLayer;
uniform int targetBase;
uniform int targetCount;

layout(location = 0) out uvec4 target;
layout(location = 1) out vec4 target3;

{{ GLOBALS }}

void produceSplat(int _index) {
    {{ STATEMENTS }}
}

void main() {
    int targetIndex = int(targetLayer << SPLAT_TEX_LAYER_BITS) + int(uint(gl_FragCoord.y) << SPLAT_TEX_WIDTH_BITS) + int(gl_FragCoord.x);
    int index = targetIndex - targetBase;

    
    target = uvec4(0u, 0u, 0u, 0u);

    
    target3 = floatToVec4(1.0 / 0.0);

    if ((index >= 0) && (index < targetCount)) {
        produceSplat(index);
    }
}`,rx=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
precision highp isampler2D;
precision highp sampler2DArray;
precision highp usampler2DArray;
precision highp isampler2DArray;
precision highp sampler3D;
precision highp usampler3D;
precision highp isampler3D;

#include <splatDefines>

uniform uint targetLayer;
uniform int targetBase;
uniform int targetCount;

layout(location = 0) out uvec4 target;
layout(location = 1) out uvec4 target2;
layout(location = 2) out vec4 target3;

{{ GLOBALS }}

void produceSplat(int _index) {
    {{ STATEMENTS }}
}

void main() {
    int targetIndex = int(targetLayer << SPLAT_TEX_LAYER_BITS) + int(uint(gl_FragCoord.y) << SPLAT_TEX_WIDTH_BITS) + int(gl_FragCoord.x);
    int index = targetIndex - targetBase;

    
    target = uvec4(0u, 0u, 0u, 0u);
    target2 = uvec4(0u, 0u, 0u, 0u);

    
    target3 = floatToVec4(1.0 / 0.0);

    if ((index >= 0) && (index < targetCount)) {
        produceSplat(index);
    }
}`,ax=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
precision highp isampler2D;
precision highp sampler2DArray;
precision highp usampler2DArray;
precision highp isampler2DArray;
precision highp sampler3D;
precision highp usampler3D;
precision highp isampler3D;

#include <splatDefines>

uniform uint targetLayer;
uniform int targetBase;
uniform int targetCount;

out vec4 target;

{{ GLOBALS }}

void computeReadback(int _index) {
    {{ STATEMENTS }}
}

void main() {
    int targetIndex = int(targetLayer << SPLAT_TEX_LAYER_BITS) + int(uint(gl_FragCoord.y) << SPLAT_TEX_WIDTH_BITS) + int(gl_FragCoord.x);
    int index = targetIndex - targetBase;

    if ((index >= 0) && (index < targetCount)) {
        computeReadback(index);
    } else {
        target = vec4(0.0, 0.0, 0.0, 0.0);
    }
}`,sx=`const float LN_SCALE_MIN = -12.0;
const float LN_SCALE_MAX = 9.0;

const uint SPLAT_TEX_WIDTH_BITS = 11u;
const uint SPLAT_TEX_HEIGHT_BITS = 11u;
const uint SPLAT_TEX_DEPTH_BITS = 11u;
const uint SPLAT_TEX_LAYER_BITS = SPLAT_TEX_WIDTH_BITS + SPLAT_TEX_HEIGHT_BITS;

const uint SPLAT_TEX_WIDTH = 1u << SPLAT_TEX_WIDTH_BITS;
const uint SPLAT_TEX_HEIGHT = 1u << SPLAT_TEX_HEIGHT_BITS;
const uint SPLAT_TEX_DEPTH = 1u << SPLAT_TEX_DEPTH_BITS;

const uint SPLAT_TEX_WIDTH_MASK = SPLAT_TEX_WIDTH - 1u;
const uint SPLAT_TEX_HEIGHT_MASK = SPLAT_TEX_HEIGHT - 1u;
const uint SPLAT_TEX_DEPTH_MASK = SPLAT_TEX_DEPTH - 1u;

const uint F16_INF = 0x7c00u;
const float PI = 3.1415926535897932384626433832795;

const float INFINITY = 1.0 / 0.0;
const float NEG_INFINITY = -INFINITY;

float sqr(float x) {
    return x * x;
}

float pow4(float x) {
    float x2 = x * x;
    return x2 * x2;
}

float pow8(float x) {
    float x4 = pow4(x);
    return x4 * x4;
}

vec3 srgbToLinear(vec3 rgb) {
    return pow(rgb, vec3(2.2));
}

vec3 linearToSrgb(vec3 rgb) {
    return pow(rgb, vec3(1.0 / 2.2));
}

uint encodeQuatOctXy88R8(vec4 q) {
    
    if (q.w < 0.0) {
        q = -q;
    }
    
    float theta = 2.0 * acos(q.w);
    float halfTheta = theta * 0.5;
    float s = sin(halfTheta);
    
    vec3 axis = (abs(s) < 1e-6) ? vec3(1.0, 0.0, 0.0) : q.xyz / s;
    
    
    
    float sum = abs(axis.x) + abs(axis.y) + abs(axis.z);
    vec2 p = vec2(axis.x, axis.y) / sum;
    
    if (axis.z < 0.0) {
        float oldPx = p.x;
        p.x = (1.0 - abs(p.y)) * (p.x >= 0.0 ? 1.0 : -1.0);
        p.y = (1.0 - abs(oldPx)) * (p.y >= 0.0 ? 1.0 : -1.0);
    }
    
    float u_f = p.x * 0.5 + 0.5;
    float v_f = p.y * 0.5 + 0.5;
    
    uint quantU = uint(clamp(round(u_f * 255.0), 0.0, 255.0));
    uint quantV = uint(clamp(round(v_f * 255.0), 0.0, 255.0));
    
    
    
    uint angleInt = uint(clamp(round((theta / 3.14159265359) * 255.0), 0.0, 255.0));
    
    
    return (angleInt << 16u) | (quantV << 8u) | quantU;
}

vec4 decodeQuatOctXy88R8(uint encoded) {
    
    uint quantU = encoded & uint(0xFFu);               
    uint quantV = (encoded >> 8u) & uint(0xFFu);         
    uint angleInt = encoded >> 16u;                      

    
    float u_f = float(quantU) / 255.0;
    float v_f = float(quantV) / 255.0;
    vec2 f = vec2(u_f * 2.0 - 1.0, v_f * 2.0 - 1.0);

    vec3 axis = vec3(f.xy, 1.0 - abs(f.x) - abs(f.y));
    float t = max(-axis.z, 0.0);
    axis.x += (axis.x >= 0.0) ? -t : t;
    axis.y += (axis.y >= 0.0) ? -t : t;
    axis = normalize(axis);
    
    
    float theta = (float(angleInt) / 255.0) * 3.14159265359;
    float halfTheta = theta * 0.5;
    float s = sin(halfTheta);
    float w = cos(halfTheta);
    
    return vec4(axis * s, w);
}

uint encodeQuatOctXy1010R12(vec4 q) {
    
    if (q.w < 0.0) {
        q = -q;
    }
    
    float halfTheta = acos(q.w);
    float theta = 2.0 * halfTheta;
    float s = sin(halfTheta);
    
    vec3 axis = (abs(s) < 1e-6) ? vec3(1.0, 0.0, 0.0) : q.xyz / s;
    
    
    
    float sum = abs(axis.x) + abs(axis.y) + abs(axis.z);
    vec2 p = vec2(axis.x, axis.y) / sum;
    
    if (axis.z < 0.0) {
        float oldPx = p.x;
        p.x = (1.0 - abs(p.y)) * (p.x >= 0.0 ? 1.0 : -1.0);
        p.y = (1.0 - abs(oldPx)) * (p.y >= 0.0 ? 1.0 : -1.0);
    }
    
    float u_f = p.x * 0.5 + 0.5;
    float v_f = p.y * 0.5 + 0.5;
    
    uint quantU = uint(clamp(round(u_f * 1023.0), 0.0, 1023.0));
    uint quantV = uint(clamp(round(v_f * 1023.0), 0.0, 1023.0));
    
    
    
    uint angleInt = uint(clamp(round((theta / PI) * 4095.0), 0.0, 4095.0));
    
    
    return (angleInt << 20u) | (quantV << 10u) | quantU;
}

vec4 decodeQuatOctXy1010R12(uint encoded) {
    
    uint quantU = encoded & uint(0x3FFu);               
    uint quantV = (encoded >> 10u) & uint(0x3FFu);         
    uint angleInt = encoded >> 20u;                      

    
    float u_f = float(quantU) / 1023.0;
    float v_f = float(quantV) / 1023.0;
    vec2 f = vec2(u_f * 2.0 - 1.0, v_f * 2.0 - 1.0);

    vec3 axis = vec3(f.xy, 1.0 - abs(f.x) - abs(f.y));
    float t = max(-axis.z, 0.0);
    axis.x += (axis.x >= 0.0) ? -t : t;
    axis.y += (axis.y >= 0.0) ? -t : t;
    axis = normalize(axis);
    
    
    float theta = (float(angleInt) / 4095.0) * PI;
    float halfTheta = theta * 0.5;
    float s = sin(halfTheta);
    float w = cos(halfTheta);
    
    return vec4(axis * s, w);
}

uvec4 packSplatEncoding(
    vec3 center, vec3 scales, vec4 quaternion, vec4 rgba, vec4 rgbMinMaxLnScaleMinMax
) {
    float rgbMin = rgbMinMaxLnScaleMinMax.x;
    float rgbMax = rgbMinMaxLnScaleMinMax.y;
    vec3 encRgb = (rgba.rgb - vec3(rgbMin)) / (rgbMax - rgbMin);
    uvec4 uRgba = uvec4(round(clamp(vec4(encRgb, rgba.a) * 255.0, 0.0, 255.0)));

    uint uQuat = encodeQuatOctXy88R8(quaternion);
    
    
    uvec3 uQuat3 = uvec3(uQuat & 0xffu, (uQuat >> 8u) & 0xffu, (uQuat >> 16u) & 0xffu);

    
    float lnScaleMin = rgbMinMaxLnScaleMinMax.z;
    float lnScaleMax = rgbMinMaxLnScaleMinMax.w;
    float lnScaleScale = 254.0 / (lnScaleMax - lnScaleMin);
    uvec3 uScales = uvec3(
        (scales.x == 0.0) ? 0u : uint(round(clamp((log(scales.x) - lnScaleMin) * lnScaleScale, 0.0, 254.0))) + 1u,
        (scales.y == 0.0) ? 0u : uint(round(clamp((log(scales.y) - lnScaleMin) * lnScaleScale, 0.0, 254.0))) + 1u,
        (scales.z == 0.0) ? 0u : uint(round(clamp((log(scales.z) - lnScaleMin) * lnScaleScale, 0.0, 254.0))) + 1u
    );

    
    uint word0 = uRgba.r | (uRgba.g << 8u) | (uRgba.b << 16u) | (uRgba.a << 24u);
    uint word1 = packHalf2x16(center.xy);
    uint word2 = packHalf2x16(vec2(center.z, 0.0)) | (uQuat3.x << 16u) | (uQuat3.y << 24u);
    uint word3 = uScales.x | (uScales.y << 8u) | (uScales.z << 16u) | (uQuat3.z << 24u);
    return uvec4(word0, word1, word2, word3);
}

uvec4 packSplat(vec3 center, vec3 scales, vec4 quaternion, vec4 rgba) {
    return packSplatEncoding(center, scales, quaternion, rgba, vec4(0.0, 1.0, LN_SCALE_MIN, LN_SCALE_MAX));
}

void unpackSplatEncoding(uvec4 packedData, out vec3 center, out vec3 scales, out vec4 quaternion, out vec4 rgba, vec4 rgbMinMaxLnScaleMinMax) {
    uint word0 = packedData.x, word1 = packedData.y, word2 = packedData.z, word3 = packedData.w;

    uvec4 uRgba = uvec4(word0 & 0xffu, (word0 >> 8u) & 0xffu, (word0 >> 16u) & 0xffu, (word0 >> 24u) & 0xffu);
    float rgbMin = rgbMinMaxLnScaleMinMax.x;
    float rgbMax = rgbMinMaxLnScaleMinMax.y;
    rgba = (vec4(uRgba) / 255.0);
    rgba.rgb = rgba.rgb * (rgbMax - rgbMin) + rgbMin;

    center = vec4(
        unpackHalf2x16(word1),
        unpackHalf2x16(word2 & 0xffffu)
    ).xyz;

    uvec3 uScales = uvec3(word3 & 0xffu, (word3 >> 8u) & 0xffu, (word3 >> 16u) & 0xffu);
    float lnScaleMin = rgbMinMaxLnScaleMinMax.z;
    float lnScaleMax = rgbMinMaxLnScaleMinMax.w;
    float lnScaleScale = (lnScaleMax - lnScaleMin) / 254.0;
    scales = vec3(
        (uScales.x == 0u) ? 0.0 : exp(lnScaleMin + float(uScales.x - 1u) * lnScaleScale),
        (uScales.y == 0u) ? 0.0 : exp(lnScaleMin + float(uScales.y - 1u) * lnScaleScale),
        (uScales.z == 0u) ? 0.0 : exp(lnScaleMin + float(uScales.z - 1u) * lnScaleScale)
    );

    uint uQuat = ((word2 >> 16u) & 0xFFFFu) | ((word3 >> 8u) & 0xFF0000u);
    quaternion = decodeQuatOctXy88R8(uQuat);
    
    
}

void unpackSplat(uvec4 packedData, out vec3 center, out vec3 scales, out vec4 quaternion, out vec4 rgba) {
    unpackSplatEncoding(packedData, center, scales, quaternion, rgba, vec4(0.0, 1.0, LN_SCALE_MIN, LN_SCALE_MAX));
}

uvec4 packSplatCovEncoding(
    vec3 center, vec4 rgba, vec3 xxyyzz, vec3 xyxzyz, vec4 rgbMinMaxLnScaleMinMax
) {
    float rgbMin = rgbMinMaxLnScaleMinMax.x;
    float rgbMax = rgbMinMaxLnScaleMinMax.y;
    vec3 encRgb = (rgba.rgb - vec3(rgbMin)) / (rgbMax - rgbMin);
    uvec4 uRgba = uvec4(round(clamp(vec4(encRgb, rgba.a) * 255.0, 0.0, 255.0)));

    float lnScaleMin = rgbMinMaxLnScaleMinMax.z;
    float lnScaleMax = rgbMinMaxLnScaleMinMax.w;
    float diagScale = 255.0 / (2.0 * (lnScaleMax - lnScaleMin));
    uvec3 uXxyyzz = uvec3(round(clamp((log(xxyyzz) - 2.0 * lnScaleMin) * diagScale, 0.0, 255.0)));

    vec3 xyxzyzCor = vec3(
        clamp(xyxzyz.x / sqrt(xxyyzz.x * xxyyzz.y), -1.0, 1.0),
        clamp(xyxzyz.y / sqrt(xxyyzz.x * xxyyzz.z), -1.0, 1.0),
        clamp(xyxzyz.z / sqrt(xxyyzz.y * xxyyzz.z), -1.0, 1.0)
    );
    ivec3 iXyxzyzCor = ivec3(round(xyxzyzCor * 127.0));

    
    uint word0 = uRgba.r | (uRgba.g << 8u) | (uRgba.b << 16u) | (uRgba.a << 24u);
    uint word1 = packHalf2x16(center.xy);
    uint word2 = packHalf2x16(vec2(center.z, 0.0)) |
        ((uint(iXyxzyzCor.y) & 0xffu) << 16u) |
        ((uint(iXyxzyzCor.z) & 0xffu) << 24u);
    uint word3 =
        uXxyyzz.x | (uXxyyzz.y << 8u) | (uXxyyzz.z << 16u) |
        ((uint(iXyxzyzCor.x) & 0xffu) << 24u);
    return uvec4(word0, word1, word2, word3);
}

void unpackSplatCovEncoding(uvec4 packedData, out vec3 center, out vec4 rgba, out vec3 xxyyzz, out vec3 xyxzyz, vec4 rgbMinMaxLnScaleMinMax) {
    uint word0 = packedData.x, word1 = packedData.y, word2 = packedData.z, word3 = packedData.w;

    uvec4 uRgba = uvec4(word0 & 0xffu, (word0 >> 8u) & 0xffu, (word0 >> 16u) & 0xffu, (word0 >> 24u) & 0xffu);
    float rgbMin = rgbMinMaxLnScaleMinMax.x;
    float rgbMax = rgbMinMaxLnScaleMinMax.y;
    rgba = (vec4(uRgba) / 255.0);
    rgba.rgb = rgba.rgb * (rgbMax - rgbMin) + rgbMin;

    center = vec3(
        unpackHalf2x16(word1),
        unpackHalf2x16(word2 & 0xffffu).x
    );

    uvec3 uXxyyzz = uvec3(word3 & 0xffu, (word3 >> 8u) & 0xffu, (word3 >> 16u) & 0xffu);
    ivec3 iXyxzyzCor = ivec3(int(word3) >> 24, int(word2 << 8u) >> 24, int(word2) >> 24);

    float lnScaleMin = rgbMinMaxLnScaleMinMax.z;
    float lnScaleMax = rgbMinMaxLnScaleMinMax.w;
    float diagScale = 2.0 * (lnScaleMax - lnScaleMin) / 255.0;
    xxyyzz = exp(2.0 * lnScaleMin + vec3(uXxyyzz) * diagScale);

    vec3 xyxzyzCor = vec3(iXyxzyzCor) / 127.0;
    xyxzyz = xyxzyzCor * vec3(
        sqrt(xxyyzz.x * xxyyzz.y),
        sqrt(xxyyzz.x * xxyyzz.z),
        sqrt(xxyyzz.y * xxyyzz.z)
    );
}

void packSplatExtCov(
    out uvec4 packedData, out uvec4 packedData2,
    vec3 center, vec4 rgba, vec3 xxyyzz, vec3 xyxzyz
) {
    packedData.x = floatBitsToUint(center.x);
    packedData.y = floatBitsToUint(center.y);
    packedData.z = floatBitsToUint(center.z);
    packedData.w = packHalf2x16(vec2(rgba.a, rgba.b));
    packedData2.x = packHalf2x16(rgba.rg);

    vec3 xyxzyzCor = vec3(
        clamp(xyxzyz.x / sqrt(xxyyzz.x * xxyyzz.y), -1.0, 1.0),
        clamp(xyxzyz.y / sqrt(xxyyzz.x * xxyyzz.z), -1.0, 1.0),
        clamp(xyxzyz.z / sqrt(xxyyzz.y * xxyyzz.z), -1.0, 1.0)
    );
    xyxzyzCor = sign(xyxzyzCor) * clamp(log(abs(xyxzyzCor)), -100.0, -0.0000001);
    xxyyzz = log(xxyyzz);

    packedData2.y = packHalf2x16(vec2(xxyyzz.x, xxyyzz.y));
    packedData2.z = packHalf2x16(vec2(xxyyzz.z, xyxzyzCor.x));
    packedData2.w = packHalf2x16(vec2(xyxzyzCor.y, xyxzyzCor.z));
}

void unpackSplatExtCov(
    uvec4 packedData, uvec4 packedData2,
    out vec3 center, out vec4 rgba, out vec3 xxyyzz, out vec3 xyxzyz
) {
    center.x = uintBitsToFloat(packedData.x);
    center.y = uintBitsToFloat(packedData.y);
    center.z = uintBitsToFloat(packedData.z);

    vec2 ab = unpackHalf2x16(packedData.w);
    vec2 rg = unpackHalf2x16(packedData2.x);
    rgba = vec4(rg, ab.y, ab.x);

    vec2 xxyy = unpackHalf2x16(packedData2.y);
    vec2 zzxy = unpackHalf2x16(packedData2.z);
    vec2 xzyz = unpackHalf2x16(packedData2.w);
    xxyyzz = exp(vec3(xxyy.x, xxyy.y, zzxy.x));
    xyxzyz = vec3(zzxy.y, xzyz.x, xzyz.y);
    xyxzyz = -sign(xyxzyz) * exp(-abs(xyxzyz));
    xyxzyz *= vec3(
        sqrt(xxyyzz.x * xxyyzz.y),
        sqrt(xxyyzz.x * xxyyzz.z),
        sqrt(xxyyzz.y * xxyyzz.z)
    );
}

void packSplatExt(
    out uvec4 packedData, out uvec4 packedData2,
    vec3 center, vec3 scales, vec4 quaternion, vec4 rgba
) {
    packedData.x = floatBitsToUint(center.x);
    packedData.y = floatBitsToUint(center.y);
    packedData.z = floatBitsToUint(center.z);
    packedData.w = packHalf2x16(vec2(rgba.a, 0.0));

    packedData2.x = packHalf2x16(rgba.rg);
    packedData2.y = packHalf2x16(vec2(rgba.b, log(scales.x)));
    packedData2.z = packHalf2x16(log(scales.yz));
    packedData2.w = encodeQuatOctXy1010R12(quaternion);
}

vec4 unpackSplatExtCenterAlpha(uvec4 packedData) {
    return vec4(
        uintBitsToFloat(packedData.x),
        uintBitsToFloat(packedData.y),
        uintBitsToFloat(packedData.z),
        unpackHalf2x16(packedData.w).x
    );
}

float unpackSplatExtAlpha(uvec4 packedData) {
    return unpackHalf2x16(packedData.w).x;
}

void unpackSplatExt(
    uvec4 packedData, uvec4 packedData2,
    out vec3 center, out vec3 scales, out vec4 quaternion, out vec4 rgba
) {
    center.x = uintBitsToFloat(packedData.x);
    center.y = uintBitsToFloat(packedData.y);
    center.z = uintBitsToFloat(packedData.z);
    rgba.a = unpackHalf2x16(packedData.w).x;

    rgba.rg = unpackHalf2x16(packedData2.x);
    vec2 split = unpackHalf2x16(packedData2.y);
    rgba.b = split.x;
    scales.x = exp(split.y);
    scales.yz = exp(unpackHalf2x16(packedData2.z));
    quaternion = decodeQuatOctXy1010R12(packedData2.w);
}

uint encodeExtRgb(vec3 rgb) {
    vec3 absRgb = abs(rgb);
    float maxAbs = max(absRgb.r, max(absRgb.g, absRgb.b));

    int base = clamp(int(floor(log2(maxAbs))) + 16, 0, 31);
    float divisor = exp2(float(base - 15)) / 255.0;

    uvec3 uRgb = uvec3(round(clamp(absRgb / divisor, 0.0, 255.0)));
    uint expSigns = (uint(base) << 3u) | ((rgb.r < 0.0 ? 0x1u : 0u) | (rgb.g < 0.0 ? 0x2u : 0u) | (rgb.b < 0.0 ? 0x4u : 0u));
    return uRgb.r | (uRgb.g << 8u) | (uRgb.b << 16u) | (expSigns << 24u);
}

vec3 decodeExtRgb(uint encoded) {
    uint biasedBase = (encoded >> 27u) & 0x1fu;
    float divisor = exp2(float(int(biasedBase) - 15)) / 255.0;

    vec3 rgb = vec3(uvec3(encoded & 0xffu, (encoded >> 8u) & 0xffu, (encoded >> 16u) & 0xffu));
    rgb *= divisor;

    return vec3(
        ((encoded & 0x1000000u) != 0u) ? -rgb.r : rgb.r,
        ((encoded & 0x2000000u) != 0u) ? -rgb.g : rgb.g,
        ((encoded & 0x4000000u) != 0u) ? -rgb.b : rgb.b
    );
}

vec3 quatVec(vec4 q, vec3 v) {
    
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
}

vec4 quatQuat(vec4 q1, vec4 q2) {
    return vec4(
        q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
        q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
        q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
        q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z
    );
}

mat3 quaternionToMatrix(vec4 q) {
    return mat3(
        (1.0 - 2.0 * (q.y * q.y + q.z * q.z)),
        (2.0 * (q.x * q.y + q.w * q.z)),
        (2.0 * (q.x * q.z - q.w * q.y)),
        (2.0 * (q.x * q.y - q.w * q.z)),
        (1.0 - 2.0 * (q.x * q.x + q.z * q.z)),
        (2.0 * (q.y * q.z + q.w * q.x)),
        (2.0 * (q.x * q.z + q.w * q.y)),
        (2.0 * (q.y * q.z - q.w * q.x)),
        (1.0 - 2.0 * (q.x * q.x + q.y * q.y))
    );
}

mat3 scaleQuaternionToMatrix(vec3 s, vec4 q) {
    
    return mat3(
        s.x * (1.0 - 2.0 * (q.y * q.y + q.z * q.z)),
        s.x * (2.0 * (q.x * q.y + q.w * q.z)),
        s.x * (2.0 * (q.x * q.z - q.w * q.y)),
        s.y * (2.0 * (q.x * q.y - q.w * q.z)),
        s.y * (1.0 - 2.0 * (q.x * q.x + q.z * q.z)),
        s.y * (2.0 * (q.y * q.z + q.w * q.x)),
        s.z * (2.0 * (q.x * q.z + q.w * q.y)),
        s.z * (2.0 * (q.y * q.z - q.w * q.x)),
        s.z * (1.0 - 2.0 * (q.x * q.x + q.y * q.y))
    );
}

vec4 slerp(vec4 q1, vec4 q2, float t) {
    
    float cosHalfTheta = dot(q1, q2);

    
    if (abs(cosHalfTheta) >= 0.999) {
        return q1;
    }
    
    
    
    if (cosHalfTheta < 0.0) {
        q2 = -q2;
        cosHalfTheta = -cosHalfTheta;
    }

    
    float halfTheta = acos(cosHalfTheta);
    float sinHalfTheta = sqrt(1.0 - cosHalfTheta * cosHalfTheta);

    
    float ratioA = sin((1.0 - t) * halfTheta) / sinHalfTheta;
    float ratioB = sin(t * halfTheta) / sinHalfTheta;

    
    return q1 * ratioA + q2 * ratioB;
}

ivec3 splatTexCoord(int index) {
    uint x = uint(index) & SPLAT_TEX_WIDTH_MASK;
    uint y = (uint(index) >> SPLAT_TEX_WIDTH_BITS) & SPLAT_TEX_HEIGHT_MASK;
    uint z = uint(index) >> SPLAT_TEX_LAYER_BITS;
    return ivec3(x, y, z);
}

ivec3 pagedSplatTexCoord(int index) {
    return ivec3(index & 255, (index >> 8) & 255, index >> 16);
}

vec4 uintToVec4(uint u32) {
    uvec4 bytes = uvec4(
        u32 & 0xFFu,
        (u32 >> 8u) & 0xFFu,
        (u32 >> 16u) & 0xFFu,
        (u32 >> 24u) & 0xFFu
    );
    return vec4(bytes) / 255.0;
}

vec4 floatToVec4(float f) {
    uint u32 = floatBitsToUint(f);
    return uintToVec4(u32);
}

vec3 debugColorHue(uint i) {
    
    float hue = fract(float(i) * 0.61803398875);
    
    vec3 rgb = clamp(abs(mod(hue*6.0 + vec3(0.0,4.0,2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
    return mix(vec3(1.0), rgb, 0.85); 
}`,ix=`precision highp float;
precision highp int;

#include <splatDefines>

uniform float near;
uniform float far;
uniform bool encodeLinear;
uniform float time;
uniform bool debugFlag;
uniform float maxStdDev;
uniform float minAlpha;
uniform bool disableFalloff;
uniform float falloff;

out vec4 fragColor;

in vec4 vRgba;
in vec2 vSplatUv;
in vec3 vNdc;
flat in uint vSplatIndex;
flat in float adjustedStdDev;

#include <logdepthbuf_pars_fragment>

void main() {
    vec4 rgba = vRgba;

    float z2 = dot(vSplatUv, vSplatUv);
    if (z2 > (adjustedStdDev * adjustedStdDev)) {
        discard;
    }

    if (false) {
    
        float a = rgba.a;
        float shifted = sqrt(z2) - max(0.0, a - 1.0);
        float exponent = -0.5 * max(1.0, a) * sqr(max(0.0, shifted));
        float min1a = min(1.0, a);
        rgba.a = mix(min1a, min1a * exp(exponent), falloff);
    } else {
        
        if (rgba.a <= 1.0) {
            rgba.a = mix(rgba.a, rgba.a * exp(-0.5 * z2), falloff);
        } else {
            float a = exp((rgba.a*rgba.a - 1.0) / 2.718281828459045);
            float alpha = 1.0 - pow(1.0 - exp(-0.5 * z2), a);
            rgba.a = mix(1.0, alpha, falloff);
        }
    }

    rgba.a = min(rgba.a, 0.999);  // PATCH (holodeck 4, PATCHES.md): gsplat's alpha clamp
    if (rgba.a < minAlpha) {
        discard;
    }
    if (encodeLinear) {
        rgba.rgb = srgbToLinear(rgba.rgb);
    }

    #ifdef PREMULTIPLIED_ALPHA
        fragColor = vec4(rgba.rgb * rgba.a, rgba.a);
    #else
        fragColor = rgba;
    #endif

    #include <logdepthbuf_fragment>
}`,ox=`precision highp float;
precision highp int;
precision highp usampler2DArray;

#include <splatDefines>

out vec4 vRgba;
out vec2 vSplatUv;
out vec3 vNdc;
flat out uint vSplatIndex;
flat out float adjustedStdDev;

uniform vec2 renderSize;
uniform vec4 renderToViewQuat;
uniform vec3 renderToViewPos;
uniform mat3 renderToViewBasis;
uniform float maxStdDev;
uniform float minPixelRadius;
uniform float maxPixelRadius;
uniform bool enableExtSplats;
uniform bool enableCovSplats;
uniform float time;
uniform float deltaTime;
uniform bool debugFlag;
uniform float minAlpha;
uniform bool enable2DGS;
uniform bool lodInflate;
uniform float blurAmount;
uniform float preBlurAmount;
uniform float focalDistance;
uniform float apertureAngle;
uniform float clipXY;
uniform float focalAdjustment;

uniform usampler2D ordering;
uniform usampler2DArray extSplats;
uniform usampler2DArray extSplats2;

bool isPerspectiveMatrix( mat4 m ) {
    return m[ 2 ][ 3 ] == -1.0;
}

#include <logdepthbuf_pars_vertex>

void main() {
    
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);

    ivec2 orderingCoord = ivec2((gl_InstanceID >> 2) & 4095, gl_InstanceID >> 14);
    uint splatIndex = texelFetch(ordering, orderingCoord, 0)[gl_InstanceID & 3];
    if (splatIndex == 0xffffffffu) {
        
        return;
    }

    ivec3 texCoord = splatTexCoord(int(splatIndex));
    vec3 center, scales, xxyyzz, xyxzyz;
    vec4 quaternion, rgba;
    mat3 cov3D;
    bvec3 zeroScales = bvec3(false);

    if (enableExtSplats) {
        uvec4 ext1 = texelFetch(extSplats, texCoord, 0);
        float alpha = unpackSplatExtAlpha(ext1);
        if ((alpha == 0.0) || (alpha < minAlpha)) {
            return;
        }
        uvec4 ext2 = texelFetch(extSplats2, texCoord, 0);

        if (!enableCovSplats) {
            unpackSplatExt(ext1, ext2, center, scales, quaternion, rgba);
            zeroScales = equal(scales, vec3(0.0));
            if (all(zeroScales)) {
                return;
            }
        } else {
            unpackSplatExtCov(ext1, ext2, center, rgba, xxyyzz, xyxzyz);
            if (all(equal(xxyyzz, vec3(0.0))) && all(equal(xyxzyz, vec3(0.0)))) {
                return;
            }
        }
    } else {
        uvec4 packedData = texelFetch(extSplats, texCoord, 0);
        if (!enableCovSplats) {
            unpackSplatEncoding(packedData, center, scales, quaternion, rgba, vec4(0.0, 1.0, LN_SCALE_MIN, LN_SCALE_MAX));
            zeroScales = equal(scales, vec3(0.0));
            if (all(zeroScales)) {
                return;
            }
        } else {
            unpackSplatCovEncoding(packedData, center, rgba, xxyyzz, xyxzyz, vec4(0.0, 1.0, LN_SCALE_MIN, LN_SCALE_MAX));
            if (all(equal(xxyyzz, vec3(0.0))) && all(equal(xyxzyz, vec3(0.0)))) {
                return;
            }
        }

        rgba.a *= 2.0;
        if ((rgba.a == 0.0) || (rgba.a < minAlpha)) {
            return;
        }
    }

    
    
    rgba.rgb = max(rgba.rgb, vec3(0.0));

    adjustedStdDev = maxStdDev;
    // PATCH (holodeck 5, PATCHES.md): the quad reaches as far as the alpha stays at minAlpha or more (gsplat's extent)
    if (rgba.a <= 1.0) {
        adjustedStdDev = min(maxStdDev, sqrt(max(0.0, 2.0 * log(rgba.a / minAlpha))));
    }
    if (rgba.a > 1.0) {
        
        rgba.a = min(rgba.a * 4.0 - 3.0, 5.0);

        if (lodInflate) {
            
            float opacity = exp((rgba.a * rgba.a - 1.0) / 2.718281828459045);
            float rescale = pow(opacity, 1.0 / 3.0);
            scales *= rescale;
            rgba.a = 1.0;
        }

        
        adjustedStdDev = maxStdDev + 0.7 * (rgba.a - 1.0);
    }

    
    vec3 viewCenter = (!enableCovSplats ? quatVec(renderToViewQuat, center) : (renderToViewBasis * center)) + renderToViewPos;

    
    if (viewCenter.z >= 0.0) {
        return;
    }

    
    vec4 clipCenter = projectionMatrix * vec4(viewCenter, 1.0);

    
    if (abs(clipCenter.z) >= clipCenter.w) {
        return;
    }

    
    float clip = clipXY * clipCenter.w;
    if (abs(clipCenter.x) > clip || abs(clipCenter.y) > clip) {
        return;
    }

    vRgba = rgba;
    vSplatUv = position.xy * adjustedStdDev;

    
    vSplatIndex = splatIndex;

    if (!enableCovSplats) {
        
        vec4 viewQuaternion = quatQuat(renderToViewQuat, quaternion);

        if (enable2DGS && any(zeroScales)) {
            vec3 offset;
            if (zeroScales.z) {
                offset = vec3(vSplatUv.xy * scales.xy, 0.0);
            } else if (zeroScales.y) {
                offset = vec3(vSplatUv.x * scales.x, 0.0, vSplatUv.y * scales.z);
            } else {
                offset = vec3(0.0, vSplatUv.xy * scales.yz);
            }

            vec3 viewPos = viewCenter + quatVec(viewQuaternion, offset);
            gl_Position = projectionMatrix * vec4(viewPos, 1.0);
            vNdc = gl_Position.xyz / gl_Position.w;

            #include <logdepthbuf_vertex>
            return;
        }

        
        mat3 RS = scaleQuaternionToMatrix(scales, viewQuaternion);
        cov3D = RS * transpose(RS);
    } else {
        cov3D = mat3(
            xxyyzz.x, xyxzyz.x, xyxzyz.y,
            xyxzyz.x, xxyyzz.y, xyxzyz.z,
            xyxzyz.y, xyxzyz.z, xxyyzz.z
        );
        cov3D = renderToViewBasis * cov3D * transpose(renderToViewBasis);
    }

    
    vec2 scaledRenderSize = renderSize * focalAdjustment;
    vec2 focal = 0.5 * scaledRenderSize * vec2(projectionMatrix[0][0], projectionMatrix[1][1]);

    mat3 J;
    if (isOrthographic) {
        J = mat3(
            focal.x, 0.0, 0.0,
            0.0, focal.y, 0.0,
            0.0, 0.0, 0.0
        );
    } else {
        float invZ = 1.0 / viewCenter.z;
        vec2 J1 = focal * invZ;
        // PATCH (holodeck 3, PATCHES.md): gsplat's limits on the tangent of the centre (the image's edge + 0.3 of the half field of view)
        vec2 pP = vec2(projectionMatrix[0][0], projectionMatrix[1][1]), pC = vec2(projectionMatrix[2][0], projectionMatrix[2][1]);
        vec2 tanC = clamp(viewCenter.xy / -viewCenter.z, (pC - 1.3) / pP, (pC + 1.3) / pP);
        vec2 J2 = -(J1 * (tanC * -viewCenter.z)) * invZ;
        J = mat3(
            J1.x, 0.0, J2.x,
            0.0, J1.y, J2.y,
            0.0, 0.0, 0.0
        );
    }

    
    
    mat3 cov2D = transpose(J) * cov3D * J;
    float a = cov2D[0][0];
    float d = cov2D[1][1];
    float b = cov2D[0][1];

    
    a += preBlurAmount;
    d += preBlurAmount;

    float fullBlurAmount = blurAmount;
    if ((focalDistance > 0.0) && (apertureAngle > 0.0)) {
        float focusRadius = maxPixelRadius;
        if (viewCenter.z < 0.0) {
            float focusBlur = abs((-viewCenter.z - focalDistance) / viewCenter.z);
            float apertureRadius = focal.x * tan(0.5 * apertureAngle);
            focusRadius = focusBlur * apertureRadius;
        }
        fullBlurAmount = clamp(sqr(focusRadius), blurAmount, sqr(maxPixelRadius));
    }

    
    float detOrig = a * d - b * b;
    a += fullBlurAmount;
    d += fullBlurAmount;
    float det = a * d - b * b;

    
    float blurAdjust = sqrt(max(0.0, detOrig / det));
    rgba.a *= blurAdjust;
    if (rgba.a < minAlpha) {
        return;
    }
    vRgba.a = rgba.a;

    
    float eigenAvg = 0.5 * (a + d);
    float eigenDelta = sqrt(max(0.0, eigenAvg * eigenAvg - det));
    float eigen1 = eigenAvg + eigenDelta;
    float eigen2 = eigenAvg - eigenDelta;

    vec2 eigenVec1 = (abs(b) > 0.001) ? normalize(vec2(b, eigen1 - a))
        : ((a >= d) ? vec2(1.0, 0.0) : vec2(0.0, 1.0));
    vec2 eigenVec2 = vec2(eigenVec1.y, -eigenVec1.x);

    float scale1 = min(maxPixelRadius, adjustedStdDev * sqrt(eigen1));
    float scale2 = min(maxPixelRadius, adjustedStdDev * sqrt(eigen2));
    if (scale1 < minPixelRadius && scale2 < minPixelRadius) {
        return;
    }

    
    vec2 pixelOffset = position.x * eigenVec1 * scale1 + position.y * eigenVec2 * scale2;
    vec2 ndcOffset = (2.0 / scaledRenderSize) * pixelOffset;

    
    vec3 ndcCenter = clipCenter.xyz / clipCenter.w;
    vec3 ndc = vec3(ndcCenter.xy + ndcOffset, ndcCenter.z);

    vNdc = ndc;
    gl_Position = vec4(ndc.xy * clipCenter.w, clipCenter.zw);

    #include <logdepthbuf_vertex>
}`,Oa=null;function yr(){return Oa||(ui.splatDefines=sx,Oa={splatVertex:ox,splatFragment:ix,computeVec4Template:ax,computeUvec4Vec4Template:nx,computeUvec4x2Vec4Template:rx,computeUvec4Template:tx}),Oa}var Nn=class kt{constructor(e={}){this.maxSplats=0,this.numSplats=0,this.packedArray=null,this.maxSh=3,this.isInitialized=!1,this.target=null,this.source=null,this.needsUpdate=!0,this.extra={},this.dyno=new _d({packedSplats:this}),this.splatEncoding={...xn,...e.splatEncoding},this.dynoRgbMinMaxLnScaleMinMax=new Wn({key:"rgbMinMaxLnScaleMinMax",value:new te,update:n=>(n.set(this.splatEncoding.rgbMin,this.splatEncoding.rgbMax,this.splatEncoding.lnScaleMin,this.splatEncoding.lnScaleMax),n)}),this.dynoNumSh=new Rt({key:"numSh",value:0,update:()=>Math.min(this.getNumSh(),this.maxSh)}),this.dynoShMax=new tn({key:"shMax",value:new E,update:n=>(n.set(this.splatEncoding.sh1Max,this.splatEncoding.sh2Max,this.splatEncoding.sh3Max),n)}),this.initialized=Promise.resolve(this),this.reinitialize(e)}reinitialize(e){this.isInitialized=!1,this.extra={},this.maxSplats=e.maxSplats??0,this.splatEncoding={...xn,...e.splatEncoding},this.lod=e.lod,this.nonLod=e.nonLod,e.url||e.fileBytes||e.stream||e.construct?this.initialized=this.asyncInitialize(e).then(()=>(this.isInitialized=!0,this)):(this.initialize(e),this.isInitialized=!0,this.initialized=Promise.resolve(this))}initialize(e){this.extra=e.extra??{},this.splatEncoding=e.splatEncoding?{...xn,...e.splatEncoding}:this.splatEncoding,this.lodSplats=e.lodSplats,e.packedArray?(this.packedArray=e.packedArray,this.numSplats=e.numSplats??this.packedArray.length/4,this.maxSplats=Math.floor(this.packedArray.length/4),this.maxSplats=Math.floor(this.maxSplats/V)*V,this.numSplats=Math.min(this.maxSplats,e.numSplats??Number.POSITIVE_INFINITY)):(this.maxSplats=e.maxSplats??0,this.numSplats=0)}async asyncInitialize(e){let{url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,requestHeader:l,withCredentials:c,construct:u,lod:d,nonLod:h,lodAbove:p}=e;this.lod=d,this.nonLod=h;let f=new Md;if(l&&f.setRequestHeader(l),f.setWithCredentials(c??!1),(r||n||i)&&await f.loadInternalAsync({packedSplats:this,url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,onProgress:e.onProgress,lodAbove:p}),u){let y=u(this);y instanceof Promise&&await y}}dispose(){this.target&&(this.target.dispose(),this.target.texture.source.data=null,this.target=null),this.source&&(this.source.dispose(),this.source.source.data=null,this.source=null),this.packedArray=null;for(let e in this.extra){let n=this.extra[e];if(n instanceof B){let r=n.value;r instanceof Zn&&(r.dispose(),r.source.data=null)}}this.extra={},this.disposeLodSplats()}prepareFetchSplat(){}getNumSplats(){return this.numSplats}hasRgbDir(){return Math.min(this.getNumSh(),this.maxSh)>0}getNumSh(){return this.extra.sh1?this.extra.sh2?this.extra.sh3?3:2:1:0}setMaxSh(e){this.maxSh=e}fetchSplat({index:e,viewOrigin:n}){let r=Ao(this.dyno,e);if(this.hasRgbDir()&&n){let a=ct(r).outputs.center,s=mr(Tn(a,n)),{sh1Texture:i,sh2Texture:o,sh3Texture:l}=this.ensureShTextures(),{rgb:c}=Td({coord:vs(e),viewDir:s,numSh:this.dynoNumSh,sh1Texture:i,sh2Texture:o,sh3Texture:l,shMax:this.dynoShMax});c=_n(c,ct(r).outputs.rgb),r=bn({gsplat:r,rgb:c})}return r}ensureShTextures(){if(!this.extra.sh1)return{};let e=this.extra.sh1Texture;if(!e){let a=this.extra.sh1,{width:s,height:i,depth:o,maxSplats:l}=le(a.length/2);if(a.length<l*2){let u=new Uint32Array(l*2);u.set(a),this.extra.sh1=u,a=u}let c=new Ue(a,s,i,o);c.format=In,c.type=Z,c.internalFormat="RG32UI",c.needsUpdate=!0,e=new rt({value:c,key:"sh1"}),this.extra.sh1Texture=e}if(!this.extra.sh2)return{sh1Texture:e};let n=this.extra.sh2Texture;if(!n){let a=this.extra.sh2,{width:s,height:i,depth:o,maxSplats:l}=le(a.length/4);if(a.length<l*4){let u=new Uint32Array(l*4);u.set(a),this.extra.sh2=u,a=u}let c=new Ue(a,s,i,o);c.format=ee,c.type=Z,c.internalFormat="RGBA32UI",c.needsUpdate=!0,n=new rt({value:c,key:"sh2"}),this.extra.sh2Texture=n}if(!this.extra.sh3)return{sh1Texture:e,sh2Texture:n};let r=this.extra.sh3Texture;if(!r){let a=this.extra.sh3,{width:s,height:i,depth:o,maxSplats:l}=le(a.length/4);if(a.length<l*4){let u=new Uint32Array(l*4);u.set(a),this.extra.sh3=u,a=u}let c=new Ue(a,s,i,o);c.format=ee,c.type=Z,c.internalFormat="RGBA32UI",c.needsUpdate=!0,r=new rt({value:c,key:"sh3"}),this.extra.sh3Texture=r}return{sh1Texture:e,sh2Texture:n,sh3Texture:r}}ensureSplats(e){let n=e<=this.maxSplats?this.maxSplats:Math.max(e,2*this.maxSplats),r=this.packedArray?this.packedArray.length/4:0;if(!this.packedArray||n>r){this.maxSplats=le(n).maxSplats;let a=new Uint32Array(this.maxSplats*4);this.packedArray&&a.set(this.packedArray),this.packedArray=a}return this.packedArray}ensureSplatsSh(e,n){let r,a;if(e===0)return this.ensureSplats(n);if(e===1)r=2,a="sh1";else if(e===2)r=4,a="sh2";else if(e===3)r=4,a="sh3";else throw new Error(`Invalid level: ${e}`);let s=this.extra[a]?this.extra[a].length/r:0,i=n<=s?s:Math.max(n,2*s);if(!this.extra[a]||i>s){s=le(i).maxSplats;let o=new Uint32Array(s*r);this.extra[a]&&o.set(this.extra[a]),this.extra[a]=o}return this.extra[a]}getSplat(e){if(!this.packedArray||e>=this.numSplats)throw new Error("Invalid index");return Yr(this.packedArray,e,this.splatEncoding)}setSplat(e,n,r,a,s,i){Ja(this.ensureSplats(e+1),e,n.x,n.y,n.z,r.x,r.y,r.z,a.x,a.y,a.z,a.w,s,i.r,i.g,i.b),this.numSplats=Math.max(this.numSplats,e+1)}pushSplat(e,n,r,a,s){Ja(this.ensureSplats(this.numSplats+1),this.numSplats,e.x,e.y,e.z,n.x,n.y,n.z,r.x,r.y,r.z,r.w,a,s.r,s.g,s.b),++this.numSplats}forEachSplat(e){if(!(!this.packedArray||!this.numSplats))for(let n=0;n<this.numSplats;++n){let r=Yr(this.packedArray,n,this.splatEncoding);e(n,r.center,r.scales,r.quaternion,r.opacity,r.color)}}ensureGenerate(e){if(this.target&&(e??1)<=this.maxSplats)return!1;this.target&&this.target.dispose();let n=le(e??1),{width:r,height:a,depth:s}=n;return this.maxSplats=n.maxSplats,this.target=new Hr(r,a,s,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,magFilter:Ee,minFilter:Ee}),this.target.texture.format=ee,this.target.texture.type=Z,this.target.texture.internalFormat="RGBA32UI",this.target.scissorTest=!0,!0}generateMapping(e){let n=0,r=e.map(a=>{let s=n,i=Math.ceil(a/V)*V;return n+=i,{base:s,count:a}});return{maxSplats:n,mapping:r}}getTexture(){return this.target?this.target.texture:this.source||this.packedArray?this.maybeUpdateSource():kt.getEmptyArray}maybeUpdateSource(){if(!this.packedArray)throw new Error("No packed splats");if(this.needsUpdate||!this.source){if(this.needsUpdate=!1,this.source){let{width:e,height:n,depth:r}=this.source.image;this.maxSplats!==e*n*r&&(this.source.dispose(),this.source=null)}if(this.source)this.packedArray.buffer!==this.source.image.data.buffer&&(this.source.image.data=new Uint8Array(this.packedArray.buffer));else{let{width:e,height:n,depth:r}=le(this.maxSplats);this.source=new Ue(this.packedArray,e,n,r),this.source.format=ee,this.source.type=Z,this.source.internalFormat="RGBA32UI",this.source.needsUpdate=!0}this.source.needsUpdate=!0}return this.source}static{this.getEmptyArray=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*4),i=new Ue(s,e,n,r);return i.format=ee,i.type=Z,i.internalFormat="RGBA32UI",i.needsUpdate=!0,i})()}prepareProgramMaterial(e){let n=kt.generatorProgram.get(e);if(!n){let a=ot({index:"int"},{},({index:s},i,{roots:o})=>{e.inputs.index=s;let l=e.outputs.gsplat,c=_s(l,this.dynoRgbMinMaxLnScaleMinMax);o.push(c)});kt.programTemplate||(kt.programTemplate=new fr(yr().computeUvec4Template)),n=new ua({graph:a,inputs:{index:"_index"},outputs:{output:"target"},template:kt.programTemplate}),Object.assign(n.uniforms,{targetLayer:{value:0},targetBase:{value:0},targetCount:{value:0}}),kt.generatorProgram.set(e,n)}let r=n.prepareMaterial();return kt.fullScreenQuad.material=r,{program:n,material:r}}saveRenderState(e){return{target:e.getRenderTarget(),xrEnabled:e.xr.enabled,autoClear:e.autoClear}}resetRenderState(e,n){e.setRenderTarget(n.target),e.xr.enabled=n.xrEnabled,e.autoClear=n.autoClear}generate({generator:e,base:n,count:r,renderer:a}){if(!this.target)throw new Error("Target must be initialized with ensureSplats");if(n+r>this.maxSplats)throw new Error("Base + count exceeds maxSplats");let{program:s,material:i}=this.prepareProgramMaterial(e);s.update();let o=this.saveRenderState(a),l=Math.ceil((n+r)/V)*V,c=V*xt;for(i.uniforms.targetBase.value=n,i.uniforms.targetCount.value=r;n<l;){let u=Math.floor(n/c);i.uniforms.targetLayer.value=u;let d=u*c,h=Math.floor((n-d)/V),p=Math.min(xt,Math.ceil((l-d)/V));this.target.scissor.set(0,h,V,p-h),a.setRenderTarget(this.target,u),a.xr.enabled=!1,a.autoClear=!1,kt.fullScreenQuad.render(a),n+=V*(p-h)}return this.resetRenderState(a,o),{nextBase:l}}disposeLodSplats(){this.lodSplats&&(this.lodSplats.dispose(),this.lodSplats=void 0)}async createLodSplats({rgbaArray:e,quality:n}={}){let r=typeof this.lod=="number"?Math.max(1.1,Math.min(2,this.lod)):n?1.75:1.5,a=this.packedArray.slice(),s=e?(await e.getArray()).slice():void 0,i={sh1:this.extra.sh1?this.extra.sh1.slice():void 0,sh2:this.extra.sh2?this.extra.sh2.slice():void 0,sh3:this.extra.sh3?this.extra.sh3.slice():void 0},o=await ia.withWorker(async c=>await c.call(n?"qualityLodPackedSplats":"tinyLodPackedSplats",{numSplats:this.numSplats,packedArray:a,extra:i,lodBase:r,rgba:s,encoding:this.splatEncoding})),l=new kt(o);this.lodSplats&&this.lodSplats.dispose(),this.lodSplats=l,this.nonLod=!0,this.lod=n?"quality":!0}extractSplats(e,n){let r=le(e.length).maxSplats,a=new kt({maxSplats:r});for(let s=0;s<e.length;s++){let i=this.getSplat(e[s]);if(n){let o=(e[s]>>>16)*.61803398875;o=o-Math.floor(o);let l=Math.max(0,Math.min(1,Math.abs(o*6-3)-1)),c=Math.max(0,Math.min(1,Math.abs(o*6+1)-1)),u=Math.max(0,Math.min(1,Math.abs(o*6-1)-1));i.color.r*=l,i.color.g*=c,i.color.b*=u}a.pushSplat(i.center,i.scales,i.quaternion,i.opacity,i.color)}return a}static{this.programTemplate=null}static{this.generatorProgram=new WeakMap}static{this.fullScreenQuad=new Yt(new St({visible:!1}))}static{this.emptyUint32x4=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*4),i=new Ue(s,e,n,r);return i.format=ee,i.type=Z,i.internalFormat="RGBA32UI",i.needsUpdate=!0,i})()}static{this.emptyUint32x2=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*2),i=new Ue(s,e,n,r);return i.format=In,i.type=Z,i.internalFormat="RG32UI",i.needsUpdate=!0,i})()}},_d=class extends B{constructor({packedSplats:t}={}){super({key:"packedSplats",type:oa,globals:()=>[la],value:{textureArray:Nn.getEmptyArray,numSplats:0,rgbMinMaxLnScaleMinMax:new te,lodOpacity:!1},update:e=>{let n=this.packedSplats?.splatEncoding??xn;return e.textureArray=this.packedSplats?.getTexture()??Nn.getEmptyArray,e.numSplats=this.packedSplats?.numSplats??0,e.rgbMinMaxLnScaleMinMax.set(n.rgbMin,n.rgbMax,n.lnScaleMin,n.lnScaleMax),e.lodOpacity=n.lodOpacity,e}}),this.packedSplats=t}},lx=fe(`
  vec3 evaluatePackedSH1(uvec2 packedData, vec3 viewDir, float sh1Max) {
    // Extract sint7 values packed into 2 x uint32
    vec3 sh1_0 = vec3(ivec3(
      int(packedData.x << 25u) >> 25,
      int(packedData.x << 18u) >> 25,
      int(packedData.x << 11u) >> 25
    ));
    vec3 sh1_1 = vec3(ivec3(
      int(packedData.x << 4u) >> 25,
      int((packedData.x >> 3u) | (packedData.y << 29u)) >> 25,
      int(packedData.y << 22u) >> 25
    ));
    vec3 sh1_2 = vec3(ivec3(
      int(packedData.y << 15u) >> 25,
      int(packedData.y << 8u) >> 25,
      int(packedData.y << 1u) >> 25
    ));

    vec3 rgb = sh1_0 * (-0.4886025 * viewDir.y)
      + sh1_1 * (0.4886025 * viewDir.z)
      + sh1_2 * (-0.4886025 * viewDir.x);
    return rgb * (sh1Max / 63.0);
  }
`),cx=fe(`
  vec3 evaluatePackedSH2(uvec4 packedData, vec3 viewDir, float sh2Max) {
    // Extract sint8 values packed into 4 x uint32
    vec3 sh2_0 = vec3(ivec3(
      int(packedData.x << 24u) >> 24,
      int(packedData.x << 16u) >> 24,
      int(packedData.x << 8u) >> 24
    ));
    vec3 sh2_1 = vec3(ivec3(
      int(packedData.x) >> 24,
      int(packedData.y << 24u) >> 24,
      int(packedData.y << 16u) >> 24
    ));
    vec3 sh2_2 = vec3(ivec3(
      int(packedData.y << 8u) >> 24,
      int(packedData.y) >> 24,
      int(packedData.z << 24u) >> 24
    ));
    vec3 sh2_3 = vec3(ivec3(
      int(packedData.z << 16u) >> 24,
      int(packedData.z << 8u) >> 24,
      int(packedData.z) >> 24
    ));
    vec3 sh2_4 = vec3(ivec3(
      int(packedData.w << 24u) >> 24,
      int(packedData.w << 16u) >> 24,
      int(packedData.w << 8u) >> 24
    ));

    vec3 rgb = sh2_0 * (1.0925484 * viewDir.x * viewDir.y)
      + sh2_1 * (-1.0925484 * viewDir.y * viewDir.z)
      + sh2_2 * (0.3153915 * (2.0 * viewDir.z * viewDir.z - viewDir.x * viewDir.x - viewDir.y * viewDir.y))
      + sh2_3 * (-1.0925484 * viewDir.x * viewDir.z)
      + sh2_4 * (0.5462742 * (viewDir.x * viewDir.x - viewDir.y * viewDir.y));
    return rgb * (sh2Max / 127.0);
  }
`),ux=fe(`
  vec3 evaluatePackedSH3(uvec4 packedData, vec3 viewDir, float sh3Max) {
    // Extract sint6 values packed into 4 x uint32
    vec3 sh3_0 = vec3(ivec3(
      int(packedData.x << 26u) >> 26,
      int(packedData.x << 20u) >> 26,
      int(packedData.x << 14u) >> 26
    ));
    vec3 sh3_1 = vec3(ivec3(
      int(packedData.x << 8u) >> 26,
      int(packedData.x << 2u) >> 26,
      int((packedData.x >> 4u) | (packedData.y << 28u)) >> 26
    ));
    vec3 sh3_2 = vec3(ivec3(
      int(packedData.y << 22u) >> 26,
      int(packedData.y << 16u) >> 26,
      int(packedData.y << 10u) >> 26
    ));
    vec3 sh3_3 = vec3(ivec3(
      int(packedData.y << 4u) >> 26,
      int((packedData.y >> 2u) | (packedData.z << 30u)) >> 26,
      int(packedData.z << 24u) >> 26
    ));
    vec3 sh3_4 = vec3(ivec3(
      int(packedData.z << 18u) >> 26,
      int(packedData.z << 12u) >> 26,
      int(packedData.z << 6u) >> 26
    ));
    vec3 sh3_5 = vec3(ivec3(
      int(packedData.z) >> 26,
      int(packedData.w << 26u) >> 26,
      int(packedData.w << 20u) >> 26
    ));
    vec3 sh3_6 = vec3(ivec3(
      int(packedData.w << 14u) >> 26,
      int(packedData.w << 8u) >> 26,
      int(packedData.w << 2u) >> 26
    ));

    float xx = viewDir.x * viewDir.x;
    float yy = viewDir.y * viewDir.y;
    float zz = viewDir.z * viewDir.z;
    float xy = viewDir.x * viewDir.y;
    float yz = viewDir.y * viewDir.z;
    float zx = viewDir.z * viewDir.x;

    vec3 rgb = sh3_0 * (-0.5900436 * viewDir.y * (3.0 * xx - yy))
      + sh3_1 * (2.8906114 * xy * viewDir.z) +
      + sh3_2 * (-0.4570458 * viewDir.y * (4.0 * zz - xx - yy))
      + sh3_3 * (0.3731763 * viewDir.z * (2.0 * zz - 3.0 * xx - 3.0 * yy))
      + sh3_4 * (-0.4570458 * viewDir.x * (4.0 * zz - xx - yy))
      + sh3_5 * (1.4453057 * viewDir.z * (xx - yy))
      + sh3_6 * (-0.5900436 * viewDir.x * (xx - 3.0 * yy));
    return rgb * (sh3Max / 31.0);
  }
`);function Td({coord:t,viewDir:e,numSh:n,sh1Texture:r,sh2Texture:a,sh3Texture:s,shMax:i}){return new U({inTypes:{coord:"ivec3",viewDir:"vec3",numSh:"int",sh1Texture:"usampler2DArray",sh2Texture:"usampler2DArray",sh3Texture:"usampler2DArray",shMax:"vec3"},outTypes:{rgb:"vec3"},inputs:{coord:t,viewDir:e,numSh:n,sh1Texture:r,sh2Texture:a,sh3Texture:s,shMax:i},globals:()=>[lx,cx,ux],statements:({inputs:o,outputs:l})=>{let c=["vec3 rgb = vec3(0.0);"];return o.sh1Texture&&(c.push(...Y(`
          if (${o.numSh} >= 1) {
            vec3 sh1Rgb = evaluatePackedSH1(texelFetch(${o.sh1Texture}, ${o.coord}, 0).rg, ${o.viewDir}, ${o.shMax}.x);
            rgb += sh1Rgb;
          `)),o.sh2Texture&&(c.push(...Y(`
            if (${o.numSh} >= 2) {
              vec3 sh2Rgb = evaluatePackedSH2(texelFetch(${o.sh2Texture}, ${o.coord}, 0), ${o.viewDir}, ${o.shMax}.y);
              rgb += sh2Rgb;
            `)),o.sh3Texture&&c.push(...Y(`
              if (${o.numSh} >= 3) {
                vec3 sh3Rgb = evaluatePackedSH3(texelFetch(${o.sh3Texture}, ${o.coord}, 0), ${o.viewDir}, ${o.shMax}.z);
                rgb += sh3Rgb;
              }
            `)),c.push("}")),c.push("}")),c.push(`${l.rgb} = rgb;`),c}}).outputs}var ks=class Wt{constructor({renderer:e}={}){this.renderer=e,this.capacity=0,this.count=0}dispose(){this.target&&(this.target.dispose(),this.target=void 0)}static ensureBuffer(e,n){let r=Math.ceil(Math.max(1,e)/V)*V*4;if(n.byteLength>=r)return n;let a=new ArrayBuffer(r);if(n instanceof ArrayBuffer)return a;let s=n.constructor;return new s(a)}ensureBuffer(e,n){return Wt.ensureBuffer(e,n)}ensureCapacity(e){let{width:n,height:r,depth:a,maxSplats:s}=le(e);(!this.target||s>this.capacity)&&(this.dispose(),this.capacity=s,this.target=new Hr(n,r,a,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,magFilter:Ee,minFilter:Ee}),this.target.texture.format=De,this.target.texture.type=Je,this.target.texture.internalFormat="RGBA8",this.target.scissorTest=!0)}prepareProgramMaterial(e){let n=Wt.readbackProgram.get(e);if(!n){let a=ot({index:"int"},{rgba8:"vec4"},({index:s})=>(e.inputs.index=s,{rgba8:new Ts({rgba8:e.outputs.rgba8})}));Wt.programTemplate||(Wt.programTemplate=new fr(yr().computeVec4Template)),n=new ua({graph:a,inputs:{index:"_index"},outputs:{rgba8:"target"},template:Wt.programTemplate}),Object.assign(n.uniforms,{targetLayer:{value:0},targetBase:{value:0},targetCount:{value:0}}),Wt.readbackProgram.set(e,n)}let r=n.prepareMaterial();return Wt.fullScreenQuad.material=r,{program:n,material:r}}saveRenderState(e){return{target:e.getRenderTarget(),xrEnabled:e.xr.enabled,autoClear:e.autoClear}}resetRenderState(e,n){e.setRenderTarget(n.target),e.xr.enabled=n.xrEnabled,e.autoClear=n.autoClear}process({count:e,material:n}){let r=this.renderer;if(!r)throw new Error("No renderer");if(!this.target)throw new Error("No target");let a=V*xt;n.uniforms.targetBase.value=0,n.uniforms.targetCount.value=e;let s=0;for(;s<e;){let i=Math.floor(s/a),o=i*a,l=Math.min(xt,Math.ceil((e-o)/V));n.uniforms.targetLayer.value=i,this.target.scissor.set(0,0,V,l),r.setRenderTarget(this.target,i),r.xr.enabled=!1,r.autoClear=!1,Wt.fullScreenQuad.render(r),s+=V*l}this.count=e}async read({readback:e}){let n=this.renderer;if(!n)throw new Error("No renderer");if(!this.target)throw new Error("No target");let r=Math.ceil(this.count/V)*V;if(e.byteLength<r*4)throw new Error(`Readback buffer too small: ${e.byteLength} < ${r*4}`);let a=new Uint8Array(e instanceof ArrayBuffer?e:e.buffer),s=V*xt,i=0,o=[];for(;i<this.count;){let l=Math.floor(i/s),c=l*s,u=Math.min(xt,Math.ceil((this.count-c)/V));n.setRenderTarget(this.target,l);let d=V*u*4,h=a.subarray(c*4,c*4+d),p=n?.readRenderTargetPixelsAsync(this.target,0,0,V,u,h);o.push(p),i+=V*u}return Promise.all(o).then(()=>e)}render({reader:e,count:n,renderer:r}){if(this.renderer=r||this.renderer,!this.renderer)throw new Error("No renderer");this.ensureCapacity(n);let{program:a,material:s}=this.prepareProgramMaterial(e);a.update();let i=this.saveRenderState(this.renderer);this.process({count:n,material:s}),this.resetRenderState(this.renderer,i)}async readback({readback:e}){if(!this.renderer)throw new Error("No renderer");let n=this.saveRenderState(this.renderer),r=this.read({readback:e});return this.resetRenderState(this.renderer,n),r}async renderReadback({reader:e,count:n,renderer:r,readback:a}){if(this.renderer=r||this.renderer,!this.renderer)throw new Error("No renderer");this.ensureCapacity(n);let{program:s,material:i}=this.prepareProgramMaterial(e);s.update();let o=this.saveRenderState(this.renderer);this.process({count:n,material:i});let l=this.read({readback:a});return this.resetRenderState(this.renderer,o),l}getTexture(){return this.target?.texture}static{this.programTemplate=null}static{this.readbackProgram=new WeakMap}static{this.fullScreenQuad=new Yt(new St({visible:!1}))}},X0=class tt{constructor(e={}){if(this.capacity=0,this.count=0,this.array=null,this.readback=null,this.source=null,this.needsUpdate=!0,this.dyno=new B({key:"rgbaArray",type:Sd,globals:()=>[dx],value:{texture:tt.getEmpty(),count:0},update:n=>(n.texture=this.getTexture(),n.count=this.count,n)}),e.array){this.array=e.array;let n=Math.floor(this.array.length/4);this.capacity=Math.ceil(n/V)*V,this.capacity>n&&(this.array=new Uint8Array(this.capacity*4),this.array.set(e.array)),this.count=Math.min(n,e.count??Number.POSITIVE_INFINITY)}else this.capacity=e.capacity??0,this.count=0}dispose(){this.readback&&(this.readback.dispose(),this.readback=null),this.source&&(this.source.dispose(),this.source=null)}ensureCapacity(e){if(!this.array||e>(this.array?.length??0)/4){this.capacity=le(e).maxSplats;let n=new Uint8Array(this.capacity*4);this.array&&n.set(this.array),this.array=n}return this.array}getTexture(){let e=this.readback?.getTexture();return(this.source||this.array)&&(e=this.maybeUpdateSource()),e??tt.getEmpty()}maybeUpdateSource(){if(!this.array)throw new Error("No array");if(this.needsUpdate||!this.source){if(this.needsUpdate=!1,this.source){let{width:e,height:n,depth:r}=this.source.image;this.capacity!==e*n*r&&(this.source.dispose(),this.source=null)}if(this.source)this.array.buffer!==this.source.image.data.buffer&&(this.source.image.data=new Uint8Array(this.array.buffer));else{let{width:e,height:n,depth:r}=le(this.capacity);this.source=new Ue(this.array,e,n,r),this.source.format=De,this.source.type=Je,this.source.internalFormat="RGBA8",this.source.needsUpdate=!0}this.source.needsUpdate=!0}return this.source}render({reader:e,count:n,renderer:r}){this.readback||(this.readback=new ks({renderer:r})),this.readback.render({reader:e,count:n,renderer:r}),this.capacity=this.readback.capacity,this.count=this.readback.count}fromPackedSplats({packedSplats:e,base:n,count:r,renderer:a}){let{dynoSplats:s,dynoBase:i,dynoCount:o,reader:l}=tt.makeDynos();return s.packedSplats=e,i.value=n,o.value=r,this.render({reader:l,count:r,renderer:a}),this}async read(){if(!this.readback)throw new Error("No readback");return(!this.array||this.array.length<this.count*4)&&(this.array=new Uint8Array(this.capacity*4)),(await this.readback.readback({readback:this.array})).subarray(0,this.count*4)}async getArray(){if(this.readback)return await this.read();if(this.array)return this.array;throw new Error("No array")}static{this.emptySource=null}static getEmpty(){if(!tt.emptySource){let e=new Uint8Array(4);tt.emptySource=new Ue(e,1,1,1),tt.emptySource.format=De,tt.emptySource.type=Je,tt.emptySource.internalFormat="RGBA8",tt.emptySource.needsUpdate=!0}return tt.emptySource}static{this.dynos=null}static makeDynos(){if(!tt.dynos){let e=new _d,n=new Rt({value:0}),r=new Rt({value:0}),a=ot({index:"int"},{rgba8:"vec4"},({index:s})=>{if(!s)throw new Error("index is undefined");return s=_n(s,n),{rgba8:ct(Ro(e,s,n,r)).outputs.rgba}});tt.dynos={dynoSplats:e,dynoBase:n,dynoCount:r,reader:a}}return tt.dynos}},Sd={type:"RgbaArray"},dx=fe(`
  struct RgbaArray {
    sampler2DArray texture;
    int count;
  };
`);function hx(t){switch(t){case"all":return 0;case"plane":return 1;case"sphere":return 2;case"box":return 3;case"ellipsoid":return 4;case"cylinder":return 5;case"capsule":return 6;case"infinite_cone":return 7;default:throw new Error(`Unknown SDF type: ${t}`)}}function px(t){switch(t){case"multiply":return 0;case"set_rgb":return 1;case"add_rgba":return 2;default:throw new Error(`Unknown blend mode: ${t}`)}}function fx(t){return t.isSplatEditSdf}var K0=class Ed extends Aa{static{this.nextOrdering=1}constructor(e={}){let{name:n,rgbaBlendMode:r="multiply",sdfSmooth:a=0,softEdge:s=0,invert:i=!1,sdfs:o=null}=e;super(),this.isSplatEdit=!0,this.rgbaBlendMode=r,this.sdfSmooth=a,this.softEdge=s,this.invert=i,this.sdfs=o,this.ordering=Ed.nextOrdering++,this.name=n??`Edit ${this.ordering}`}addSdf(e){this.sdfs==null&&(this.sdfs=[]),this.sdfs.includes(e)||this.sdfs.push(e)}removeSdf(e){this.sdfs!=null&&(this.sdfs=this.sdfs.filter(n=>n!==e))}};function kd(t){return t.isSplatEdit}var mx=class{constructor({maxSdfs:t,maxEdits:e}){this.maxSdfs=Math.max(16,t??0),this.numSdfs=0,this.sdfData=new Uint32Array(this.maxSdfs*8*4),this.sdfFloatData=new Float32Array(this.sdfData.buffer),this.sdfTexture=this.newSdfTexture(this.sdfData,this.maxSdfs),this.dynoSdfArray=new B({key:"sdfArray",type:Ms,globals:()=>[As],value:{numSdfs:0,sdfTexture:this.sdfTexture},update:n=>(n.numSdfs=this.numSdfs,n.sdfTexture=this.sdfTexture,n)}),this.maxEdits=Math.max(16,e??0),this.numEdits=0,this.editData=new Uint32Array(this.maxEdits*4),this.editFloatData=new Float32Array(this.editData.buffer),this.dynoNumEdits=new Rt({value:0}),this.dynoEdits=this.newEdits(this.editData,this.maxEdits)}newSdfTexture(t,e){let n=new Ne(t,8,e,ee,Z);return n.internalFormat="RGBA32UI",n.needsUpdate=!0,n}newEdits(t,e){return new B({key:"edits",type:"uvec4",count:e,globals:()=>[Rs],value:t})}ensureCapacity({maxSdfs:t,maxEdits:e}){let n=!1;return t>this.sdfTexture.image.height&&(this.sdfTexture.dispose(),this.maxSdfs=Math.max(this.maxSdfs*2,t),this.sdfData=new Uint32Array(this.maxSdfs*8*4),this.sdfFloatData=new Float32Array(this.sdfData.buffer),this.sdfTexture=this.newSdfTexture(this.sdfData,this.maxSdfs)),e>(this.dynoEdits.count??0)&&(this.maxEdits=Math.max(this.maxEdits*2,e),this.editData=new Uint32Array(this.maxEdits*4),this.editFloatData=new Float32Array(this.editData.buffer),this.dynoEdits=this.newEdits(this.editData,this.maxEdits),n=!0),n}updateEditData(t,e){let n=this.editData[t]!==e;return this.editData[t]=e,n}updateEditFloatData(t,e){Pn[0]=e;let n=this.editFloatData[t]!==Pn[0];return n&&(this.editFloatData[t]=Pn[0]),n}encodeEdit(t,{sdfFirst:e,sdfCount:n,invert:r,rgbaBlendMode:a,softEdge:s,sdfSmooth:i}){let o=t*4,l=!1;return l=this.updateEditData(o+0,a|(r?256:0))||l,l=this.updateEditData(o+1,e|n<<16)||l,l=this.updateEditFloatData(o+2,s)||l,l=this.updateEditFloatData(o+3,i)||l,l}updateSdfData(t,e){let n=this.sdfData[t]!==e;return this.sdfData[t]=e,n}updateSdfFloatData(t,e){Pn[0]=e;let n=this.sdfFloatData[t]!==Pn[0];return n&&(this.sdfFloatData[t]=Pn[0]),n}encodeSdf(t,{sdfType:e,invert:n,center:r,quaternion:a,scale:s,sizes:i},o){let l=t*32,c=e|(n?256:0),u=!1;u=this.updateSdfFloatData(l+0,r?.x??0)||u,u=this.updateSdfFloatData(l+1,r?.y??0)||u,u=this.updateSdfFloatData(l+2,r?.z??0)||u,u=this.updateSdfData(l+3,c)||u,u=this.updateSdfFloatData(l+4,a?.x??0)||u,u=this.updateSdfFloatData(l+5,a?.y??0)||u,u=this.updateSdfFloatData(l+6,a?.z??0)||u,u=this.updateSdfFloatData(l+7,a?.w??0)||u,u=this.updateSdfFloatData(l+8,s?.x??0)||u,u=this.updateSdfFloatData(l+9,s?.y??0)||u,u=this.updateSdfFloatData(l+10,s?.z??0)||u,u=this.updateSdfData(l+11,0)||u,u=this.updateSdfFloatData(l+12,i?.x??0)||u,u=this.updateSdfFloatData(l+13,i?.y??0)||u,u=this.updateSdfFloatData(l+14,i?.z??0)||u,u=this.updateSdfFloatData(l+15,i?.w??0)||u;let d=Math.min(4,o.length);for(let h=0;h<d;++h){let p=l+16+h*4;u=this.updateSdfFloatData(p+0,o[h].x)||u,u=this.updateSdfFloatData(p+1,o[h].y)||u,u=this.updateSdfFloatData(p+2,o[h].z)||u,u=this.updateSdfFloatData(p+3,o[h].w)||u}return u}update(t){let e=t.reduce((u,{sdfs:d})=>u+d.length,0),n=this.ensureCapacity({maxEdits:t.length,maxSdfs:e}),r=[new te,new te],a=new E,s=new Te,i=new E,o=new te,l=0,c=n;t.length!==this.dynoNumEdits.value&&(this.dynoNumEdits.value=t.length,this.numEdits=t.length,c=!0);for(let[u,{edit:d,sdfs:h}]of t.entries()){c=this.encodeEdit(u,{sdfFirst:l,sdfCount:h.length,invert:d.invert,rgbaBlendMode:px(d.rgbaBlendMode),softEdge:d.softEdge,sdfSmooth:d.sdfSmooth})||c;let p=!1;for(let f of h)o.set(f.scale.x,f.scale.y,f.scale.z,f.radius),f.scale.setScalar(1),f.updateMatrixWorld(),f.matrixWorld.clone().invert().decompose(a,s,i),f.scale.set(o.x,o.y,o.z),f.updateMatrixWorld(),r[0].set(f.color.r,f.color.g,f.color.b,f.opacity),r[1].set(f.displace.x,f.displace.y,f.displace.z,1),p=this.encodeSdf(l,{sdfType:hx(f.type),invert:f.invert,center:a,quaternion:s,scale:i,sizes:o},r)||p,l+=1;this.numSdfs=l,p&&(this.sdfTexture.needsUpdate=!0),c||=p}return{updated:c,dynoUpdated:n}}modify(t){return yx(t,this.dynoSdfArray,this.dynoNumEdits,this.dynoEdits)}modifyCov(t){return gx(t,this.dynoSdfArray,this.dynoNumEdits,this.dynoEdits)}},Ms={type:"SdfArray"},As=fe(`
  struct SdfArray {
    int numSdfs;
    usampler2D sdfTexture;
  };

  void unpackSdfArray(
    usampler2D sdfTexture, int sdfIndex, out uint flags,
    out vec3 center, out vec4 quaternion, out vec3 scale, out vec4 sizes,
    int numValues, out vec4 values[4]
  ) {
    uvec4 temp = texelFetch(sdfTexture, ivec2(0, sdfIndex), 0);
    flags = temp.w;
    center = vec3(uintBitsToFloat(temp.x), uintBitsToFloat(temp.y), uintBitsToFloat(temp.z));

    temp = texelFetch(sdfTexture, ivec2(1, sdfIndex), 0);
    quaternion = vec4(uintBitsToFloat(temp.x), uintBitsToFloat(temp.y), uintBitsToFloat(temp.z), uintBitsToFloat(temp.w));

    temp = texelFetch(sdfTexture, ivec2(2, sdfIndex), 0);
    scale = vec3(uintBitsToFloat(temp.x), uintBitsToFloat(temp.y), uintBitsToFloat(temp.z));

    temp = texelFetch(sdfTexture, ivec2(3, sdfIndex), 0);
    sizes = vec4(uintBitsToFloat(temp.x), uintBitsToFloat(temp.y), uintBitsToFloat(temp.z), uintBitsToFloat(temp.w));

    for (int i = 0; i < numValues; ++i) {
      temp = texelFetch(sdfTexture, ivec2(4 + i, sdfIndex), 0);
      values[i] = vec4(uintBitsToFloat(temp.x), uintBitsToFloat(temp.y), uintBitsToFloat(temp.z), uintBitsToFloat(temp.w));
    }
  }

  const uint SDF_FLAG_TYPE = 0xFFu;
  const uint SDF_FLAG_INVERT = 1u << 8u;

  const uint SDF_TYPE_ALL = 0u;
  const uint SDF_TYPE_PLANE = 1u;
  const uint SDF_TYPE_SPHERE = 2u;
  const uint SDF_TYPE_BOX = 3u;
  const uint SDF_TYPE_ELLIPSOID = 4u;
  const uint SDF_TYPE_CYLINDER = 5u;
  const uint SDF_TYPE_CAPSULE = 6u;
  const uint SDF_TYPE_INFINITE_CONE = 7u;

  float evaluateSdfArray(
    usampler2D sdfTexture, int numSdfs, int sdfFirst, int sdfCount, vec3 pos,
    float smoothK, int numValues, out vec4 outValues[4]
  ) {
    float distanceAccum = (smoothK == 0.0) ? 1.0 / 0.0 : 0.0;
    float maxExp = -1.0 / 0.0;
    for (int i = 0; i < numValues; ++i) {
        outValues[i] = vec4(0.0);
    }

    uint flags;
    vec3 center, scale;
    vec4 quaternion, sizes;
    vec4 values[4];

    int sdfLast = min(sdfFirst + sdfCount, numSdfs);
    for (int index = sdfFirst; index < sdfLast; ++index) {
      unpackSdfArray(sdfTexture, index, flags, center, quaternion, scale, sizes, numValues, values);
      uint sdfType = flags & SDF_FLAG_TYPE;
      vec3 sdfPos = quatVec(quaternion, pos * scale) + center;

      float distance;
      switch (sdfType) {
        case SDF_TYPE_ALL:
          distance = -1.0 / 0.0;
          break;
        case SDF_TYPE_PLANE: {
          distance = sdfPos.z;
          break;
        }
        case SDF_TYPE_SPHERE: {
          distance = length(sdfPos) - sizes.w;
          break;
        }
        case SDF_TYPE_BOX: {
          vec3 q = abs(sdfPos) - sizes.xyz + sizes.w;
          distance = length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - sizes.w;
          break;
        }
        case SDF_TYPE_ELLIPSOID: {
          vec3 sizes = sizes.xyz;
          float k0 = length(sdfPos / sizes);
          float k1 = length(sdfPos / dot(sizes, sizes));
          distance = k0 * (k0 - 1.0) / k1;
          break;
        }
        case SDF_TYPE_CYLINDER: {
          vec2 d = abs(vec2(length(sdfPos.xz), sdfPos.y)) - sizes.wy;
          distance = min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
          break;
        }
        case SDF_TYPE_CAPSULE: {
          sdfPos.y -= clamp(sdfPos.y, -0.5 * sizes.y, 0.5 * sizes.y);
          distance = length(sdfPos) - sizes.w;
          break;
        }
        case SDF_TYPE_INFINITE_CONE: {
          float angle = 0.25 * PI * sizes.w;
          vec2 c = vec2(sin(angle), cos(angle));
          vec2 q = vec2(length(sdfPos.xy), -sdfPos.z);
          float d = length(q - c * max(dot(q, c), 0.0));
          distance = d * (((q.x * c.y - q.y * c.x) < 0.0) ? -1.0 : 1.0);
          break;
        }
      }

      if ((flags & SDF_FLAG_INVERT) != 0u) {
        distance = -distance;
      }

      if (smoothK == 0.0) {
        if (distance < distanceAccum) {
          distanceAccum = distance;
          for (int i = 0; i < numValues; ++i) {
            outValues[i] = values[i];
          }
        }
      } else {
        float scaledDistance = -distance / smoothK;
        if (scaledDistance > maxExp) {
          float scale = exp(maxExp - scaledDistance);
          distanceAccum *= scale;
          for (int i = 0; i < numValues; ++i) {
            outValues[i] *= scale;
          }
          maxExp = scaledDistance;
        }

        float weight = exp(scaledDistance - maxExp);
        distanceAccum += weight;
        for (int i = 0; i < numValues; ++i) {
          outValues[i] += weight * values[i];
        }
      }
    }

    if (smoothK == 0.0) {
      return distanceAccum;
    } else {
      // Very distant SDFs may result in 0 accumulation
      if (distanceAccum == 0.0) {
        return 1.0 / 0.0;
      }
      for (int i = 0; i < numValues; ++i) {
        outValues[i] /= distanceAccum;
      }
      return (-log(distanceAccum) - maxExp) * smoothK;
    }
  }

  float modulateSdfArray(
    usampler2D sdfTexture, int numSdfs, int sdfFirst, int sdfCount, vec3 pos,
    float smoothK, int numValues, out vec4 values[4],
    float softEdge, bool invert
  ) {
    float distance = evaluateSdfArray(sdfTexture, numSdfs, sdfFirst, sdfCount, pos, smoothK, numValues, values);
    if (invert) {
      distance = -distance;
    }

    return (softEdge == 0.0) ? ((distance < 0.0) ? 1.0 : 0.0)
      : clamp(-distance / softEdge + 0.5, 0.0, 1.0);
  }
`),Rs=fe(`
  const uint EDIT_FLAG_BLEND = 0xFFu;
  const uint EDIT_BLEND_MULTIPLY = 0u;
  const uint EDIT_BLEND_SET_RGB = 1u;
  const uint EDIT_BLEND_ADD_RGBA = 2u;
  const uint EDIT_FLAG_INVERT = 0x100u;

  void decodeEdit(
    uvec4 packedEdit, out int sdfFirst, out int sdfCount,
    out bool invert, out uint rgbaBlendMode, out float softEdge, out float sdfSmooth
  ) {
    rgbaBlendMode = packedEdit.x & EDIT_FLAG_BLEND;
    invert = (packedEdit.x & EDIT_FLAG_INVERT) != 0u;

    sdfFirst = int(packedEdit.y & 0xFFFFu);
    sdfCount = int(packedEdit.y >> 16u);

    softEdge = uintBitsToFloat(packedEdit.z);
    sdfSmooth = uintBitsToFloat(packedEdit.w);
  }

  void applyRgbaDisplaceEdit(
    usampler2D sdfTexture, int numSdfs, int sdfFirst, int sdfCount, inout vec3 pos,
    float smoothK, float softEdge, bool invert, uint rgbaBlendMode, inout vec4 rgba
  ) {
    vec4 values[4];
    float modulate = modulateSdfArray(sdfTexture, numSdfs, sdfFirst, sdfCount, pos, smoothK, 2, values, softEdge, invert);
    // On Android, moving values[0] is necessary to work around a compiler bug.
    vec4 sdfRgba = values[0];
    vec4 sdfDisplaceScale = values[1];

    vec4 target;
    switch (rgbaBlendMode) {
      case EDIT_BLEND_MULTIPLY:
        target = rgba * sdfRgba;
        break;
      case EDIT_BLEND_SET_RGB:
        target = vec4(sdfRgba.rgb, rgba.a * sdfRgba.a);
        break;
      case EDIT_BLEND_ADD_RGBA:
        target = rgba + sdfRgba;
        break;
      default:
        // Debug output if blend mode not set
        target = vec4(fract(pos), 1.0);
    }
    rgba = mix(rgba, target, modulate);
    pos += sdfDisplaceScale.xyz * modulate;
  }

  void applyPackedRgbaDisplaceEdit(uvec4 packedEdit, usampler2D sdfTexture, int numSdfs, inout vec3 pos, inout vec4 rgba) {
    int sdfFirst, sdfCount;
    bool invert;
    uint rgbaBlendMode;
    float softEdge, sdfSmooth;
    decodeEdit(packedEdit, sdfFirst, sdfCount, invert, rgbaBlendMode, softEdge, sdfSmooth);
    applyRgbaDisplaceEdit(sdfTexture, numSdfs, sdfFirst, sdfCount, pos, sdfSmooth, softEdge, invert, rgbaBlendMode, rgba);
  }
`);function yx(t,e,n,r){return new U({inTypes:{gsplat:he,sdfArray:Ms,numEdits:"int",rgbaDisplaceEdits:"uvec4"},outTypes:{gsplat:he},globals:()=>[As,Rs],inputs:{gsplat:t,sdfArray:e,numEdits:n,rgbaDisplaceEdits:r},statements:({inputs:a,outputs:s})=>{let{sdfArray:i,numEdits:o,rgbaDisplaceEdits:l}=a,{gsplat:c}=s;return Y(`
        ${c} = ${a.gsplat};
        if (isGsplatActive(${c}.flags)) {
          for (int editIndex = 0; editIndex < ${o}; ++editIndex) {
            applyPackedRgbaDisplaceEdit(
              ${l}[editIndex], ${i}.sdfTexture, ${i}.numSdfs,
              ${c}.center, ${c}.rgba
            );
          }
        }
      `)}}).outputs.gsplat}function gx(t,e,n,r){return new U({inTypes:{covsplat:Ve,sdfArray:Ms,numEdits:"int",rgbaDisplaceEdits:"uvec4"},outTypes:{covsplat:Ve},globals:()=>[As,Rs],inputs:{covsplat:t,sdfArray:e,numEdits:n,rgbaDisplaceEdits:r},statements:({inputs:a,outputs:s})=>{let{sdfArray:i,numEdits:o,rgbaDisplaceEdits:l}=a,{covsplat:c}=s;return Y(`
        ${c} = ${a.covsplat};
        if (isCovSplatActive(${c}.flags)) {
          for (int editIndex = 0; editIndex < ${o}; ++editIndex) {
            applyPackedRgbaDisplaceEdit(
              ${l}[editIndex], ${i}.sdfTexture, ${i}.numSdfs,
              ${c}.center, ${c}.rgba
            );
          }
        }
      `)}}).outputs.covsplat}var Pn=new Float32Array(1);var Nr=class{constructor(){this.scale=new qn({value:Number.NEGATIVE_INFINITY}),this.rotate=new Wn({value:new Te(Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY)}),this.translate=new tn({value:new E(Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY)})}apply(t){return Yu(t,{scale:this.scale,rotate:this.rotate,translate:this.translate})}applyDir(t){return Ju(t,{rotate:this.rotate})}applyGsplat(t){return $o(t,{scale:this.scale,rotate:this.rotate,translate:this.translate})}updateFromMatrix(t){let e=new E,n=new Te,r=new E;t.decompose(r,n,e);let a=(e.x+e.y+e.z)/3,s=!1;return a!==this.scale.value&&(this.scale.value=a,s=!0),r.equals(this.translate.value)||(this.translate.value.copy(r),s=!0),n.equals(this.rotate.value)||(this.rotate.value.copy(n),s=!0),s}update(t){return t.updateMatrixWorld(),this.updateFromMatrix(t.matrixWorld)}},Or=class{constructor(){this.basis=new Ss({value:new zn}),this.offset=new tn({value:new E})}apply(t){return _n(Dt(this.basis,t),this.offset)}applyDir(t){return Dt(this.basis,t)}applyCovSplat(t){return new U({inTypes:{covsplat:Ve,basis:"mat3",offset:"vec3"},outTypes:{covsplat:Ve},inputs:{covsplat:t,basis:this.basis,offset:this.offset},statements:({inputs:e,outputs:n})=>{let{covsplat:r,basis:a,offset:s}=e;return!r||!a||!s?[`${n.covsplat}.flags = 0u;`]:Y(`
          ${n.covsplat}.flags = 0u;
          if (isCovSplatActive(${r}.flags)) {
            ${n.covsplat}.flags = ${r}.flags;
            ${n.covsplat}.index = ${r}.index;
            ${n.covsplat}.rgba = ${r}.rgba;

            ${n.covsplat}.center = ${a} * ${r}.center + ${s};
            
            mat3 cov = mat3(
              ${r}.xxyyzz.x, ${r}.xyxzyz.x, ${r}.xyxzyz.y,
              ${r}.xyxzyz.x, ${r}.xxyyzz.y, ${r}.xyxzyz.z,
              ${r}.xyxzyz.y, ${r}.xyxzyz.z, ${r}.xxyyzz.z
            );
            cov = ${a} * cov * transpose(${a});
            ${n.covsplat}.xxyyzz = vec3(cov[0][0], cov[1][1], cov[2][2]);
            ${n.covsplat}.xyxzyz = vec3(cov[0][1], cov[0][2], cov[1][2]);
          }
        `)}}).outputs.covsplat}updateFromMatrix(t){let e=new zn().setFromMatrix4(t),n=new E().setFromMatrixColumn(t,3),r=!e.equals(this.basis.value)||!n.equals(this.offset.value);return r&&(this.basis.value.copy(e),this.offset.value.copy(n)),r}update(t){return t.updateMatrixWorld(),this.updateFromMatrix(t.matrixWorld)}},os=class extends Aa{constructor({numSplats:t,generator:e,covGenerator:n,construct:r,update:a}){if(super(),this.numSplats=t??0,this.generator=e,this.covGenerator=n,this.frameUpdate=a,this.version=0,this.mappingVersion=0,r){let s=r(this);Object.assign(this,s)}}updateVersion(){this.version+=1}updateMappingVersion(){this.mappingVersion+=1,this.version+=1}set needsUpdate(t){t&&this.updateVersion()}},ls=256,cs=256,nr=ls*cs,ra=class{constructor(t){if(this.abortController=new AbortController,this.pager=t.pager,this.rootUrl=t.rootUrl??"",this.requestHeader=t.requestHeader,this.withCredentials=t.withCredentials,this.numSh=0,this.maxSh=t.maxSh??3,this.numSplats=0,this.dynoNumSplats=new Rt({value:0}),this.dynoIndices=new ca({value:Hn.emptyIndicesTexture}),this.rgbMinMaxLnScaleMinMax=new Wn({value:new te(0,1,-12,9)}),this.lodOpacity=new _r({value:!1}),this.dynoNumSh=new Rt({value:0}),this.shMax=new tn({value:new E}),this.fileBytes=t.fileBytes,this.fileType=t.fileType,!this.fileType&&this.fileBytes&&(this.fileType=wx(this.fileBytes)),!this.fileType&&this.rootUrl&&(this.fileType=_x(this.rootUrl)),!this.fileType)throw new Error("Unable to determine file type");this.fileType===gt.RAD&&(this.radMetaPromise=this.getRadMeta())}dispose(){this.dynoIndices.value!==Hn.emptyIndicesTexture&&(this.dynoIndices.value.dispose(),this.dynoIndices.value=Hn.emptyIndicesTexture),this.abortController.abort()}setMaxSh(t){this.maxSh=t}getRadMeta(){return this.radMetaPromise?this.radMetaPromise:(this.radMetaPromise=(async()=>{if(await Yp(),this.fileBytes){let t=Ri(this.fileBytes.slice(0,1048576));if(t)return t;throw new Error("Failed to decode RAD header")}if(!this.rootUrl)throw new Error("No url or fileBytes provided");for(let t of[65536,262144,1048576]){let e=Ri(await Wa({url:this.rootUrl,requestHeader:this.requestHeader,withCredentials:this.withCredentials,offset:0,bytes:t}));if(e)return e}throw new Error("Failed to decode RAD header")})().then(t=>t),this.radMetaPromise.catch(t=>{console.error(t)}),this.radMetaPromise)}chunkUrl(t){return this.rootUrl.replace(/-lod-0\./,`-lod-${t}.`)}async fetchDecodeChunk(t){let e;if(this.fileType===gt.RAD){let{meta:n,chunksStart:r}=await this.getRadMeta();if(t<0||t>=n.chunks.length)throw new Error(`Chunk index out of range: ${t} (max: ${n.chunks.length-1})`);let{offset:a,bytes:s,filename:i}=n.chunks[t];if(i){if(this.fileBytes)throw new Error("Chunked RAD file not supported with fileBytes");let o=new URL(this.rootUrl,window.location.href).toString();e=await Wa({url:new URL(i,o).toString(),requestHeader:this.requestHeader,withCredentials:this.withCredentials,signal:this.abortController.signal})}else if(a+=r,this.fileBytes){if(a<0||a+s>this.fileBytes.length)throw new Error(`Invalid chunk offset or bytes: ${a} + ${s} > ${this.fileBytes.length}`);e=this.fileBytes.slice(a,a+s)}else if(this.rootUrl)e=await Wa({url:this.rootUrl,requestHeader:this.requestHeader,withCredentials:this.withCredentials,offset:a,bytes:s,signal:this.abortController.signal});else throw new Error("No url or fileBytes provided")}else if(!this.fileBytes)if(this.rootUrl){let n=this.chunkUrl(t),r=new Request(n,{headers:this.requestHeader?new Headers(this.requestHeader):void 0,credentials:this.withCredentials?"include":"same-origin",signal:this.abortController.signal}),a=await fetch(r);if(!a.ok||!a.body)throw new Error(`Failed to fetch "${n}": ${a.status} ${a.statusText}`);e=new Uint8Array(await a.arrayBuffer())}else throw new Error("No url or fileBytes provided");return await ia.withWorker(async n=>{if(!this.pager)throw new Error("PagedSplats.pager not set");if(!this.pager.extSplats){let i=await n.call("loadPackedSplats",{fileBytes:e,pathName:this.chunkUrl(t),sh1Codes:this.sh1Codes?.slice(),sh2Codes:this.sh2Codes?.slice(),sh3Codes:this.sh3Codes?.slice()});if(!("lodSplats"in i))throw new Error("Loaded chunk does not contain LoD splats");let o=i.lodSplats;return this.splatEncoding||(this.splatEncoding=o.splatEncoding,this.numSh=o.extra.sh3?3:o.extra.sh2?2:o.extra.sh1?1:0,this.rgbMinMaxLnScaleMinMax.value.set(this.splatEncoding.rgbMin,this.splatEncoding.rgbMax,this.splatEncoding.lnScaleMin,this.splatEncoding.lnScaleMax),this.lodOpacity.value=this.splatEncoding.lodOpacity,this.shMax.value.set(this.splatEncoding.sh1Max,this.splatEncoding.sh2Max,this.splatEncoding.sh3Max)),this.sh1Codes=o.extra.sh1Codes??this.sh1Codes,this.sh2Codes=o.extra.sh2Codes??this.sh2Codes,this.sh3Codes=o.extra.sh3Codes??this.sh3Codes,o}let r=this.sh3Codes,a=await n.call("loadExtSplats",{fileBytes:e,pathName:this.chunkUrl(t),sh1Codes:this.sh1Codes?.slice(),sh2Codes:this.sh2Codes?.slice(),sh3Codes:r?[r[0].slice(),r[1].slice()]:void 0});if(!("lodSplats"in a))throw new Error("Loaded chunk does not contain LoD splats");let s=a.lodSplats;return this.splatEncoding||(this.splatEncoding=xn,this.numSh=s.extra.sh3a&&s.extra.sh3b?3:s.extra.sh2?2:s.extra.sh1?1:0),this.sh1Codes=s.extra.sh1Codes??this.sh1Codes,this.sh2Codes=s.extra.sh2Codes??this.sh2Codes,this.sh3Codes=s.extra.sh3Codes??this.sh3Codes,s})}clear(){this.numSplats=0,this.dynoNumSplats.value=0}update(t,e){if(!this.pager)throw new Error("PagedSplats.pager not set");let n=this.pager.renderer;this.numSplats=t,this.dynoNumSplats.value=this.numSplats;let r=Math.ceil(t/16384),a=this.dynoIndices.value===Hn.emptyIndicesTexture?void 0:this.dynoIndices.value;if(a&&r>a.image.height&&(a.dispose(),a=void 0),!a)a=new Ne(e,4096,r,ee,Z),a.internalFormat="RGBA32UI",a.needsUpdate=!0,n.initTexture(a),this.dynoIndices.value=a;else{let s=a.image.data;s.set(e.subarray(0,t)),ea(n,a,4096,r,s)}}prepareFetchSplat(){}getNumSplats(){return this.numSplats}hasRgbDir(){return this.pager?Math.min(this.numSh,this.maxSh,this.pager.maxSh)>0:!1}getNumSh(){return this.numSh}fetchSplat({index:t,viewOrigin:e}){if(!this.pager)throw new Error("PagedSplats.pager not set");let n=this.pager.readIndex.apply({index:t,numSplats:this.dynoNumSplats,indices:this.dynoIndices}).index;return this.pager.extSplats?this.hasRgbDir()&&e?(this.dynoNumSh.value=Math.min(this.numSh,this.maxSh,this.pager.maxSh),this.pager.readSplatExtDir.apply({index:n,viewOrigin:e,numSh:this.dynoNumSh}).gsplat):this.pager.readSplatExt.apply({index:n}).gsplat:this.hasRgbDir()&&e?(this.dynoNumSh.value=Math.min(this.numSh,this.maxSh,this.pager.maxSh),this.pager.readSplatDir.apply({index:n,rgbMinMaxLnScaleMinMax:this.rgbMinMaxLnScaleMinMax,lodOpacity:this.lodOpacity,viewOrigin:e,numSh:this.dynoNumSh,shMax:this.shMax}).gsplat):this.pager.readSplat.apply({index:n,rgbMinMaxLnScaleMinMax:this.rgbMinMaxLnScaleMinMax,lodOpacity:this.lodOpacity}).gsplat}forEachSplat(t){if(!this.pager||!this.numSplats)return;let e=this.pager.extSplats,n=this.dynoIndices.value.image.data,r=this.pager.packedTexture.value.image.data,a=[r,this.pager.extTexture.value.image.data];for(let s=0;s<this.numSplats;++s){let i=n[s],o=e?Kr(a,i):Yr(r,i,this.splatEncoding);t(s,o.center,o.scales,o.quaternion,o.opacity,o.color)}}},Hn=class Lt{constructor(e){this.fetchPause=0,this.splatsChunkToPage=new Map,this.pageToSplatsChunk=[],this.renderer=e.renderer,this.extSplats=e.extSplats??!1,this.pageSplats=nr,this.maxSplats=e.maxSplats??16777216,this.maxPages=Math.ceil(this.maxSplats/nr),this.maxSplats=this.maxPages*nr,this.maxSh=e.maxSh??3,this.curSh=0,this.autoDrive=e.autoDrive??!0,this.numFetchers=e.numFetchers??3,this.onUpdate=e.onUpdate,this.splatsChunkToPage=new Map,this.pageToSplatsChunk=new Array(this.maxPages),this.pageFreelist=Array.from({length:this.maxPages},(r,a)=>a),this.pageLru=new Set,this.freeablePages=[],this.newUploads=[],this.readyUploads=[],this.lodTreeUpdates=[],this.fetchers=[],this.fetched=[],this.fetchPriority=[],this.packedTexture=new rt({value:this.newUint32ArrayTexture(4)}),this.extTexture=new rt({value:this.extSplats?this.newUint32ArrayTexture(4):Lt.emptyExtTexture});let n=this.extSplats?Lt.emptyExtShTextures:Lt.emptyShTextures;this.shTextures=n.map(r=>new rt({value:r})),this.readIndex=ot({index:"int",numSplats:"int",indices:"usampler2D"},{index:"int"},({index:r,numSplats:a,indices:s})=>new U({inTypes:{index:"int",numSplats:"int",indices:"usampler2D"},outTypes:{index:"int"},inputs:{index:r,numSplats:a,indices:s},statements:({inputs:i,outputs:o})=>Y(`
            if (${i.index} >= ${i.numSplats}) {
              return;
            }

            ivec2 indexCoord = ivec2((${i.index} >> 2) & 4095, ${i.index} >> 14);
            uint index = texelFetch(${i.indices}, indexCoord, 0)[${i.index} & 3];
            ${o.index} = int(index);
          `)}).outputs),this.readSplat=ot({index:"int",rgbMinMaxLnScaleMinMax:"vec4",lodOpacity:"bool"},{gsplat:he},({index:r,rgbMinMaxLnScaleMinMax:a,lodOpacity:s})=>new U({inTypes:{index:"int",packedTexture:"usampler2DArray",rgbMinMaxLnScaleMinMax:"vec4",lodOpacity:"bool"},outTypes:{gsplat:he},inputs:{index:r,packedTexture:this.packedTexture,rgbMinMaxLnScaleMinMax:a,lodOpacity:s},globals:()=>[Le],statements:({inputs:i,outputs:o})=>Y(`
            int index = ${i.index};
            ivec3 splatCoord = pagedSplatTexCoord(index);
            uvec4 packedData = texelFetch(${i.packedTexture}, splatCoord, 0);

            unpackSplatEncoding(packedData, ${o.gsplat}.center, ${o.gsplat}.scales, ${o.gsplat}.quaternion, ${o.gsplat}.rgba, ${i.rgbMinMaxLnScaleMinMax});
            if ((${o.gsplat}.rgba.a == 0.0) || all(equal(${o.gsplat}.scales, vec3(0.0, 0.0, 0.0)))) {
              return;
            }
            
            ${o.gsplat}.index = index;
            ${o.gsplat}.flags = GSPLAT_FLAG_ACTIVE;
            if (${i.lodOpacity}) {
              ${o.gsplat}.rgba.a *= 2.0;
            }
          `)}).outputs),this.readSplatDir=ot({index:"int",rgbMinMaxLnScaleMinMax:"vec4",lodOpacity:"bool",viewOrigin:"vec3",numSh:"int",shMax:"vec3"},{gsplat:he},({index:r,rgbMinMaxLnScaleMinMax:a,lodOpacity:s,viewOrigin:i,numSh:o,shMax:l})=>{if(!r||!a||!s||!i||!o||!l)throw new Error("index and viewOrigin are required");let c=this.readSplat.apply({index:r,rgbMinMaxLnScaleMinMax:a,lodOpacity:s}).gsplat,u=ct(c).outputs.center,d=mr(Tn(u,i)),h=Td({coord:ss(r),viewDir:d,numSh:o,sh1Texture:this.shTextures[0],sh2Texture:this.shTextures[1],sh3Texture:this.shTextures[2],shMax:l}).rgb;return h=_n(h,ct(c).outputs.rgb),c=bn({gsplat:c,rgb:h}),{gsplat:c}}),this.readSplatExt=ot({index:"int"},{gsplat:he},({index:r})=>new U({inTypes:{index:"int",extTexture1:"usampler2DArray",extTexture2:"usampler2DArray"},outTypes:{gsplat:he},inputs:{index:r,extTexture1:this.packedTexture,extTexture2:this.extTexture},globals:()=>[Le],statements:({inputs:a,outputs:s})=>Y(`
            int index = ${a.index};
            ivec3 splatCoord = ivec3(index & 255, (index >> 8) & 255, index >> 16);
            uvec4 ext1 = texelFetch(${a.extTexture1}, splatCoord, 0);
            float alpha = unpackSplatExtAlpha(ext1);
            if (alpha == 0.0) {
              return;
            }

            uvec4 ext2 = texelFetch(${a.extTexture2}, splatCoord, 0);
            unpackSplatExt(ext1, ext2, ${s.gsplat}.center, ${s.gsplat}.scales, ${s.gsplat}.quaternion, ${s.gsplat}.rgba);
            if (all(equal(${s.gsplat}.scales, vec3(0.0, 0.0, 0.0)))) {
              return;
            }

            ${s.gsplat}.index = index;
            ${s.gsplat}.flags = GSPLAT_FLAG_ACTIVE;
          `)}).outputs),this.readSplatExtDir=ot({index:"int",viewOrigin:"vec3",numSh:"int"},{gsplat:he},({index:r,viewOrigin:a,numSh:s})=>{if(!r||!a||!s)throw new Error("index and viewOrigin are required");let i=this.readSplatExt.apply({index:r}).gsplat,o=ct(i).outputs.center,l=mr(Tn(o,a)),c=Ad({coord:ss(r),viewDir:l,numSh:s,sh1Texture:this.shTextures[0],sh2Texture:this.shTextures[1],sh3TextureA:this.shTextures[2],sh3TextureB:this.shTextures[3]}).rgb;return c=_n(c,ct(i).outputs.rgb),i=bn({gsplat:i,rgb:c}),{gsplat:i}})}dispose(){this.autoDrive=!1,this.numFetchers=0,this.onUpdate=void 0,this.packedTexture.value.dispose(),this.packedTexture.value.source.data=null,this.extTexture.value!==Lt.emptyExtTexture&&(this.extTexture.value.dispose(),this.extTexture.value.source.data=null);let e=this.extSplats?Lt.emptyExtShTextures:Lt.emptyShTextures;for(let n=0;n<e.length;n++){let r=this.shTextures[n].value;r!==e[n]&&(r.dispose(),r.source.data=null)}}ensureShTextures(e){let n=this.extSplats?Lt.emptyExtShTextures:Lt.emptyShTextures;for(let r=0;r<e;r++)if(this.shTextures[r].value===n[r]){let a=this.shTextures[r].value===Lt.emptyUint32x2?2:4;this.shTextures[r].value=this.newUint32ArrayTexture(a)}}allocatePage(){return this.pageFreelist.shift()}getSplatsChunk(e,n){let r=this.splatsChunkToPage.get(e);if(r)return r[n]}insertSplatsChunkPage(e,n,r,a){this.splatsChunkToPage.has(e)||this.splatsChunkToPage.set(e,[]);let s=this.splatsChunkToPage.get(e);if(!s)throw new Error("impossible");n>=s.length&&(s.length=n+1);let i={page:r,lru:a};return s[n]=i,this.pageLru.add(i),this.pageToSplatsChunk[r]={splats:e,chunk:n,time:performance.now()},this.pageToSplatsChunk[r]}removeSplatsChunkPage(e,n,r){let a=this.splatsChunkToPage.get(e);if(!a)throw new Error("impossible");let s=a[n];if(!s)throw new Error(`pageLru not found for splats: ${e}, chunk: ${n}, page: ${r}`);for(this.pageLru.delete(s),a[n]=void 0;a.length>0&&a[a.length-1]===void 0;)a.pop();for(a.length===0&&this.splatsChunkToPage.delete(e),this.pageToSplatsChunk[r]=void 0;this.pageToSplatsChunk.length>0&&this.pageToSplatsChunk[this.pageToSplatsChunk.length-1]===void 0;)this.pageToSplatsChunk.pop()}removeSplats(e){let n=new Set,r=this.splatsChunkToPage.get(e);if(r){for(;r.length>0;){let a=r.pop();if(a){let{page:s}=a;this.pageToSplatsChunk[s]=void 0,n.add(s),this.pageFreelist.push(s),this.pageLru.delete(a)}}this.splatsChunkToPage.delete(e),this.freeablePages=this.freeablePages.filter(a=>!n.has(a))}fn(this.fetched,a=>a.splats===e),fn(this.lodTreeUpdates,a=>a.splats===e),fn(this.newUploads,a=>n.has(a.page)),fn(this.readyUploads,a=>n.has(a.page)),fn(this.fetchers,a=>a.splats===e),fn(this.fetchPriority,a=>a.splats===e),e.clear()}uploadPage(e,n,r,a){let s=e*nr;Ga(this.packedTexture,e,s*4,n),a&&Ga(this.extTexture,e,s*4,a),this.curSh=Math.max(this.curSh,Math.min(r.length,3)),this.ensureShTextures(r.length);for(let i=0;i<r.length;i++){let o=r[i],l=this.shTextures[i].value.format===In?2:4;Ga(this.shTextures[i],e,s*l,o)}}newUint32ArrayTexture(e){let n=new Uint32Array(this.maxPages*ls*cs*e),r=new Ue(n,ls,cs,this.maxPages);return r.format=e===2?In:ee,r.type=Z,r.internalFormat=e===2?"RG32UI":"RGBA32UI",r.needsUpdate=!0,r.source.dataReady=!1,this.renderer.initTexture(r),r}driveFetchers(){let e=[],n=[],r=0;for(let{splats:i,chunk:o}of this.fetchPriority){let l=this.getSplatsChunk(i,o);if(l){r>=this.maxPages?n.push(l):e.push(l),r+=1;continue}if(this.fetched.some(({splats:c,chunk:u})=>i===c&&o===u)||this.fetchers.some(({splats:c,chunk:u})=>i===c&&o===u)){r+=1;continue}if(r<this.maxPages&&this.fetchers.length<this.numFetchers){r+=1;let c={splats:i,chunk:o};this.fetchers.push(c),i.fetchDecodeChunk(o).then(async u=>{i.abortController.signal.aborted||!this.fetchers.includes(c)||(this.fetched.push({splats:i,chunk:o,data:u}),this.fetchPause>0&&await new Promise(d=>setTimeout(d,this.fetchPause)))},async u=>{u.name!=="AbortError"&&console.warn(u);let d=250+500*Math.random();await new Promise(h=>setTimeout(h,d))}).finally(()=>{let u=this.fetchers.indexOf(c);u>=0&&(this.fetchers[u]=this.fetchers[this.fetchers.length-1],this.fetchers.length--),this.processFetched(),this.onUpdate?.()}).then(u=>{this.autoDrive&&this.driveFetchers()})}}let a=performance.now();for(let i of n.reverse())i.lru=a,this.pageLru.delete(i),this.pageLru.add(i);let s=new Set(this.pageLru);for(let i of e.reverse())s.delete(i),i.lru=a,this.pageLru.delete(i),this.pageLru.add(i);this.freeablePages=Array.from(s).map(({page:i})=>i)}allocateFreeable(){let e=this.freeablePages.shift();if(e===void 0)return;let n=this.pageToSplatsChunk[e];if(!n)throw new Error(`splatsChunk not found for page: ${e}`);let{splats:r,chunk:a}=n;return this.removeSplatsChunkPage(r,a,e),this.lodTreeUpdates.push({splats:r,page:e,chunk:a,numSplats:nr}),e}processFetched(){let e=performance.now();for(;;){let n=this.fetched.shift();if(!n)break;let{splats:r,chunk:a,data:s}=n,i=this.allocatePage();if(i===void 0&&(i=this.allocateFreeable(),i===void 0))return;this.insertSplatsChunkPage(r,a,i,e);let{numSplats:o,extra:l}=s;if(this.lodTreeUpdates.push({splats:r,page:i,chunk:a,numSplats:o,lodTree:l.lodTree}),xx(s,this.extSplats)){let c=s.extArrays,u=c[0],d=c[1],h=[s.extra.sh1,s.extra.sh2,s.extra.sh3a,s.extra.sh3b],p=h.findIndex(f=>!f);p>=0&&(h.length=p),this.newUploads.push({page:i,numSplats:o,packedArray:u,extArray:d,shArrays:h})}else{let c=s.packedArray,u=[s.extra.sh1,s.extra.sh2,s.extra.sh3],d=u.findIndex(h=>!h);d>=0&&(u.length=d),this.newUploads.push({page:i,numSplats:o,packedArray:c,shArrays:u})}}}processUploads(){for(;;){let e=this.readyUploads.shift();if(!e)break;let{page:n,numSplats:r,packedArray:a,extArray:s,shArrays:i}=e;this.uploadPage(n,a,i,s)}}isFetching(){return this.fetchers.length>0}hasQueued(){return this.fetched.length>0||this.newUploads.length>0||this.lodTreeUpdates.length>0}isPending(){return this.isFetching()||this.hasQueued()}consumeLodTreeUpdates(){let e=this.lodTreeUpdates;return this.lodTreeUpdates=[],this.readyUploads.push(...this.newUploads),this.newUploads=[],e}static{this.emptyUint32x4=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*4),i=new Ue(s,e,n,r);return i.format=ee,i.type=Z,i.internalFormat="RGBA32UI",i.needsUpdate=!0,i})()}static{this.emptyUint32x2=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*2),i=new Ue(s,e,n,r);return i.format=In,i.type=Z,i.internalFormat="RG32UI",i.needsUpdate=!0,i})()}static{this.emptyIndicesTexture=(()=>{let e=new Uint32Array(16384),n=new Ne(e,4096,1);return n.format=ee,n.type=Z,n.internalFormat="RGBA32UI",n.needsUpdate=!0,n})()}static{this.emptyPackedTexture=this.emptyUint32x4}static{this.emptyExtTexture=this.emptyUint32x4}static{this.emptyShTextures=[this.emptyUint32x2,this.emptyUint32x4,this.emptyUint32x4]}static{this.emptyExtShTextures=[this.emptyUint32x4,this.emptyUint32x4,this.emptyUint32x4,this.emptyUint32x4]}};function xx(t,e){return e}function Ga(t,e,n,r){t.value.image.data.subarray(n,n+r.length).set(r),t.value.addLayerUpdate(e),t.value.needsUpdate=!0,t.value.source.dataReady=!0}async function Wa({url:t,requestHeader:e,withCredentials:n,offset:r,bytes:a,signal:s}){let i=new Request(t,{headers:e?new Headers(e):void 0,credentials:n?"include":"same-origin",signal:s});r!==void 0&&a!==void 0&&i.headers.set("Range",`bytes=${r}-${r+a-1}`);let o=await fetch(i);if(!o.ok||!o.body)throw new Error(`Failed to fetch "${t}": ${o.status} ${o.statusText}`);return new Uint8Array(await o.arrayBuffer())}var vx=class{constructor(){this.fetchDyno=new U({inTypes:{},outTypes:{gsplat:he},globals:()=>[Le],statements:({outputs:t})=>Y(`
      ${t.gsplat}.flags = 0u;
      return;
    `)}).outputs.gsplat}prepareFetchSplat(){}dispose(){}getNumSplats(){return 0}hasRgbDir(){return!1}getNumSh(){return 0}setMaxSh(t){}fetchSplat({index:t}){return this.fetchDyno}forEachSplat(){}},at=class yn extends os{constructor(e={}){if(super({update:n=>this.update(n)}),this.isInitialized=!1,this.recolor=new yt(1,1,1),this.opacity=1,this.generatorDirty=!0,this.enableViewToObject=!1,this.enableViewToWorld=!1,this.enableWorldToView=!1,this.skinning=null,this.edits=null,this.rgbaDisplaceEdits=null,this.splatRgba=null,this.maxSh=3,this.showLodPageDyno=new Rt({value:0}),e.splats)this.splats=e.splats,this.numSplats=e.splats.getNumSplats();else if(e.paged){e.extSplats&&console.warn("To set extSplats with the paged option, set SparkRenderer.pagedExtSplats");let n=e.url??"";if(e.paged instanceof ra)this.paged=e.paged;else{let r={rootUrl:n,requestHeader:e.requestHeader,withCredentials:e.withCredentials};if(e.paged instanceof Hn)r.pager=e.paged;else if(e.paged===!0)r.fileType=e.fileType;else throw new Error("Invalid paged option");this.paged=new ra(r)}this.splats=this.paged}else e.extSplats?(this.extSplats=e.extSplats instanceof bt?e.extSplats:new bt,e.extSplats=this.extSplats,this.numSplats=this.extSplats.numSplats,this.splats=this.extSplats):e.packedSplats?(this.packedSplats=e.packedSplats,this.packedSplats.splatEncoding={...xn,...e.splatEncoding},this.splats=this.packedSplats):this.packedSplats=new Nn;if(this.editable=e.editable??!0,this.raycastable=e.raycastable??!0,this.minRaycastOpacity=e.minRaycastOpacity??.2,this.onFrame=e.onFrame,this.context={transform:new Nr,viewToWorld:new Nr,worldToView:new Nr,viewToObject:new Nr,covTransform:new Or,covViewToWorld:new Or,covWorldToView:new Or,covViewToObject:new Or,recolor:new Wn({value:new te().setScalar(Number.NEGATIVE_INFINITY)}),time:new qn({value:0}),deltaTime:new qn({value:0}),numSplats:new Rt({value:0}),splats:new vx,enableLod:new _r({value:!1}),lodIndices:new ca({value:Ui,key:"lodIndices"})},this.covSplats=e.covSplats??!1,this.covSplats&&!this.extSplats)throw new Error("CovSplats requires ExtSplats");if(this.objectModifiers=e.objectModifier?[e.objectModifier]:void 0,this.worldModifiers=e.worldModifier?[e.worldModifier]:void 0,e.objectModifiers&&(this.objectModifiers=e.objectModifiers),e.worldModifiers&&(this.worldModifiers=e.worldModifiers),this.enableLod=e.enableLod,this.lodScale=e.lodScale??1,this.behindFoveate=e.behindFoveate,this.coneFov0=e.coneFov0,this.coneFov=e.coneFov,this.coneFoveate=e.coneFoveate,this.updateGenerator(),e.url||e.fileBytes||e.stream||e.constructSplats||e.packedSplats&&!e.packedSplats.isInitialized||this.extSplats&&!this.extSplats.isInitialized)this.initialized=this.asyncInitialize(e).then(async()=>{if(this.updateGenerator(),this.isInitialized=!0,this.dispatchEvent({type:"initialized"}),e.onLoad){let n=e.onLoad(this);n instanceof Promise&&await n}return this});else if(this.isInitialized=!0,this.initialized=Promise.resolve(this),e.onLoad){let n=e.onLoad(this);n instanceof Promise&&(this.initialized=n.then(()=>this))}}async asyncInitialize(e){let{url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,requestHeader:l,withCredentials:c,maxSplats:u,constructSplats:d,onProgress:h,splatEncoding:p,lod:f,nonLod:y,lodAbove:x}=e;if(this.packedSplats){if(n||r||i||d){let g={url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,requestHeader:l,withCredentials:c,maxSplats:u,construct:d,onProgress:h,splatEncoding:p,lod:f,nonLod:y,lodAbove:x};this.packedSplats.reinitialize(g)}await this.packedSplats.initialized,this.splats=this.packedSplats}else if(this.extSplats&&(n||r||i||d)){let g=d;this.extSplats.reinitialize({url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,requestHeader:l,withCredentials:c,maxSplats:u,construct:g,onProgress:h,lod:f,nonLod:y,lodAbove:x}),await this.extSplats.initialized,this.splats=this.extSplats}this.splats&&(this.numSplats=this.splats.getNumSplats(),this.updateGenerator())}static{this.dynoTime=new qn({value:0})}pushSplat(e,n,r,a,s){this.packedSplats?this.packedSplats.pushSplat(e,n,r,a,s):this.extSplats&&this.extSplats.pushSplat(e,n,r,a,s)}forEachSplat(e){this.splats?.forEachSplat(e)}dispose(){super.dispose?.(),this.splats&&this.splats!==this.packedSplats&&this.splats!==this.extSplats&&(this.splats.dispose(),this.splats=void 0),this.packedSplats&&(this.packedSplats.dispose(),this.packedSplats=void 0),this.extSplats&&(this.extSplats.dispose(),this.extSplats=void 0)}getBoundingBox(e=!0){if(!this.initialized)throw new Error("Cannot get bounding box before SplatMesh is initialized");let n=new E(Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY),r=new E(Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY),a=new E,s=[-1,1];function i(o,l,c,u,d,h){if(e)n.min(l),r.max(l);else for(let p of s)for(let f of s)for(let y of s)a.set(p*c.x,f*c.y,y*c.z),a.applyQuaternion(u),a.add(l),n.min(a),r.max(a)}return this.splats?.forEachSplat(i),new Ur(n,r)}set objectModifier(e){e?this.objectModifiers=[e]:this.objectModifiers=void 0}set worldModifier(e){e?this.worldModifiers=[e]:this.worldModifiers=void 0}constructGenerator(e){if(this.covSplats)return this.constructCovGenerator(e);let{transform:n,viewToObject:r,recolor:a}=e,s=ot({index:"int"},{gsplat:he},({index:i})=>{if(!i)throw new Error("index is undefined");i=Li(e.lodIndices,i,e.numSplats,e.enableLod,this.showLodPageDyno),e.splats.setMaxSh(this.maxSh),e.splats.prepareFetchSplat();let o=e.splats.fetchSplat({index:i,viewOrigin:r.translate});if(this.splatRgba&&(o=Hi(o,this.splatRgba.dyno,i,e.enableLod)),this.skinning&&(o=this.skinning.modify(o)),this.objectModifiers)for(let c of this.objectModifiers)o=c.apply({gsplat:o}).gsplat;o=n.applyGsplat(o);let l=Dt(a,ct(o).outputs.rgba);if(o=bn({gsplat:o,rgba:l}),this.rgbaDisplaceEdits&&(o=this.rgbaDisplaceEdits.modify(o)),this.worldModifiers)for(let c of this.worldModifiers)o=c.apply({gsplat:o}).gsplat;return{gsplat:o}});this.generator=s,this.covGenerator=void 0}constructCovGenerator(e){let{covTransform:n,covViewToObject:r,recolor:a}=e,s=ot({index:"int"},{covsplat:Ve},({index:i})=>{if(!i)throw new Error("index is undefined");i=Li(e.lodIndices,i,e.numSplats,e.enableLod,this.showLodPageDyno),e.splats.prepareFetchSplat();let o=e.splats.fetchSplat({index:i,viewOrigin:r.offset});if(this.splatRgba&&(o=Hi(o,this.splatRgba.dyno,i,e.enableLod)),this.objectModifiers)for(let u of this.objectModifiers)o=u.apply({gsplat:o}).gsplat;let l=ta(o);if(this.skinning&&(l=this.skinning.modifyCov(l)),this.covObjectModifiers)for(let u of this.covObjectModifiers)l=u.apply({covsplat:l}).covsplat;l=n.applyCovSplat(l);let c=Dt(a,na(l).outputs.rgba);if(l=bs({covsplat:l,rgba:c}),this.rgbaDisplaceEdits&&(l=this.rgbaDisplaceEdits.modifyCov(l)),this.covWorldModifiers)for(let u of this.covWorldModifiers)l=u.apply({covsplat:l}).covsplat;return{covsplat:l}});this.generator=void 0,this.covGenerator=s}updateGenerator(){this.generatorDirty=!0}update({renderer:e,time:n,deltaTime:r,viewToWorld:a,camera:s,renderSize:i,globalEdits:o,lodIndices:l}){this.context.time.value=n,this.context.deltaTime.value=r,yn.dynoTime.value=n,this.showLodPageDyno.value=this.showLodPage??-1;let c=this.splats??this.packedSplats??this.extSplats;c&&(this.context.splats=c),this.numSplats=this.context.splats.getNumSplats();let u=!1,d=this.packedSplats?.lodSplats??this.extSplats?.lodSplats;if(this.context.enableLod.value=d!=null&&l!=null,this.enableLod===!1&&(this.context.enableLod.value=!1),this.context.lodIndices.value=l?.texture??Ui,this.context.enableLod.value&&d&&(this.context.splats=d,this.numSplats=l?.numSplats??0),this.context.numSplats.value=this.numSplats,this.context.splats!==this.lastSplats&&(this.lastSplats=this.context.splats,this.generatorDirty=!0),this.covSplats){this.context.covTransform.update(this)&&(u=!0),this.context.covViewToWorld.updateFromMatrix(a)&&this.enableViewToWorld&&(u=!0);let y=a.clone().invert();this.context.covWorldToView.updateFromMatrix(y)&&this.enableWorldToView&&(u=!0);let x=this.matrixWorld.clone().invert().multiply(a);this.context.covViewToObject.updateFromMatrix(x)&&(this.enableViewToObject||this.context.splats.hasRgbDir())&&(u=!0)}else{this.context.transform.update(this)&&(u=!0),this.context.viewToWorld.updateFromMatrix(a)&&this.enableViewToWorld&&(u=!0);let y=a.clone().invert();this.context.worldToView.updateFromMatrix(y)&&this.enableWorldToView&&(u=!0);let x=new Ot().compose(this.context.transform.translate.value,this.context.transform.rotate.value,new E().setScalar(this.context.transform.scale.value)).invert().multiply(a);this.context.viewToObject.updateFromMatrix(x)&&(this.enableViewToObject||this.context.splats.hasRgbDir())&&(u=!0)}let h=new te(this.recolor.r,this.recolor.g,this.recolor.b,this.opacity);h.equals(this.context.recolor.value)||(this.context.recolor.value.copy(h),u=!0);let p=this.editable?(this.edits??[]).concat(o):[];this.editable&&!this.edits&&this.traverseVisible(y=>{kd(y)&&p.push(y)}),p.sort((y,x)=>y.ordering-x.ordering);let f=p.map(y=>{if(y.sdfs!=null)return{edit:y,sdfs:y.sdfs};let x=[];return y.traverseVisible(g=>{fx(g)&&x.push(g)}),{edit:y,sdfs:x}});if(f.length>0&&!this.rgbaDisplaceEdits){let y=f.length,x=f.reduce((g,v)=>g+v.sdfs.length,0);this.rgbaDisplaceEdits=new mx({maxEdits:y,maxSdfs:x}),this.generatorDirty=!0}if(this.rgbaDisplaceEdits){let y=this.rgbaDisplaceEdits.update(f);u||=y.updated,y.dynoUpdated&&(this.generatorDirty=!0)}this.generatorDirty&&(this.constructGenerator(this.context),this.generatorDirty=!1,u=!0),u&&this.updateVersion(),this.onFrame?.({mesh:this,time:n,deltaTime:r})}raycast(e,n){if(!Jp()||!this.raycastable||!this.packedSplats&&!this.extSplats&&!this.paged)return;let r=this.paged!=null,a=r?this.paged?.pager?.extSplats??!1:this.extSplats!=null,{near:s,far:i,ray:o}=e,l=this.matrixWorld.clone().invert(),c=new zn().setFromMatrix4(l),u=o.origin.clone().applyMatrix4(l),d=o.direction.clone().applyMatrix3(c),h=Ip(),p=h.length/4,f=0,y=this.raycastIndices?.numSplats??(r?this.paged?.numSplats:this.context.numSplats.value)??0,x=this.raycastIndices?.indices??(r?this.paged?.dynoIndices.value.image.data:this.context.enableLod.value?this.context.lodIndices.value.image.data:null)??null;if(a){let g=Fp(),v=r?this.paged?.pager?.packedTexture.value.image.data:x?this.extSplats?.lodSplats?.extArrays[0]:this.extSplats?.extArrays[0],w=r?this.paged?.pager?.extTexture.value.image.data:x?this.extSplats?.lodSplats?.extArrays[1]:this.extSplats?.extArrays[1];if(!v||!w)return;for(let T=0;T<y;T+=p){let S=Math.min(p,y-T);if(!x)h.set(v.subarray(T*4,(T+S)*4)),g.set(w.subarray(T*4,(T+S)*4));else for(let I=0;I<S;++I){let H=x[T+I],b=I*4,$=H*4;h[b]=v[$],h[b+1]=v[$+1],h[b+2]=v[$+2],h[b+3]=v[$+3],g[b]=w[$],g[b+1]=w[$+1],g[b+2]=w[$+2],g[b+3]=w[$+3]}let D=zp(u.x,u.y,u.z,d.x,d.y,d.z,this.minRaycastOpacity,s,i,S);f=this.appendRaycastBuffer(f,D)}}else{let g=r?this.paged?.pager?.packedTexture.value.image.data:x?this.packedSplats?.lodSplats?.packedArray:this.packedSplats?.packedArray;if(!g)return;let v=(r?this.paged?.splatEncoding:this.packedSplats?.splatEncoding)??xn;for(let w=0;w<y;w+=p){let T=Math.min(p,y-w);if(!x)h.set(g.subarray(w*4,(w+T)*4));else for(let D=0;D<T;++D){let I=x[w+D],H=D*4,b=I*4;h[H]=g[b],h[H+1]=g[b+1],h[H+2]=g[b+2],h[H+3]=g[b+3]}let S=Cp(u.x,u.y,u.z,d.x,d.y,d.z,this.minRaycastOpacity,s,i,T,v.lnScaleMin,v.lnScaleMax,v.lodOpacity);f=this.appendRaycastBuffer(f,S)}}for(let g of yn.raycastBuffer.subarray(0,f)){let v=o.direction.clone().multiplyScalar(g).add(o.origin);n.push({distance:g,point:v,object:this})}}static{this.raycastBuffer=new Float32Array(1024)}appendRaycastBuffer(e,n){let r=e+n.length,a=yn.raycastBuffer.length;if(r>a){for(;a<r;)a*=2;let s=new Float32Array(a);s.set(yn.raycastBuffer.subarray(0,e)),yn.raycastBuffer=s}return yn.raycastBuffer.set(n,e),e+n.length}async createLodSplats({rgbaArray:e,quality:n}={}){this.packedSplats?await this.packedSplats.createLodSplats({quality:n,rgbaArray:e}):this.extSplats&&await this.extSplats.createLodSplats({quality:n,rgbaArray:e})}};function Li(t,e,n,r,a){return ds({inTypes:{lodIndices:"usampler2D",index:"int",numSplats:"int",enableLod:"bool",showLodPage:"int"},outTypes:{index:"int"},inputs:{lodIndices:t,index:e,numSplats:n,enableLod:r,showLodPage:a},statements:({inputs:s,outputs:i})=>Y(`
        int index = ${s.index};
        if (${s.showLodPage} < 0) {
          if (index >= ${s.numSplats}) {
            return;
          }
          if (${s.enableLod}) {
            ivec2 lodIndexCoord = ivec2((index >> 2) & 4095, index >> 14);
            uint splatIndex = texelFetch(${s.lodIndices}, lodIndexCoord, 0)[index & 3];
            ${i.index} = int(splatIndex);
          } else {
            ${i.index} = index;
          }
        } else {
          int start = ${s.showLodPage} << 16;
          if (index >= 65536) {
            return;
          }
          ${i.index} = start + index;
        }
      `)}).outputs.index}function Hi(t,e,n,r){return ds({inTypes:{gsplat:he,rgba:Sd,index:"int",enableLod:"bool"},outTypes:{gsplat:he},inputs:{gsplat:t,rgba:e,index:n,enableLod:r},statements:({inputs:a,outputs:s})=>Y(`
        ${s.gsplat} = ${a.gsplat};
        if (!${a.enableLod} && (${a.index} >= 0) && (${a.index} < ${a.rgba}.count)) {
          ${s.gsplat}.rgba = texelFetch(${a.rgba}.texture, splatTexCoord(${a.index}), 0);
        }
      `)}).outputs.gsplat}var Ui=(()=>{let t=new Ne(new Uint32Array(16384),4096,1,ee,Z);return t.internalFormat="RGBA32UI",t.needsUpdate=!0,t})(),Md=class extends si{constructor(t){super(t),this.fileLoader=new ii(t)}load(t,e,n,r){return this.loadInternal({url:t,onLoad:e,onProgress:n,onError:r})}async loadAsync(t,e){return new Promise((n,r)=>{this.load(t,a=>{n(a)},e,r)})}parse(t){return new at({packedSplats:t})}loadInternal({packedSplats:t,extSplats:e,url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,onLoad:l,onProgress:c,onError:u,lod:d,nonLod:h,lodAbove:p,lodBase:f}){r instanceof ArrayBuffer&&(r=new Uint8Array(r));let y=r?void 0:this.manager.resolveURL((this.path??"")+(n??"")),x=i?.getReader();this.manager.itemStart(y??""),ia.withWorker(async g=>{let v=t?.lod??e?.lod;v&&(d=v);let w=t?.nonLod??e?.nonLod;w!==void 0&&(h=w);let T=async b=>{let{loaded:$,total:R}=b;if($!==void 0&&c&&c(new ProgressEvent("progress",{lengthComputable:R!==0,loaded:$,total:R})),b.nextChunk){let P;if(!x)P=new Uint8Array(0);else{let{done:W,value:ue}=await x.read();W?(x.releaseLock(),x=void 0,P=new Uint8Array(0)):P=ue}g.call("nextChunk",{chunk:P})}},S=y?new URL(y,window.location.href).toString():void 0,D=await g.call(e?"loadExtSplats":"loadPackedSplats",{url:S,requestHeader:this.requestHeader,withCredentials:this.withCredentials,fileBytes:r?.slice(),fileType:a,pathName:y||s,chunked:i!==void 0,chunkedLength:o,encoding:t?.splatEncoding,lod:d,lodBase:f,nonLod:h,lodAbove:p},{onStatus:T}),I=D;"lodSplats"in D&&(e?I.lodSplats=new bt({...D.lodSplats}):I.lodSplats=new Nn({...D.lodSplats,maxSplats:t?.maxSplats}));let H;e?(H=e,e.initialize(I)):(H=t??new Nn,H.initialize(I)),l?.(H)}).catch(g=>{this.manager.itemError(y??""),u?.(g)}).finally(()=>{this.manager.itemEnd(y??"")})}async loadInternalAsync({packedSplats:t,extSplats:e,url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,onProgress:l,lod:c,nonLod:u,lodAbove:d,lodBase:h}){return new Promise((p,f)=>{this.loadInternal({packedSplats:t,extSplats:e,url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,onLoad:p,onProgress:l,onError:f,lod:c,nonLod:u,lodAbove:d,lodBase:h})})}};function wx(t){let e=new DataView(t.buffer).getUint32(0,!0);if((e&16777215)===7957616)return gt.PLY;if((e&16777215)===559903){let n=wo(t,4);return new DataView(n.buffer).getUint32(0,!0)===1347635022?gt.SPZ:void 0}if(e===67324752)return Sx(t)?gt.PCSOGSZIP:void 0;if(e===809779538)return gt.RAD}function bx(t){let e=t.split(/[?#]/,1)[0],n=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\")),r=e.slice(n+1),a=r.lastIndexOf(".");return a<=0||a===r.length-1?"":r.slice(a+1).toLowerCase()}function _x(t){let e=bx(t);if(e==="ply")return gt.PLY;if(e==="spz")return gt.SPZ;if(e==="splat")return gt.SPLAT;if(e==="ksplat")return gt.KSPLAT;if(e==="sog")return gt.PCSOGSZIP;if(e==="rad")return gt.RAD}function Tx(t){try{let e;if(typeof t=="string")e=t;else{let a=t instanceof ArrayBuffer?new Uint8Array(t):t;if(a.length>65536)return;e=new TextDecoder().decode(a)}let n=JSON.parse(e);if(!n||typeof n!="object"||Array.isArray(n))return;let r=n.version===2;for(let a of["means","scales","quats","sh0"]){if(!n[a]||typeof n[a]!="object"||Array.isArray(n[a]))return;if(r){if(!n[a].files||(a==="scales"||a==="sh0")&&!n[a].codebook||a==="means"&&(!n[a].mins||!n[a].maxs))return}else if(!n[a].shape||!n[a].files||a!=="quats"&&(!n[a].mins||!n[a].maxs))return}return n}catch{return}}function Sx(t){try{let e=t instanceof ArrayBuffer?new Uint8Array(t):t,n=null,r=Hh(e,{filter:({name:s})=>s.split(/[\\/]/).pop()==="meta.json"?(n=s,!0):!1});if(!n)return;let a=Tx(r[n]);return a?{name:n,json:a}:void 0}catch{return}}var bt=class it{constructor(e={}){this.maxSplats=0,this.numSplats=0,this.extra={},this.maxSh=3,this.isInitialized=!1,this.extArrays=[new Uint32Array(0),new Uint32Array(0)],this.textures=[it.emptyTexture,it.emptyTexture],this.extra={},this.dyno=new Ex({extSplats:this}),this.dynoNumSh=new Rt({key:"numSh",value:0,update:()=>Math.min(this.getNumSh(),this.maxSh)}),this.initialized=Promise.resolve(this),this.reinitialize(e)}reinitialize(e){this.isInitialized=!1,this.extra={},this.maxSplats=e.maxSplats??0,this.lod=e.lod,this.nonLod=e.nonLod,e.url||e.fileBytes||e.stream||e.construct?this.initialized=this.asyncInitialize(e).then(()=>(this.isInitialized=!0,this)):(this.initialize(e),this.isInitialized=!0,this.initialized=Promise.resolve(this))}initialize(e){this.extra=e.extra??{},this.lodSplats=e.lodSplats,e.extArrays?(this.extArrays=e.extArrays,this.maxSplats=Math.floor(Math.min(this.extArrays[0].length/4,this.extArrays[1].length/4)),this.numSplats=e.numSplats??this.maxSplats,this.maxSplats=Math.floor(this.maxSplats/V)*V,this.numSplats=Math.min(this.maxSplats,e.numSplats??Number.POSITIVE_INFINITY),this.updateTextures()):(this.maxSplats=e.maxSplats??0,this.numSplats=0,this.extArrays=[new Uint32Array(0),new Uint32Array(0)])}async asyncInitialize(e){let{url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,requestHeader:l,withCredentials:c,construct:u,lod:d,nonLod:h,lodAbove:p}=e;this.lod=d,this.nonLod=h;let f=new Md;if(l&&f.setRequestHeader(l),f.setWithCredentials(c??!1),(r||n||i)&&await f.loadInternalAsync({extSplats:this,url:n,fileBytes:r,fileType:a,fileName:s,stream:i,streamLength:o,onProgress:e.onProgress,lodAbove:p}),u){let y=u(this);y instanceof Promise&&await y}}dispose(){this.textures[0]!==it.emptyTexture&&(this.textures[0].dispose(),this.textures[0].source.data=null,this.textures[0]=it.emptyTexture),this.textures[1]!==it.emptyTexture&&(this.textures[1].dispose(),this.textures[1].source.data=null,this.textures[1]=it.emptyTexture),this.extArrays=[new Uint32Array(0),new Uint32Array(0)];for(let e in this.extra){let n=this.extra[e];if(n instanceof B){let r=n.value;r instanceof Zn&&(r.dispose(),r.source.data=null)}}this.extra={},this.disposeLodSplats()}prepareFetchSplat(){}getNumSplats(){return this.numSplats}hasRgbDir(){return Math.min(this.getNumSh(),this.maxSh)>0}getNumSh(){return this.extra.sh1?this.extra.sh2?!this.extra.sh3a||!this.extra.sh3b?2:3:1:0}setMaxSh(e){this.maxSh=e}fetchSplat({index:e,viewOrigin:n}){let r=Do(this.dyno,e);if(this.hasRgbDir()&&n){let a=ct(r).outputs.center,s=mr(Tn(a,n)),{sh1Texture:i,sh2Texture:o,sh3TextureA:l,sh3TextureB:c}=this.ensureShTextures(),{rgb:u}=Ad({coord:vs(e),viewDir:s,numSh:this.dynoNumSh,sh1Texture:i,sh2Texture:o,sh3TextureA:l,sh3TextureB:c});u=_n(u,ct(r).outputs.rgb),r=bn({gsplat:r,rgb:u})}return r}ensureShTextures(){if(!this.extra.sh1)return{};let e=this.extra.sh1Texture;if(!e){let s=this.extra.sh1,{width:i,height:o,depth:l,maxSplats:c}=le(s.length/4);if(s.length<c*4){let u=new Uint32Array(c*4);u.set(s),this.extra.sh1=u,s=u}e=new rt({value:un(s,i,o,l,ee,Z,"RGBA32UI"),key:"sh1"}),this.extra.sh1Texture=e}if(!this.extra.sh2)return{sh1Texture:e};let n=this.extra.sh2Texture;if(!n){let s=this.extra.sh2,{width:i,height:o,depth:l,maxSplats:c}=le(s.length/4);if(s.length<c*4){let u=new Uint32Array(c*4);u.set(s),this.extra.sh2=u,s=u}n=new rt({value:un(s,i,o,l,ee,Z,"RGBA32UI"),key:"sh2"}),this.extra.sh2Texture=n}if(!this.extra.sh3a||!this.extra.sh3b)return{sh1Texture:e,sh2Texture:n};let r=this.extra.sh3TextureA;if(!r){let s=this.extra.sh3a,{width:i,height:o,depth:l,maxSplats:c}=le(s.length/4);if(s.length<c*4){let u=new Uint32Array(c*4);u.set(s),this.extra.sh3a=u,s=u}r=new rt({value:un(s,i,o,l,ee,Z,"RGBA32UI"),key:"sh3"}),this.extra.sh3TextureA=r}let a=this.extra.sh3TextureB;if(!a){let s=this.extra.sh3b,{width:i,height:o,depth:l,maxSplats:c}=le(s.length/4);if(s.length<c*4){let u=new Uint32Array(c*4);u.set(s),this.extra.sh3b=u,s=u}a=new rt({value:un(s,i,o,l,ee,Z,"RGBA32UI"),key:"sh3b"}),this.extra.sh3TextureB=a}return{sh1Texture:e,sh2Texture:n,sh3TextureA:r,sh3TextureB:a}}ensureSplats(e){let n=e<=this.maxSplats?this.maxSplats:Math.max(e,2*this.maxSplats),r=this.extArrays[0]?this.extArrays[0].length/4:0;if(!this.extArrays[0]||n>r){this.maxSplats=le(n).maxSplats;let a=new Uint32Array(this.maxSplats*4),s=new Uint32Array(this.maxSplats*4);this.extArrays[0]&&(a.set(this.extArrays[0]),s.set(this.extArrays[1])),this.extArrays[0]=a,this.extArrays[1]=s}return this.extArrays}getSplat(e){if(e>=this.numSplats)throw new Error("Invalid index");return Kr(this.extArrays,e)}setSplat(e,n,r,a,s,i){Ya(this.ensureSplats(e+1),e,n.x,n.y,n.z,r.x,r.y,r.z,a.x,a.y,a.z,a.w,s,i.r,i.g,i.b),this.numSplats=Math.max(this.numSplats,e+1)}pushSplat(e,n,r,a,s){Ya(this.ensureSplats(this.numSplats+1),this.numSplats,e.x,e.y,e.z,n.x,n.y,n.z,r.x,r.y,r.z,r.w,a,s.r,s.g,s.b),++this.numSplats}forEachSplat(e){if(this.numSplats)for(let n=0;n<this.numSplats;++n){let r=Kr(this.extArrays,n);e(n,r.center,r.scales,r.quaternion,r.opacity,r.color)}}updateTextures(){if(this.textures[0]!==it.emptyTexture){let{width:e,height:n,depth:r}=this.textures[0].image;this.maxSplats!==e*n*r&&(this.textures[0].dispose(),this.textures[0]=it.emptyTexture,this.textures[1].dispose(),this.textures[1]=it.emptyTexture)}if(this.textures[0]===it.emptyTexture){let{width:e,height:n,depth:r}=le(this.maxSplats);this.textures[0]=un(this.extArrays[0],e,n,r,ee,Z,"RGBA32UI"),this.textures[1]=un(this.extArrays[1],e,n,r,ee,Z,"RGBA32UI")}else this.extArrays[0].buffer!==this.textures[0].image.data.buffer&&(this.textures[0].image.data=new Uint8Array(this.extArrays[0].buffer),this.textures[1].image.data=new Uint8Array(this.extArrays[1].buffer),this.textures[0].needsUpdate=!0,this.textures[1].needsUpdate=!0)}extractSplats(e,n){let r=le(e.length).maxSplats,a=new it({maxSplats:r});for(let s=0;s<e.length;s++){let i=this.getSplat(e[s]);if(n){let o=(e[s]>>>16)*.61803398875;o=o-Math.floor(o);let l=Math.max(0,Math.min(1,Math.abs(o*6-3)-1)),c=Math.max(0,Math.min(1,Math.abs(o*6+1)-1)),u=Math.max(0,Math.min(1,Math.abs(o*6-1)-1));i.color.r*=l,i.color.g*=c,i.color.b*=u}a.pushSplat(i.center,i.scales,i.quaternion,i.opacity,i.color)}return a}static{this.emptyArray=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*4),i=new Ue(s,e,n,r);return i.format=ee,i.type=Z,i.internalFormat="RGBA32UI",i.needsUpdate=!0,i})()}static{this.emptyTexture=un(null,1,1,1,ee,Z,"RGBA32UI")}disposeLodSplats(){this.lodSplats&&(this.lodSplats.dispose(),this.lodSplats=void 0)}async createLodSplats({rgbaArray:e,quality:n}={}){let r=typeof this.lod=="number"?Math.max(1.1,Math.min(2,this.lod)):n?1.75:1.5,a=[this.extArrays[0].slice(),this.extArrays[1].slice()],s=e?(await e.getArray()).slice():void 0,i={sh1:this.extra.sh1?this.extra.sh1.slice():void 0,sh2:this.extra.sh2?this.extra.sh2.slice():void 0,sh3:this.extra.sh3?this.extra.sh3.slice():void 0},o=await ia.withWorker(async c=>await c.call(n?"qualityLodExtSplats":"tinyLodExtSplats",{numSplats:this.numSplats,extArrays:a,extra:i,lodBase:r,rgba:s})),l=new it(o);this.lodSplats&&this.lodSplats.dispose(),this.lodSplats=l,this.nonLod=!0,this.lod=n?"quality":!0}static{this.emptyUint32x4=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*4),i=new Ue(s,e,n,r);return i.format=ee,i.type=Z,i.internalFormat="RGBA32UI",i.needsUpdate=!0,i})()}},Ex=class extends B{constructor({extSplats:t}={}){super({key:"extSplats",type:xs,globals:()=>[ws],value:{textureArray1:bt.emptyTexture,textureArray2:bt.emptyTexture,numSplats:0},update:e=>(e.textureArray1=this.extSplats?.textures[0]??bt.emptyTexture,e.textureArray2=this.extSplats?.textures[1]??bt.emptyTexture,e.numSplats=this.extSplats?.numSplats??0,e)}),this.extSplats=t}},kx=fe(`
  vec3 evaluateExtSH1(uvec4 packedData, vec3 viewDir) {
    vec3 sh1_0 = decodeExtRgb(packedData.x);
    vec3 sh1_1 = decodeExtRgb(packedData.y);
    vec3 sh1_2 = decodeExtRgb(packedData.z);

    return sh1_0 * (-0.4886025 * viewDir.y)
      + sh1_1 * (0.4886025 * viewDir.z)
      + sh1_2 * (-0.4886025 * viewDir.x);
  }
`),Mx=fe(`
  vec3 evaluateExtSH12(uvec4 packed1, uvec4 packed2, vec3 viewDir) {
    vec3 sh1_0 = decodeExtRgb(packed1.x);
    vec3 sh1_1 = decodeExtRgb(packed1.y);
    vec3 sh1_2 = decodeExtRgb(packed1.z);

    vec3 sh2_0 = decodeExtRgb(packed1.w);
    vec3 sh2_1 = decodeExtRgb(packed2.x);
    vec3 sh2_2 = decodeExtRgb(packed2.y);
    vec3 sh2_3 = decodeExtRgb(packed2.z);
    vec3 sh2_4 = decodeExtRgb(packed2.w);

    vec3 sh1Rgb = sh1_0 * (-0.4886025 * viewDir.y)
      + sh1_1 * (0.4886025 * viewDir.z)
      + sh1_2 * (-0.4886025 * viewDir.x);

    vec3 sh2Rgb = sh2_0 * (1.0925484 * viewDir.x * viewDir.y)
      + sh2_1 * (-1.0925484 * viewDir.y * viewDir.z)
      + sh2_2 * (0.3153915 * (2.0 * viewDir.z * viewDir.z - viewDir.x * viewDir.x - viewDir.y * viewDir.y))
      + sh2_3 * (-1.0925484 * viewDir.x * viewDir.z)
      + sh2_4 * (0.5462742 * (viewDir.x * viewDir.x - viewDir.y * viewDir.y));

    return sh1Rgb + sh2Rgb;
  }
`),Ax=fe(`
  vec3 evaluateExtSH3(uvec4 packedA, uvec4 packedB, vec3 viewDir) {
    vec3 sh3_0 = decodeExtRgb(packedA.x);
    vec3 sh3_1 = decodeExtRgb(packedA.y);
    vec3 sh3_2 = decodeExtRgb(packedA.z);
    vec3 sh3_3 = decodeExtRgb(packedA.w);
    vec3 sh3_4 = decodeExtRgb(packedB.x);
    vec3 sh3_5 = decodeExtRgb(packedB.y);
    vec3 sh3_6 = decodeExtRgb(packedB.z);

    float xx = viewDir.x * viewDir.x;
    float yy = viewDir.y * viewDir.y;
    float zz = viewDir.z * viewDir.z;
    float xy = viewDir.x * viewDir.y;
    float yz = viewDir.y * viewDir.z;
    float zx = viewDir.z * viewDir.x;

    return sh3_0 * (-0.5900436 * viewDir.y * (3.0 * xx - yy))
      + sh3_1 * (2.8906114 * xy * viewDir.z) +
      + sh3_2 * (-0.4570458 * viewDir.y * (4.0 * zz - xx - yy))
      + sh3_3 * (0.3731763 * viewDir.z * (2.0 * zz - 3.0 * xx - 3.0 * yy))
      + sh3_4 * (-0.4570458 * viewDir.x * (4.0 * zz - xx - yy))
      + sh3_5 * (1.4453057 * viewDir.z * (xx - yy))
      + sh3_6 * (-0.5900436 * viewDir.x * (xx - 3.0 * yy));
  }
`);function Ad({coord:t,viewDir:e,numSh:n,sh1Texture:r,sh2Texture:a,sh3TextureA:s,sh3TextureB:i}){return new U({inTypes:{coord:"ivec3",viewDir:"vec3",numSh:"int",sh1Texture:"usampler2DArray",sh2Texture:"usampler2DArray",sh3TextureA:"usampler2DArray",sh3TextureB:"usampler2DArray"},outTypes:{rgb:"vec3"},inputs:{coord:t,viewDir:e,numSh:n,sh1Texture:r,sh2Texture:a,sh3TextureA:s,sh3TextureB:i},globals:()=>[kx,Mx,Ax],statements:({inputs:o,outputs:l})=>{let c=["vec3 rgb = vec3(0.0);"];return o.sh1Texture&&(o.sh2Texture?(c.push(...Y(`
            if (${o.numSh} == 1) {
              rgb = evaluateExtSH1(texelFetch(${o.sh1Texture}, ${o.coord}, 0), ${o.viewDir});
            } else if (${o.numSh} >= 2) {
              rgb = evaluateExtSH12(texelFetch(${o.sh1Texture}, ${o.coord}, 0), texelFetch(${o.sh2Texture}, ${o.coord}, 0), ${o.viewDir});
            `)),o.sh3TextureA&&o.sh3TextureB&&c.push(...Y(`
              if (${o.numSh} >= 3) {
                rgb += evaluateExtSH3(texelFetch(${o.sh3TextureA}, ${o.coord}, 0), texelFetch(${o.sh3TextureB}, ${o.coord}, 0), ${o.viewDir});
              }
            `)),c.push("}")):c.push(...Y(`
            if (${o.numSh} >= 1) {
              rgb = evaluateExtSH1(texelFetch(${o.sh1Texture}, ${o.coord}, 0), ${o.viewDir});
            }
            `))),c.push(`${l.rgb} = rgb;`),c}}).outputs}function un(t,e,n,r,a,s,i){let o=new Ue(t,e,n,r);return o.format=a,o.type=s,o.internalFormat=i,o.needsUpdate=!0,o}var rr=class Me{static{this.viewCenterUniform=new tn({value:new E})}static{this.viewDirUniform=new tn({value:new E})}static{this.sortRadialUniform=new _r({value:!0})}constructor({extSplats:e,covSplats:n}={}){if(this.time=0,this.deltaTime=0,this.viewToWorld=new Ot,this.viewOrigin=new E,this.viewDirection=new E,this.maxSplats=0,this.numSplats=0,this.target=null,this.mapping=[],this.version=-1,this.mappingVersion=-1,this.readback=null,this.readbackSplats=[],!oo)throw new Error("Spark requires THREE.js r179 or above");this.extSplats=e??!0,this.covSplats=n??!1}dispose(){this.target&&(this.target.dispose(),this.target=null)}getTextures(){return this.target?this.target.textures:Me.emptyTextures}static{this.emptyTexture=(()=>{let{width:e,height:n,depth:r,maxSplats:a}=le(1),s=new Uint32Array(a*4),i=new Ue(s,e,n,r);return i.format=ee,i.type=Z,i.internalFormat="RGBA32UI",i.needsUpdate=!0,i})()}static{this.emptyTextures=[Me.emptyTexture,Me.emptyTexture]}generateMapping(e){let n=0,r=e.map(a=>{let s=n,i=Math.ceil(a/V)*V;return n+=i,{base:s,count:a}});return{maxSplats:n,mapping:r}}ensureGenerate({maxSplats:e}){if(this.target&&(e??1)<=this.maxSplats)return!1;this.dispose();let n=le(e??1),{width:r,height:a,depth:s}=n;if(this.maxSplats=n.maxSplats,this.target=new Hr(r,a,s,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,magFilter:Ee,minFilter:Ee,format:ee,type:Z}),this.target.scissorTest=!0,this.extSplats){let i=this.target.texture.clone(),o=this.target.texture.clone();o.format=De,o.type=Je,o.internalFormat="RGBA8",this.target.textures=[this.target.texture,i,o]}else{let i=this.target.texture.clone();i.format=De,i.type=Je,i.internalFormat="RGBA8",this.target.textures=[this.target.texture,i]}return!0}saveRenderState(e){return{target:e.getRenderTarget(),activeCubeFace:e.getActiveCubeFace(),activeMipmapLevel:e.getActiveMipmapLevel(),xrEnabled:e.xr.enabled,autoClear:e.autoClear}}resetRenderState(e,n){e.setRenderTarget(n.target,n.activeCubeFace,n.activeMipmapLevel),e.xr.enabled=n.xrEnabled,e.autoClear=n.autoClear}prepareProgramMaterial(e,n){let r=e??n;if(!r)throw new Error("Either generator or covGenerator must be provided");let a=Me.generatorProgram.get(r);a||(a=new ua({graph:ot({index:"int"},{},({index:i},o,{roots:l})=>{if(e&&(e.inputs.index=i),n&&(n.inputs.index=i),this.extSplats)if(this.covSplats)if(n){let c=is(n.outputs.covsplat);l.push(c)}else if(e){let c=is(ta(e.outputs.gsplat));l.push(c)}else throw new Error("Generator must be provided");else if(e){let c=el(e.outputs.gsplat);l.push(c)}else throw new Error("Generator must be provided");else{if(this.covSplats){let c;if(n)c=n.outputs.covsplat;else if(e)c=ta(e.outputs.gsplat);else throw new Error("Generator must be provided");let u=Tn(na(c).outputs.center,Me.viewCenterUniform),d=Dt(na(c).outputs.opacity,jt("float",.5));c=bs({covsplat:c,center:u,opacity:d});let h=Zo(c,jt("vec4",[0,1,-12,9]));l.push(h)}else if(e){let c=Tn(ct(e.outputs.gsplat).outputs.center,Me.viewCenterUniform),u=Dt(ct(e.outputs.gsplat).outputs.opacity,jt("float",.5)),d=_s(bn({gsplat:e.outputs.gsplat,center:c,opacity:u}),jt("vec4",[0,1,-12,9]));l.push(d)}else throw new Error("Generator must be provided");if(!e)throw new Error("Generator must be provided")}if(e){let c=tl(e.outputs.gsplat,Me.viewCenterUniform,Me.viewDirUniform,Me.sortRadialUniform);l.push(c)}if(n){let c=nl(n.outputs.covsplat,Me.viewCenterUniform,Me.viewDirUniform,Me.sortRadialUniform);l.push(c)}}),inputs:{index:"_index"},outputs:{},template:this.extSplats?Me.programExtTemplate:Me.programTemplate}),Me.generatorProgram.set(r,a)),Object.assign(a.uniforms,{targetLayer:{value:0},targetBase:{value:0},targetCount:{value:0}});let s=a.prepareMaterial();return Me.fullScreenQuad.material=s,{program:a,material:s}}static{this.programExtTemplate=new fr(yr().computeUvec4x2Vec4Template)}static{this.programTemplate=new fr(yr().computeUvec4Vec4Template)}static{this.generatorProgram=new WeakMap}static{this.fullScreenQuad=new Yt(new St({visible:!1}))}generate({generator:e,covGenerator:n,base:r,count:a,renderer:s}){if(!this.target)throw new Error("Target must be initialized with ensureGenerate");if(r+a>this.maxSplats)throw new Error("Base + count exceeds maxSplats");let{program:i,material:o}=this.prepareProgramMaterial(e,n);i.update();let l=this.saveRenderState(s),c=Math.ceil((r+a)/V)*V,u=V*xt;for(o.uniforms.targetBase.value=r,o.uniforms.targetCount.value=a;r<c;){let d=Math.floor(r/u);o.uniforms.targetLayer.value=d;let h=d*u,p=Math.floor((r-h)/V),f=Math.min(xt,Math.ceil((c-h)/V));this.target.scissor.set(0,p,V,f-p),s.setRenderTarget(this.target,d),s.xr.enabled=!1,s.autoClear=!1,Me.fullScreenQuad.render(s),r+=V*(f-p)}return this.resetRenderState(s,l),{nextBase:c}}prepareGenerate({renderer:e,scene:n,timer:r,camera:a,sortRadial:s,renderSize:i,previous:o,lodInstances:l}){this.viewToWorld.copy(a.matrixWorld),a.getWorldPosition(this.viewOrigin),a.getWorldDirection(this.viewDirection),Me.viewCenterUniform.value.copy(this.viewOrigin),Me.viewDirUniform.value.copy(this.viewDirection),Me.sortRadialUniform.value=s,this.time=r.getElapsed(),this.deltaTime=r.getDelta();let c=[];n.traverse(w=>{w instanceof os&&(!a.layers||a.layers.test(w.layers))&&c.push(w)});let u=new Set;n.traverseVisible(w=>{if(kd(w)){let T=w.parent;for(;T!=null&&!(T instanceof at);)T=T.parent;T==null&&u.add(w)}});let d=Array.from(u);for(let w of c)try{w.frameUpdate?.({renderer:e,object:w,time:this.time,deltaTime:this.deltaTime,viewToWorld:this.viewToWorld,camera:a,renderSize:i,globalEdits:d,lodIndices:l&&w instanceof at?l.get(w):void 0})}catch(T){console.error("frameUpdate error",T),w.generator=void 0,w.covGenerator=void 0,w.generatorError=T}let h=[];n.traverseVisible(w=>{w instanceof os&&(!a.layers||a.layers.test(w.layers))&&h.push(w)});let p=h.map(w=>w.numSplats),{maxSplats:f,mapping:y}=this.generateMapping(p),x=o.mapping.reduce((w,T)=>(w.set(T.node,T),w),new Map);this.mapping=[],this.numSplats=0,y.forEach(({base:w,count:T},S)=>{let D=h[S],I=x.get(D);I&&I.count!==D.numSplats&&D.updateMappingVersion();let{generator:H,covGenerator:b}=D;if((H||b)&&T>0){let{version:$,mappingVersion:R}=D;this.mapping.push({node:D,generator:H,covGenerator:b,version:$,mappingVersion:R,base:w,count:T}),this.numSplats=Math.max(this.numSplats,w+T)}});let{splatsUpdated:g,mappingUpdated:v}=o.checkVersions(this.mapping);return this.version=o.version+(g?1:0),this.mappingVersion=o.mappingVersion+(v?1:0),{sameMapping:!v,version:this.version,mappingVersion:this.mappingVersion,visibleGenerators:h,generate:()=>{this.ensureGenerate({maxSplats:f});for(let{node:w,base:T,count:S}of this.mapping){let{generator:D,covGenerator:I}=w;(D||I)&&S>0&&this.generate({generator:D,covGenerator:I,base:T,count:S,renderer:e})}},readback:async()=>{let w=this.getTextures();this.readbackSplats.length===0&&(this.readbackSplats=[new rt({value:w[0],key:"extSplats"}),new rt({value:w[1],key:"extSplats"})]),this.readbackSplats[0].value=w[0],this.readbackSplats[1].value=w[1],this.readback||(this.readback=new ks({renderer:e}));let T=this.readback,S=this.extSplats?8:4,D=T.ensureBuffer(this.numSplats*S,new Uint32Array(0)),I=ot({index:"int"},{rgba8:"vec4"},({index:H})=>({rgba8:new U({inTypes:{index:"int",extSplats1:"usampler2DArray",extSplats2:"usampler2DArray"},outTypes:{rgba8:"vec4"},inputs:{index:H,extSplats1:this.readbackSplats[0],extSplats2:this.readbackSplats[1]},statements:({inputs:b,outputs:$})=>this.extSplats?Y(`
                    int indexDiv8 = ${b.index} >> 3;
                    ivec3 coord = splatTexCoord(indexDiv8);
                    uvec4 packedData;
                    if ((${b.index} & 4) == 0) {
                      packedData = texelFetch(${b.extSplats1}, coord, 0);
                    } else {
                      packedData = texelFetch(${b.extSplats2}, coord, 0);
                    }

                    int indexMod4 = ${b.index} & 3;
                    uint data = (indexMod4 == 0) ? packedData.x
                      : (indexMod4 == 1) ? packedData.y
                      : (indexMod4 == 2) ? packedData.z
                      : packedData.w;
                    ${$.rgba8} = uintToVec4(data);
                  `):Y(`
                  int indexDiv4 = ${b.index} >> 2;
                  ivec3 coord = splatTexCoord(indexDiv4);
                  uvec4 packedData = texelFetch(${b.extSplats1}, coord, 0);

                  int indexMod4 = ${b.index} & 3;
                  uint data = (indexMod4 == 0) ? packedData.x
                    : (indexMod4 == 1) ? packedData.y
                    : (indexMod4 == 2) ? packedData.z
                    : packedData.w;
                  ${$.rgba8} = uintToVec4(data);
                `)}).outputs.rgba8}));return await T.renderReadback({reader:I,count:this.numSplats*S,renderer:e,readback:D})}}}checkVersions(e){if(this.mapping.length!==e.length)return{splatsUpdated:!0,mappingUpdated:!0};let n=this.mapping.some((r,a)=>{let s=e[a];return r.node!==s.node||r.base!==s.base||r.count!==s.count||r.mappingVersion!==s.mappingVersion});return n?{splatsUpdated:!0,mappingUpdated:!0}:{splatsUpdated:this.mapping.some((r,a)=>r.version!==e[a].version),mappingUpdated:n}}},Rx=class extends oi{constructor(){super(),this.setAttribute("position",new Ra(Dx,3)),this.setIndex(new Ra($x,1))}},Dx=new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),$x=new Uint16Array([0,1,2,0,2,3]),Rd=class ye extends Tt{constructor(e){if(!e)throw new Error("SparkRenderer options are required");if(!e.renderer)throw new Error("renderer is required in SparkRenderer options");let n=ye.makeUniforms();Object.assign(n,e.extraUniforms??{});let r=yr(),a=e.premultipliedAlpha??!0,s=new Rx,i=new er({glslVersion:Nt,vertexShader:e.vertexShader??r.splatVertex,fragmentShader:e.fragmentShader??r.splatFragment,uniforms:n,premultipliedAlpha:a,transparent:e.transparent??!0,depthTest:e.depthTest??!0,depthWrite:e.depthWrite??!1,side:Ys,allowOverride:!1});super(s,i),this.renderSize=new Fn,this.lastFrame=-1,this.updateTimeoutId=void 0,this.orderingTexture=null,this.maxSplats=0,this.activeSplats=0,this.accumulators=[],this.sorting=!1,this.sortDirty=!1,this.lastSortTime=0,this.sortWorker=null,this.sortTimeoutId=void 0,this.sortedCenter=new E().setScalar(Number.NEGATIVE_INFINITY),this.sortedDir=new E().setScalar(0),this.readback32=new Uint32Array(0),this.initWatched=new WeakSet,this.lastLodRaycastTime=0,this.lodWorker=null,this.lodMeshes=[],this.lodDirty=!1,this.lodIds=new Map,this.lodIdToSplats=new Map,this.lodInitQueue=[],this.lodInstances=new Map,this.lodUpdates=[],this.lastTraverseTime=0,this.pagerId=0,this.superXY=1,this.flushAfterGenerate=!1,this.flushAfterRead=!1,this.readPause=1,this.sortPause=0,this.sortDelay=0,this.pageSizeWarning=!1,this.material=i,this.uniforms=n,this.frustumCulled=!1,this.renderer=e.renderer,this.onDirty=e.onDirty,this.dirty=!0,this.autoUpdate=e.autoUpdate??!0,this.preUpdate=e.preUpdate??!0,this.maxStdDev=e.maxStdDev??Math.sqrt(8),this.minPixelRadius=e.minPixelRadius??0,this.maxPixelRadius=e.maxPixelRadius??512,this.accumExtSplats=e.accumExtSplats??!1,this.covSplats=e.covSplats??!1,this.minAlpha=e.minAlpha??.5*(1/255),this.enable2DGS=e.enable2DGS??!1,this.preBlurAmount=e.preBlurAmount??0,this.blurAmount=e.blurAmount??.3,this.focalDistance=e.focalDistance??0,this.apertureAngle=e.apertureAngle??0,this.falloff=e.falloff??1,this.clipXY=e.clipXY??1.4,this.focalAdjustment=e.focalAdjustment??1,this.sortRadial=e.sortRadial??!0,this.minSortIntervalMs=e.minSortIntervalMs??0,this.sortFn=e.sortFn??null,this.enableLod=e.enableLod??!0,this.enableDriveLod=e.enableDriveLod??this.enableLod,this.enableLodFetching=e.enableLodFetching??!0,this.lodSplatCount=e.lodSplatCount,this.lodSplatScale=e.lodSplatScale??1,this.lodRenderScale=e.lodRenderScale??1,this.lodInflate=e.lodInflate??!1,this.lodTraverseMode=e.lodTraverseMode??"standard",this.pagedExtSplats=e.pagedExtSplats??!1;let o=Jr()?Zr()?96:128:256;this.maxPagedSplats=e.maxPagedSplats??o*65536,this.numLodFetchers=e.numLodFetchers??3,this.lodCleanupTimeoutMs=e.lodCleanupTimeoutMs??3e3,this.behindFoveate=e.behindFoveate??.2,this.coneFov0=e.coneFov0??90,this.coneFov=e.coneFov??120,this.coneFoveate=e.coneFoveate??.4,this.lodRaycast=e.lodRaycast===void 0?Jr()?1e4:25e3:e.lodRaycast,this.lodRaycastIntervalMs=e.lodRaycastIntervalMs??500,this.timer=e.timer??new li,this.ownsTimer=!!e.timer;let l={extSplats:this.accumExtSplats,covSplats:this.covSplats};this.display=new rr(l),this.current=this.display,this.accumulators.push(new rr(l)),this.accumulators.push(new rr(l));let c=this.renderer.getContext().getExtension("WEBGL_provoking_vertex");if(c&&c.provokingVertexWEBGL(c.FIRST_VERTEX_CONVENTION_WEBGL),e.target){let{width:u,height:d,doubleBuffer:h,superXY:p,...f}=e.target,y=Math.max(1,Math.min(4,p??1));if(u*y>8192||d*y>8192)throw new Error("Target size too large");this.superXY=y;let x=u*y,g=d*y,v={format:De,type:Je,colorSpace:qt,...f};this.target=new st(x,g,v),h&&(this.backTarget=new st(x,g,v))}}static makeUniforms(){return{renderSize:{value:new Fn},near:{value:.1},far:{value:1e3},renderToViewQuat:{value:new Te},renderToViewPos:{value:new E},renderToViewBasis:{value:new zn},renderToViewOffset:{value:new E},maxStdDev:{value:1},minPixelRadius:{value:0},maxPixelRadius:{value:512},minAlpha:{value:.5*(1/255)},enable2DGS:{value:!1},lodInflate:{value:!1},preBlurAmount:{value:0},blurAmount:{value:.3},focalDistance:{value:0},apertureAngle:{value:0},falloff:{value:1},clipXY:{value:1.4},focalAdjustment:{value:1},encodeLinear:{value:!1},ordering:{type:"t",value:ye.emptyOrdering},enableExtSplats:{value:!1},enableCovSplats:{value:!1},extSplats:{type:"t",value:rr.emptyTexture},extSplats2:{type:"t",value:rr.emptyTexture},time:{value:0},deltaTime:{value:0},debugFlag:{value:!1}}}dispose(){super.dispose?.(),this.updateTimeoutId!==void 0&&(clearTimeout(this.updateTimeoutId),this.updateTimeoutId=void 0),this.sortTimeoutId!==void 0&&(clearTimeout(this.sortTimeoutId),this.sortTimeoutId=void 0),this.geometry.dispose(),this.material.dispose(),this.target&&(this.target.dispose(),this.target=void 0),this.backTarget&&(this.backTarget.dispose(),this.backTarget=void 0),this.orderingTexture&&(this.orderingTexture.dispose(),this.orderingTexture=null);let e=new Set;e.add(this.display),e.add(this.current);for(let r of this.accumulators)e.add(r);for(let r of e)r.dispose();let n=this.lodInstances.values();this.lodInstances.clear();for(let r of n)r.texture.dispose();this.sortWorker&&(this.sortWorker.dispose(),this.sortWorker=null),this.lodWorker&&(this.lodWorker.dispose(),this.lodWorker=null),this.pager&&(this.pager.dispose(),this.pager=void 0)}setDirty(){this.dirty||(this.dirty=!0,this.onDirty?.())}onBeforeRender(e,n,r){let a=ye.sparkOverride??this,s=e.info.render.frame,i=s!==a.lastFrame;if(a.lastFrame=s,a.autoUpdate&&i){let f=a.preUpdate&&!e.xr.isPresenting,y=e.xr.isPresenting?e.xr.getCamera():r;f?a.updateInternal({scene:n,camera:y,autoUpdate:!0}):a.updateTimeoutId===void 0&&(a.updateTimeoutId=setTimeout(()=>{a.updateTimeoutId=void 0,a.updateInternal({scene:n,camera:y,autoUpdate:!0})},1))}let o=e.getRenderTarget(),l=Ix(o);if(o){if(a.renderSize.set(o.width,o.height),l&&a.renderSize.x===1&&a.renderSize.y===1){let f=e.xr.getSession()?.renderState.baseLayer;f&&(a.renderSize.x=f.framebufferWidth,a.renderSize.y=f.framebufferHeight)}}else e.getDrawingBufferSize(a.renderSize);this.uniforms.renderSize.value.copy(a.renderSize);let c=r;this.uniforms.near.value=c.near,this.uniforms.far.value=c.far;let u=this.geometry;u.instanceCount=a.activeSplats;let d=new Ot;a.display.extSplats||d.makeTranslation(a.display.viewOrigin);let h=r.matrixWorld.clone().invert().multiply(d);h.decompose(this.uniforms.renderToViewPos.value,this.uniforms.renderToViewQuat.value,new E),this.uniforms.renderToViewBasis.value.setFromMatrix4(h),this.uniforms.maxStdDev.value=a.maxStdDev,this.uniforms.minPixelRadius.value=a.minPixelRadius,this.uniforms.maxPixelRadius.value=a.maxPixelRadius,this.uniforms.minAlpha.value=a.minAlpha,this.uniforms.enable2DGS.value=a.enable2DGS,this.uniforms.lodInflate.value=a.lodInflate,this.uniforms.preBlurAmount.value=a.preBlurAmount,this.uniforms.blurAmount.value=a.blurAmount,this.uniforms.focalDistance.value=a.focalDistance,this.uniforms.apertureAngle.value=a.apertureAngle,this.uniforms.falloff.value=a.falloff,this.uniforms.clipXY.value=a.clipXY,this.uniforms.focalAdjustment.value=a.focalAdjustment;let p=o===null?e.outputColorSpace:l?o.texture.colorSpace:Lr.workingColorSpace;if(this.uniforms.encodeLinear.value=p!==qt,this.uniforms.ordering.value=a.orderingTexture??ye.emptyOrdering,this.uniforms.enableExtSplats.value=a.display.extSplats,this.uniforms.enableCovSplats.value=a.display.covSplats,a.display.extSplats){let f=a.display.getTextures();this.uniforms.extSplats.value=f[0],this.uniforms.extSplats2.value=f[1]}else{let f=a.display.getTextures();this.uniforms.extSplats.value=f[0],this.uniforms.extSplats2.value=f[0]}this.uniforms.time.value=a.display.time,this.uniforms.deltaTime.value=a.display.deltaTime,this.uniforms.debugFlag.value=performance.now()/1e3%2<1,a.dirty=!1}clearSplats(){this.activeSplats=0,this.display.numSplats=0,this.setDirty()}async update({scene:e,camera:n}){await this.updateInternal({scene:e,camera:n,autoUpdate:!1})}async updateInternal({scene:e,camera:n,autoUpdate:r}){let a=this.renderer;this.ownsTimer&&this.timer.update();let s=n.getWorldPosition(new E),i=n.getWorldDirection(new E),o=s.distanceTo(this.sortedCenter)>.001||i.dot(this.sortedDir)<.999,l=this.accumulators.pop();if(!l)throw new Error("No next accumulator");if(l===this.current)throw new Error("Next accumulator is the same as the current accumulator");let{version:c,mappingVersion:u,visibleGenerators:d,generate:h}=l.prepareGenerate({renderer:a,scene:e,timer:this.timer,camera:n,sortRadial:this.sortRadial??!0,renderSize:this.renderSize,previous:this.current,lodInstances:this.enableLod?this.lodInstances:void 0});for(let x of d)if(x instanceof at&&!x.isInitialized&&!this.initWatched.has(x)){this.initWatched.add(x);let g=()=>{x.removeEventListener("initialized",g),this.initWatched.delete(x),this.setDirty()};x.addEventListener("initialized",g)}let p=!0,f=o||c!==this.current.version,y=u!==this.display.mappingVersion;r&&!f&&(p=!1),y&&this.sorting&&(p=!1),p?(h(),this.flushAfterGenerate&&a.getContext().flush(),this.display.mappingVersion===l.mappingVersion?(this.accumulators.push(this.display),this.display=l):this.display!==this.current&&this.accumulators.push(this.current),this.current=l,this.sortDirty=!0,this.setDirty()):this.accumulators.push(l),this.enableDriveLod&&this.driveLod({visibleGenerators:d,camera:n,scene:e}),await this.driveSort()}async driveSort(){if(this.sorting||!this.sortDirty)return;this.sortTimeoutId!==void 0&&(clearTimeout(this.sortTimeoutId),this.sortTimeoutId=void 0);let e=performance.now(),n=this.lastSortTime?this.lastSortTime+this.minSortIntervalMs:e;if(e<n){this.sortTimeoutId=setTimeout(()=>{this.sortTimeoutId=void 0,this.driveSort()},n-e);return}this.sorting=!0,this.sortDirty=!1,this.lastSortTime=e,this.readPause>0&&await new Promise(d=>setTimeout(d,this.readPause));let r=this.current;this.sortedCenter.copy(r.viewOrigin),this.sortedDir.copy(r.viewDirection);let{numSplats:a,maxSplats:s}=r,i=Math.max(1,Math.ceil(s/16384)),o=i*16384;this.maxSplats=Math.max(this.maxSplats,o);let l=new Uint32Array(this.maxSplats),c=ks.ensureBuffer(s,this.readback32);this.readback32=c,await this.readbackDepth({current:r,renderer:this.renderer,numSplats:a,readback:c}),this.sortPause>0&&await new Promise(d=>setTimeout(d,this.sortPause));let u;if(this.sortFn?u=await this.sortFn(a,c,l):(this.sortWorker||(this.sortWorker=new as),u=await this.sortWorker.call("sortSplats32",{numSplats:a,readback:c,ordering:l})),this.sortDelay>0&&await new Promise(d=>setTimeout(d,this.sortDelay)),this.readback32=u.readback,this.activeSplats=u.activeSplats,this.orderingTexture&&i>this.orderingTexture.image.height&&(this.orderingTexture.dispose(),this.orderingTexture=null),this.orderingTexture){let d=this.renderer;d.properties.has(this.orderingTexture)?ea(d,this.orderingTexture,4096,i,u.ordering):this.orderingTexture.needsUpdate=!0}else{let d=new Ne(u.ordering,4096,i,ee,Z);d.internalFormat="RGBA32UI",d.needsUpdate=!0,this.orderingTexture=d}this.current.mappingVersion===r.mappingVersion&&this.current.mappingVersion!==this.display.mappingVersion&&(this.accumulators.push(this.display),this.display=this.current),this.sorting=!1,this.setDirty(),this.driveSort()}ensureLodWorker(){return this.lodWorker||(this.lodWorker=new as),this.lodWorker}defaultSplatTarget(){return ys()?5e5:po()?75e4:ho()?1e6:Zr()?15e5:25e5}driveLod({visibleGenerators:e,camera:n,scene:r}){let a=this.defaultSplatTarget(),s=(this.lodSplatCount??a)*this.lodSplatScale,i=0;if(n instanceof Br)i=2*Math.tan(.5*n.fov*Math.PI/180)/this.renderSize.y;else if(n instanceof Pt){let h=(n.top-n.bottom)/n.zoom,p=(n.right-n.left)/n.zoom,f=h/Math.max(1,this.renderSize.y),y=p/Math.max(1,this.renderSize.x);i=Math.min(y,f)}i*=this.lodRenderScale;let o=new E,l=new Te;if(this.current.viewToWorld.decompose(o,l,new E),this.lodPosOverride&&o.copy(this.lodPosOverride),this.lodQuatOverride&&l.copy(this.lodQuatOverride).normalize(),this.lastLod){(this.lastLod.pixelScaleLimit!==i||this.lastLod.maxSplats!==s)&&(this.lodDirty=!0);let h=o.distanceTo(this.lastLod.pos),p=Math.max(0,1-h/1),f=l.dot(this.lastLod.quat);p*Math.max(0,1-(1-f)/.01)<.999&&(this.lodDirty=!0)}let c=this.enableLod?e.filter(h=>h instanceof at&&(h.packedSplats?.lodSplats||h.extSplats?.lodSplats||h.paged)&&h.enableLod!==!1):[],u=c.some(h=>h.paged);this.lodMeshes.length!==c.length?this.lodDirty=!0:c.some((h,p)=>h!==this.lodMeshes[p].mesh||h.version>this.lodMeshes[p].version)&&(this.lodDirty=!0),this.lodMeshes=c.map(h=>({mesh:h,version:h.version+1})),this.lodInitQueue=[];let d=performance.now();for(let h of c){let p=h.packedSplats?.lodSplats??h.extSplats?.lodSplats??h.paged;if(p){let f=this.lodIds.get(p);f?f.lastTouched=d:this.lodInitQueue.push(p)}}this.ensureLodWorker().tryExclusive(async h=>{try{await this.driveLodExclusive(h,{hasPaged:u,lodMeshes:c,viewPos:o,viewQuat:l,pixelScaleLimit:i,maxSplats:s})}finally{(this.lodDirty||this.lodInitQueue.length>0||this.pager?.hasQueued())&&this.setDirty()}})}async driveLodExclusive(e,{hasPaged:n,lodMeshes:r,viewPos:a,viewQuat:s,pixelScaleLimit:i,maxSplats:o}){if(n&&!this.pager){this.pager=new Hn({renderer:this.renderer,extSplats:this.pagedExtSplats,maxSplats:this.maxPagedSplats,numFetchers:this.numLodFetchers,onUpdate:()=>this.setDirty()});let{lodId:l}=await e.call("newLodTree",{capacity:this.pager.maxSplats});this.pagerId=l}if(this.pager)for(let{mesh:l}of this.lodMeshes)l.paged&&!l.paged.pager&&(l.paged.pager=this.pager);if(this.lodInitQueue.length>0){let l=this.lodInitQueue;for(this.lodInitQueue=[];l.length>0;){let c=l.shift();c&&(await this.initLodTree(e,c),this.lodDirty=!0)}}if(this.pager){let l=this.pager.consumeLodTreeUpdates();for(let{splats:c,page:u,chunk:d,numSplats:h,lodTree:p}of l){let f=this.lodIds.get(c);f&&(p&&d===0?f.rootPage=u:!p&&d===0&&f.rootPage===u&&(f.rootPage=void 0,c.clear()),this.lodUpdates.push({lodId:f.lodId,pageBase:u*this.pager.pageSplats,chunkBase:d*this.pager.pageSplats,count:h,lodTreeData:p}))}}if(this.lodUpdates.length>0){let l=this.lodUpdates;this.lodUpdates=[],await e.call("updateLodTrees",{ranges:l}),this.lodDirty=!0}if(this.lodDirty){let l=performance.now(),c=new E;if(this.lastLod){let u=Math.max(1,l-this.lastLod.timestamp);c.copy(a).sub(this.lastLod.pos).multiplyScalar(this.lastTraverseTime/u)}this.lastLod={pos:a,quat:s,pixelScaleLimit:i,maxSplats:o,timestamp:l},this.lodDirty=!1,await this.updateLodInstances(e,c,r,o,a,s,i),this.currentLod=this.lastLod,this.setDirty()}await this.cleanupLodTrees(e)}async initLodTree(e,n){if(n instanceof Nn||n instanceof bt){let{lodId:r}=await e.call("initLodTree",{numSplats:n.numSplats??0,lodTree:n.extra.lodTree.slice()});this.lodIds.set(n,{lodId:r,lastTouched:performance.now()}),this.lodIdToSplats.set(r,n)}else{let{lodId:r}=await e.call("newSharedLodTree",{lodId:this.pagerId});this.lodIds.set(n,{lodId:r,lastTouched:performance.now()}),this.lodIdToSplats.set(r,n)}}async updateLodInstances(e,n,r,a,s,i,o){let l=new Map,c=new Ot().compose(s,i,new E().setScalar(1)),u=r.reduce((g,v)=>{l.set(v.uuid,v);let w=v.matrixWorld.clone().invert().multiply(c),T=v.packedSplats?.lodSplats??v.extSplats?.lodSplats??v.paged;if(!T)return g;let S=this.lodIds.get(T);return!S||this.pager&&v.paged&&S.rootPage===void 0||(g[v.uuid]={instanceId:v.uuid,lodId:S.lodId,rootPage:S.rootPage,viewToObjectCols:w.elements,lodScale:v.lodScale,behindFoveate:v.behindFoveate??this.behindFoveate,coneFov0:v.coneFov0??this.coneFov0,coneFov:v.coneFov??this.coneFov,coneFoveate:v.coneFoveate??this.coneFoveate}),g},{}),d=performance.now(),h=await e.call("traverseLodTrees",{maxSplats:a,pixelScaleLimit:o,lastPixelLimit:this.lastPixelLimit,instances:u,traverseMode:this.lodTraverseMode});this.lastTraverseTime=performance.now()-d;let{keyIndices:p,chunks:f,pixelLimit:y}=h;this.lastPixelLimit=y;let x=Object.values(p).reduce((g,{numSplats:v})=>g+v,0);if(this.updateLodIndices(l,p),this.pager){this.pager.processUploads();let g=r.map(v=>{if(!v.paged||!this.pager)return null;let w=v.getWorldPosition(new E);return{splats:v.paged,distance:w.distanceTo(s)}}).filter(v=>v!==null);!this.pageSizeWarning&&g.length>this.pager.maxPages&&(this.pageSizeWarning=!0,console.warn(`# paged SplatMeshes exceeds maxPages: ${g.length} > ${this.pager.maxPages}`)),g.sort((v,w)=>v.distance-w.distance),this.pager.fetchPriority=g.map(({splats:v})=>({splats:v,chunk:0}));for(let[v,w]of f){let T=this.lodIdToSplats.get(v);T instanceof ra&&w!==0&&this.pager.fetchPriority.push({splats:T,chunk:w})}this.pager.autoDrive=this.enableLodFetching,this.enableLodFetching&&this.pager.driveFetchers()}if(this.lodRaycast&&performance.now()-this.lastLodRaycastTime>=this.lodRaycastIntervalMs){this.lastLodRaycastTime=performance.now();let g=performance.now(),v=await e.call("traverseLodTrees",{maxSplats:Math.min(this.lodRaycast,Math.round(x*.1)),pixelScaleLimit:o,instances:u,traverseMode:this.lodTraverseMode});performance.now()-g;let{keyIndices:w}=v;Object.values(w).reduce((T,{numSplats:S})=>T+S,0);for(let[T,S]of Object.entries(w)){let D=l.get(T);D.raycastIndices=S}}}async cleanupLodTrees(e){let n=new Set(this.lodMeshes.map(({mesh:s})=>s.packedSplats?.lodSplats??s.extSplats?.lodSplats??s.paged)),r=performance.now(),a=[];for(let[s,i]of this.lodIds.entries())n.has(s)||i.lastTouched<=r-this.lodCleanupTimeoutMs&&a.push({splats:s,lodId:i.lodId});for(let{splats:s,lodId:i}of a){this.lodIds.delete(s),this.lodIdToSplats.delete(i);for(let[o,l]of this.lodInstances.entries())l.lodId===i&&(l.texture.dispose(),this.lodInstances.delete(o));s instanceof ra&&this.pager?.removeSplats(s)}for(let{lodId:s}of a)await e.call("disposeLodTree",{lodId:s})}updateLodIndices(e,n){for(let[r,a]of Object.entries(n)){let{lodId:s,numSplats:i,indices:o}=a,l=e.get(r);if(l.paged)l.paged.update(i,o);else{let c=this.lodInstances.get(l);c&&o.length>c.indices.length&&(c.texture.dispose(),c=void 0);let u=Math.ceil(o.length/16384);if(c){c.numSplats=i;let d=this.renderer;d.properties.has(c.texture)&&ea(d,c.texture,4096,u,o)}else{let d=u*16384;if(o.length!==d)throw new Error("Indices length != capacity");let h=new Ne(o,4096,u,ee,Z);h.internalFormat="RGBA32UI",h.needsUpdate=!0,c={lodId:s,numSplats:i,indices:o,texture:h},this.lodInstances.set(l,c)}}l.updateMappingVersion()}}async readbackDepth({current:e,renderer:n,numSplats:r,readback:a}){if(!n)throw new Error("No renderer");if(!e.target)throw new Error("No target");let s=Math.ceil(r/V)*V;if(a.byteLength<s*4)throw new Error(`Readback buffer too small: ${a.byteLength} < ${s*4}`);let i=new Uint8Array(a.buffer),o=this.saveRenderState(n),l=V*xt,c=0,u=[];for(;c<r;){let d=Math.floor(c/l),h=d*l,p=Math.min(xt,Math.ceil((r-h)/V)),f=V*p*4,y=i.subarray(h*4,h*4+f);n.setRenderTarget(e.target,d);let x=n.readRenderTargetPixelsAsync(e.target,0,0,V,p,y,void 0,e.extSplats?2:1);u.push(x),this.flushAfterRead&&n.getContext().flush(),c+=V*p}return this.resetRenderState(n,o),Promise.all(u).then(()=>a)}saveRenderState(e){return{target:e.getRenderTarget(),xrEnabled:e.xr.enabled,autoClear:e.autoClear}}resetRenderState(e,n){e.setRenderTarget(n.target),e.xr.enabled=n.xrEnabled,e.autoClear=n.autoClear}static{this.emptyOrdering=(()=>{let e=new Uint32Array(16384),n=new Ne(e,4096,1);return n.format=ee,n.type=Z,n.internalFormat="RGBA32UI",n.needsUpdate=!0,n})()}render(e,n){try{ye.sparkOverride=this,this.renderer.render(e,n)}finally{ye.sparkOverride=void 0}}renderTarget({scene:e,camera:n}){let r=this.backTarget??this.target;if(!r)throw new Error("No target");let a=this.renderer.getRenderTarget();try{this.renderer.setRenderTarget(r),ye.sparkOverride=this,this.renderer.render(e,n)}finally{ye.sparkOverride=void 0,this.renderer.setRenderTarget(a)}return r!==this.target&&([this.target,this.backTarget]=[this.backTarget,this.target]),r}async readTarget(){if(!this.target)throw new Error("Must initialize with target");let{width:e,height:n}=this.target,r=e*n*4;(!this.superPixels||this.superPixels.length<r)&&(this.superPixels=new Uint8Array(r));let a=this.superPixels;await this.renderer.readRenderTargetPixelsAsync(this.target,0,0,e,n,a);let{superXY:s}=this;if(s===1)return a;let i=e/s,o=n/s,l=i*o*4;(!this.targetPixels||this.targetPixels.length<l)&&(this.targetPixels=new Uint8Array(l));let c=this.targetPixels,u=s*s;for(let d=0;d<o;d++){let h=d*i;for(let p=0;p<i;p++){let f=p*s,y=0,x=0,g=0,v=0;for(let T=0;T<s;T++){let S=(d*s+T)*e;for(let D=0;D<s;D++){let I=(S+f+D)*4;y+=a[I],x+=a[I+1],g+=a[I+2],v+=a[I+3]}}let w=(h+p)*4;c[w]=y/u,c[w+1]=x/u,c[w+2]=g/u,c[w+3]=v/u}}return c}async renderReadTarget({scene:e,camera:n}){return this.renderTarget({scene:e,camera:n}),this.readTarget()}static{this.cubeRender=null}static{this.pmrem=null}async renderCubeMap({scene:e,worldCenter:n,size:r=256,near:a=.1,far:s=1e3,hideObjects:i=[],update:o=!0,filter:l=!1}){if(!ye.cubeRender||ye.cubeRender.target.width!==r||ye.cubeRender.near!==a||ye.cubeRender.far!==s){ye.cubeRender&&ye.cubeRender.target.dispose();let h=new ai(r,{format:De,type:Je,generateMipmaps:l,minFilter:l?Zs:Sa,magFilter:Sa,colorSpace:l?ei:qt}),p=new ri(a,s,h);ye.cubeRender={target:h,cubeCamera:p,near:a,far:s}}let{target:c,cubeCamera:u}=ye.cubeRender;u.position.copy(n);let d=new Map;for(let h of i)d.set(h,h.visible),h.visible=!1;if(o){let h=new ni;h.position.copy(n),await this.update({scene:e,camera:h})}try{ye.sparkOverride=this,u.update(this.renderer,e)}finally{ye.sparkOverride=void 0}for(let[h,p]of d.entries())h.visible=p;return c.texture}async readCubeTargets(){if(!ye.cubeRender)throw new Error("No cube render");let e=ye.cubeRender.target.texture,n=[],r=[];for(let a=0;a<e.images.length;++a){let{width:s,height:i}=e.images[a],o=s*i*4,l=new Uint8Array(o);r.push(l);let c=this.renderer.readRenderTargetPixelsAsync(ye.cubeRender.target,0,0,s,i,l,a);n.push(c)}return await Promise.all(n),r}async renderEnvMap({scene:e,worldCenter:n,size:r=256,near:a=.1,far:s=1e3,hideObjects:i=[],update:o=!0}){let l=await this.renderCubeMap({scene:e,worldCenter:n,size:r,near:a,far:s,hideObjects:i,update:o,filter:!0});return ye.pmrem||(ye.pmrem=new di(this.renderer)),ye.pmrem?.fromCubemap(l).texture}recurseSetEnvMap(e,n){e.traverse(r=>{if(r instanceof Tt)if(Array.isArray(r.material))for(let a of r.material)a instanceof Ia&&(a.envMap=n);else r.material instanceof Ia&&(r.material.envMap=n)})}async getLodTreeLevel(e,n,r=!1){let a=this.lodInstances.get(e);if(!a)return null;let s=await this.ensureLodWorker().exclusive(async i=>await i.call("getLodTreeLevel",{lodId:a.lodId,level:n}));if(e.packedSplats?.lodSplats)return new at({packedSplats:e.packedSplats.lodSplats.extractSplats(s.indices,r)});if(e.extSplats?.lodSplats)return new at({extSplats:e.extSplats.lodSplats.extractSplats(s.indices,r)});throw new Error("Only LoD-enabled PackedSplats and ExtSplats are supported")}get premultipliedAlpha(){return this.material.premultipliedAlpha}set premultipliedAlpha(e){this.material.premultipliedAlpha!==e&&(this.material.premultipliedAlpha=e,this.material.needsUpdate=!0)}};function Ix(t){return t?.isXRRenderTarget}var Y0=class j{constructor(e){this.mesh=e.mesh,this.numSplats=e.numSplats??this.mesh.numSplats,this.mode=e.mode??"dual_quaternion";let{width:n,height:r,depth:a,maxSplats:s}=le(this.numSplats);this.skinData=new Uint16Array(s*4),this.skinTexture=new Ue(this.skinData,n,r,a),this.skinTexture.format=ee,this.skinTexture.type=Cr,this.skinTexture.internalFormat="RGBA16UI",this.skinTexture.needsUpdate=!0,this.numBones=e.numBones??256,this.boneData=new Float32Array(this.numBones*16),this.boneTexture=new Ne(this.boneData,4,this.numBones,De,mt),this.boneTexture.internalFormat="RGBA32F",this.boneTexture.needsUpdate=!0,this.boneRestQuatPosScale=Ka(this.numBones,()=>({quat:new Te,pos:new E,scale:new E})),this.mode==="linear_blend"?this.boneRestInvMats=Ka(this.numBones,()=>new Ot):this.boneRestInvMats=[],this.uniform=new B({key:"skinning",type:pa,globals:()=>[fa],value:{numSplats:this.numSplats,numBones:this.numBones,skinTexture:this.skinTexture,boneTexture:this.boneTexture}})}modify(e){if(this.mode==="linear_blend")throw new Error("Linear blend skinning requires covSplats=true");return zx(e,this.uniform)}modifyCov(e){return this.mode==="dual_quaternion"?Lx(e,this.uniform):Hx(e,this.uniform)}setRestQuatPos(e,n,r){this.boneRestQuatPosScale[e].quat.copy(n),this.boneRestQuatPosScale[e].pos.copy(r),this.boneRestQuatPosScale[e].scale.copy(j.UNIT_SCALE),this.mode==="linear_blend"&&this.boneRestInvMats[e].compose(r,n,j.UNIT_SCALE).invert(),this.setBoneQuatPos(e,n,r)}getRestQuatPos(e,n,r){n.copy(this.boneRestQuatPosScale[e].quat),r.copy(this.boneRestQuatPosScale[e].pos)}setRestQuatPosScale(e,n,r,a){this.boneRestQuatPosScale[e].quat.copy(n),this.boneRestQuatPosScale[e].pos.copy(r),this.boneRestQuatPosScale[e].scale.copy(a),this.mode==="linear_blend"&&this.boneRestInvMats[e].compose(r,n,a).invert(),this.setBoneQuatPosScale(e,n,r,a)}getRestQuatPosScale(e,n,r,a){n.copy(this.boneRestQuatPosScale[e].quat),r.copy(this.boneRestQuatPosScale[e].pos),a.copy(this.boneRestQuatPosScale[e].scale)}setRestMatrix(e,n){if(this.mode!=="linear_blend")throw new Error("setRestMat only supported for linear blend skinning");this.boneRestInvMats[e].copy(n).invert(),this.setBoneMatrix(e,n)}getRestMatrix(e,n){if(this.mode!=="linear_blend")throw new Error("getRestMat only supported for linear blend skinning");n.copy(this.boneRestInvMats[e]).invert()}setBoneQuatPos(e,n,r){if(this.mode==="dual_quaternion"){j.relQuat.copy(this.boneRestQuatPosScale[e].quat).invert(),j.relPos.copy(r).sub(this.boneRestQuatPosScale[e].pos),j.relQuat.multiply(n),j.dual.set(j.relPos.x,j.relPos.y,j.relPos.z,0).multiply(j.relQuat);let a=e*16;this.boneData[a+0]=j.relQuat.x,this.boneData[a+1]=j.relQuat.y,this.boneData[a+2]=j.relQuat.z,this.boneData[a+3]=j.relQuat.w,this.boneData[a+4]=.5*j.dual.x,this.boneData[a+5]=.5*j.dual.y,this.boneData[a+6]=.5*j.dual.z,this.boneData[a+7]=.5*j.dual.w}else this.setBoneQuatPosScale(e,n,r,j.UNIT_SCALE)}setBoneQuatPosScale(e,n,r,a){if(this.mode==="dual_quaternion")throw new Error("setBoneQuatPosScale only supported for linear blend skinning");j.skinMat.compose(r,n,a),this.setBoneMatrix(e,j.skinMat)}setBoneMatrix(e,n){if(this.mode!=="linear_blend")throw new Error("setBoneMatrix only supported for linear blend skinning");j.skinMat.multiplyMatrices(this.boneRestInvMats[e],n);let r=e*16;this.boneData[r+0]=j.skinMat.elements[0],this.boneData[r+1]=j.skinMat.elements[1],this.boneData[r+2]=j.skinMat.elements[2],this.boneData[r+3]=j.skinMat.elements[4],this.boneData[r+4]=j.skinMat.elements[5],this.boneData[r+5]=j.skinMat.elements[6],this.boneData[r+6]=j.skinMat.elements[8],this.boneData[r+7]=j.skinMat.elements[9],this.boneData[r+8]=j.skinMat.elements[10],this.boneData[r+9]=j.skinMat.elements[12],this.boneData[r+10]=j.skinMat.elements[13],this.boneData[r+11]=j.skinMat.elements[14]}setSplatBones(e,n,r){let a=e*4;this.skinData[a+0]=Math.min(255,Math.max(0,Math.round(r.x*255)))+(n.x<<8),this.skinData[a+1]=Math.min(255,Math.max(0,Math.round(r.y*255)))+(n.y<<8),this.skinData[a+2]=Math.min(255,Math.max(0,Math.round(r.z*255)))+(n.z<<8),this.skinData[a+3]=Math.min(255,Math.max(0,Math.round(r.w*255)))+(n.w<<8)}updateBones(){this.boneTexture.needsUpdate=!0,this.mesh.needsUpdate=!0}static{this.UNIT_SCALE=new E(1,1,1)}static{this.relQuat=new Te}static{this.relPos=new E}static{this.dual=new Te}static{this.skinMat=new Ot}},pa={type:"GsplatSkinning"},fa=fe(`
  struct GsplatSkinning {
    int numSplats;
    int numBones;
    usampler2DArray skinTexture;
    sampler2D boneTexture;
  };
`),Fx=fe(`
  void applyGsplatSkinning(
    int numSplats, int numBones,
    usampler2DArray skinTexture, sampler2D boneTexture,
    int splatIndex, inout vec3 center, inout vec4 quaternion
  ) {
    if ((splatIndex < 0) || (splatIndex >= numSplats)) {
      return;
    }

    uvec4 skinData = texelFetch(skinTexture, splatTexCoord(splatIndex), 0);

    float weights[4];
    weights[0] = float(skinData.x & 0xffu) / 255.0;
    weights[1] = float(skinData.y & 0xffu) / 255.0;
    weights[2] = float(skinData.z & 0xffu) / 255.0;
    weights[3] = float(skinData.w & 0xffu) / 255.0;

    uint boneIndices[4];
    boneIndices[0] = (skinData.x >> 8u) & 0xffu;
    boneIndices[1] = (skinData.y >> 8u) & 0xffu;
    boneIndices[2] = (skinData.z >> 8u) & 0xffu;
    boneIndices[3] = (skinData.w >> 8u) & 0xffu;

    vec4 quat = vec4(0.0);
    vec4 dual = vec4(0.0);
    for (int i = 0; i < 4; i++) {
      if (weights[i] > 0.0) {
        int boneIndex = int(boneIndices[i]);
        vec4 boneQuat = vec4(0.0, 0.0, 0.0, 1.0);
        vec4 boneDual = vec4(0.0);
        if (boneIndex < numBones) {
          boneQuat = texelFetch(boneTexture, ivec2(0, boneIndex), 0);
          boneDual = texelFetch(boneTexture, ivec2(1, boneIndex), 0);
        }

        if ((i > 0) && (dot(quat, boneQuat) < 0.0)) {
          // Flip sign if next blend is pointing in the opposite direction
          boneQuat = -boneQuat;
          boneDual = -boneDual;
        }
        quat += weights[i] * boneQuat;
        dual += weights[i] * boneDual;
      }
    }

    // Normalize dual quaternion
    float norm = length(quat);
    quat /= norm;
    dual /= norm;
    vec3 translate = vec3(
      2.0 * (-dual.w * quat.x + dual.x * quat.w - dual.y * quat.z + dual.z * quat.y),
      2.0 * (-dual.w * quat.y + dual.x * quat.z + dual.y * quat.w - dual.z * quat.x),
      2.0 * (-dual.w * quat.z - dual.x * quat.y + dual.y * quat.x + dual.z * quat.w)
    );

    center = quatVec(quat, center) + translate;
    quaternion = quatQuat(quat, quaternion);
  }
`);function zx(t,e){return new U({inTypes:{gsplat:he,skinning:pa},outTypes:{gsplat:he},globals:()=>[fa,Fx],inputs:{gsplat:t,skinning:e},statements:({inputs:n,outputs:r})=>{let{skinning:a}=n,{gsplat:s}=r;return Y(`
        ${s} = ${n.gsplat};
        if (isGsplatActive(${s}.flags)) {
          applyGsplatSkinning(
            ${a}.numSplats, ${a}.numBones,
            ${a}.skinTexture, ${a}.boneTexture,
            ${s}.index, ${s}.center, ${s}.quaternion
          );
        }
      `)}}).outputs.gsplat}var Cx=fe(`
  void applyCovSplatDQSkinning(
    int numSplats, int numBones,
    usampler2DArray skinTexture, sampler2D boneTexture,
    int splatIndex, inout vec3 center, inout vec3 xxyyzz, inout vec3 xyxzyz
  ) {
    if ((splatIndex < 0) || (splatIndex >= numSplats)) {
      return;
    }

    uvec4 skinData = texelFetch(skinTexture, splatTexCoord(splatIndex), 0);

    float weights[4];
    weights[0] = float(skinData.x & 0xffu) / 255.0;
    weights[1] = float(skinData.y & 0xffu) / 255.0;
    weights[2] = float(skinData.z & 0xffu) / 255.0;
    weights[3] = float(skinData.w & 0xffu) / 255.0;

    uint boneIndices[4];
    boneIndices[0] = (skinData.x >> 8u) & 0xffu;
    boneIndices[1] = (skinData.y >> 8u) & 0xffu;
    boneIndices[2] = (skinData.z >> 8u) & 0xffu;
    boneIndices[3] = (skinData.w >> 8u) & 0xffu;

    vec4 quat = vec4(0.0);
    vec4 dual = vec4(0.0);
    for (int i = 0; i < 4; i++) {
      if (weights[i] > 0.0) {
        int boneIndex = int(boneIndices[i]);
        vec4 boneQuat = vec4(0.0, 0.0, 0.0, 1.0);
        vec4 boneDual = vec4(0.0);
        if (boneIndex < numBones) {
          boneQuat = texelFetch(boneTexture, ivec2(0, boneIndex), 0);
          boneDual = texelFetch(boneTexture, ivec2(1, boneIndex), 0);
        }

        if ((i > 0) && (dot(quat, boneQuat) < 0.0)) {
          // Flip sign if next blend is pointing in the opposite direction
          boneQuat = -boneQuat;
          boneDual = -boneDual;
        }
        quat += weights[i] * boneQuat;
        dual += weights[i] * boneDual;
      }
    }

    // Normalize dual quaternion
    float norm = length(quat);
    quat /= norm;
    dual /= norm;
    vec3 translate = vec3(
      2.0 * (-dual.w * quat.x + dual.x * quat.w - dual.y * quat.z + dual.z * quat.y),
      2.0 * (-dual.w * quat.y + dual.x * quat.z + dual.y * quat.w - dual.z * quat.x),
      2.0 * (-dual.w * quat.z - dual.x * quat.y + dual.y * quat.x + dual.z * quat.w)
    );
    mat3 basis = quaternionToMatrix(quat);

    center = quatVec(quat, center) + translate;

    mat3 cov = mat3(xxyyzz.x, xyxzyz.x, xyxzyz.y, xyxzyz.x, xxyyzz.y, xyxzyz.z, xyxzyz.y, xyxzyz.z, xxyyzz.z);
    cov = basis * cov * transpose(basis);
    xxyyzz = vec3(cov[0][0], cov[1][1], cov[2][2]);
    xyxzyz = vec3(cov[0][1], cov[0][2], cov[1][2]);
  }
`),Px=fe(`
  void applyCovSplatLBSkinning(
    int numSplats, int numBones,
    usampler2DArray skinTexture, sampler2D boneTexture,
    int splatIndex, inout vec3 center, inout vec3 xxyyzz, inout vec3 xyxzyz
  ) {
    if ((splatIndex < 0) || (splatIndex >= numSplats)) {
      return;
    }

    uvec4 skinData = texelFetch(skinTexture, splatTexCoord(splatIndex), 0);

    float weights[4];
    weights[0] = float(skinData.x & 0xffu) / 255.0;
    weights[1] = float(skinData.y & 0xffu) / 255.0;
    weights[2] = float(skinData.z & 0xffu) / 255.0;
    weights[3] = float(skinData.w & 0xffu) / 255.0;

    uint boneIndices[4];
    boneIndices[0] = (skinData.x >> 8u) & 0xffu;
    boneIndices[1] = (skinData.y >> 8u) & 0xffu;
    boneIndices[2] = (skinData.z >> 8u) & 0xffu;
    boneIndices[3] = (skinData.w >> 8u) & 0xffu;

    mat3 basis = mat3(0.0);
    vec3 offset = vec3(0.0);

    for (int i = 0; i < 4; i++) {
      if (weights[i] > 0.0) {
        int boneIndex = int(boneIndices[i]);
        if (boneIndex < numBones) {
          vec4 v0 = texelFetch(boneTexture, ivec2(0, boneIndex), 0);
          vec4 v1 = texelFetch(boneTexture, ivec2(1, boneIndex), 0);
          vec4 v2 = texelFetch(boneTexture, ivec2(2, boneIndex), 0);
          basis += weights[i] * mat3(v0.x, v0.y, v0.z, v0.w, v1.x, v1.y, v1.z, v1.w, v2.x);
          offset += weights[i] * vec3(v2.y, v2.z, v2.w);
        }
      }
    }

    center = basis * center + offset;

    mat3 cov = mat3(xxyyzz.x, xyxzyz.x, xyxzyz.y, xyxzyz.x, xxyyzz.y, xyxzyz.z, xyxzyz.y, xyxzyz.z, xxyyzz.z);
    cov = basis * cov * transpose(basis);
    xxyyzz = vec3(cov[0][0], cov[1][1], cov[2][2]);
    xyxzyz = vec3(cov[0][1], cov[0][2], cov[1][2]);
  }
`);function Lx(t,e){return new U({inTypes:{covsplat:Ve,skinning:pa},outTypes:{covsplat:Ve},globals:()=>[fa,Cx],inputs:{covsplat:t,skinning:e},statements:({inputs:n,outputs:r})=>{let{skinning:a}=n,{covsplat:s}=r;return Y(`
        ${s} = ${n.covsplat};
        if (isCovSplatActive(${s}.flags)) {
          applyCovSplatDQSkinning(
            ${a}.numSplats, ${a}.numBones,
            ${a}.skinTexture, ${a}.boneTexture,
            ${s}.index, ${s}.center, ${s}.xxyyzz, ${s}.xyxzyz
          );
        }
      `)}}).outputs.covsplat}function Hx(t,e){return new U({inTypes:{covsplat:Ve,skinning:pa},outTypes:{covsplat:Ve},globals:()=>[fa,Px],inputs:{covsplat:t,skinning:e},statements:({inputs:n,outputs:r})=>{let{skinning:a}=n,{covsplat:s}=r;return Y(`
        ${s} = ${n.covsplat};
        if (isCovSplatActive(${s}.flags)) {
          applyCovSplatLBSkinning(
            ${a}.numSplats, ${a}.numBones,
            ${a}.skinTexture, ${a}.boneTexture,
            ${s}.index, ${s}.center, ${s}.xxyyzz, ${s}.xyxzyz
          );
        }
      `)}}).outputs.covsplat}var J0={box:new Ur(new E(-1,-1,-1),new E(1,1,1)),density:100,fallDirection:new E(-1,-3,1).normalize(),fallVelocity:.02,wanderScale:.04,wanderVariance:2,color1:new yt(1,1,1),color2:new yt(.5,.5,1),minScale:.001,maxScale:.005,anisoScale:new E(1,1,1)},Z0={box:new Ur(new E(-2,-1,-2),new E(2,5,2)),density:10,fallDirection:new E(0,-1,0),fallVelocity:2,wanderScale:.1,wanderVariance:1,color1:new yt(1,1,1),color2:new yt(.25,.25,.5),minScale:.005,maxScale:.01,anisoScale:new E(.1,1,.1)};var us={w:"wrist",t0:"thumb-metacarpal",t1:"thumb-phalanx-proximal",t2:"thumb-phalanx-distal",t3:"thumb-tip",i0:"index-finger-metacarpal",i1:"index-finger-phalanx-proximal",i2:"index-finger-phalanx-intermediate",i3:"index-finger-phalanx-distal",i4:"index-finger-tip",m0:"middle-finger-metacarpal",m1:"middle-finger-phalanx-proximal",m2:"middle-finger-phalanx-intermediate",m3:"middle-finger-phalanx-distal",m4:"middle-finger-tip",r0:"ring-finger-metacarpal",r1:"ring-finger-phalanx-proximal",r2:"ring-finger-phalanx-intermediate",r3:"ring-finger-phalanx-distal",r4:"ring-finger-tip",p0:"pinky-finger-metacarpal",p1:"pinky-finger-phalanx-proximal",p2:"pinky-finger-phalanx-intermediate",p3:"pinky-finger-phalanx-distal",p4:"pinky-finger-tip"},wn=Object.keys(us),Ux=wn.reduce((t,e)=>t+1,0),Bx={w:0,t0:1,t1:2,t2:3,t3:4,i0:5,i1:6,i2:7,i3:8,i4:9,m0:10,m1:11,m2:12,m3:13,m4:14,r0:15,r1:16,r2:17,r3:18,r4:19,p0:20,p1:21,p2:22,p3:23,p4:24},Bi={w:.02,t0:.015,t1:.012,t2:.0105,t3:.0085,i0:.022,i1:.012,i2:.0085,i3:.0075,i4:.0065,m0:.021,m1:.012,m2:.008,m3:.0075,m4:.0065,r0:.019,r1:.011,r2:.0075,r3:.007,r4:.006,p0:.012,p1:.01,p2:.007,p3:.0065,p4:.0055},Vx=[["w","t0","t1","t2","t3"],["w","i0","i1","i2","i3","i4"],["w","m0","m1","m2","m3","m4"],["w","r0","r1","r2","r3","r4"],["w","p0","p1","p2","p3","p4"]],qx=[[8,10,8,6],[8,19,14,8,6],[8,19,14,8,6],[8,19,14,8,6],[8,19,14,8,6]],Nx=["t3","i4","m4","r4","p4"],Ox=["i4","m4","r4","p4"],gn=(function(t){return t.left="left",t.right="right",t})({}),Gx=Object.keys(gn);var Wx=1/5;var jx=(t,e)=>t.leftIsHand?new E:new E(t.left?.axes[2]??0,(t.left?.buttons[0].value??0)-(t.left?.buttons[1].value??0),t.left?.axes[3]??0),Qx=(t,e)=>t.rightIsHand?new E:new E(t.right?.axes[2]??0,0,0),Xx=(t,e)=>t.rightIsHand?!1:t.right?.buttons[0]?.pressed??!1,Kx=(t,e)=>t.rightIsHand?!1:t.right?.buttons[1]?.pressed??!1,Yx=/Quest|OculusBrowser|VisionOS|XRBrowser|Pico|Lynx|MagicLeap/i;function Jx(){let t=navigator.userAgent??"";if(Yx.test(t))return!1;if(/Android/i.test(t)||/Mobile/i.test(t))return!0;let e=navigator.userAgentData;return e&&typeof e.mobile=="boolean"?e.mobile:!1}var ev=class Dd{constructor(e){this.lastControllersUpdate=0,this.hands=[],this.renderer=e.renderer,this.xr=navigator.xr,this.mode="initializing",this.onEnterXr=e.onEnterXr,this.onExitXr=e.onExitXr,this.enableHands=e.enableHands??!1,this.controllers=e.controllers,Promise.resolve().then(()=>{if(!this.xr){this.mode="not_supported";return}if(!e.allowMobileXr&&Jx()){this.mode="not_supported";return}this.enableHands&&(this.hands=[new qi(gn.left),new qi(gn.right)]);let n,r;if(e.element?n=e.element:e.elementId?n=document.getElementById(e.elementId)??void 0:(n=Dd.createButton(),r=e.button==null||typeof e.button=="boolean"?{}:e.button),!n)throw new Error("No element or button provided");n.style.display="none",n.classList.add("hidden"),this.button=r,this.element=n;let a=e.onMouseLeaveOpacity?.toString();return a!==void 0&&(n.addEventListener("mouseleave",()=>{n.style.opacity=a}),n.addEventListener("mouseenter",()=>{n.style.opacity=""})),this.initializeXr(e)}).then(()=>e.onReady?.(this.mode!=="not_supported")).catch(n=>{alert(`Error initializing SparkXr: ${n}`)})}async initializeXr(e){if(!this.xr||!this.element)return;let n=this.element,r={vr:["immersive-vr"],ar:["immersive-ar"],arvr:["immersive-ar","immersive-vr"],vrar:["immersive-vr","immersive-ar"]}[e.mode??"vrar"];if(!r)throw new Error(`Invalid mode: ${e.mode}`);let a=null;for(let c of r)if(await this.xr.isSessionSupported(c)){a=c;break}if(!a){this.mode="not_supported";return}this.mode=a;let s=e.referenceSpaceType??"local";this.renderer.xr.enabled=!0,this.renderer.xr.setReferenceSpaceType(s),e.fixedFoveation!==void 0&&this.renderer.xr.setFoveation(e.fixedFoveation);let i=e.frameBufferScaleFactor??.5;this.renderer.xr.setFramebufferScaleFactor(i);let o=e.sessionInit?.optionalFeatures??[];e.enableHands&&o.push("hand-tracking");let l=e.sessionInit?.requiredFeatures??[];l.push(s),this.sessionInit={...e.sessionInit,optionalFeatures:o,requiredFeatures:l},n.addEventListener("click",()=>{this.toggleXr()}),this.updateElement()}async toggleXr(){if(!(!this.xr||!this.sessionInit))if(this.session)this.session.end();else try{let e=this.mode,n=await this.xr.requestSession(e,this.sessionInit);this.session=n;let r=()=>{n?.removeEventListener("end",r),n?.removeEventListener("visibilitychange",s),this.session=void 0,this.updateElement(),this.onExitXr?.()},a=n.visibilityState,s=()=>{n?.visibilityState==="visible-blurred"&&a==="visible"&&n?.end(),a=n?.visibilityState};return this.session?.addEventListener("end",r),this.session?.addEventListener("visibilitychange",s),await this.renderer.xr.setSession(this.session),this.onEnterXr?.()}catch(e){console.error("Error requesting XR session",e);return}}updateElement(){let e=this.mode,n=this.element;if(n){n.style.display="",n.classList.remove("hidden");let r=typeof this.button=="boolean"?{}:this.button;if(r){if(this.session){let a=(e==="immersive-vr"?r.exitVrHtml:r.exitArHtml)??r.exitXrHtml,s=(e==="immersive-vr"?r.exitVrText:r.exitArText)??r.exitXrText;a?n.innerHTML=a:s?n.textContent=s:n.textContent=e==="immersive-vr"?"EXIT VR":"EXIT AR"}else{let a=(e==="immersive-vr"?r.enterVrHtml:r.enterArHtml)??r.enterXrHtml,s=(e==="immersive-vr"?r.enterVrText:r.enterArText)??r.enterXrText;a?n.innerHTML=a:s?n.textContent=s:n.textContent=e==="immersive-vr"?"ENTER VR":"ENTER AR"}n.style.display=""}}}static createButton(){let e=document.createElement("button");return Object.assign(e.style,{position:"absolute",bottom:"20px",left:"50%",transform:"translateX(-50%)",padding:"40px 40px",border:"2px solid #fff",borderRadius:"16px",background:"rgba(0,0,0,0.1)",color:"#fff",font:"bold 28px sans-serif",textAlign:"center",userSelect:"none",zIndex:"999"}),document.body.appendChild(e),e}xrSupported(){return!!this.xr}static{this.JointEnum=us}static{this.JOINT_IDS=wn}static{this.NUM_JOINTS=Ux}static{this.JOINT_INDEX=Bx}static{this.JOINT_RADIUS=Bi}static{this.JOINT_SEGMENTS=Vx}static{this.JOINT_SEGMENT_STEPS=qx}static{this.JOINT_TIPS=Nx}static{this.FINGER_TIPS=Ox}static{this.Hand=gn}static{this.HANDS=Gx}left(){return this.hands[0]}right(){return this.hands[1]}updateControllers(e){let n=e.parent,r=performance.now(),a=(r-(this.lastControllersUpdate||r))/1e3;this.lastControllersUpdate=r;let s={};for(let c of this.renderer.xr.getSession()?.inputSources??[]){let u=c.gamepad;u&&(c.handedness==="left"||c.handedness==="right")&&(s[c.handedness]=u,c.handedness==="left"?s.leftIsHand=!!c.hand:c.handedness==="right"&&(s.rightIsHand=!!c.hand))}let i=(this.controllers?.getRotate??Qx)(s,this);if(i.multiply(new E(this.controllers?.rotateSpeed??4,this.controllers?.rotateSpeed??4,this.controllers?.rollSpeed??2)),i.manhattanLength()>0){i.multiplyScalar(a);let c=new Ma(-i.y,-i.x,i.z,"YXZ"),u=new Te().setFromEuler(c),d=e.getWorldPosition(new E);n.parent?.worldToLocal(d),n.position.sub(d),n.position.applyQuaternion(u),n.position.add(d),n.quaternion.premultiply(u)}let o=(this.controllers?.getMove??jx)(s,this),l=this.controllers?.moveSpeed??1;(this.controllers?.getFast??Xx)(s,this)&&(l*=5),(this.controllers?.getSlow??Kx)(s,this)&&(l*=Wx),this.controllers?.moveHeading?o.applyQuaternion(e.quaternion):this.controllers?.moveDirection&&(Gr.setFromQuaternion(e.quaternion,"YXZ"),Gr.x=0,Gr.z=0,Vi.setFromEuler(Gr),o.applyQuaternion(Vi)),o.applyQuaternion(n.quaternion),o.multiplyScalar(a*l),n.position.add(o)}updateHands({xrFrame:e}){let n=this.renderer.xr.getSession();if(!n)return;let r=this.renderer.xr.getReferenceSpace();if(r&&e.getJointPose){for(let a of this.hands)a&&(a.lastJoints=a.joints,a.joints=void 0);for(let a of n.inputSources){if(!a.hand)continue;let s=a.handedness,i=this.hands[s===gn.left?0:1];if(i)for(let o of wn){let l=a.hand.get(us[o]);if(l){let c=e.getJointPose(l,r);if(c){let{position:u,orientation:d}=c.transform;i.joints||(i.joints={}),i.joints[o]={position:new E(u.x,u.y,u.z),quaternion:new Te(d.x,d.y,d.z,d.w),radius:Bi[o]}}}}}}}makeJointSplats(e){let n=new Zx(e);return n.onFrame=()=>{let r=this.hands[e===gn.left?0:1]?.joints;n.updateJoints(r)},n}snapshotHands(e){return{time:e,hands:[this.hands[0]?.snapshotJoints(),this.hands[1]?.snapshotJoints()]}}},ja=t=>Math.round(t*1e4)/1e4,Gr=new Ma(0,0,0,"YXZ"),Vi=new Te,tv=new Te;var qi=class $d{constructor(e){this.hand=e}static newFromSnapshot(e,n){let r=new $d(e);r.joints={};for(let a of wn){let s=n[a];s&&(r.joints[a]={position:new E(s.pos[0],s.pos[1],s.pos[2]),quaternion:new Te(s.quat[0],s.quat[1],s.quat[2],s.quat[3]),radius:s.radius})}return r}valid(){return!!this.joints}snapshotJoints(){if(!this.joints)return;let e={};for(let n of wn){let r=this.joints[n];r&&(e[n]={pos:r.position.toArray().map(ja),quat:r.quaternion.toArray().map(ja),radius:ja(r.radius)})}return e}toFlatArray(){if(!this.joints)return;let e=new Float32Array(176);e[0]=this.hand===gn.left?0:1;let n=1;for(let r of wn){let a=this.joints[r];a&&(e[n]=a.position.x,e[n+1]=a.position.y,e[n+2]=a.position.z,e[n+3]=a.quaternion.x,e[n+4]=a.quaternion.y,e[n+5]=a.quaternion.z,e[n+6]=a.quaternion.w),n+=7}return e}};var Zx=class extends at{constructor(t){super({}),this.scratchCenter=new E,this.scratchQuat=new Te(0,0,0,1),this.scratchScales=new E().setScalar(.01),this.scratchColor=new yt(1,1,1),this.hand=t}updateJoints(t){if(this.visible=!1,!t||!this.packedSplats)return;this.visible=!0;let e=0;for(let n of wn){let r=t[n];r&&(this.scratchCenter.copy(r.position),this.scratchQuat.copy(r.quaternion),this.scratchScales.set(r.radius,.75*r.radius,1.5*r.radius),this.packedSplats.setSplat(e,this.scratchCenter,this.scratchScales,this.scratchQuat,.75,this.scratchColor),e+=1)}this.packedSplats.numSplats=e,this.packedSplats.needsUpdate=!0,this.numSplats=e,this.updateVersion()}};var nv={KeyW:new E(0,0,-1),KeyS:new E(0,0,1),KeyA:new E(-1,0,0),KeyD:new E(1,0,0),KeyE:new E(0,1,0),KeyQ:new E(0,-1,0)},rv={ArrowUp:new E(0,0,-1),ArrowDown:new E(0,0,1),ArrowLeft:new E(-1,0,0),ArrowRight:new E(1,0,0),PageUp:new E(0,1,0),PageDown:new E(0,-1,0)};new E(0,0,1),new E(0,0,-1);var av={Home:new E(0,-1,0),End:new E(0,1,0),Insert:new E(-1,0,0),Delete:new E(1,0,0)},sv=new E(0,1,0);var Ds=t=>Math.ceil(t/2048)*2048;var Qt={EBML:440786851,Segment:408125543,Info:357149030,TimestampScale:2807729,Duration:17545,Tracks:374648427,TrackEntry:174,TrackNumber:215,TrackType:131,CodecID:134,CodecPrivate:25506,DefaultDuration:2352003,Video:224,PixelWidth:176,PixelHeight:186,Attachments:423732329,AttachedFile:24999,FileName:18030,FileMimeType:18016,FileData:18012,Cues:475249515,Tags:307544935,Cluster:524531317,Timestamp:231,SimpleBlock:163,BlockGroup:160,Block:161,ReferenceBlock:251},wT=new Set([Qt.Segment,Qt.Info,Qt.Tracks,Qt.TrackEntry,Qt.Video,Qt.Attachments,Qt.AttachedFile,Qt.Cluster,Qt.BlockGroup]);var N={EBML:440786851,Segment:408125543,Info:357149030,TimestampScale:2807729,Duration:17545,Tracks:374648427,TrackEntry:174,TrackNumber:215,TrackType:131,CodecID:134,CodecPrivate:25506,DefaultDuration:2352003,Video:224,PixelWidth:176,PixelHeight:186,Attachments:423732329,AttachedFile:24999,FileName:18030,FileMimeType:18016,FileData:18012,Cues:475249515,Tags:307544935,Cluster:524531317,Timestamp:231,SimpleBlock:163,BlockGroup:160,Block:161,ReferenceBlock:251},e0=new Set([N.Segment,N.Cluster]),t0=new Set([N.Info,N.Tracks,N.Attachments,N.Timestamp,N.SimpleBlock,N.BlockGroup]);function Id(t,e){let n=t[e],r=1;for(;r<=4&&!(n&128>>r-1);)r++;if(r>4)throw new Error("MKV: bad element id");if(e+r>t.length)return null;let a=0;for(let s=0;s<r;s++)a=a*256+t[e+s];return{v:a,len:r}}function $s(t,e){if(e>=t.length)return null;let n=t[e],r=1;for(;r<=8&&!(n&128>>r-1);)r++;if(r>8)throw new Error("MKV: bad element size");if(e+r>t.length)return null;let a=n&255>>r,s=a===255>>r;for(let i=1;i<r;i++)a=a*256+t[e+i],t[e+i]!==255&&(s=!1);return{v:s?-1:a,len:r}}var Mn=(t,e,n)=>{let r=0;for(let a=0;a<n;a++)r=r*256+t[e+a];return r},Is=(t,e,n)=>new TextDecoder().decode(t.subarray(e,e+n)).replace(/\0+$/,""),ma=class{constructor(e){this.onHeader=e&&e.onHeader||function(){},this.onBlock=e&&e.onBlock||function(){},this.buf=new Uint8Array(0),this.head={timestampScale:1e6,duration:0,tracks:[],attachments:{}},this.headerSent=!1,this.clusterTime=0,this.blocks=0,this.files=0,this.ended=!1,this.stack=[],this.consumed=0}push(e){let n=e instanceof Uint8Array?e:new Uint8Array(e);if(!n.length)return;let r=new Uint8Array(this.buf.length+n.length);r.set(this.buf,0),r.set(n,this.buf.length),this.buf=r,this._run()}end(){this.ended=!0,this._run(),this.headerSent||this._sendHeader()}_take(e){this.buf=this.buf.subarray(e),this.consumed+=e;for(let n of this.stack)n.left>=0&&(n.left-=e)}_sendHeader(){this.headerSent=!0,this.onHeader(this.head)}_run(){for(;;){if(this._skipFirst()){if(this.stack.length&&this.stack[this.stack.length-1].skip)return;continue}for(;this.stack.length&&this.stack[this.stack.length-1].left===0;)this.stack.pop();let e=this.buf;if(!e.length)return;let n=Id(e,0);if(!n)return;let r=$s(e,n.len);if(!r)return;let a=n.len+r.len,s=this.stack.length?this.stack[this.stack.length-1]:null;if(s&&s.id===N.Cluster&&s.left<0&&(n.v===N.Cluster||n.v===N.Cues||n.v===N.Tags)){this.stack.pop();continue}if(!s&&n.v!==N.EBML&&n.v!==N.Segment)throw new Error("MKV: unexpected top-level element 0x"+n.v.toString(16));if(e0.has(n.v)){n.v===N.Cluster&&(this.headerSent||this._sendHeader(),this.clusterTime=0),this._take(a),this.stack.push({id:n.v,left:r.v});continue}if(r.v<0)throw new Error("MKV: an element of unknown size that is not a segment or a cluster");if(e.length<a+r.v){if(t0.has(n.v)||n.v===N.EBML||this.ended)return;let l=e.length-a;this._take(e.length),this.stack.push({id:-1,left:r.v-l,skip:!0});return}let i=a,o=a+r.v;this._element(n.v,e,i,o),this._take(o)}}_skipFirst(){let e=this.stack.length?this.stack[this.stack.length-1]:null;if(!e||!e.skip)return!1;let n=Math.min(e.left,this.buf.length);return this._take(n),e.left===0&&this.stack.pop(),!0}_element(e,n,r,a){switch(e){case N.Info:this._walk(n,r,a,(s,i,o)=>{s===N.TimestampScale?this.head.timestampScale=Mn(n,i,o-i):s===N.Duration&&(this.head.duration=new DataView(n.buffer,n.byteOffset+i,o-i)[o-i===4?"getFloat32":"getFloat64"](0))});break;case N.Tracks:this._walk(n,r,a,(s,i,o)=>{if(s!==N.TrackEntry)return;let l={number:0,type:0,codec:"",codecPrivate:null,width:0,height:0,defaultDuration:0,ord:this.head.tracks.length},c=(u,d,h)=>{u===N.TrackNumber?l.number=Mn(n,d,h-d):u===N.TrackType?l.type=Mn(n,d,h-d):u===N.CodecID?l.codec=Is(n,d,h-d):u===N.CodecPrivate?l.codecPrivate=n.slice(d,h):u===N.DefaultDuration?l.defaultDuration=Mn(n,d,h-d):u===N.PixelWidth?l.width=Mn(n,d,h-d):u===N.PixelHeight?l.height=Mn(n,d,h-d):u===N.Video&&this._walk(n,d,h,c)};this._walk(n,i,o,c),this.head.tracks.push(l)});break;case N.Attachments:this._walk(n,r,a,(s,i,o)=>{if(s!==N.AttachedFile)return;let l={name:"",mime:"",data:null};this._walk(n,i,o,(c,u,d)=>{c===N.FileName?l.name=Is(n,u,d-u):c===N.FileMimeType?l.mime=Is(n,u,d-u):c===N.FileData&&(l.data=n.slice(u,d))}),l.data&&(l.name&&(this.head.attachments[l.name]={mime:l.mime,data:l.data,ord:this.files}),this.files++)});break;case N.Timestamp:this.clusterTime=Mn(n,r,a-r);break;case N.SimpleBlock:this._block(n,r,a,!1,!0);break;case N.BlockGroup:{let s=null,i=!1;this._walk(n,r,a,(o,l,c)=>{o===N.Block?s=[l,c]:o===N.ReferenceBlock&&(i=!0)}),s&&this._block(n,s[0],s[1],!i,!1);break}default:break}}_walk(e,n,r,a){for(;n<r;){let s=Id(e,n),i=$s(e,n+s.len),o=n+s.len+i.len;a(s.v,o,o+i.v),n=o+i.v}}_block(e,n,r,a,s){let i=$s(e,n),o=new DataView(e.buffer,e.byteOffset+n+i.len,2).getInt16(0),l=e[n+i.len+2];if((l&6)!==0)throw new Error("MKV: laced blocks are not supported");let c=this.head.timestampScale/1e6;this.onBlock({track:i.v,time:(this.clusterTime+o)*c,key:s?!!(l&128):a,data:e.slice(n+i.len+3,r),ord:this.blocks++})}};var n0="gsv4d-protected",Fd="gsv4d-key";var zd="aes-256-ctr",Cd=".gsvkey",r0="gsv4d.json";var Pd=t=>{let e=new Uint8Array(t.length/2);for(let n=0;n<e.length;n++)e[n]=parseInt(t.substr(2*n,2),16);return e},a0=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Fs=(t,e)=>typeof t=="string"&&t.length===e&&/^[0-9a-f]+$/i.test(t);function Ld(t){let e=t.indexOf(0);if(e<0)return null;try{let n=JSON.parse(new TextDecoder().decode(t.subarray(0,e)));return n&&n.format===n0?n:null}catch{return null}}function Hd(t){let e=t;if(typeof t=="string")try{e=JSON.parse(t)}catch{throw new Error("This is not a key file (it is not JSON).")}if(!e||e.format!==Fd||e.version!==1)throw new Error("This is not a key file of this viewer's format ("+Fd+" version 1).");if(!Fs(e.key,64)||!Fs(e.key_id,16))throw new Error("The key file holds a key of 64 hexadecimal digits and a key_id of 16.");return{key_id:e.key_id.toLowerCase(),raw:Pd(e.key)}}var s0=new Map;function Ud(t){return s0.get(String(t).toLowerCase())||null}function i0(t,e){let n=new Uint8Array(16);return n.set(t,0),new DataView(n.buffer).setUint32(8,e>>>0),n}async function Tr(t,e,n,r){return new Uint8Array(await crypto.subtle.decrypt({name:"AES-CTR",counter:i0(e,n),length:32},t,r))}var o0=t=>crypto.subtle.importKey("raw",t,{name:"AES-CTR"},!1,["decrypt"]);async function l0(t){let e=new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(e).arrayBuffer())}async function Bd(t,e){let n=t&&t.protected||{};if(t.version!==1||n.scheme!==zd)throw new Error("This video is protected in a way this viewer does not read (version "+t.version+", "+n.scheme+"); it reads version 1, "+zd+".");if(!Fs(n.stream_id,16))throw new Error("The protected video's header is damaged.");let r=Pd(n.stream_id),a=await o0(e.raw),s=a0(await Tr(a,r,4294967295,new Uint8Array(8)));if(String(n.key_id).toLowerCase()!==e.key_id||n.check!==s)throw new Error("This is not the key of this video (the video names key "+n.key_id+", the key file is "+e.key_id+").");return{async header(i,o){for(let l of i)l.type===1&&l.codecPrivate&&(l.codecPrivate=await Tr(a,r,4294967040+l.ord,l.codecPrivate));for(let l of Object.keys(o)){let c=o[l];if(l===r0){let u=await Tr(a,r,4294967294,c.data.subarray(c.data.indexOf(0)+1)),d=await l0(u.subarray(0,n.description.length));if(d.length!==c.data.length)throw new Error("The protected video's description is damaged.");c.data=d}else c.data=await Tr(a,r,4294966784+c.ord,c.data)}},block:i=>Tr(a,r,i.ord,i.data)}}var c0={V_VP9:"vp09.01.51.08.03.01.01.00.01",V_AV1:"av01.1.12M.08.0.000.01.01.00.1"};function u0(t){let e=t,n=e[1]>>6,r=e[1]>>5&1,a=e[1]&31,s=(e[2]<<24|e[3]<<16|e[4]<<8|e[5])>>>0,i=0;for(let l=0;l<32;l++)i=(i<<1|s&1)>>>0,s>>>=1;let o=Array.from(e.subarray(6,12));for(;o.length&&o[o.length-1]===0;)o.pop();return"hvc1."+(n?"ABC"[n-1]:"")+a+"."+i.toString(16).toUpperCase()+"."+(r?"H":"L")+e[12]+o.map(l=>"."+l.toString(16).toUpperCase().padStart(2,"0")).join("")}function d0(t,e){let n=t.protected&&t.protected.key_id,r=e&&e.key?Hd(e.key):Ud(n);if(!r)throw new Error("This video is protected. Open its key file ("+Cd+", key "+n+") first, or drop it together with the video.");return r}function h0(t,e,n){let r=e["gsv4d.json"];if(!r||!r.data)throw new Error("This MKV has no gsv4d.json attachment, so it is not a packed 3DGS / 4DGS video.");let a;try{a=JSON.parse(new TextDecoder().decode(r.data))}catch{throw new Error("The gsv4d.json in this MKV is not valid JSON.")}if(a.format!=="gsv4d"||![1,2,3,4,5,6,7,8,9].includes(a.version))throw new Error("Unknown packed-video format "+a.format+" "+a.version+".");let s=t.filter(h=>h.type===1);if(!s.length)throw new Error("This MKV has no video track.");let i=a.layout==="luma"||a.layout==="luma-split",o=a.tracks?a.tracks.length:1;if(s.length<o)throw new Error("This MKV has "+s.length+" video track(s), gsv4d.json needs "+o+".");let l=(h,p,f)=>i&&h.codec==="V_MPEGH/ISO/HEVC"&&h.codecPrivate?{codec:u0(h.codecPrivate),description:h.codecPrivate}:i&&h.codec==="V_VP9"?{codec:"vp09.00."+(p*f>8912896?"60":"51")+".08.01.01.01.01.01"}:i&&h.codec==="V_AV1"?{codec:"av01.0.16M.08.0.110.01.01.01.1"}:i?{}:{codec:c0[h.codec]},c=[];for(let h=0;h<o;h++){let p=s[h],f=a.tracks?a.tracks[h]:a,y=l(p,f.width,f.height);if(!y.codec)throw new Error("Video track "+h+" is "+p.codec+". The viewer plays VP9 or AV1 lossless 4:4:4: the browser decodes H.264 and HEVC 4:4:4 through a colour conversion that changes the data.");c.push({track:p.number,blocks:[],codec:y.codec,description:y.description,width:f.width,height:f.height,tiles:f.tiles||a.tiles,role:f.role||"all"})}let u=a.groups[0];if(!u.logXyz)throw new Error("Positions without the log transform are not supported yet.");let d={info:a,blocks:c[0].blocks,codec:c[0].codec,description:c[0].description,width:c[0].width,height:c[0].height,streams:c,cameras:e["cameras.json"]?e["cameras.json"].data:null,tours:e["tour.json"]?e["tour.json"].data:null,arrived:0,complete:!1,bytes:{got:0,total:0},error:null,_listeners:new Set,listen(h){return this._listeners.add(h),()=>this._listeners.delete(h)},_tell(){for(let h of this._listeners)try{h(this)}catch(p){console.error("gsv source listener:",p)}}};return{format:"mkv",name:n,kind:"3dgs",count:u.splats,shDegree:u.shDegree,fileCount:u.splats,thinnedFrom:0,splat:null,stats:null,raw:null,robust:null,core:null,video:d}}function Vd(t,e,n,r){if(r&&!t.blocks.length||t.blocks.length&&!t.blocks[0].key)throw new Error("Video track "+e+" does not start with a keyframe.");if(r&&t.blocks.length!==n)throw new Error("Video track "+e+" has "+t.blocks.length+" frames, gsv4d.json says "+n+".")}function qd(t,e,n,r){let a=n&&n.status||function(){};a("Reading the start of the video");let s=null,i=null,o=Promise.resolve(),l=null,c,u,d=new Promise((y,x)=>{c=y,u=x}),h=new Map,p=y=>{if(!s){l=l||y,u(y);return}s.video.error||(s.video.error=y,s.video._tell())},f=new ma({onHeader:y=>{o=o.then(async()=>{let x=y.attachments["gsv4d.json"];if(!x||!x.data)throw new Error("This MKV has no gsv4d.json attachment before its first frame, so it is not a packed 3DGS / 4DGS video.");let g=Ld(x.data);if(g){let v=d0(g,n);a("Opening the protected video with its key"),i=await Bd(g,v),await i.header(y.tracks,y.attachments)}s=h0(y.tracks,y.attachments,e),s.video.bytes.total=r||0,s.video.streams.forEach((v,w)=>h.set(v.track,{st:v,i:w})),c(s)}).catch(p)},onBlock:y=>{o=o.then(async()=>{if(!s||s.video.error)return;let x=h.get(y.track);if(!x)return;i&&(y.data=await i.block(y)),x.st.blocks.push(y),Vd(x.st,x.i,s.video.info.frames,!1);let g=Math.min(...s.video.streams.map(v=>v.blocks.length));g!==s.video.arrived&&(s.video.arrived=g,s.video._tell())}).catch(p)}});return(async()=>{let y=t.getReader(),x=0;try{for(;;){let{done:g,value:v}=await y.read();if(g)break;x+=v.length,f.push(v),s?s.video.bytes.got=x:r&&a("Reading the start of the video ("+Math.round(100*x/r)+" %)")}if(f.end(),await o,!s)throw l||new Error("This MKV ended before its description and tracks: it is not a packed 3DGS / 4DGS video.");s.video.bytes.got=x,s.video.streams.forEach((g,v)=>Vd(g,v,s.video.info.frames,!0)),s.video.complete=!0,s.video._tell()}catch(g){await o.catch(()=>{}),p(g);try{y.cancel()}catch{}}})(),d}async function Nd(t){let e=globalThis.__earlyStream;if(!e||e.url!==new URL(t,globalThis.location.href).href)return null;globalThis.__earlyStream=null;let n=await e.resp,r=+((/\/(\d+)$/.exec(n.headers.get("content-range")||"")||[])[1]||0);if(n.status!==206||!r)return n;let a=n.body.getReader(),s=null;return{ok:!0,status:200,body:new ReadableStream({async pull(o){if(!s){let c=await a.read();if(!c.done){o.enqueue(c.value);return}if(r<=e.head){o.close();return}await e.gate;let u=await fetch(e.url,{headers:{Range:`bytes=${e.head}-`}});if(!u.ok||!u.body)throw new Error(`the stream ${e.url} could not be read (${u.status})`);s=u.body.getReader()}let l=await s.read();l.done?o.close():o.enqueue(l.value)},cancel(o){a.cancel(o),s&&s.cancel(o)}}),headers:{get:o=>o.toLowerCase()==="content-length"?String(r):null}}}var Bt=64;async function zs(t){let e=Uint8Array.from(atob(t),r=>r.charCodeAt(0)),n=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(n).arrayBuffer())}async function Od(t,e){let n=t.nodes,r=n.count,a=n.controls;if(n.form!==2)throw new Error(`the stream's nodes are in form ${n.form}: this player reads form 2`);let s=async b=>{let $=await zs(n[b]);return new Float32Array($.buffer,$.byteOffset,$.byteLength/4)},i=async b=>{let $=await zs(n[b]);return new Uint16Array($.buffer,$.byteOffset,$.byteLength/2)},o=await s("centres"),l=await s("w_rest"),c=await i("ctrl"),u=await i("skin_index"),d=await zs(n.skin_weight),h=e*e;if(c.length!==6*r*a||o.length!==(r+1)*3||l.length!==a||u.length!==3*h||d.length!==3*h)throw new Error(`the stream's nodes do not fit its grid (${r} nodes, ${a} controls, ${u.length/3} skinned slots for ${h})`);let p=new Float32Array(r*a*6);for(let b=0;b<6;b++){let $=n.ctrl_lo[b],R=n.ctrl_hi[b]-n.ctrl_lo[b];for(let P=0;P<r*a;P++)p[P*6+b]=$+c[b*r*a+P]/65535*R}let f=new Uint16Array(h*4),y=new Uint8Array(h*4);for(let b=0;b<h;b++){let $=d[b],R=d[h+b],P=d[2*h+b];f[4*b]=u[b],f[4*b+1]=u[h+b],f[4*b+2]=u[2*h+b],f[4*b+3]=r,y[4*b]=$,y[4*b+1]=R,y[4*b+2]=P,y[4*b+3]=255-$-R-P}let x=(b,$,R,P,W,ue)=>{let Q=new Ne(b,$,R,P,W);return Object.assign(Q,{minFilter:Ee,magFilter:Ee,generateMipmaps:!1,flipY:!1,needsUpdate:!0}),ue&&(Q.internalFormat=ue),Q},g=x(f,e,e,ee,Cr,"RGBA16UI"),v=x(y,e,e,De,Je,null),w=Math.ceil((r+1)/Bt),T=new Float32Array(Bt*2*w*4),S=x(T,Bt*2,w,De,mt,"RGBA32F"),D=new Float64Array(r*6);for(let b=0;b<r;b++)for(let $=0;$<a;$++)for(let R=0;R<6;R++)D[b*6+R]+=l[$]*p[(b*a+$)*6+R];let I=(b,$,R)=>{let P=(Math.floor(b/Bt)*Bt*2+2*(b%Bt))*4;T[P]=$[0],T[P+1]=$[1],T[P+2]=$[2],T[P+3]=$[3],T[P+4]=R[0],T[P+5]=R[1],T[P+6]=R[2],T[P+7]=0};I(r,[1,0,0,0],[0,0,0]);let H=null;return{count:r,skinIndex:g,skinWeight:v,table:S,onNodes:b=>y[4*b+3]<255,at(b,$){let R=`${b}:${$.join(",")}`;if(R!==H){H=R;for(let P=0;P<r;P++){let W=[0,0,0,0,0,0];for(let ke=0;ke<4;ke++){let He=b+ke;if(He>=a)break;for(let Xe=0;Xe<6;Xe++)W[Xe]+=$[ke]*p[(P*a+He)*6+Xe]}for(let ke=0;ke<6;ke++)W[ke]-=D[P*6+ke];let ue=Math.hypot(W[0],W[1],W[2]),Q=ue<1e-8?.5:Math.sin(ue/2)/ue,ae=[Math.cos(ue/2),W[0]*Q,W[1]*Q,W[2]*Q],we=o[3*P],X=o[3*P+1],pe=o[3*P+2],[J,L,Ae,xe]=ae,We=2*(Ae*pe-xe*X),qe=2*(xe*we-L*pe),je=2*(L*X-Ae*we),Vt=we+J*We+(Ae*je-xe*qe),Se=X+J*qe+(xe*We-L*je),Re=pe+J*je+(L*qe-Ae*We);I(P,ae,[we+W[3]-Vt,X+W[4]-Se,pe+W[5]-Re])}S.needsUpdate=!0}}}}function Gd(t,e,n){return`
  {
    uvec4 si = texelFetch(${t}, c, 0);
    vec4 sw = texelFetch(${e}, c, 0);
    vec3 x = vec3(0.0);
    vec4 qn = vec4(0.0);
    // the rotations on the hemisphere of the strongest node (nodes.apply): the blend never vanishes
    int jd = 0;
    for (int j = 1; j < 4; ++j) if (sw[j] > sw[jd]) jd = j;
    uint kd = si[jd];
    vec4 nqd = texelFetch(${n}, ivec2(2 * int(kd % ${Bt}u), int(kd / ${Bt}u)), 0);
    for (int j = 0; j < 4; ++j) {
      uint nk = si[j];
      ivec2 tq = ivec2(2 * int(nk % ${Bt}u), int(nk / ${Bt}u));
      vec4 nq = texelFetch(${n}, tq, 0);
      vec3 nd = texelFetch(${n}, tq + ivec2(1, 0), 0).xyz;
      vec3 u = nq.yzw, t = 2.0 * cross(u, p.xyz);
      x += sw[j] * (p.xyz + nq.x * t + cross(u, t) + nd);
      qn += sw[j] * (dot(nq, nqd) < 0.0 ? -nq : nq);
    }
    p.xyz = x;
    qn = normalize(qn);
    q = vec4(qn.x * q.x - dot(qn.yzw, q.yzw), qn.x * q.yzw + q.x * qn.yzw + cross(qn.yzw, q.yzw));
  }`}var Cs=["means_bytes_1","means_bytes_0","f_dc","scales","f_rest_centroids","quaternions","opacities","active_mask","f_rest_labels"],Wd={linear4:0,smallest3:1,disc:2};function jd(t){let e=t.rotation||"linear4";if(!(e in Wd))throw new Error(`rotation ${JSON.stringify(e)}: one of linear4, smallest3, disc`);let n=0;for(let d of t.planes){if(d==="means_step")continue;let h=Cs.indexOf(d);if(h<0)throw new Error(`a plane ${JSON.stringify(d)} the stream's format does not have`);n|=1<<h}let r=t.ranges,a=d=>Array.isArray(d)?d:[d],s=[...r.xyzMin,...r.xyzMax,...r.fdcMin,...r.fdcMax,...a(r.opacityMin),...a(r.opacityMax),...r.scalesMin,...r.scalesMax,...r.quatMin,...r.quatMax,...t.codebook.atlasMin,...t.codebook.atlasMax];if(s.length!==34)throw new Error(`the ranges hold ${s.length} values, 34 wanted`);let i=t.sizes&&t.sizes.scale_log2&&t.sizes.spin_shift?t.sizes:null,o=i?i.spin_shift.length:0,l=new ArrayBuffer(4*(43+(o?4*o:0))),c=new DataView(l);return[1,t.sidelen,t.codebook.side,t.quatLevels??256,t.otherLevels??256,t.logXyz===!1?0:1,Wd[e],n,o].forEach((d,h)=>c.setUint32(4*h,d,!0)),s.forEach((d,h)=>c.setFloat32(4*(9+h),d,!0)),o&&[...i.scale_log2.flat(),...i.spin_shift].forEach((h,p)=>c.setInt32(4*(43+p),h,!0)),l}function Qd(t){let e=t.filter(r=>Cs.includes(r.plane)),n=new Uint32Array(1+6*e.length);return n[0]=e.length,e.forEach((r,a)=>n.set([Cs.indexOf(r.plane),r.src,r.x,r.y,r.w,r.h],1+6*a)),n.buffer}var p0=new URL("./media_decode.wasm",import.meta.url),ya=null;function f0(t=p0){return ya||=(async()=>{let e=await fetch(t);if(!e.ok)throw new Error(`media_decode.wasm: ${e.status}`);return(e.headers.get("content-type")||"").startsWith("application/wasm")?WebAssembly.compileStreaming(e):WebAssembly.compile(await e.arrayBuffer())})(),ya.catch(()=>{ya=null}),ya}async function Ps(t){let e=t.visibleRect.width,n=t.visibleRect.height,r=new Uint8Array(t.allocationSize()),a=await t.copyTo(r),s=/^(RGBA|RGBX|BGRA|BGRX)$/.test(t.format);if(!s&&!/^(I420|I420A|I422|I444|NV12)$/.test(t.format))throw new Error(`a frame of format ${t.format} is not read`);let{offset:i,stride:o}=a[0],l=s?4:1,c=s&&t.format.startsWith("BGR")?2:0,u=new Uint8Array(e*n);for(let d=0;d<n;d++){let h=i+d*o;if(l===1)u.set(r.subarray(h,h+e),d*e);else for(let p=0;p<e;p++)u[d*e+p]=r[h+p*l+c]}return{luma:u,width:e,height:n,format:t.format}}async function Ls(t,e,n,r,a){let[s,i]=await Promise.all([f0(),Ps(t)]),o=new Uint8Array(jd(e)),l=new Uint8Array(Qd(n)),c=e.sidelen*e.sidelen,u=64*Math.max(1,r),d=Math.max(1,Math.ceil(a/64));return{message:{n:c,coeffs:r,cw:u,key:{module:s,params:o,tiles:l,luma:i.luma,width:i.width,coeffs:r,entries:a,centroidTexels:u*d}},transfer:[o.buffer,l.buffer,i.luma.buffer]}}function Xd(t,e){let n={splats:t.pos.length/4},r=(i,o)=>{if(i.length!==o.length)return 1/0;let l=0;for(let c=0;c<i.length;c++)l=Math.max(l,Math.abs(i[c]-o[c]));return l};for(let i of["pos","quat","scale","colour","shN"])n[i]=r(t[i],e[i]);let a=(i,o)=>{let l=0;for(let c=0;c<i.length;c++)i[c]!==o[c]&&l++;return l};n.extWords=a(t.extA,e.extA)+a(t.extB,e.extB);let s=0;for(let i=0;i<t.pos.length;i+=4)s=Math.max(s,Math.abs(t.pos[i]),Math.abs(t.pos[i+1]),Math.abs(t.pos[i+2]));return n.reach=s,n}async function Kd({wanted:t,why:e=null,viaWasm:n,viaGpu:r}){if(!t)return{result:await r(),decoder:{key:"gpu",reason:e}};try{return{result:await n(),decoder:{key:"wasm",reason:null}}}catch(a){let s=String(a&&a.message||a);return console.warn("decode=wasm failed, reading the key state from the GPU:",s),{result:await r(),decoder:{key:"gpu",reason:s}}}}function Yd(t,e,n=globalThis.window){if(!n)return;let r=n.cubePlayer||={};r.decoder={...e,gop:t},(r.decoders||={})[t]=r.decoder}var m0=`in vec3 position;
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,y0=`precision highp float;
uniform sampler2D uTex;
out vec4 o;
void main() { o = vec4(texelFetch(uTex, ivec2(gl_FragCoord.xy), 0).r, 0.0, 0.0, 1.0); }`;function Jd(t,e,n){let r=2166136261;for(let a=0;a<n;a++)r=Math.imul(r^t[e*a],16777619)>>>0;return r}function Zd(t){let e={frames:0,texels:0,mismatched:0,worst:0,formats:[],errors:[],pending:0,bad:[]};globalThis.window&&(window.cubeLumaCheck=e);let n=0,r=new Map,a={uTex:{value:null}},s=new St({glslVersion:Nt,vertexShader:m0,fragmentShader:y0,uniforms:a,depthTest:!1,depthWrite:!1}),i=new Tt(new Cn(2,2),s);i.frustumCulled=!1;let o=new cn,l=new Pt(-1,1,1,-1,0,1);o.add(i);let c=null;return{stats:e,add(u,d){let h=d.visibleRect.width,p=d.visibleRect.height;(!c||c.width!==h||c.height!==p)&&(c&&c.dispose(),c=new st(h,p,{depthBuffer:!1,minFilter:Ee,magFilter:Ee,type:Je})),a.uTex.value=u;let f=t.getRenderTarget(),y=new Uint8Array(h*p*4);t.setRenderTarget(c),t.render(o,l),t.readRenderTargetPixels(c,0,0,h,p,y),t.setRenderTarget(f);let x=++n,g=d.timestamp,v=d.clone();return e.pending++,Ps(v).then(({luma:w,format:T})=>{let S=0,D=0;for(let I=0;I<h*p;I++){let H=Math.abs(y[4*I]-w[I]);H&&(S++,H>D&&(D=H))}r.set(x,Jd(w,1,h*p)),S&&e.bad.push({place:x,timestamp:g,texels:S,worst:D,texture:u.uuid.slice(0,8),codes:Jd(y,4,h*p),held:[]});for(let I of e.bad)I.held=[...r].filter(([,H])=>H===I.codes).map(([H])=>H).sort((H,b)=>H-b);e.frames++,e.texels+=h*p,e.mismatched+=S,e.worst=Math.max(e.worst,D),e.formats.includes(T)||e.formats.push(T),(S||e.frames===1)&&console.warn(`checkluma: frame ${e.frames} (${T}, ${h} x ${p}): ${S} texels differ from the Y plane, worst ${D}`)}).catch(w=>{e.errors.push(String(w&&w.message||w))}).finally(()=>{e.pending--,v.close()})},dispose(){c&&c.dispose(),s.dispose(),i.geometry.dispose()}}}var g0=.4886025119029199,x0=[1.0925484305920792,-1.0925484305920792,.31539156525252005,-1.0925484305920792,.5462742152960396],v0=[-.5900435899266435,2.890611442640554,-.4570457994644658,.3731763325901154,-.4570457994644658,1.445305721320277,-.5900435899266435],w0=["-C1 * y","C1 * z","-C1 * x","C20 * x * y","C21 * y * z","C22 * (2.0 * z * z - x * x - y * y)","C23 * x * z","C24 * (x * x - y * y)","C30 * y * (3.0 * x * x - y * y)","C31 * x * y * z","C32 * y * (4.0 * z * z - x * x - y * y)","C33 * z * (2.0 * z * z - 3.0 * x * x - 3.0 * y * y)","C34 * x * (4.0 * z * z - x * x - y * y)","C35 * z * (x * x - y * y)","C36 * x * (x * x - 3.0 * y * y)"],b0={C1:g0,...Object.fromEntries(x0.map((t,e)=>["C2"+e,t])),...Object.fromEntries(v0.map((t,e)=>["C3"+e,t]))};var eh=`void shBasis(vec3 d, out float Y[15]) {
  float x = d.x, y = d.y, z = d.z;
${Object.entries(b0).map(([t,e])=>`  const float ${t} = ${e.toPrecision(17)};`).join(`
`)}
${w0.map((t,e)=>`  Y[${e}] = ${t};`).join(`
`)}
}`;function th([t,e,n,r,a]){return r<0?{p:[0,n,0,0],mode:0,w:0}:e>=0?{p:[e,n,r,a],mode:2,w:0}:{p:[0,n,r,0],mode:1,w:(t-n)/Math.max(r-n,1)}}function nh(t){let e=new Uint8Array(t),n=0;return r=>{for(e[r]=1;n<t&&e[n];)n++;return n}}function rh(t,e,n){let r=new Uint8Array(t);return r.fill(1,0,Math.min(t,n*e)),r}function ah(t){return`uniform sampler2D mosaic1;
uint byteBefore(ivec2 p, int c) { return uint(roundEven(texelFetch(mosaic1, p, 0)[c] * 255.0)); }
${(t.match(/^uvec4 pl_.*$/gm)||[]).map(n=>n.replace("pl_","pv_").replaceAll("byteAt0","byteBefore")).join(`
`)}
`}var sh=`
uniform sampler2D st0, st1, st2, st3;                  // the states done
uniform ivec4 uP;                                      // the states that predict this one: a b c d
uniform int uMode, uCols, uCellH;
uniform float uW;
uniform vec4 uUp, uUq, uUs, uUc;                       // a unit: place x y z and opacity logit; rotation; log sizes; base colour (its w 0: the label rides there)
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
layout(location = 3) out vec4 o3;
ivec2 cell(int s, ivec2 xy) { return xy + ivec2((s % uCols) * uI.x, (s / uCols) * uCellH); }
vec4 predicted(sampler2D T, ivec2 xy) {
  vec4 b = texelFetch(T, cell(uP.y, xy), 0);
  if (uMode == 0) return b;
  vec4 c = texelFetch(T, cell(uP.z, xy), 0);
  if (uMode == 1) return b + (c - b) * uW;
  return (9.0 * (b + c) - (texelFetch(T, cell(uP.x, xy), 0) + texelFetch(T, cell(uP.w, xy), 0))) / 16.0;
}
ivec4 details(uvec4 now, uvec4 was) { return ((ivec4(now) - ivec4(was) + 128) & 255) - 128; }
void main() {
  ivec2 xy = ivec2(gl_FragCoord.xy);
  vec3 place = vec3(details(pl_means_bytes_1(xy), pv_means_bytes_1(xy)).xyz * 256 + details(pl_means_bytes_0(xy), pv_means_bytes_0(xy)).xyz);
  float op = float(details(pl_opacities(xy), pv_opacities(xy)).x);
  o0 = predicted(st0, xy) + vec4(place, op) * uUp;
  o1 = predicted(st1, xy) + vec4(details(pl_quaternions(xy), pv_quaternions(xy))) * uUq;
  o2 = predicted(st2, xy) + vec4(details(pl_scales(xy), pv_scales(xy))) * uUs;
  o3 = predicted(st3, xy) + vec4(details(pl_f_dc(xy), pv_f_dc(xy))) * uUc;
  int lb = int(texelFetch(st3, cell(uP.y, xy), 0).w + 0.5), S = uI.y;          // the SH rest's label: b's, and the change of each byte
  ivec4 dl = details(pl_f_rest_labels(xy), pv_f_rest_labels(xy));
  o3.w = float((((lb / S) + dl.y) & 255) * S + (((lb % S) + dl.x) & 255));
}`,ih=`
uniform sampler2D tm0, tm1, tm2, tm3;
uniform ivec2 uAt;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
layout(location = 3) out vec4 o3;
void main() {
  ivec2 xy = ivec2(gl_FragCoord.xy) - uAt;
  o0 = texelFetch(tm0, xy, 0); o1 = texelFetch(tm1, xy, 0); o2 = texelFetch(tm2, xy, 0); o3 = texelFetch(tm3, xy, 0);
}`;function _0(t,e,n){let r=t.v.streams[0],a={fed:n,out:n,sinks:new Map,closed:!1};return a.dec=new VideoDecoder({output:s=>{let i=a.out++;for(let o of a.sinks.values())if(i>=o.at&&i<o.at+o.n){o.frame(s,i-o.at);return}s.close()},error:s=>{for(let i of a.sinks.values())i.fail(s)}}),a.dec.configure(e),a.feedTo=s=>{for(;!a.closed&&a.fed<s&&a.fed<r.blocks.length;){let i=r.blocks[a.fed++];a.dec.decode(new EncodedVideoChunk({type:i.key?"key":"delta",timestamp:Math.round(1e6*i.time),data:i.data}))}},a.close=()=>{if(!a.closed){a.closed=!0;try{a.dec.state!=="closed"&&a.dec.close()}catch{}}},a}var T0=24,S0=16,Sr=null,E0=0,Er=new Map;function Hs(t,e){Sr||(Sr=new Worker(new URL("./splat-worker.js",import.meta.url)),Sr.onmessage=r=>{let a=Er.get(r.data.id);Er.delete(r.data.id),a&&a.ok(r.data)},Sr.onerror=r=>{for(let a of Er.values())a.no(new Error("the splat worker failed: "+(r.message||r)));Er.clear()});let n=++E0;return new Promise((r,a)=>{Er.set(n,{ok:r,no:a}),Sr.postMessage({...t,id:n},e)})}var Us=`precision highp float;
in vec3 position;
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,k0=`
uniform int uBand, uCols;                              // the state this pass writes: its cell of the targets - column uBand % uCols, row uBand / uCols
uniform vec4 scMin, scMax, dcMin, dcMax;               // the group's ranges: log sizes, base colour (SH DC)
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oQuat;
layout(location = 2) out vec4 oScale;
layout(location = 3) out vec4 oColour;
void main() {
  ivec2 xy = ivec2(gl_FragCoord.xy) - ivec2((uBand % uCols) * uI.x, (uBand / uCols) * uI.x);
  // the place: this frame's anchor plus the sum of the steps since the key frame (the step pass has just brought it up to this frame)
  uvec3 place = uvec3((ivec3(pl_means_bytes_1(xy).xyz * 256u + pl_means_bytes_0(xy).xyz) + texelFetch(uSum, xy, 0).xyz) & 65535);
  vec3 n = mix(xyzMin.xyz, xyzMax.xyz, vec3(place) / 65535.0);
  uvec4 o = pl_opacities(xy);
  oPos = vec4(sign(n) * (exp(abs(n)) - vec3(1.0)), mix(shn.z, shn.w, lvl(o.x, uL.y)));
  // the rotation, w x y z: linear4 - four components on their ranges; smallest3 - the three kept x sqrt 2 and the dropped one's index
  uvec4 qb = pl_quaternions(xy);
  vec4 q = mix(quatMin, quatMax, vec4(lvl(qb.x, uL.x), lvl(qb.y, uL.x), lvl(qb.z, uL.x), lvl(qb.w, uL.x)));
  if (uRot == 1) {
    int m = int(clamp(floor((q.w + 1.0) * 1.5 + 0.5), 0.0, 3.0));
    vec3 abc = q.xyz * 0.70710678118;
    float d = sqrt(max(0.0, 1.0 - dot(abc, abc)));
    q = m == 0 ? vec4(d, abc) : m == 1 ? vec4(abc.x, d, abc.yz) : m == 2 ? vec4(abc.xy, d, abc.z) : vec4(abc, d);
  }
  float len = length(q);
  oQuat = len > 1e-12 ? q / len : vec4(1.0, 0.0, 0.0, 0.0);
  uvec4 s = pl_scales(xy);
  oScale = vec4(mix(scMin.xyz, scMax.xyz, vec3(lvl(s.x, uL.y), lvl(s.y, uL.y), lvl(s.z, uL.y))), 0.0);
  uvec4 f = pl_f_dc(xy), lb = pl_f_rest_labels(xy);
  oColour = vec4(mix(dcMin.xyz, dcMax.xyz, vec3(lvl(f.x, uL.y), lvl(f.y, uL.y), lvl(f.z, uL.y))), float(lb.y * uint(uI.y) + lb.x));
}`,M0=`
uniform sampler2D st0, st1, st2, st3;
uniform int uBand, uSide, uCols;
out vec4 oMoving;
void main() {
  ivec2 xy = ivec2(gl_FragCoord.xy), at = xy + ivec2((uBand % uCols) * uSide, (uBand / uCols) * uSide);
  // (with tolerances: the decoded states of a still splat differ by float noise - colours by under a millionth, places by under a level;
  // a place moves by more than 0.001, the rest by more than 1e-4)
  bool d = any(greaterThan(abs(texelFetch(st0, at, 0) - texelFetch(st0, xy, 0)), vec4(1e-3, 1e-3, 1e-3, 1e-4)))
        || any(greaterThan(abs(texelFetch(st1, at, 0) - texelFetch(st1, xy, 0)), vec4(1e-4)))
        || any(greaterThan(abs(texelFetch(st2, at, 0) - texelFetch(st2, xy, 0)), vec4(1e-4)))
        || any(greaterThan(abs(texelFetch(st3, at, 0) - texelFetch(st3, xy, 0)), vec4(1e-4)));
  oMoving = vec4(d ? 1.0 : 0.0);
}`,A0=`
uniform sampler2D st0, st1, st2, st3, k0, k1, k2, k3;
uniform int uBand, uSide, uCols;
out vec4 oMoving;
void main() {
  ivec2 xy = ivec2(gl_FragCoord.xy), at = xy + ivec2((uBand % uCols) * uSide, (uBand / uCols) * uSide);
  bool d = any(greaterThan(abs(texelFetch(st0, at, 0) - texelFetch(k0, xy, 0)), vec4(1e-3, 1e-3, 1e-3, 1e-4)))
        || any(greaterThan(abs(texelFetch(st1, at, 0) - texelFetch(k1, xy, 0)), vec4(1e-4)))
        || any(greaterThan(abs(texelFetch(st2, at, 0) - texelFetch(k2, xy, 0)), vec4(1e-4)))
        || any(greaterThan(abs(texelFetch(st3, at, 0) - texelFetch(k3, xy, 0)), vec4(1e-4)));
  oMoving = vec4(d ? 1.0 : 0.0);
}`,R0=`
out vec4 oLabel;
void main() {
  uvec4 lb = pl_f_rest_labels(ivec2(gl_FragCoord.xy));
  oLabel = vec4(float(lb.y * uint(uI.y) + lb.x), 0.0, 0.0, 1.0);
}`,D0=`
out vec4 oCent;
void main() {                                          // entry n, coefficient t at ((n % 64) * coeffs + t, n / 64); the atlas tiles 5 wide
  ivec2 p = ivec2(gl_FragCoord.xy);
  int coeffs = uI.z, S = uI.y;
  int n = p.y * 64 + p.x / coeffs, t = p.x % coeffs;
  if (n >= uI.w) { oCent = vec4(0.0); return; }
  uvec4 c = pl_f_rest_centroids(ivec2((t % 5) * S + n % S, (t / 5) * S + n / S));
  oCent = vec4(mix(atlasMin.xyz, atlasMax.xyz, vec3(lvl(c.x, uL.y), lvl(c.y, uL.y), lvl(c.z, uL.y))), 1.0);
}`;async function oh(t,e=()=>{}){e("Reading the stream");let n=await Nd(t)||await fetch(t);if(!n.ok||!n.body)throw new Error(`the stream ${t} could not be read (${n.status})`);let a=(await qd(n.body,t.split("/").pop(),{status:e},+(n.headers.get("content-length")||0))).video,s=a.info;if(![7,8,9].includes(s.version))throw new Error(`this stream is gsv4d version ${s.version}: the cube player plays version 7 (a cube's control states), 8 (on nodes) and 9 (levels of time)`);if(s.version===8!=!!s.nodes)throw new Error(`a version ${s.version} stream ${s.nodes?"with":"without"} nodes`);if(s.positions!==(s.version===9?"levels":"steps")||s.layout!=="luma")throw new Error("a cube stream is luma tiles with positions as steps, or as levels");if(s.nodes&&s.groups.length!==1)throw new Error("a stream on nodes is one GOP");let i=s.groups.map((p,f)=>{let y=p.paths||(s.groups.length===1?s.paths:null),x=p.firstFrame,g=(f+1<s.groups.length?s.groups[f+1].firstFrame:s.frames)-x;if(!y)throw new Error(`group ${f} of the stream carries no paths: not a cube's control states`);if(y.basis!=="bspline"||y.controls!==g)throw new Error(`GOP ${f+1}: paths ${y.basis} with ${y.controls} controls in ${g} frames: not a B-spline's states`);if(p.sidelen!==s.groups[0].sidelen)throw new Error("all GOPs of a stream have the same side length");return{index:f,group:p,paths:y,at:x,controls:g,first:y.first??0,frames:y.frames}}),o=0;for(let p of i){if(p.first!==o&&!(p.index>0&&p.first===o-1))throw new Error(`GOP ${p.index+1} starts at clip frame ${p.first}, the GOP before ends at ${o-1}`);p.shared=p.first===o-1,o=p.first+p.frames}for(let p of i)p.preview=xi(i,p.index);let l=js(i.map(p=>({paths:p.paths}))),c=Qs(i.map(p=>({paths:p.paths}))),u=Xs(Ws(a.cameras)),d=i[0].paths,h={format:"gsv4d",version:s.version,frames:o,fps:l,fpsNote:c,cameras:u,trainedSize:Array.isArray(d.trained_size)?d.trained_size:null,gops:i.length,draw:d.draw||"classic",tours:a.tours};return{url:t,v:a,info:s,gops:i,header:h,bytes:a.bytes}}async function lh(t,e,n,r=()=>{}){let{v:a,info:s}=t,i=t.gops[e];oe("gop-open",{gop:e});let o=i.paths,l=i.group,c=l.ranges,u=l.codebook,d=l.sidelen,h=d*d,p=i.controls,f=(l.shDegree+1)**2-1,y=fi(l);if(y===2)throw new Error("a cube stream with a disc rotation plane is not read yet");let x=n.getContext();if(!x.getExtension("EXT_color_buffer_float"))throw new Error("the cube's states need float render targets (EXT_color_buffer_float)");let g=s.version===9?o.levels:null,v=g?Math.max(1,g.block):d,w=globalThis.location?new URLSearchParams(location.search).get("ring"):null,T=e+1<t.gops.length&&!!t.gops[e+1].group.continues,S=s.version===7&&!l.continues&&!T&&p>T0&&w!=="0"?w&&+w>4?Math.min(+w,p):S0:0,D=S||p,I=x.getParameter(x.MAX_TEXTURE_SIZE),H=Math.max(1,Math.floor(I/v)),b=Math.ceil(D/H),$=Math.ceil(D/b);if(b*d>I)throw new Error(`the cube's ${D} states of ${d} x ${v} do not fit a ${I} texture`);let R=new $a;Object.assign(R,{colorSpace:ka,flipY:!1,premultiplyAlpha:!1,generateMipmaps:!1,minFilter:Ee,magFilter:Ee});let P=pi(l),W=new Int32Array(256*8);W.set(P.subarray(0,1792),0),W[7*256]=P[1792],W[7*256+1]=P[1793];let ue=new Ne(W,256,8,Pr,Ea);Object.assign(ue,{internalFormat:"R32I",minFilter:Ee,magFilter:Ee,needsUpdate:!0});let Q=(M,q,O={})=>new st(M,q,{depthBuffer:!1,minFilter:Ee,magFilter:Ee,generateMipmaps:!1,...O}),ae=[0,1].map(()=>Q(d,d,{type:Ea,format:ee,internalFormat:"RGBA32I"})),we={type:mt,format:De,count:4},X=Q(d*b,v*$,we),pe=mi(s,1).replace(/^#version 300 es\n/,""),J={mosaic0:{value:R},uSum:{value:ae[0].texture},uKey:{value:1},uSizes:{value:ue},uI:{value:[d,u.side,f,u.k]},uL:{value:[l.quatLevels,l.otherLevels]},uRot:{value:y},xyzMin:{value:new te(...c.xyzMin,0)},xyzMax:{value:new te(...c.xyzMax,0)},quatMin:{value:new te(...c.quatMin)},quatMax:{value:new te(...c.quatMax)},atlasMin:{value:new te(...u.atlasMin,0)},atlasMax:{value:new te(...u.atlasMax,0)},shn:{value:new te(0,1,c.opacityMin[0],c.opacityMax[0])},scMin:{value:new te(...c.scalesMin,0)},scMax:{value:new te(...c.scalesMax,0)},dcMin:{value:new te(...c.fdcMin,0)},dcMax:{value:new te(...c.fdcMax,0)},uBand:{value:0},uCols:{value:b}},L=g?Object.assign(new $a,{colorSpace:ka,flipY:!1,premultiplyAlpha:!1,generateMipmaps:!1,minFilter:Ee,magFilter:Ee}):null,Ae=g?Q(d,d,we):null,xe=g?Q(d,v,we):null;if(g){let M=g.units;Object.assign(J,{mosaic1:{value:L},st0:{value:X.textures[0]},st1:{value:X.textures[1]},st2:{value:X.textures[2]},st3:{value:X.textures[3]},tm0:{value:xe.textures[0]},tm1:{value:xe.textures[1]},tm2:{value:xe.textures[2]},tm3:{value:xe.textures[3]},uP:{value:[0,0,0,0]},uMode:{value:0},uW:{value:0},uCellH:{value:v},uAt:{value:[0,0]},uUp:{value:new te(...M.means,M.opacities[0])},uUq:{value:new te(...M.quats)},uUs:{value:new te(...M.scales,0)},uUc:{value:new te(...M.sh0,0)}})}let We=(M,q)=>Object.assign(new St({glslVersion:Nt,vertexShader:Us,fragmentShader:pe+M,uniforms:J,depthTest:!1,depthWrite:!1}),{name:q}),qe=new Tt(new Cn(2,2));qe.frustumCulled=!1;let je=new cn;je.add(qe);let Vt=new Pt(-1,1,1,-1,0,1),Se=(M,q,O)=>{if(qe.material=M,O!==void 0){let Qe=O%b*d,ft=Math.floor(O/b)*v;q.viewport.set(Qe,ft,d,v),q.scissor.set(Qe,ft,d,v),q.scissorTest=!0}n.setRenderTarget(q),n.render(je,Vt);let Ke=x.getError();Ke&&console.warn(`cube stream: GL error 0x${Ke.toString(16)} in the pass ${M.name||"?"}`)},Re=We(yi,"step"),ke=We(k0,"state"),He=S?Q(d,d,we):null,Xe=S?Q(d,d,{type:Je}):null,Xt=S?new St({glslVersion:Nt,vertexShader:Us,depthTest:!1,depthWrite:!1,name:"ring moving",fragmentShader:`precision highp float;
precision highp int;
`+A0,uniforms:{st0:{value:X.textures[0]},st1:{value:X.textures[1]},st2:{value:X.textures[2]},st3:{value:X.textures[3]},k0:{value:He.textures[0]},k1:{value:He.textures[1]},k2:{value:He.textures[2]},k3:{value:He.textures[3]},uBand:{value:1},uSide:{value:d},uCols:{value:b}},blending:_a,blendEquation:Ta,blendSrc:Yn,blendDst:Yn}):null,An=0,an=!1,Qn=g?We(ah(pe)+sh,"level"):null,Mr=g?We(ih,"into a cell"):null,ut=0,Ar={},Kt=R,Rn=0,Xn=g?nh(p):null,Rr=(M,q)=>{for(let O=0;O<4;O++)J["tm"+O].value=M.textures[O];J.uAt.value=[q%b*d,Math.floor(q/b)*v],Se(Mr,X,q)},Dr=(M,q)=>{let O=g.order[q],Ke=O[0];if(q===0)R.setFrame(M),et&&et.add(R,M),J.uKey.value=1,J.uSum.value=ae[ut].texture,Se(Re,ae[1-ut]),ut=1-ut,J.uSum.value=ae[ut].texture,J.uBand.value=0,Se(ke,Ae),Rr(Ae,0),$n("readkey",{gop:e},()=>{$t=$r(M)});else{let Qe=Kt;Kt=Kt===R?L:R,Kt.setFrame(M),et&&et.add(Kt,M),J.mosaic0.value=Kt,J.mosaic1.value=Qe;let ft=th(O);J.uP.value=ft.p,J.uMode.value=ft.mode,J.uW.value=ft.w,Se(Qn,xe),Rr(xe,Ke)}Rn=Xn(Ke)},ga=(M,q)=>{let O=S?za(q,An,S):q;R.setFrame(M),et&&et.add(R,M),J.uKey.value=q===0?1:0,J.uSum.value=ae[ut].texture,Se(Re,ae[1-ut]),ut=1-ut,J.uSum.value=ae[ut].texture,J.uBand.value=O,Se(ke,X,O),S&&q===0&&!$t&&(J.uBand.value=0,Se(ke,He)),S&&q>0&&!an&&(Xt.uniforms.uBand.value=O,Se(Xt,Xe)),q===0&&!$t&&$n("readkey",{gop:e},()=>{$t=$r(M)})},$t=null,et=globalThis.location&&new URLSearchParams(location.search).get("checkluma")==="1"&&s.layout==="luma"&&!s.tracks?Zd(n):null,sn=64*Math.max(1,f),on=Math.max(1,Math.ceil(u.k/64)),Ce=g&&g.sh?Q(sn,on,{type:mt}):null,It=globalThis.location?new URLSearchParams(location.search).get("decode")==="wasm":!1,dt=It&&s.layout==="luma"&&!s.tracks,$r=M=>{let q=globalThis.location?new URLSearchParams(location.search).get("checkkey")==="1"&&s.layout==="luma"&&!s.tracks:!1,O=(dt||q)&&M?M.clone():null,Ke=Q(d,d,{type:mt}),Qe=Ce||Q(sn,on,{type:mt});Se(We(R0,"labels"),Ke),Se(We(D0,"centroids"),Qe);let ft=new Float32Array(h*4),ln=new Float32Array(sn*on*4),wa={pos:new Float32Array(h*4),quat:new Float32Array(h*4),scale:new Float32Array(h*4),colour:new Float32Array(h*4)},Fr=performance.now(),xh=async()=>{await n.readRenderTargetPixelsAsync(Ke,0,0,d,d,ft),await n.readRenderTargetPixelsAsync(Qe,0,0,sn,on,ln);for(let[_e,Ye]of["pos","quat","scale","colour"].entries())await n.readRenderTargetPixelsAsync(g?Ae:S?He:X,0,0,d,d,wa[Ye],void 0,_e)},Os=()=>{Ke.dispose(),Ce||Qe.dispose(),g&&Ae.dispose()},Gs=()=>xh().then(()=>(Os(),oe("key-read",{gop:e,ms:Math.round(performance.now()-Fr)}),Hs({n:h,coeffs:f,cw:sn,labels:ft,centroids:ln,...wa},[ft.buffer,ln.buffer,...Object.values(wa).map(_e=>_e.buffer)])));return(O&&q?Gs().then(_e=>Ls(O,l,s.tiles,f,u.k).then(({message:Ye,transfer:zr})=>Hs(Ye,zr)).then(Ye=>{if(Ye.error)throw new Error(Ye.error);let zr={gop:e,...Xd(_e,Ye)};(window.cubeKeyCheck||=[]).push(zr),console.warn("checkkey:",JSON.stringify(zr))}).catch(Ye=>{(window.cubeKeyCheck||=[]).push({gop:e,error:String(Ye.message||Ye)}),console.warn("checkkey failed:",Ye.message)}).then(()=>_e)).finally(()=>O.close()).then(_e=>({result:_e,decoder:{key:"gpu",reason:"checkkey=1 shows the GPU's reading"}})):Kd({wanted:!!O&&dt,why:It&&!dt?"the stream is not the delivered luma layout":It&&!O?"no decoded frame at hand":null,viaWasm:()=>Ls(O,l,s.tiles,f,u.k).then(({message:_e,transfer:Ye})=>(oe("key-copy",{gop:e,ms:Math.round(performance.now()-Fr)}),Hs(_e,Ye))).then(_e=>{if(_e.error)throw new Error(_e.error);return Os(),oe("key-wasm",{gop:e,ms:Math.round(performance.now()-Fr)}),_e}),viaGpu:Gs}).finally(()=>{O&&O.close()})).then(({result:_e,decoder:Ye})=>{Yd(e,Ye),Object.assign(Ar,{shN:_e.shN,pos:_e.pos,quat:_e.quat,scale:_e.scale,colour:_e.colour}),m.splats={extA:_e.extA,extB:_e.extB,sh:_e.sh},oe("key-built",{gop:e,ms:Math.round(performance.now()-Fr)})})};r(`Decoding ${p} control states as they arrive`);let Ft=a.streams[0],_t={codec:Ft.codec,codedWidth:Ft.width,codedHeight:Ft.height,optimizeForLatency:!0};if(Ft.description&&(_t.description=Ft.description),!(await VideoDecoder.isConfigSupported(_t)).supported)throw new Error(`this browser cannot decode ${_t.codec} at ${Ft.width} x ${Ft.height}`);let Dn=M=>{let q=n.getRenderTarget(),O=n.autoClear;n.autoClear=!1;try{M()}finally{X.scissorTest=!1,n.setRenderTarget(q),n.autoClear=O}};Dn(()=>{for(let M of[...ae,X,...g?[Ae,xe]:[],...S?[He,Xe]:[]])n.initRenderTarget(M)}),S&&Dn(()=>{n.setRenderTarget(Xe);let M=n.getClearColor(new yt),q=n.getClearAlpha();n.setClearColor(0,0),n.clear(!0,!1,!1),n.setClearColor(M,q)}),x.getError();let zt=s.nodes?await Od(s,d):null,Pe={format:"gsv4d",version:s.version,frames:o.frames,fps:t.header.fps,fpsNote:t.header.fpsNote,splats:h,moving:h,nodes:zt?zt.count:0,basis:{kind:"bspline",knot:o.knot,segments:o.segments,controls:o.controls},cameras:t.header.cameras,trainedSize:Array.isArray(o.trained_size)?o.trained_size:null,gop:e,first:i.first,draw:o.draw||"classic"},xa=p-3,va=Math.min(4,p),m={header:Pe,side:d,cellH:v,n:h,coeffs:f,states:X.textures,cols:b,base:Ar,nodes:zt,decoded:0,error:null,bytes:a.bytes,target:X,ring:S,next:0,cur:0,keyColour:S?He.textures[3]:null,codebook:Ce?Ce.texture:null,moving:g?rh(h,d,g.block):null,window(){return S?bi(this.next,S,p,o.frames-1):null},slotOf(M){return S?za(M,An,S):M},holds(M){return S?wi(M,this.next,S):!0},at(M){!S||this.disposed||this.error||(this.cur=M,Ti(M,this.next,S)&&mh(),Ir())},playable(){let M=g?Rn:S?this.next:this.decoded;return M>=p?o.frames-1:M<4?-1:Math.max(0,(M-3)/xa*(o.frames-1)-1e-6)}};globalThis.__cubeStream=m;let k=!1,A=!1,_=null,F=null,ve=null,me=null,ie=new Promise((M,q)=>{_=M,F=q});m.complete=new Promise((M,q)=>{ve=M,me=q});let be=M=>{m.disposed||m.error||(m.error=M,console.error("cube stream:",M),F(M),me(M))},ht=async()=>{an=!0;let M=new Uint8Array(h*4),q=new Uint8Array(h);await n.readRenderTargetPixelsAsync(Xe,0,0,d,d,M);for(let O=0;O<h;O++)q[O]=M[4*O]>0?1:0;return q},Kn=async()=>{let M=Q(d,d,{type:Je}),q=new St({glslVersion:Nt,vertexShader:Us,depthTest:!1,depthWrite:!1,fragmentShader:`precision highp float;
precision highp int;
`+M0,uniforms:{st0:{value:X.textures[0]},st1:{value:X.textures[1]},st2:{value:X.textures[2]},st3:{value:X.textures[3]},uBand:{value:1},uSide:{value:d},uCols:{value:b}},blending:_a,blendEquation:Ta,blendSrc:Yn,blendDst:Yn}),O=new Uint8Array(h*4),Ke=new Uint8Array(h);Dn(()=>{n.setRenderTarget(M);let Qe=n.getClearColor(new yt),ft=n.getClearAlpha();n.setClearColor(0,0),n.clear(!0,!1,!1),n.setClearColor(Qe,ft);for(let ln=1;ln<p;ln++)q.uniforms.uBand.value=ln,Se(q,M)}),await n.readRenderTargetPixelsAsync(M,0,0,d,d,O);for(let Qe=0;Qe<h;Qe++)Ke[Qe]=O[4*Qe]>0||zt&&zt.onNodes(Qe)?1:0;return M.dispose(),q.dispose(),Ke},pt=t.handoff,de;if(l.continues&&pt&&pt.at===i.at&&!pt.D.closed)de=pt.D,t.handoff=null,oe("decoder-continued",{gop:e});else{pt&&pt.D.sinks.size===0&&pt.D.close(),pt&&(t.handoff=null);let M=e;for(;l.continues&&M>0&&t.gops[M].group.continues;)M--;de=_0(t,_t,t.gops[M].at),M!==e&&oe("decoder-replay",{gop:e,from:M})}let Ct=null,Ns=!1,mh=()=>{oe("ring-restart",{gop:e,at:m.cur,next:m.next});try{de.dec.reset(),de.dec.configure(_t)}catch(M){be(M);return}An=Si(An,m.next,S),de.fed=i.at,de.out=i.at,m.next=0,k=!1},yh={at:i.at,n:p,fail:M=>be(M),frame:M=>{try{if(m.error||m.disposed)return;let q=S?m.next:m.decoded;if($n("state",{gop:e,j:q},()=>Dn(()=>(g?Dr:ga)(M,q))),S?(m.next++,m.decoded=Math.max(m.decoded,m.next)):m.decoded++,!A&&(g?Rn:m.decoded)>=va&&(A=!0,$t.then(()=>{oe("gop-ready",{gop:e}),_(m)}).catch(be)),m.decoded===p&&!Ns){Ns=!0;let O=performance.now();Promise.all([$t,g?m.moving:S?ht():Kn()]).then(([,Ke])=>{m.moving=Ke,oe("moving-mask",{gop:e,ms:Math.round(performance.now()-O)}),oe("gop-complete",{gop:e}),ve(Ke)}).catch(be)}}catch(q){be(q)}finally{M.close(),m.decoded===p&&Ct&&(clearTimeout(Ct),Ct=null),S&&!m.disposed&&Ir()}}};de.sinks.set(e,yh);let Ir=()=>{m.disposed||(a.error&&be(a.error),de.feedTo(i.at+(S?_i(m.cur,S,p):p)),de.fed>=i.at+p&&!k?(k=!0,oe("blocks-in",{gop:e}),T?(t.handoff={at:i.at+p,D:de},Ct=setTimeout(()=>{Ct=null,!(m.decoded>=p||m.disposed||de.closed)&&(t.handoff&&t.handoff.D===de&&(t.handoff=null),de.fed===i.at+p&&(oe("decoder-flushed",{gop:e}),de.dec.flush().catch(be)))},500)):de.dec.flush().catch(be)):a.complete&&de.fed<i.at+p&&de.fed>=Ft.blocks.length&&be(new Error(`the stream ended within GOP ${e+1}`)))};m.dispose=()=>{if(!m.disposed){m.disposed=!0,gh(),Ct&&(clearTimeout(Ct),Ct=null),de.sinks.delete(e),de.sinks.size===0&&!(t.handoff&&t.handoff.D===de)&&de.close();for(let M of[R,ue,ae[0],ae[1],X,Re,ke,qe.geometry,...Ce?[Ce]:[],...S?[He,Xe,Xt]:[]])M.dispose();if(g)for(let M of[L,Ae,xe,Qn,Mr])M.dispose();zt&&zt.dispose&&zt.dispose()}};let gh=a.listen(Ir);return Ir(),ie}var $0=`
let x = null, pk = 0, nk = 0, po = 0, no = 0;
onmessage = async (e) => {
  const d = e.data;
  if (d.module) { try { x = (await WebAssembly.instantiate(d.module, {})).exports; postMessage({ ready: true }); } catch (err) { postMessage({ ready: false, error: String(err) }); } return; }
  const { id, numSplats, readback, ordering } = d;
  const n = readback.length, cap = ordering.length;
  if (n > nk) { if (pk) x.media_free(pk, 4 * nk); pk = x.media_alloc(4 * n); nk = n; }
  if (cap > no) { if (po) x.media_free(po, 4 * no); po = x.media_alloc(4 * cap); no = cap; }
  new Uint32Array(x.memory.buffer, pk, n).set(readback);
  const active = x.media_sort32(pk, Math.min(numSplats, n), po, cap);
  ordering.set(new Uint32Array(x.memory.buffer, po, active));
  postMessage({ id, activeSplats: active, readback, ordering }, [readback.buffer, ordering.buffer]);
};`;function I0(t,e,n){let r=[],a=Math.min(t,e.length);for(let i=0;i<a;i++)e[i]<2139095040&&r.push(i);r.sort((i,o)=>e[o]-e[i]||i-o);let s=Math.min(r.length,n.length);for(let i=0;i<s;i++)n[i]=r[i];return s}var F0=new URL("./media_core.wasm",import.meta.url);async function z0(t){let e=await fetch(t);if(!e.ok)throw new Error(`media_core.wasm: ${e.status}`);return(e.headers.get("content-type")||"").startsWith("application/wasm")?WebAssembly.compileStreaming(e):WebAssembly.compile(await e.arrayBuffer())}function ch(t=F0){let e=null,n=0,r=null,a=new Map,s=(async()=>{let l=await z0(t);e=new Worker(URL.createObjectURL(new Blob([$0],{type:"text/javascript"}))),await new Promise((c,u)=>{e.onmessage=d=>{d.data.ready===!0?(e.onmessage=i,c()):u(new Error(d.data.error||"the sort worker did not start"))},e.onerror=d=>u(new Error(d.message||"the sort worker failed")),e.postMessage({module:l})}),oe("sort-core-ready")})().catch(l=>{r=l,console.warn("sort-core: the wasm sort is not available, sorting in JavaScript:",l.message)});function i(l){let c=a.get(l.data.id);c&&(a.delete(l.data.id),c({activeSplats:l.data.activeSplats,readback:l.data.readback,ordering:l.data.ordering}))}async function o(l,c,u){if(await s,r||!e)return{activeSplats:I0(l,c,u),readback:c,ordering:u};let d=++n;return new Promise(h=>{a.set(d,h),e.postMessage({id:d,numSplats:l,readback:c,ordering:u},[c.buffer,u.buffer])})}return{sortFn:o,ready:s,dispose:()=>{e&&e.terminate(),e=null}}}var rn=.28209479177387814,ze=4096,uh=14,Vs=4;function kr(t,e){let n=[];for(let r=0;r<t;r++)e(r)&&n.push(r);return Int32Array.from(n)}function qs(t){let e=Math.max(1,Math.ceil(t.length/ze)),n=new Uint32Array(ze*e);n.set(t);let r=new Ne(n,ze,e,Pr,Z);return r.internalFormat="R32UI",r.needsUpdate=!0,r}function dh(t,e){let{header:n,means:r,log_scales:a,quats:s,opacity_logit:i,sh0:o,shN:l}=t,c=e.length,u=n.sh_rest,d=Ds(c),h=[new Uint32Array(d*4),new Uint32Array(d*4)],p=u>=15?{sh1:new Uint32Array(d*4),sh2:new Uint32Array(d*4),sh3a:new Uint32Array(d*4),sh3b:new Uint32Array(d*4)}:{};for(let f=0;f<c;f++){let y=e[f],x=4*y;if(wr.encodeExtSplat(h,f,r[3*y],r[3*y+1],r[3*y+2],Math.exp(a[3*y]),Math.exp(a[3*y+1]),Math.exp(a[3*y+2]),s[x+1],s[x+2],s[x+3],s[x],1/(1+Math.exp(-i[y])),.5+rn*o[3*y],.5+rn*o[3*y+1],.5+rn*o[3*y+2]),u>=15){let g=y*u*3,v=4*f,w=T=>wr.encodeExtRgb(l[g+3*T],l[g+3*T+1],l[g+3*T+2]);for(let T=0;T<4;T++)p.sh1[v+T]=w(T);for(let T=4;T<8;T++)p.sh2[v+T-4]=w(T);for(let T=8;T<12;T++)p.sh3a[v+T-8]=w(T);for(let T=12;T<15;T++)p.sh3b[v+T-12]=w(T)}}return new bt({extArrays:h,numSplats:c,extra:p})}function hh(t,e){let{header:n,moving_slot:r,filter3d:a,controls:s}=t,i=n.moving,o=n.basis.controls,l=qs(Array.from(e,p=>r[p]+1)),c=Math.max(i*o*Vs,1),u=Math.ceil(c/ze),d=new Float32Array(ze*u*4);for(let p=0;p<i;p++)for(let f=0;f<o;f++){let y=(p*o+f)*uh,x=(p*o+f)*Vs*4;for(let g=0;g<uh;g++)d[x+g]=s[y+g];d[x+14]=a[p]}let h=new Ne(d,ze,u,De,mt);return h.needsUpdate=!0,{slotTex:l,ctrlTex:h}}function ph(t,e,n,r,a){let s=ce.dynoUsampler2D(t,"cubeSlots"),i=ce.dynoSampler2D(e,"cubeControls");return ce.dynoBlock({gsplat:ce.Gsplat},{gsplat:ce.Gsplat},({gsplat:o})=>({gsplat:new ce.Dyno({inTypes:{gsplat:ce.Gsplat,slots:"usampler2D",ctrl:"sampler2D",w:"vec4",seg:"int"},outTypes:{gsplat:ce.Gsplat},inputs:{gsplat:o,slots:s,ctrl:i,w:n,seg:r},statements:({inputs:c,outputs:u})=>{let d=u.gsplat,{slots:h,ctrl:p,w:f,seg:y}=c;return`
${d} = ${c.gsplat};
if (isGsplatActive(${d}.flags)) {
  int idx = ${d}.index;
  int slot = int(texelFetch(${h}, ivec2(idx % ${ze}, idx / ${ze}), 0).r) - 1;
  if (slot >= 0) {
    vec4 a0 = vec4(0.0), a1 = vec4(0.0), a2 = vec4(0.0), a3 = vec4(0.0);
    for (int j = 0; j < 4; ++j) {
      int t = (slot * ${a} + ${y} + j) * ${Vs};
      float wj = ${f}[j];
      a0 += wj * texelFetch(${p}, ivec2(t % ${ze}, t / ${ze}), 0);
      a1 += wj * texelFetch(${p}, ivec2((t + 1) % ${ze}, (t + 1) / ${ze}), 0);
      a2 += wj * texelFetch(${p}, ivec2((t + 2) % ${ze}, (t + 2) / ${ze}), 0);
      a3 += wj * texelFetch(${p}, ivec2((t + 3) % ${ze}, (t + 3) / ${ze}), 0);
    }
    ${d}.center += a0.xyz;
    vec4 q = vec4(${d}.quaternion.w, ${d}.quaternion.xyz) + vec4(a0.w, a1.xyz);      // w x y z, as the trainer adds them
    q = normalize(q);
    ${d}.quaternion = vec4(q.yzw, q.x);
    vec3 s = ${d}.scales * exp(vec3(a1.w, a2.xy));
    float alpha = clamp(${d}.rgba.a, 1e-6, 1.0 - 1e-6);
    alpha = 1.0 / (1.0 + exp(-(log(alpha / (1.0 - alpha)) + a2.z)));
    ${d}.rgba.rgb += ${rn} * vec3(a2.w, a3.xy);
    float f = a3.z;                                          // the 3D filter: Sigma + f^2 I, the opacity kept in weight
    vec3 s2 = s * s, s2f = s2 + vec3(f * f);
    alpha *= sqrt((s2.x * s2.y * s2.z) / (s2f.x * s2f.y * s2f.z));
    ${d}.scales = sqrt(s2f);
    ${d}.rgba.a = alpha;
  }
}`.split(`
`)}}).outputs.gsplat}))}function Bs(t,e){let{coeffs:n,base:r}=t,a=e.length,s=Ds(a),i=[new Uint32Array(s*4),new Uint32Array(s*4)],o=n>=15?{sh1:new Uint32Array(s*4),sh2:new Uint32Array(s*4),sh3a:new Uint32Array(s*4),sh3b:new Uint32Array(s*4)}:{};for(let l=0;l<a;l++){let c=e[l],u=4*c;if(wr.encodeExtSplat(i,l,r.pos[u],r.pos[u+1],r.pos[u+2],Math.exp(r.scale[u]),Math.exp(r.scale[u+1]),Math.exp(r.scale[u+2]),r.quat[u+1],r.quat[u+2],r.quat[u+3],r.quat[u],1/(1+Math.exp(-r.pos[u+3])),.5+rn*r.colour[u],.5+rn*r.colour[u+1],.5+rn*r.colour[u+2]),n>=15){let d=c*n*3,h=4*l,p=f=>wr.encodeExtRgb(r.shN[d+3*f],r.shN[d+3*f+1],r.shN[d+3*f+2]);for(let f=0;f<4;f++)o.sh1[h+f]=p(f);for(let f=4;f<8;f++)o.sh2[h+f-4]=p(f);for(let f=8;f<12;f++)o.sh3a[h+f-8]=p(f);for(let f=12;f<15;f++)o.sh3b[h+f-12]=p(f)}}return new bt({extArrays:i,numSplats:a,extra:o})}function fh(t,e,n,r,a,s,i=null,o=1,l=e,c=null,u=0,d=null){let[h,p,f,y]=t.map((S,D)=>ce.dynoSampler2D(S,"cubeState"+D)),x=ce.dynoUsampler2D(qs(a),"cubeRows"),g=ce.dynoUsampler2D(s,"cubeMoving"),v=i?{skinI:ce.dynoUsampler2D(i.skinIndex,"cubeSkinIndex"),skinW:ce.dynoSampler2D(i.skinWeight,"cubeSkinWeight"),tab:ce.dynoSampler2D(i.table,"cubeNodeTable")}:{},w=c?{cb:ce.dynoSampler2D(c.codebook,"cubeCodebook"),deg:c.degree,view:c.view}:{},T=d?{kc:ce.dynoSampler2D(d,"cubeKeyColour")}:{};return ce.dynoBlock({gsplat:ce.Gsplat},{gsplat:ce.Gsplat},({gsplat:S})=>({gsplat:new ce.Dyno({inTypes:{gsplat:ce.Gsplat,pos:"sampler2D",quat:"sampler2D",scale:"sampler2D",col:"sampler2D",rows:"usampler2D",mov:"usampler2D",w:"vec4",seg:"int",...i?{skinI:"usampler2D",skinW:"sampler2D",tab:"sampler2D"}:{},...c?{cb:"sampler2D",deg:"int",view:"vec3"}:{},...d?{kc:"sampler2D"}:{}},outTypes:{gsplat:ce.Gsplat},inputs:{gsplat:S,pos:h,quat:p,scale:f,col:y,rows:x,mov:g,w:n,seg:r,...v,...w,...T},globals:()=>c?[eh]:[],statements:({inputs:I,outputs:H})=>{let b=H.gsplat,{pos:$,quat:R,scale:P,col:W,rows:ue,mov:Q,w:ae,seg:we}=I;return`
${b} = ${I.gsplat};
int idx = int(texelFetch(${ue}, ivec2(${b}.index % ${ze}, ${b}.index / ${ze}), 0).r);
if (isGsplatActive(${b}.flags) && texelFetch(${Q}, ivec2(idx % ${ze}, idx / ${ze}), 0).r != 0u) {
  ivec2 c = ivec2(idx % ${e}, idx / ${e});
  int s0 = ${we};
  vec4 q0 = texelFetch(${R}, c + ivec2((s0 % ${o}) * ${e}, (s0 / ${o}) * ${l}), 0);
  vec4 p = vec4(0.0), q = vec4(0.0), s = vec4(0.0), k = vec4(0.0), lab = vec4(0.0);
  vec3 keyCentre = ${b}.center;
  for (int j = 0; j < 4; ++j) {
    int sj = ${u?`(${we} + j) % ${u}`:`${we} + j`};
    ivec2 cj = c + ivec2((sj % ${o}) * ${e}, (sj / ${o}) * ${l});
    float wj = ${ae}[j];
    p += wj * texelFetch(${$}, cj, 0);
    vec4 qj = texelFetch(${R}, cj, 0);
    q += wj * (dot(qj, q0) < 0.0 ? -qj : qj);                // (one hemisphere: a stored sign may flip between states)
    s += wj * texelFetch(${P}, cj, 0);
    vec4 kj = texelFetch(${W}, cj, 0);
    k += wj * kj;
    lab[j] = kj.w;
  }
  q = normalize(q);${i?Gd(I.skinI,I.skinW,I.tab):""}
  ${b}.center = p.xyz;
  ${b}.quaternion = vec4(q.yzw, q.x);                         // (w x y z -> Spark's x y z w)
  ${b}.scales = exp(s.xyz);
  ${b}.rgba.a = 1.0 / (1.0 + exp(-p.w));
  // the base colour's change from the key state ADDED: Spark has already added the higher bands (the view-dependent colour) to the key's
  // base colour when the splat was fetched - setting the colour would throw them away
  ${b}.rgba.rgb += ${rn} * (k.rgb - texelFetch(${d?I.kc:W}, c, 0).rgb);${c?L0(b,I,c.coeffs):""}
}`.split(`
`)}}).outputs.gsplat}))}function L0(t,e,n){let{col:r,cb:a,deg:s,w:i,view:o}=e;return`
  float lk = texelFetch(${r}, c, 0).w;
  if (${s} > 0 && any(notEqual(lab, vec4(lk)))) {
    float Y[15];
    shBasis(normalize(keyCentre - ${o}), Y);
    int K = min(${s} == 1 ? 3 : ${s} == 2 ? 8 : 15, ${n});
    ivec4 n4 = ivec4(lab + 0.5);
    int nk = int(lk + 0.5);
    vec3 add = vec3(0.0);
    for (int t = 0; t < K; ++t) {
      vec3 now = vec3(0.0);
      for (int j = 0; j < 4; ++j) now += ${i}[j] * texelFetch(${a}, ivec2((n4[j] % 64) * ${n} + t, n4[j] / 64), 0).rgb;
      add += Y[t] * (now - texelFetch(${a}, ivec2((nk % 64) * ${n} + t, nk / 64), 0).rgb);
    }
    ${t}.rgba.rgb += add;
  }`}function uS(t,e={}){let n=e.blend||"half",r=n==="half"||n==="rgb10",a=n==="rgb10"?.5:1,s=m=>(a!==1&&m.recolor.setRGB(a,a,a),m);r&&(Lr.workingColorSpace=qt);let i=new hi({canvas:t,antialias:!1,alpha:!1,preserveDrawingBuffer:!!e.preserve});oe("boot-webgl-context"),i.setPixelRatio(1),i.setClearColor(0,1);let o=e.sort==="spark"?null:ch(),l={renderer:i,preBlurAmount:.3,blurAmount:0,maxStdDev:3.33,accumExtSplats:!0,sortRadial:!1,minAlpha:e.minAlpha||1/255,maxPixelRadius:1e5,clipXY:1e3,minSortIntervalMs:e.sortMs||0,enableLod:e.lod===!0,...o?{sortFn:o.sortFn}:{}},c=()=>{let m=new cn,k=new Rd(l);return m.add(k),{scene:m,spark:k,target:null,still:null,mesh:null}},u=n==="half",d=u&&!!e.lazyStage,h=u&&!d?[c(),c()]:[c()];async function p(){if(!u||h.length>1)return;let m=c();m.spark.preBlurAmount=h[0].spark.preBlurAmount,m.spark.blurAmount=h[0].spark.blurAmount,m.spark.minAlpha=h[0].spark.minAlpha,h[0].target&&(m.target=new st(L.width,L.height,{type:Jn,format:De,depthBuffer:!0}),m.target.texture.colorSpace=qt),h.push(m),oe("boot-second-stage")}oe("boot-spark-stages");let f=0,y=null,x=null,g=e.fade!==void 0&&e.fade!==null?Math.max(0,+e.fade):160,v=()=>h.map(m=>m.spark),w=new Br(50,1,.01,1e3);w.matrixAutoUpdate=!1;let T=null,S=null,D=null,I=null,H=null,b=null,$=null,R=0,P=null,W=0,ue=null,Q=ce.dynoVec4(new te(1,0,0,0),"cubeWeights"),ae=ce.dynoInt(3,"cubeShDegree"),we=ce.dynoVec3(new E,"cubeView"),X=m=>m.codebook?{codebook:m.codebook,coeffs:m.coeffs,degree:ae,view:we}:null,pe=ce.dynoInt(0,"cubeSegment"),J=null,L={frame:0,segment:0,width:1,height:1,renderMs:0,sh:3,zoom:1},Ae=null,xe=!1,We=e.filter!=="classic";function qe(){let m=Ae&&We?w.projectionMatrix.elements[5]*L.height/2/Ae:1,k=xe?0:Math.min(1,m*m);for(let A of v())A.preBlurAmount=.3*k,A.blurAmount=.3*(1-k);L.zoom=m}let je=0;function Vt(m){je=m==="linear-srgb"?1:0}let Se=e.postKit?e.postKit.build({ShaderMaterial:er,NoBlending:Js,DataTexture:Ne,RGBAFormat:De,FloatType:mt,WebGLRenderTarget:st,HalfFloatType:Jn},Yt):null;if(Se&&!r)throw new Error("&post= needs blend=half (the default) or rgb10: the post stages take the blended picture from a target, and blend=canvas draws into the canvas itself");let Re=null,ke=null;function He(m){if(_t)throw new Error("&post= and a comparison together are not built: the stages draw the whole picture");if(!Re||Re.width!==L.width||Re.height!==L.height){for(let _ of[Re,ke])_&&_.dispose();let A=()=>new st(L.width,L.height,{type:Jn,format:De,depthBuffer:!1});Re=A(),ke=je?null:A()}m.curve.value=0,i.setRenderTarget(je?Re:ke),i.render(S.userData.scene,S.userData.camera),je||Se.decode.apply({renderer:i,source:ke,target:Re}),Se.pipeline.run({source:Re,size:[L.width,L.height],layers:new Set(["colour"]),renderer:i,view:{fovY:w.fov*Math.PI/180},output:null})===Re&&(m.map.value=Re.texture,m.map2.value=Re.texture,m.mixv.value=0,m.curve.value=1,i.setRenderTarget(null),i.render(S.userData.scene,S.userData.camera))}function Xe(m){Ae=m>0?m:null}function Xt(m){xe=m==="antialiased",qe()}function An(m,k){if(L.width=Math.max(1,Math.round(m)),L.height=Math.max(1,Math.round(k)),i.setSize(L.width,L.height,!1),w.aspect=L.width/L.height,r){T&&!u&&T.dispose();let A=null;if(n==="rgb10"){let _=i.getContext();$&&(_.deleteFramebuffer($.fbo),_.deleteTexture($.tex));let F=_.createTexture();_.bindTexture(_.TEXTURE_2D,F),_.texStorage2D(_.TEXTURE_2D,1,_.RGB10_A2,L.width,L.height),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_MIN_FILTER,_.NEAREST),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_MAG_FILTER,_.NEAREST);let ve=_.createFramebuffer();_.bindFramebuffer(_.FRAMEBUFFER,ve),_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,F,0);let me=_.checkFramebufferStatus(_.FRAMEBUFFER)===_.FRAMEBUFFER_COMPLETE;if(_.bindFramebuffer(_.FRAMEBUFFER,null),i.resetState(),!me)throw new Error("this browser cannot draw into a 10-bit (RGB10_A2) target - blend=half or blend=canvas");$={tex:F,fbo:ve},T=new st(L.width,L.height,{depthBuffer:!1}),i.setRenderTargetFramebuffer(T,ve),A=new Zn,i.properties.get(A).__webglTexture=F,i.properties.get(A).__webglInit=!0}else{for(let _ of h)_.target&&_.target.dispose(),_.target=new st(L.width,L.height,{type:Jn,format:De,depthBuffer:!0}),_.target.texture.colorSpace=qt;T=h[f].target}T.texture.colorSpace=qt,S||(S=new Tt(new Cn(2,2),new er({uniforms:{map:{value:null},map2:{value:null},mixv:{value:0},gain:{value:1},curve:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; uniform sampler2D map2; uniform float mixv; uniform float gain; uniform float curve; varying vec2 vUv; void main() { vec3 a = texture2D(map, vUv).rgb; if (mixv > 0.0) a = mix(a, texture2D(map2, vUv).rgb, mixv); if (curve > 0.5) { vec3 c = max(a, vec3(0.0)); a = mix(12.92 * c, 1.055 * pow(max(c, vec3(0.0031308)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); } gl_FragColor = vec4(a * gain, 1.0); }"})),S.frustumCulled=!1,S.userData.scene=new cn,S.userData.scene.add(S),S.userData.camera=new Pt(-1,1,1,-1,0,1)),ue=A||T.texture,S.material.uniforms.map.value=ue,S.material.uniforms.map2.value=ue,S.material.uniforms.gain.value=1/a}}async function an(m,k,A,_,F=!0){let ve=[k,A].filter(Boolean).map(s);await Promise.all(ve.map(ie=>ie.initialized));let me=[m.still,m.mesh].filter(ie=>ie&&!ve.includes(ie));for(let ie of me)m.scene.remove(ie);for(let ie of ve)ie.maxSh=L.sh,m.scene.add(ie);m.still=k,m.mesh=A,F&&(I=k,D=A,R=_,P=null,W=3),on(L.sh),me.length&&setTimeout(()=>{for(let ie of me)ie.dispose&&ie.dispose()},1e3)}let Qn=(m,k,A)=>an(h[y?y.to:f],m,k,A);async function Mr(m){H=m;let k=m.header.splats,A=m.moving_slot,_=e.split===!0,F=kr(k,be=>_&&A[be]<0),ve=kr(k,be=>!_||A[be]>=0),me=null;if(ve.length){let{slotTex:be,ctrlTex:ht}=hh(m,ve);me=new at({extSplats:dh(m,ve),objectModifier:ph(be,ht,Q,pe,m.header.basis.controls)})}let ie=null;if(F.length){let be={extSplats:dh(m,F)};if(e.splitTest==="mod"){let{slotTex:ht,ctrlTex:Kn}=hh(m,F);be.objectModifier=ph(ht,Kn,Q,pe,m.header.basis.controls)}ie=new at(be)}await Qn(ie,me,m.header.moving),et(0)}let ut=(m,k)=>oh(m,k);async function Ar(m,k,A){let _=await lh(m,k,i,A),F={st:_,header:_.header,weights:ce.dynoVec4(new te(1,0,0,0),"cubeWeights"),segment:ce.dynoInt(0,"cubeSegment"),still:null,mesh:null,moving:_.n,closed:!1},ve=kr(_.n,()=>!0),me=qs(_.moving?Uint32Array.from(_.moving):new Uint32Array(_.n).fill(1));F.gi=k,F.shared=!!(m.gops[k]&&m.gops[k].shared);let ie=_.splats?new bt({extArrays:[_.splats.extA,_.splats.extB],numSplats:_.n,extra:_.splats.sh||{}}):null;F.mesh=$n("build",{gop:k},()=>s(new at({extSplats:ie||Bs(_,ve),objectModifier:fh(_.states,_.side,F.weights,F.segment,ve,me,_.nodes,_.cols||1,_.cellH,X(_),_.ring||0,_.keyColour||null)}))),F.mesh.maxSh=L.sh;let be=performance.now();return await F.mesh.initialized,oe("mesh-init",{gop:k,ms:Math.round(performance.now()-be)}),_.complete.then(async ht=>{if(F.closed||e.mask===!1)return;if(e.split!==!0){me.image.data.set(ht),me.needsUpdate=!0,F.moving=ht.reduce((de,Ct)=>de+Ct,0),F===J&&(R=F.moving),F.mesh.updateVersion();return}let Kn=kr(_.n,de=>!ht[de]),pt=kr(_.n,de=>ht[de]);F.still=new at({extSplats:Bs(_,Kn)}),F.mesh=new at({extSplats:Bs(_,pt),objectModifier:fh(_.states,_.side,F.weights,F.segment,pt,me,_.nodes,_.cols||1,_.cellH,X(_),_.ring||0,_.keyColour||null)}),F.moving=pt.length,F===J&&(await Qn(F.still,F.mesh,F.moving),et(L.frame))}).catch(ht=>console.error("cube stream: the still splats could not be set apart",ht)),F}async function Kt(m,k=0){if(!u||y||m===J||x&&x.g===m||(await p(),y||m===J||x&&x.g===m))return;let A=1-f,_={g:m,to:A,mapAtPlace:void 0,ready:!1,n:0,frame:k};if(x=_,await an(h[A],m.still,m.mesh,m.moving,!1),x!==_)return;Rn(m,k);let F=h[A].spark;_.mapAtPlace=F.display?F.display.mappingVersion:-1,oe("prepared",{gop:m.gi,frame:k})}function Rn(m,k){let A=ba(m.header,k);if(!(m.st&&m.st.ring&&(m.st.at(A.segment),!m.st.holds(A.segment)))){m.weights.value.set(A.weights[0],A.weights[1],A.weights[2],A.weights[3]),m.segment.value=m.st&&m.st.ring?m.st.slotOf(A.segment):A.segment,m.st&&m.st.nodes&&m.st.nodes.at(A.segment,A.weights);for(let _ of[m.mesh,m.still])_&&_.updateVersion()}}function Xn(m,k,A){let _=[m.still,m.mesh].filter(Boolean);for(let F of _)m.scene.remove(F);m.still=m.mesh=null,m.spark.clearSplats&&m.spark.clearSplats(),k&&!A&&$t(k,!0),setTimeout(()=>{for(let F of _)F.dispose&&F.dispose()},1e3)}async function Rr(m,k=0,A=!1){let _=J,F=performance.now();y&&Dr();let ve=u&&_&&_!==m?vi(x,m,m.shared):"place",me=x;if(x=null,J=m,b=m.st,H={header:m.header},Q=m.weights,pe=m.segment,ve==="cut"){let ie=h[f];f=me.to,T=h[f].target,I=m.still,D=m.mesh,R=m.moving,P=null,W=3,Xn(ie,_,A),et(k),oe("swap",{gop:m.gi,ms:Math.round(performance.now()-F),cut:!0});return}if(ve==="handover"){y={prev:_,keep:A,to:me.to,mapAtPlace:me.mapAtPlace,readyAt:null,t0:F},I=m.still,D=m.mesh,R=m.moving,P=null,W=3,oe("swap",{gop:m.gi,ms:Math.round(performance.now()-F),handover:!0,prepared:!0}),et(k);return}if(u&&_&&_!==m){await p();let ie=1-f;y={prev:_,keep:A,to:ie,mapAtPlace:void 0,readyAt:null,t0:F},await an(h[ie],m.still,m.mesh,m.moving);let be=h[ie].spark;y.mapAtPlace=be.display?be.display.mappingVersion:-1,oe("swap",{gop:m.gi,ms:Math.round(performance.now()-F),handover:!0}),et(k);return}await an(h[f],m.still,m.mesh,m.moving),oe("swap",{gop:m.gi,ms:Math.round(performance.now()-F)}),et(k),_&&_!==m&&!A&&$t(_,!0)}function Dr(){let m=y;y=null;let k=h[f];f=m.to,T=h[f].target,Xn(k,m.prev,m.keep),oe("handover",{ms:Math.round(performance.now()-m.t0),faded:m.readyAt!==null})}function ga(m){let k=h[m.to],A=k.spark;return Fa({placed:!!(k.still||k.mesh),activeSplats:A.activeSplats,displayMapping:A.display?A.display.mappingVersion:void 0,mapAtPlace:m.mapAtPlace})}function $t(m,k=!1){if(!(!m||m.closed)){if(x&&x.g===m){let A=h[x.to];x=null,Xn(A,null,!0),k=!0}if(m.closed=!0,!k&&m!==J)for(let A of[m.still,m.mesh])A&&A.dispose&&A.dispose();m.st.dispose()}}function et(m){if(!H)return;let k=ba(H.header,m);b&&b.ring&&(b.at(k.segment),!b.holds(k.segment))||(Q.value.set(k.weights[0],k.weights[1],k.weights[2],k.weights[3]),pe.value=b&&b.ring?b.slotOf(k.segment):k.segment,b&&b.nodes&&b.nodes.at(k.segment,k.weights),L.frame=m,L.segment=k.segment,D&&(m!==P||W>0)&&(D.updateVersion(),P=m))}function sn({c2w:m,fovY:k,near:A=.01,far:_=1e3,projection:F=null}){w.fov=k,w.near=A,w.far=_,w.updateProjectionMatrix(),F&&(w.projectionMatrix.fromArray(F),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()),w.matrixWorld.fromArray(m),w.matrix.copy(w.matrixWorld),w.matrixWorldInverse.copy(w.matrixWorld).invert(),we.value.set(m[12],m[13],m[14])}function on(m){L.sh=m,ae.value=m;for(let k of[I,D]){if(!k)continue;k.maxSh=m;let A=k.extSplats||k.packedSplats;A&&A.setMaxSh&&A.setMaxSh(m),k.updateGenerator()}}let Ce=i.getContext(),It=Ce.getExtension("EXT_disjoint_timer_query_webgl2"),dt=null;L.gpuMs=null;function $r(){dt&&Ce.getQueryParameter(dt,Ce.QUERY_RESULT_AVAILABLE)&&(Ce.getParameter(It.GPU_DISJOINT_EXT)||(L.gpuMs=Ce.getQueryParameter(dt,Ce.QUERY_RESULT)/1e6),Ce.deleteQuery(dt),dt=null)}function Ft(m){for(let k of v())k.minAlpha=m;L.minAlpha=m}L.minAlpha=h[0].spark.minAlpha;let _t=null;function Dn(m,k){_t=[m,k]}function zt(){if(!_t)return;let m=Ei(_t[0],_t[1],L.width);for(let k of h)k.target&&(k.target.scissorTest=!0,k.target.scissor.set(m.x,0,m.width,k.target.height));i.setScissorTest(!0),i.setScissor(m.x,0,m.width,L.height)}let Pe={frames:0,stale:0,run:0,maxRun:0,sorts:0,wasSorting:!1};function xa(){let m=h[f].spark,k=!!(m.sorting||m.sortDirty);Pe.frames+=1,k?(Pe.stale+=1,Pe.run+=1,Pe.maxRun=Math.max(Pe.maxRun,Pe.run)):Pe.run=0,m.sorting&&!Pe.wasSorting&&(Pe.sorts+=1),Pe.wasSorting=!!m.sorting}function va(){let m=performance.now();Ks&&xa(),W>0&&(W--,D&&D.updateVersion()),qe(),zt(),It&&$r();let k=It&&!dt;k&&(dt=Ce.createQuery(),Ce.beginQuery(It.TIME_ELAPSED_EXT,dt));let A=S?S.material.uniforms:null;if(A&&(A.curve.value=je),r&&T&&x&&!y&&x.mapAtPlace!==void 0){let _=x,F=h[_.to];(!_.ready||_.n%4===0)&&(_.n<3&&Rn(_.g,_.frame),i.setRenderTarget(F.target),i.render(F.scene,w),_.ready||(_.ready=Fa({placed:!!(F.still||F.mesh),activeSplats:F.spark.activeSplats,displayMapping:F.spark.display?F.spark.display.mappingVersion:void 0,mapAtPlace:_.mapAtPlace}),_.ready&&oe("prepared-ready",{gop:_.g.gi,frames:_.n+1}))),_.n++}if(r&&T&&y){let _=y,F=h[f],ve=h[_.to];i.setRenderTarget(ve.target),i.render(ve.scene,w);let me=gi(_,performance.now(),ga(_),g,1500);me.readyAt!==_.readyAt&&(_.readyAt=me.readyAt,oe(me.timeout?"handover-timeout":"handover-ready",{ms:Math.round(_.readyAt-_.t0)}));let ie=me.alpha;ie<1&&(i.setRenderTarget(F.target),i.render(F.scene,w)),A.map.value=F.target.texture,A.map2.value=ve.target.texture,A.mixv.value=ie,Se?He(A):(i.setRenderTarget(null),i.render(S.userData.scene,S.userData.camera)),ie>=1&&Dr()}else if(r&&T){let _=h[f];i.setRenderTarget(u?_.target:T),i.render(_.scene,w),A.map.value=u?_.target.texture:ue,A.map2.value=A.map.value,A.mixv.value=0,Se?He(A):(i.setRenderTarget(null),i.render(S.userData.scene,S.userData.camera))}else i.render(h[f].scene,w);k&&Ce.endQuery(It.TIME_ELAPSED_EXT),L.renderMs=performance.now()-m}return{load:Mr,openSource:ut,openGop:Ar,useGop:Rr,prepareGop:Kt,closeGop:$t,setTime:et,setView:sn,setMinAlpha:Ft,setTrainedFocal:Xe,setDraw:Xt,setShown:Dn,setLight:Vt,sortLag:()=>({frames:Pe.frames,stale:Pe.stale,staleShare:Pe.frames?+(Pe.stale/Pe.frames).toFixed(4):0,maxRun:Pe.maxRun,sorts:Pe.sorts,sortMs:h[f].spark.minSortIntervalMs}),handingOver:()=>!!y,prepared:()=>x?{gop:x.g.gi,ready:x.ready}:null,playable:()=>b?b.playable():H?H.header.frames-1:-1,window:()=>b&&b.window?b.window():null,progress:()=>b?{decoded:b.decoded,states:b.header.basis.controls,bytes:b.bytes,error:b.error}:null,setShDegree:on,resize:An,render:va,renderer:i,camera:w,stats:()=>({splats:H?H.header.splats:0,moving:R,frame:L.frame,segment:L.segment,width:L.width,height:L.height,renderMs:L.renderMs,gpuMs:L.gpuMs,gpuTimer:!!It,blend:n==="half"?"half-float":n==="rgb10"?"10-bit (RGB10_A2)":"canvas (8-bit)",sh:L.sh,minAlpha:L.minAlpha,sortMs:h[f].spark.minSortIntervalMs,zoom:L.zoom,filtered:Ae!==null&&We,draw:xe?"antialiased":"classic",preBlur:h[f].spark.preBlurAmount,blur:h[f].spark.blurAmount,handover:!!y,gpu:(()=>{let m=Ce.getExtension("WEBGL_debug_renderer_info");return m?Ce.getParameter(m.UNMASKED_RENDERER_WEBGL):""})()}),dispose:()=>{o&&o.dispose(),i.dispose();for(let m of h)m.target&&m.target.dispose();T&&!u&&T.dispose()}}}export{uS as create,kr as rowsWhere};
