import{d as m}from"./chunk-PT5QFMPO.js";var t=(e,a,r,s=0)=>({label:e,min:a,max:r,default:s}),u={warmth:t("Warmth",-1,1),contrast:t("Contrast",-.5,.5),lift:t("Lifted blacks",0,.2),vignette:t("Dark corners",0,1),letterbox:t("Letterbox",0,4),k1:t("Barrel or pincushion",-.5,.5),ca:t("Colour fringes",0,.02),d:t("Panini",0,1),dof:t("Blur by distance",0,1),catEye:t("Swirl",0,1),curvature:t("Curved focus",0,1),bloom:t("Glow",0,3),bloomThreshold:t("Glow begins at",0,1),halation:t("Red glow",0,1),flare:t("Flares",0,1),streak:t("Streak",0,1)},w=["warmth","contrast","lift","vignette","letterbox"],b=40,_={stereographic:"2.0 * atan(r * tan(halfFov * 0.5))",equisolid:"2.0 * asin(min(1.0, r * sin(halfFov * 0.5)))",orthographic:"(r * sin(halfFov) > 1.0 ? 9.0 : asin(r * sin(halfFov)))",rectilinear:"atan(r * tan(halfFov))"},x=(e,a)=>`vec2 ray(vec2 p) {
${a?`  float den = 1.0 + n_k1 * dot(p, p) / (aspect * aspect + 1.0);
  if (!(den > 0.05)) return vec2(1e9);
  p /= den;
`:""}${e==="panini"?`  vec2 v = p * tan(halfFov);
  float k = v.x / (n_d + 1.0), lam = atan(k) + asin(clamp(k * n_d / sqrt(1.0 + k * k), -1.0, 1.0));
  if (abs(lam) > 1.396263) return vec2(1e9);
  return vec2(tan(lam), v.y * (n_d + cos(lam)) / (n_d + 1.0) / cos(lam));`:`  float r = length(p);
  if (r < 1e-9) return vec2(0.0);
  float th = ${_[e]};
  if (th > 1.396263) return vec2(1e9);
  return p * (tan(th) / r);`}
}
`,z=`vec3 tone(vec3 v) {
  v = max((v * vec3(1.0 + 0.08 * n_warmth, 1.0, 1.0 - 0.08 * n_warmth) - 0.5) * (1.0 + n_contrast) + 0.5, vec3(0.0));
  return n_lift + (1.0 - n_lift) * v;
}
`,T=(e,a)=>`float coc(float z, float zf) { return min(1.0, abs(1.0 - zf / z) * n_dof); }
vec3 blurred(vec3 sharp, vec2 p, vec2 t, vec2 tr, vec2 tb) {
  float e = 0.008 * tan(halfFov), zf = focus;
  if (zf <= 0.0) zf = (depth(vec2(0.0)) + depth(vec2(e * aspect, 0.0)) + depth(vec2(-e * aspect, 0.0)) + depth(vec2(0.0, e)) + depth(vec2(0.0, -e))) / 5.0;
  float rr = length(p) / sqrt(aspect * aspect + 1.0), scale = 0.05 * tan(halfFov), zc = depth(t);
${e==="cat"?`  zf *= max(0.05, 1.0 - n_curvature * rr * rr);
  vec2 dir = length(p) > 1e-6 ? p / length(p) : vec2(1.0, 0.0);
`:""}  float cc = coc(zc, zf), probe = cc;
  for (int k = 0; k < 4; k++) probe = max(probe, coc(depth(t + scale * vec2(k == 0 ? 1.0 : (k == 1 ? -1.0 : 0.0), k == 2 ? 1.0 : (k == 3 ? -1.0 : 0.0))), zf));
  if (probe < 0.04) return sharp;
  vec3 sum = sharp;
  float n = 1.0;
  for (int i = 0; i < ${b}; i++) {
    float r = sqrt((float(i) + 0.5) / ${b}.0), a = float(i) * 2.39996323;
    vec2 q = r * vec2(cos(a), sin(a));
${e==="oval"?`    q.x *= 0.5;
`:e==="cat"?`    if (length(q + dir * n_catEye * rr) > 1.0) continue;
`:""}    vec2 o = q * scale;
    if (!seen(t + o)) continue;
    float z = depth(t + o), c = coc(z, zf);
    if (z > zc) c = min(c, cc * 2.0);
    vec3 s = toDisplay(picture(t + o));
${a?`    if (n_ca != 0.0 && seen(tr + o) && seen(tb + o)) { s.r = toDisplay(picture(tr + o)).r; s.b = toDisplay(picture(tb + o)).b; }
`:""}    sum += mix(sum / n, s, smoothstep(r - 0.08, r + 0.08, c));
    n += 1.0;
  }
  return sum / n;
}
`,$=({bokeh:e,fringes:a,dof:r})=>`${z}${r?T(e,a):""}vec4 lens(vec2 p) {
  vec2 t = ray(p);
  if ((n_letterbox > 0.0 && abs(p.y) > aspect / n_letterbox) || !seen(t)) return vec4(0.0, 0.0, 0.0, 1.0);
  vec3 c = toDisplay(picture(t));
  vec2 tr = t, tb = t;
${a?`  if (n_ca != 0.0) {
    tr = ray(p * (1.0 + n_ca)); tb = ray(p * (1.0 - n_ca));
    if (!seen(tr)) tr = t;
    if (!seen(tb)) tb = t;
    c.r = toDisplay(picture(tr)).r; c.b = toDisplay(picture(tb)).b;
  }
`:""}${r?`  if (n_dof > 0.0) c = blurred(c, p, t, tr, tb);
`:""}  float f = 1.0 / (1.0 + dot(t, t));
  return vec4(toLight(tone(c * mix(1.0, f * f, n_vignette))), 1.0);
}
`,q=[{id:"bright",size:.25,spare:!0,glsl:`vec4 lens(vec2 p) {
  vec3 c = min(toDisplay(step_glass(p).rgb), vec3(1.0));
  float k = clamp((dot(c, vec3(0.2126, 0.7152, 0.0722)) - n_bloomThreshold) / max(1e-4, 1.0 - n_bloomThreshold), 0.0, 1.0);
  return vec4(c * k * k, 1.0);
}`},{id:"spread",size:.25,spare:!0,glsl:`vec3 at(vec2 u) { return step_bright((u * 2.0 - 1.0) * vec2(aspect, 1.0)).rgb; }
vec4 lens(vec2 p) {
  vec2 u = vec2(p.x / aspect, p.y) * 0.5 + 0.5, mirror = 1.0 - u, away = vec2(0.5) - u;
  vec3 c = at(u) * n_bloom * vec3(1.0 + 0.6 * n_halation, 1.0 - 0.25 * n_halation, 1.0 - 0.6 * n_halation);
  if (n_flare > 0.0) {
    vec3 tints[4] = vec3[4](vec3(1.0, 0.8, 0.6), vec3(0.6, 0.8, 1.0), vec3(0.8, 1.0, 0.7), vec3(1.0, 0.6, 0.9));
    for (int k = 0; k < 4; k++) { vec2 o = fract(mirror + away * 0.35 * float(k)); c += at(o) * pow(max(0.0, 1.0 - length(vec2(0.5) - o) / 0.7071), 2.0) * tints[k] * n_flare * 2.0; }
    vec2 o = fract(mirror + normalize(vec2(0.5) - mirror + 1e-6) * 0.45);
    c += at(o) * pow(max(0.0, 1.0 - length(vec2(0.5) - o) / 0.7071), 5.0) * n_flare * 0.9;
  }
  if (n_streak > 0.0) {
    vec3 s = vec3(0.0);
    for (int k = 1; k <= 16; k++) { vec2 o = vec2(float(k) * 0.02 / aspect, 0.0); s += (at(u + o) + at(u - o)) * (1.0 - float(k) / 17.0); }
    c += s / 8.0 * 3.0 * vec3(0.45, 0.65, 1.0) * n_streak;
  }
  return vec4(c, 1.0);
}`},...[["across","spread","vec2(o, 0.0)"],["down","across","vec2(0.0, o)"]].map(([e,a,r])=>({id:e,size:.25,spare:!0,glsl:`vec4 lens(vec2 p) {
  vec3 c = vec3(0.0);
  float n = 0.0;
  for (int i = -8; i <= 8; i++) { float x = float(i) / 8.0, o = x * 0.06, w = exp(-4.5 * x * x); c += step_${a}(p + ${r}).rgb * w; n += w; }
  return vec4(c / n, 1.0);
}`})),{id:"together",size:1,glsl:"vec4 lens(vec2 p) { return vec4(toLight(toDisplay(step_glass(p).rgb) + step_down(p).rgb), 1.0); }"}];function o(e,a,r,s,{kind:i="rectilinear",bokeh:f="disc",...c}={}){let h=(...n)=>n.some(y=>c[y]),v=h("bloom","flare","streak"),l=new Set([...w,...Object.keys(c)]);if(v)for(let n of["bloom","bloomThreshold","halation","flare","streak"])l.add(n);f==="cat"&&l.add("curvature");let k={bloomThreshold:.7,...c},p="k1"in c,d=h("dof");return{door:1,id:e,version:1,mend:0,label:a,about:r,fov:s,numbers:Object.fromEntries(Object.keys(u).filter(n=>l.has(n)).map(n=>[n,{...u[n],default:k[n]??0}])),reads:d?["depth"]:[],...p||i!=="rectilinear"?{ray:{glsl:x(i,p)}}:{},steps:[{id:"glass",size:1,glsl:$({bokeh:f,fringes:"ca"in c,dof:d})},...v?q:[]]}}var g=[o("pinhole","Pinhole (no lens)","The splats as drawn: straight lines, nothing added",null),o("panini-game","Wide view without stretching (Panini)","Verticals straight, the sideways stretch of a wide angle taken out",100,{kind:"panini",d:1}),o("fisheye-stereo","Fisheye 8 mm, stereographic (Samyang style)","A full-frame fisheye that keeps shapes: lines bow, faces do not stretch",110,{kind:"stereographic",vignette:.25,ca:.002}),o("fisheye-circular","Circular fisheye 8 mm, equisolid (Nikkor / Sigma style)","The round picture of a circular fisheye, dark beyond 160 degrees",150,{kind:"equisolid",vignette:.35,ca:.003}),o("fisheye-op","Orthographic fisheye 10 mm OP (Nikkor style)","The bubble: the centre large, the edge compressed hard",150,{kind:"orthographic",vignette:.2,ca:.002}),o("anamorphic","Anamorphic 2x, scope 2.39 : 1 (Panavision style)","The cinema frame: a gentle barrel, soft corners, tall oval blur, the blue streak across lights, the wide letterbox",46,{k1:-.04,vignette:.3,ca:.0025,warmth:.15,contrast:-.05,lift:.02,letterbox:2.39,dof:.35,bokeh:"oval",streak:.7,flare:.15,bloomThreshold:.7}),o("cooke","Warm and soft (Cooke style)","Warm mids, lifted shadows, a warm glow around the light, a gentle fall-off, soft backgrounds",null,{warmth:.45,contrast:-.1,lift:.035,vignette:.25,ca:.0015,dof:.25,bloom:1.2,bloomThreshold:.6,halation:.6}),o("summicron","Creamy 50 mm (Summicron style)","A clean, even disc of blur: the subject stands out, the background melts",40,{dof:.6,bokeh:"disc",vignette:.15,contrast:.03}),o("zeiss","Clean and neutral (Zeiss style)","Cool, contrasty, almost no fall-off",null,{warmth:-.15,contrast:.08,vignette:.1}),o("helios","Vintage Soviet 58 mm (Helios 44-2 style)","The swirl: blur turning around the centre, strong fall-off, colour fringes, warm and low in contrast",40,{k1:-.02,vignette:.55,ca:.004,warmth:.25,contrast:-.08,lift:.03,dof:.7,bokeh:"cat",catEye:.6,bloom:.8,bloomThreshold:.65,halation:.3,flare:.3}),o("petzval","Portrait 85 mm (Petzval style)","The sharp centre that falls away fast, swirling blur, a slight pincushion and a heavy fall-off",30,{k1:.03,vignette:.6,ca:.0035,warmth:.2,lift:.02,dof:.6,bokeh:"cat",catEye:.4,curvature:.7})].map(m),L=e=>{let a=g.find(r=>r.id===e);if(!a)throw new Error(`no lens called ${e} (there are: ${g.map(r=>r.id).join(", ")})`);return a};export{g as a,L as b};
