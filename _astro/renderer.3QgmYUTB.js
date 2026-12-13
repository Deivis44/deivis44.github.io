var e=Math.PI*2;function t(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function n(e,t){return[e[0]+t[0],e[1]+t[1],e[2]+t[2]]}function r(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function i(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function a(e){return Math.hypot(e[0],e[1],e[2])}function o(e){let t=a(e)||1;return[e[0]/t,e[1]/t,e[2]/t]}function s(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function c(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function l(e,t,n,r,i){let a=1-i,o=a*a,s=i*i,c=o*a,l=s*i;return[c*e[0]+3*o*i*t[0]+3*a*s*n[0]+l*r[0],c*e[1]+3*o*i*t[1]+3*a*s*n[1]+l*r[1],c*e[2]+3*o*i*t[2]+3*a*s*n[2]+l*r[2]]}function u(e,t,n,r){let i=Math.max(0,(e[1]+.35)*.24),a=i*i,o=Math.sin(t*.92+e[0]*.85+e[2]*.65)*.085+Math.sin(t*1.67+e[1]*1.15-e[0]*.4)*.028,s=Math.cos(t*.78+e[2]*.9-e[0]*.55)*.072+Math.sin(t*1.43+e[1]*.95+e[2]*.5)*.024,c=-.02*(o*o+s*s)*14;return[o*a*n+y(e,r,a),c*a*n,s*a*n]}var d={stargazer:{throat:[.58,.94,.26],mid:[.92,.08,.44],edge:[1,.93,.96],spot:[.32,.01,.12],anther:[.88,.3,.05],spotDensity:.95,reflex:.88},casablanca:{throat:[.52,.88,.24],mid:[.88,.9,.88],edge:[1,1,.98],spot:[.54,.64,.4],anther:[.9,.34,.06],spotDensity:.22,reflex:.92},sorbonne:{throat:[.64,.92,.34],mid:[.96,.26,.62],edge:[1,.82,.9],spot:[.42,.03,.2],anther:[.88,.32,.06],spotDensity:.82,reflex:.82},saffron:{throat:[.74,.96,.2],mid:[.98,.68,.08],edge:[1,.9,.42],spot:[.44,.12,.02],anther:[.82,.22,.04],spotDensity:.78,reflex:.76},coral:{throat:[.98,.84,.18],mid:[.96,.28,.1],edge:[1,.62,.32],spot:[.28,.03,.02],anther:[.78,.18,.04],spotDensity:.96,reflex:.88},ruby:{throat:[.76,.9,.24],mid:[.84,.06,.12],edge:[.98,.26,.3],spot:[.2,.01,.04],anther:[.92,.38,.06],spotDensity:.72,reflex:.8},blushWhite:{throat:[.6,.9,.28],mid:[.98,.72,.8],edge:[1,.96,.98],spot:[.52,.12,.24],anther:[.88,.32,.06],spotDensity:.48,reflex:.85},moonlit:{throat:[.46,.82,.6],mid:[.72,.82,.88],edge:[.96,.98,1],spot:[.32,.44,.54],anther:[.82,.74,.48],spotDensity:.42,reflex:.88},silverJade:{throat:[.36,.76,.5],mid:[.56,.72,.78],edge:[.88,.94,.96],spot:[.24,.38,.44],anther:[.86,.76,.48],spotDensity:.52,reflex:.84}},f=[{name:`heirloom`,foliageTint:[.24,.64,.28],foliageTip:[.5,.84,.36],mapping:[`stargazer`,`ruby`,`sorbonne`,`casablanca`,`saffron`,`coral`,`saffron`,`stargazer`,`casablanca`,`sorbonne`,`ruby`,`saffron`,`ruby`,`stargazer`,`sorbonne`,`saffron`,`casablanca`,`coral`]},{name:`casablanca`,foliageTint:[.18,.56,.26],foliageTip:[.44,.78,.36],mapping:[`casablanca`,`casablanca`,`blushWhite`,`casablanca`,`casablanca`,`blushWhite`,`casablanca`,`casablanca`,`casablanca`,`blushWhite`,`casablanca`,`casablanca`,`casablanca`,`blushWhite`,`casablanca`,`casablanca`,`casablanca`,`blushWhite`]},{name:`stargazer`,foliageTint:[.2,.58,.26],foliageTip:[.46,.78,.34],mapping:[`stargazer`,`ruby`,`sorbonne`,`stargazer`,`blushWhite`,`stargazer`,`sorbonne`,`ruby`,`stargazer`,`sorbonne`,`stargazer`,`blushWhite`,`stargazer`,`ruby`,`sorbonne`,`stargazer`,`blushWhite`,`stargazer`]},{name:`nocturne`,foliageTint:[.22,.44,.38],foliageTip:[.44,.66,.58],mapping:[`moonlit`,`silverJade`,`moonlit`,`moonlit`,`silverJade`,`moonlit`,`moonlit`,`silverJade`,`moonlit`,`silverJade`,`moonlit`,`moonlit`,`silverJade`,`moonlit`,`silverJade`,`moonlit`,`moonlit`,`silverJade`]}];function p(n){let a=t(20261127),c=[{tip:[.04,2.52,.86],dir:[.05,.2,.98],scale:.96,roll:.2,growStart:0,growEnd:.28,bloomStart:.3,bloomDur:.34,maxBloom:1},{tip:[-.05,3.68,.26],dir:[-.04,.36,.93],scale:.92,roll:-.32,growStart:.02,growEnd:.34,bloomStart:.36,bloomDur:.35,maxBloom:1},{tip:[-1.29,2.17,.53],dir:[-.49,.18,.85],scale:.86,roll:.42,growStart:.01,growEnd:.3,bloomStart:.33,bloomDur:.34,maxBloom:1},{tip:[1.3,2.67,.53],dir:[.44,.22,.86],scale:.88,roll:-.26,growStart:.02,growEnd:.31,bloomStart:.35,bloomDur:.34,maxBloom:1},{tip:[-.4,1.43,.89],dir:[-.3,.2,.93],scale:.59,roll:.55,growStart:0,growEnd:.25,bloomStart:.27,bloomDur:.34,maxBloom:1},{tip:[.64,1.52,.9],dir:[.48,.04,.88],scale:.82,roll:-.48,growStart:.03,growEnd:.27,bloomStart:.38,bloomDur:.34,maxBloom:1},{tip:[-1.14,3.3,.01],dir:[-.59,.42,.7],scale:.65,roll:.12,growStart:.04,growEnd:.35,bloomStart:.4,bloomDur:.35,maxBloom:1},{tip:[1.07,3.55,-.2],dir:[.65,.43,.65],scale:.52,roll:-.15,growStart:.04,growEnd:.35,bloomStart:.42,bloomDur:.35,maxBloom:1},{tip:[-.94,2.52,-.78],dir:[-.68,.26,-.68],scale:.88,roll:.28,growStart:.02,growEnd:.32,bloomStart:.35,bloomDur:.34,maxBloom:1},{tip:[.94,2.56,-.76],dir:[.7,.24,-.67],scale:.86,roll:-.36,growStart:.03,growEnd:.33,bloomStart:.37,bloomDur:.34,maxBloom:1},{tip:[.02,2.96,-1],dir:[.02,.28,-.96],scale:.92,roll:.08,growStart:.02,growEnd:.34,bloomStart:.34,bloomDur:.35,maxBloom:1},{tip:[-.08,1.78,-.94],dir:[-.08,.1,-.99],scale:.82,roll:-.22,growStart:.01,growEnd:.28,bloomStart:.39,bloomDur:.34,maxBloom:1},{tip:[-.42,4.34,-.06],dir:[-.24,.93,.26],scale:.72,roll:.2,growStart:.06,growEnd:.38,bloomStart:.46,bloomDur:.32,maxBloom:.08,isBud:!0},{tip:[.46,4.24,-.12],dir:[.28,.9,.32],scale:.72,roll:-.4,growStart:.07,growEnd:.39,bloomStart:.48,bloomDur:.34,maxBloom:.26,isBud:!0},{tip:[-1.32,3.74,-.22],dir:[-.62,.72,.32],scale:.7,roll:.65,growStart:.06,growEnd:.38,bloomStart:.47,bloomDur:.35,maxBloom:.42,isBud:!0},{tip:[1.32,3.68,-.18],dir:[.64,.7,.32],scale:.7,roll:-.55,growStart:.07,growEnd:.39,bloomStart:.5,bloomDur:.32,maxBloom:.12,isBud:!0},{tip:[.04,4.18,-.68],dir:[.04,.8,-.6],scale:.72,roll:.1,growStart:.07,growEnd:.39,bloomStart:.48,bloomDur:.34,maxBloom:.3,isBud:!0},{tip:[-1.38,2.8,.16],dir:[-.82,.44,.36],scale:.68,roll:.3,growStart:.05,growEnd:.36,bloomStart:.46,bloomDur:.36,maxBloom:.48,isBud:!0}],u=[],d=[],f=[],p=n?new Set([0,1,2,3,4,6,9,12,13,15]):new Set([0,1,2,3,4,6,7,9,12,13,15,17]);c.forEach((t,c)=>{if(!p.has(c))return;let m=n?[t.tip[0]*.87,t.tip[1],t.tip[2]]:t.tip,h=o(t.dir),g=Math.atan2(m[2],m[0])+(a()-.5)*.28,_=.05+a()*.14,v=[Math.cos(g)*_,-.38-a()*.08,Math.sin(g)*_],y=v[1]+(m[1]-v[1])*(.42+a()*.08),b=[v[0]+(m[0]-v[0])*.3+(a()-.5)*.12,y,v[2]+(m[2]-v[2])*.3+(a()-.5)*.12],x=r(m,i(o(s([0,1,0],h,t.isBud?.42:.56)),(t.isBud?.58:.72)*(.9+a()*.2)));u.push({p0:v,p1:b,p2:x,p3:m,baseRadius:t.isBud?.028:.036+t.scale*.008,tipRadius:t.isBud?.014:.019,growStart:t.growStart,growEnd:t.growEnd,shade:.82+a()*.34}),d.push({stemId:u.length-1,facing:h,scale:t.scale,roll:t.roll,bloomStart:t.bloomStart,bloomDur:t.bloomDur,maxBloom:t.maxBloom,seed:a()*100});let S=t.isBud?3:4,ee=a()*e;for(let n=0;n<S;n++){let r=.2+n/S*.52+a()*.05,i=l(v,b,x,m,r),s=ee+n*2.39996323+(a()-.5)*.3,c=o([i[0]+Math.cos(s)*.65,0,i[2]+Math.sin(s)*.65]),u=Math.atan2(c[2],c[0]),d=Math.min(1,Math.max(0,(i[1]+.2)/3.8)),p=(.98-d*.36)*(.88+a()*.28),h=p*(.17+a()*.045);f.push({tAttach:r,p0:v,p1:b,p2:x,p3:m,growStart:t.growStart+(t.growEnd-t.growStart)*(r*.85),growEnd:t.growStart+(t.growEnd-t.growStart)*Math.min(1,r*.85+.26),azimuth:u,pitch:.42+d*.22+(a()-.5)*.16,arch:.58+a()*.45,length:p,width:h,twist:(a()-.5)*.55,shade:.76+a()*.44,phase:a()*e,isBasal:!1})}});let m=n?12:18;for(let t=0;t<m;t++){let n=t<12?0:1,r=t/m*e+(a()-.5)*.26,i=.06+n*.1+a()*.08,o=[Math.cos(r)*i,-.36+a()*.18,Math.sin(r)*i];f.push({rootPos:o,growStart:a()*.07,growEnd:.18+a()*.14,azimuth:r,pitch:n===0?.2+a()*.28:.42+a()*.38,arch:.62+a()*.62,length:n===0?1.55+a()*.72:1.05+a()*.58,width:.13+a()*.055,twist:(a()-.5)*.5,shade:.72+a()*.48,phase:a()*e,isBasal:!0})}return{stems:u,flowers:d,leaves:f}}function m(t=8,n=32){let r=[],i=[];for(let i=0;i<=n;i++){let a=i/n;for(let n=0;n<=t;n++){let i=n/t*e;r.push(i,a)}}let a=t+1;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let t=e*a+n,r=t+1,o=(e+1)*a+n,s=o+1;i.push(t,o,r,r,o,s)}return{vertices:new Float32Array(r),indices:new Uint16Array(i)}}function h(e=6,t=14){let n=[],r=[];for(let r=0;r<=t;r++){let i=r/t;for(let t=0;t<=e;t++){let r=t/e*2-1;n.push(r,i)}}let i=e+1;for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*i+t,a=e+1,o=(n+1)*i+t,s=o+1;r.push(e,a,o,a,s,o)}return{vertices:new Float32Array(n),indices:new Uint16Array(r)}}function g(e=14,t=22){let n=[],r=[],i=e+1,a=(t+1)*i;for(let o=0;o<6;o++){let s=+(o%2==1),c=o*a;for(let r=0;r<=t;r++){let i=r/t;for(let t=0;t<=e;t++){let r=t/e*2-1;n.push(r,i,o,s)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=c+n*i+t,a=e+1,o=c+(n+1)*i+t,s=o+1;r.push(e,a,o,a,s,o)}}return{vertices:new Float32Array(n),indices:new Uint16Array(r)}}function _(){let t=[],n=[],r=[];function i(e,r,i,a,o,s,c){let l=t.length/3;return t.push(e,r,i),n.push(a,o,s,c),l}function a(e,n,i,a=!1){let o=t.length/3,s=e+1;for(let t=0;t<=n;t++){let r=t/n;for(let t=0;t<=e;t++)i(t/e,r)}for(let t=0;t<n;t++)for(let n=0;n<e;n++){let e=o+t*s+n,i=e+1,c=o+(t+1)*s+n,l=c+1;a?r.push(e,c,i,i,c,l):r.push(e,i,c,i,l,c)}}a(10,6,(t,n)=>{let r=t*e,a=-.09+n*.15,o=.022+.048*Math.sin(n*Math.PI*.72);i(Math.cos(r)*o,a,Math.sin(r)*o,0,0,t,n)},!0);for(let t=0;t<6;t++)a(6,12,(n,r)=>{i(n*e,r,.0155*(1-.42*r),1,t,n,r)},!0),a(10,10,(n,r)=>{let a=n*e,o=r*Math.PI,s=-Math.cos(o),c=Math.sin(o),l=1-.22*Math.abs(Math.sin(a));i(s*.115,Math.sin(a)*c*.036*l+(1-s*s)*.016,Math.cos(a)*c*.028*l,2,t,s*.5+.5,Math.sin(a)*.5+.5)},!1);a(7,14,(t,n)=>{i(t*e,n,.021*(1-.18*n)+.012*n**5,3,0,t,n)},!0);for(let t=0;t<3;t++){let n=t/3*e,r=Math.cos(n)*.026,o=Math.sin(n)*.026;a(8,6,(n,a)=>{let s=n*e,c=a*Math.PI,l=Math.sin(c);i(r+Math.cos(s)*l*.028,Math.cos(c)*.024,o+Math.sin(s)*l*.028,4,t,n,a)},!1)}return{positions:new Float32Array(t),meta:new Float32Array(n),indices:new Uint16Array(r)}}function v(e,t,n,r,i,a,l){let u=Math.min(1,Math.max(0,a*1.15)),d=u*u*(3-2*u),f=o(s(o(s(n,r,.45)),r,d)),p=o(c(Math.abs(f[1])>.92?[0,0,1]:[0,1,0],f)),m=c(p,f),h=Math.cos(i),g=Math.sin(i),_=[p[0]*h+m[0]*g,p[1]*h+m[1]*g,p[2]*h+m[2]*g],v=[-p[0]*g+m[0]*h,-p[1]*g+m[1]*h,-p[2]*g+m[2]*h];return e[0]=_[0]*l,e[1]=_[1]*l,e[2]=_[2]*l,e[3]=0,e[4]=f[0]*l,e[5]=f[1]*l,e[6]=f[2]*l,e[7]=0,e[8]=v[0]*l,e[9]=v[1]*l,e[10]=v[2]*l,e[11]=0,e[12]=t[0],e[13]=t[1],e[14]=t[2],e[15]=1,e}function y(e,t,n){let r=e[0]-t[0],i=e[1]-t[1];return t[2]*Math.exp(-1.35*(r*r+i*i))*n}var b=`
  uniform vec3 uBreeze;
  vec3 evalWind(vec3 pos, float time, float strength) {
    float h = max(0.0, (pos.y + 0.35) * 0.24);
    float flex = h * h;
    float wx =
      sin(time * 0.92 + pos.x * 0.85 + pos.z * 0.65) * 0.085 +
      sin(time * 1.67 + pos.y * 1.15 - pos.x * 0.40) * 0.028;
    float wz =
      cos(time * 0.78 + pos.z * 0.90 - pos.x * 0.55) * 0.072 +
      sin(time * 1.43 + pos.y * 0.95 + pos.z * 0.50) * 0.024;
    float wy = -0.02 * (wx * wx + wz * wz) * 14.0;
    vec2 delta = pos.xy - uBreeze.xy;
    float breeze = uBreeze.z * exp(-1.35 * dot(delta, delta)) * flex;
    return vec3(wx, wy, wz) * (flex * strength) + vec3(breeze, 0.0, 0.0);
  }
`,x=`
  uniform vec3 uKeyLightDir;
  uniform vec3 uRimLightDir;
  uniform vec3 uCameraPos;

  float encodeLinearDepth(float viewZ) {
    return clamp((-viewZ - 1.6) / 11.5, 0.0, 1.0);
  }

  vec3 shadeBotanical(
    vec3 baseColor,
    vec3 worldPos,
    vec3 N,
    float sssWeight,
    float specStrength,
    float shininess,
    float ao,
    vec3 sssTint
  ) {
    vec3 V = normalize(uCameraPos - worldPos);
    vec3 L1 = normalize(uKeyLightDir);
    vec3 L2 = normalize(uRimLightDir);

    // Sculptural macro-botanical lighting:
    // 1) Directional 3/4 key light for strong 3D form modeling
    float diff1 = smoothstep(-0.18, 1.0, dot(N, L1));
    // 2) Soft camera-axis botanical macro ring-fill (lights open blooms smoothly from any orbit angle
    //    while curving edges turn naturally into shadow!)
    float macroFill = pow(max(dot(N, V), 0.0), 1.35) * 0.48;
    // 3) Cool-warm rim light for 3D silhouette lift
    float diff2 = max(dot(N, L2), 0.0) * 0.42;

    // Subsurface scattering (transmitted warm glow on thin backlit margins)
    vec3 backDir1 = normalize(-L1 + N * 0.42);
    vec3 backDir2 = normalize(-L2 + N * 0.35);
    float sss1 = pow(clamp(dot(V, backDir1), 0.0, 1.0), 2.8) * 0.42;
    float sss2 = pow(clamp(dot(V, backDir2), 0.0, 1.0), 2.4) * 0.58;
    vec3 sss = sssTint * (sss1 + sss2) * sssWeight;

    // Crisp Blinn-Phong waxy highlight along curved ridges & midribs
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), shininess) * specStrength;

    // Velvety botanical Fresnel rim tracing curled petal edges in 3D space
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    vec3 rimGlow = mix(baseColor, vec3(1.0), 0.25) * fresnel * (0.24 + 0.38 * diff2);

    // Controlled hemisphere ambient so throats & overlaps keep crisp chiaroscuro depth
    float hemi = N.y * 0.5 + 0.5;
    vec3 ambient = mix(vec3(0.08, 0.09, 0.10), vec3(0.16, 0.17, 0.19), hemi) * baseColor;

    vec3 direct = baseColor * (
      diff1 * vec3(1.12, 1.08, 1.02) +
      macroFill * vec3(1.00, 0.99, 0.98) +
      diff2 * vec3(0.36, 0.42, 0.50)
    );

    vec3 color = (ambient + direct + sss + rimGlow) * ao + vec3(1.0, 0.98, 0.94) * spec1 * ao;
    return color;
  }
`,S=`#version 300 es
  precision highp float;

  layout(location = 0) in vec2 aTube; // (angle, tAlong 0..1)

  uniform mat4 uView;
  uniform mat4 uProj;
  uniform vec3 uP0;
  uniform vec3 uP1;
  uniform vec3 uP2;
  uniform vec3 uP3;
  uniform vec2 uRadii; // (baseRadius, tipRadius)
  uniform float uGrow;
  uniform float uTime;
  uniform float uWindStrength;
  uniform float uShade;

  out vec3 vWorldPos;
  out vec3 vNormal;
  out vec3 vViewPos;
  out vec2 vUV;
  out float vShade;

  ${b}

  vec3 evalBezier(float t) {
    float u = 1.0 - t;
    return u*u*u*uP0 + 3.0*u*u*t*uP1 + 3.0*u*t*t*uP2 + t*t*t*uP3;
  }

  vec3 evalBezierTan(float t) {
    float u = 1.0 - t;
    vec3 d = 3.0*u*u*(uP1 - uP0) + 6.0*u*t*(uP2 - uP1) + 3.0*t*t*(uP3 - uP2);
    return normalize(d + vec3(0.0, 1e-4, 0.0));
  }

  void main() {
    float angle = aTube.x;
    float tRaw = aTube.y;
    float t = tRaw * max(uGrow, 0.001);

    vec3 center = evalBezier(t);
    vec3 tanDir = evalBezierTan(t);

    // Apply wind & finite-difference tangent adjustment
    vec3 w0 = evalWind(center, uTime, uWindStrength);
    vec3 cNext = evalBezier(min(1.0, t + 0.015));
    vec3 wNext = evalWind(cNext, uTime, uWindStrength);
    vec3 movedCenter = center + w0;
    vec3 movedTan = normalize((cNext + wNext) - movedCenter + tanDir * 1e-3);

    // Orthonormal frame along stem
    vec3 ref = abs(movedTan.y) > 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    vec3 right = normalize(cross(ref, movedTan));
    vec3 fwd = cross(movedTan, right);

    float tipTaper = smoothstep(1.0, 0.92, tRaw);
    float rad = mix(uRadii.x, uRadii.y, t) * (0.25 + 0.75 * tipTaper) * smoothstep(0.0, 0.06, uGrow);
    vec3 radialN = cos(angle) * right + sin(angle) * fwd;

    vec3 worldPos = movedCenter + radialN * rad;
    vec4 viewPos = uView * vec4(worldPos, 1.0);

    vWorldPos = worldPos;
    vNormal = normalize(radialN);
    vViewPos = viewPos.xyz;
    vUV = vec2(angle / 6.2831853, t);
    vShade = uShade;

    gl_Position = uProj * viewPos;
  }
`,ee=`#version 300 es
  precision highp float;

  in vec3 vWorldPos;
  in vec3 vNormal;
  in vec3 vViewPos;
  in vec2 vUV;
  in float vShade;

  uniform mat4 uView;
  uniform vec3 uFoliageBase;
  uniform vec3 uFoliageTip;

  layout(location = 0) out vec4 fragColor;
  layout(location = 1) out vec4 fragMeta;

  ${x}

  void main() {
    vec3 N = normalize(vNormal);
    float striation = 0.92 + 0.08 * sin(vUV.x * 50.265);
    vec3 albedo = mix(uFoliageBase * 0.76, uFoliageTip * 0.88, smoothstep(0.05, 0.92, vUV.y));
    albedo *= vShade * striation;

    float ao = mix(0.55, 1.0, smoothstep(0.0, 0.35, vUV.y));
    vec3 lit = shadeBotanical(albedo, vWorldPos, N, 0.35, 0.28, 36.0, ao, albedo * 1.15);

    vec3 viewN = normalize(mat3(uView) * N);
    fragColor = vec4(lit, 1.0);
    fragMeta = vec4(viewN.xy * 0.5 + 0.5, encodeLinearDepth(vViewPos.z), 0.20);
  }
`,te=`#version 300 es
  precision highp float;

  layout(location = 0) in vec2 aLeafUV; // u (-1..1), v (0..1)

  uniform mat4 uView;
  uniform mat4 uProj;
  uniform vec3 uRootPos;
  uniform vec4 uParams;   // (azimuth, pitch, arch, twist)
  uniform vec4 uDims;     // (length, width, grow, phase)
  uniform float uTime;
  uniform float uWindStrength;
  uniform float uShade;

  out vec3 vWorldPos;
  out vec3 vNormal;
  out vec3 vViewPos;
  out vec2 vUV;
  out float vShade;

  ${b}

  vec3 evalLeafLocal(float u, float v, float grow) {
    float len = uDims.x * grow;
    float wid = uDims.y * smoothstep(0.0, 0.45, grow);
    float pitch = mix(0.10, uParams.y, smoothstep(0.0, 1.0, grow));
    float arch = uParams.z * smoothstep(0.12, 1.0, grow);
    float twist = uParams.w * v * grow;

    // Authentic lanceolate Lilium leaf contour: narrow base, broad lower-mid, acuminate sharp point
    float vShape = pow(sin(pow(clamp(v, 0.0001, 0.9999), 0.68) * 3.14159265), 0.85);
    float halfW = wid * (0.14 * (1.0 - v) * smoothstep(0.0, 0.12, v) + vShape);

    // Centerline graceful parabolic arch upward then drooping gently with gravity
    float s = v * len;
    float pitchRad = pitch + arch * v * 1.05;
    // Analytical approximation of arched centerline
    float r = s * sin(pitch + arch * v * 0.52);
    float y = s * cos(pitch + arch * v * 0.52);

    // Transverse V-fold trough & subtle midrib ridge
    float absU = abs(u);
    float lateral = u * halfW;
    float vFold = (pow(absU, 1.55) * 0.22 - exp(-u * u * 30.0) * 0.05) * halfW;

    // Apply slight longitudinal botanical twist
    float ct = cos(twist);
    float st = sin(twist);
    float lx = lateral * ct - vFold * st;
    float ly = lateral * st + vFold * ct;

    // Map into leaf radial-up frame (r outward along +Z_leaf, y along +Y_leaf, lateral along +X_leaf)
    vec3 normUp = vec3(0.0, sin(pitchRad), -cos(pitchRad));

    // Gentle per-leaf breeze flutter
    float flutter = sin(uTime * 1.85 + uDims.w + v * 2.4) * 0.045 * v * v * uWindStrength * grow;

    vec3 p = vec3(lx, y, r) + normUp * (ly + flutter);
    return p;
  }

  vec3 rotateAzimuth(vec3 p, float az) {
    float ca = cos(az);
    float sa = sin(az);
    // Local +Z points along (cos(az), 0, sin(az)), local +X along (-sin(az), 0, cos(az))
    return vec3(
      p.z * ca - p.x * sa,
      p.y,
      p.z * sa + p.x * ca
    );
  }

  void main() {
    float u = aLeafUV.x;
    float v = aLeafUV.y;
    float grow = max(uDims.z, 0.001);
    float az = uParams.x;

    vec3 pC = evalLeafLocal(u, v, grow);
    float epsU = 0.04;
    float epsV = 0.025;
    float u0 = clamp(u - epsU, -1.0, 1.0);
    float u1 = clamp(u + epsU, -1.0, 1.0);
    float v0 = clamp(v - epsV, 0.0, 1.0);
    float v1 = clamp(v + epsV, 0.0, 1.0);

    vec3 dPdu = evalLeafLocal(u1, v, grow) - evalLeafLocal(u0, v, grow);
    vec3 dPdv = evalLeafLocal(u, v1, grow) - evalLeafLocal(u, v0, grow);
    vec3 localN = normalize(cross(dPdv, dPdu) + vec3(0.0, 1e-4, 0.0));

    vec3 worldOffset = rotateAzimuth(pC, az);
    vec3 worldPos = uRootPos + worldOffset;
    // Add smooth differential wind across leaf length
    vec3 rootWind = evalWind(uRootPos, uTime, uWindStrength);
    vec3 tipWind = evalWind(worldPos, uTime, uWindStrength);
    worldPos += mix(vec3(0.0), tipWind - rootWind, v * 0.85);

    vec3 worldN = normalize(rotateAzimuth(localN, az));
    vec4 viewPos = uView * vec4(worldPos, 1.0);

    vWorldPos = worldPos;
    vNormal = worldN;
    vViewPos = viewPos.xyz;
    vUV = vec2(u, v);
    vShade = uShade;

    gl_Position = uProj * viewPos;
  }
`,ne=`#version 300 es
  precision highp float;

  in vec3 vWorldPos;
  in vec3 vNormal;
  in vec3 vViewPos;
  in vec2 vUV;
  in float vShade;

  uniform mat4 uView;
  uniform vec3 uFoliageBase;
  uniform vec3 uFoliageTip;

  layout(location = 0) out vec4 fragColor;
  layout(location = 1) out vec4 fragMeta;

  ${x}

  void main() {
    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;

    float absU = abs(vUV.x);
    float v = vUV.y;

    // Parallel monocot lily leaf veins + glowing lighter central midvein
    float veins = 0.91 + 0.09 * cos(absU * 26.0);
    float midvein = exp(-vUV.x * vUV.x * 48.0);
    vec3 albedo = mix(uFoliageBase, uFoliageTip, smoothstep(0.08, 0.92, v));
    albedo = mix(albedo, uFoliageTip * 1.24, midvein * 0.36);
    if (!gl_FrontFacing) albedo *= 0.84;
    albedo *= vShade * veins;

    float ao = mix(0.62, 1.0, smoothstep(0.0, 0.28, v));
    vec3 lit = shadeBotanical(
      albedo,
      vWorldPos,
      N,
      0.58,
      gl_FrontFacing ? 0.38 : 0.14,
      42.0,
      ao,
      uFoliageTip * 1.1
    );

    vec3 viewN = normalize(mat3(uView) * N);
    fragColor = vec4(lit, 1.0);
    fragMeta = vec4(viewN.xy * 0.5 + 0.5, encodeLinearDepth(vViewPos.z), 0.40);
  }
`,re=`#version 300 es
  precision highp float;

  layout(location = 0) in vec4 aTepal; // (u -1..1, v 0..1, tepalIndex 0..5, isInner 0/1)

  uniform mat4 uView;
  uniform mat4 uProj;
  uniform mat4 uHeadMatrix;
  uniform float uBloom;       // 0 = tight pointed lily bud, 1 = full Oriental reflexed bloom
  uniform float uBudGrow;     // 0..1 bud emergence scale at stem tip
  uniform float uReflex;      // cultivar backward curl intensity
  uniform float uSeed;
  uniform float uTime;
  uniform float uWindStrength;

  out vec3 vWorldPos;
  out vec3 vNormal;
  out vec3 vViewPos;
  out vec4 vPetalData; // (u, v, isInner, localOpen)

  const float PI = 3.14159265359;

  float easeOutCubic(float x) {
    float inv = 1.0 - clamp(x, 0.0, 1.0);
    return 1.0 - inv * inv * inv;
  }

  vec3 evalTepalPoint(float u, float v, float tepalIdx, float isInner, float openAmt) {
    float phi = tepalIdx * (PI / 3.0);
    float eOpen = easeOutCubic(openAmt);

    // Arc-length of tepal elongates naturally as bud swells into full open lily
    float petalLen = mix(0.64, 1.08, eOpen) * mix(0.96, 1.04, isInner);

    // Start radius around receptacle (inner whorl nested cleanly inside outer sepals)
    float r = mix(0.022, 0.015, isInner);
    float s = 0.0;

    float baseOpenAng = mix(0.26, 0.19, isInner);
    float flareOpenAng = mix(1.88, 1.72, isInner) + 0.40 * uReflex;
    float extraTipCurl = 0.36 * uReflex;

    // Arc-length-preserving 10-step midpoint integration from base (0) to v
    const int STEPS = 10;
    float dt = v / float(STEPS);
    float angEnd = 0.0;

    for (int i = 0; i < STEPS; i++) {
      float tm = (float(i) + 0.5) * dt;
      // Exact closed bud angle profile: integral_0^1 sin(0.76 * cos(tm*PI)) dt === 0!
      float budAng = 0.76 * cos(tm * PI) * mix(1.0, 0.90, isInner);

      // Open Oriental lily trumpet-to-reflexed-star angle profile
      float openAng = baseOpenAng + flareOpenAng * pow(tm, 1.26) + extraTipCurl * smoothstep(0.50, 1.0, tm);

      // Progressive base-to-tip unpeeling lag so tips reflex gracefully after the cup opens
      float localOpen = smoothstep(0.0, 1.0, clamp(openAmt * 1.26 - tm * 0.26, 0.0, 1.0));
      float ang = mix(budAng, openAng, easeOutCubic(localOpen));
      angEnd = ang;

      r += sin(ang) * dt * petalLen;
      s += cos(ang) * dt * petalLen;
    }

    // Botanical width silhouette of a Lilium tepal (sleek 6-point star separation!)
    float vClamped = clamp(v, 0.0001, 0.9999);
    float bladeProfile = pow(sin(pow(vClamped, 0.72) * PI), 0.80);
    float maxHalfW = mix(0.242, 0.302, isInner);
    float halfW = (0.014 * (1.0 - v) + bladeProfile * maxHalfW) * mix(0.68, 1.0, eOpen);

    // Local basis vectors for this tepal
    vec3 eR = vec3(cos(phi), 0.0, sin(phi));
    vec3 eS = vec3(0.0, 1.0, 0.0);
    vec3 eW = vec3(-sin(phi), 0.0, cos(phi));

    // Inward-facing centerline normal (points toward flower center / front petal face)
    vec3 nIn = -cos(angEnd) * eR + sin(angEnd) * eS;

    // 1) Closed bud cylindrical wrap (seals the 3-ribbed ovoid bud seamlessly)
    float safeR = max(r, 0.035);
    float wrapPhi = phi + u * (halfW / safeR) * 0.92;
    float budKeel = (1.0 - isInner) * 0.016 * exp(-u * u * 16.0) * sin(v * PI);
    vec3 pBud = vec3(cos(wrapPhi) * (r + budKeel), s, sin(wrapPhi) * (r + budKeel));

    // 2) Open bloom 3D sculptural transverse shaping
    float absU = abs(u);
    float wLat = u * halfW;

    // Concave funnel cupping near throat (v < 0.35), transitioning to voluptuous convex arch across blade
    float throatCup = smoothstep(0.45, 0.05, v) * (u * u) * 0.085;
    float bladeArch = -smoothstep(0.18, 0.60, v) * sin(v * PI) * (u * u) * mix(0.068, 0.088, isInner);

    // Crisp botanical central midrib furrow
    float midFurrow = -0.022 * exp(-u * u * 34.0) * (1.0 - 0.35 * v);

    // Delicate scalloped Oriental ruffled margins along outer edges (especially inner petals!)
    float ruffleMask = pow(absU, 2.0) * sin(v * PI) * smoothstep(0.24, 0.92, openAmt);
    float ruffle =
      (sin(v * 25.0 + tepalIdx * 1.7 + uSeed) * 0.028 +
       sin(v * 13.0 + sign(u) * 0.9 + uSeed * 1.3) * 0.014) *
      ruffleMask * mix(0.65, 1.25, isInner);

    // Subtle living breeze flutter at open petal tips
    float flutter =
      sin(uTime * 1.75 + uSeed + tepalIdx * 1.05 + v * 2.1) *
      0.024 * v * v * openAmt * uWindStrength;

    vec3 pOpen =
      eR * r +
      eS * s +
      eW * wLat +
      nIn * (throatCup + bladeArch + midFurrow + ruffle + flutter);

    // Smoothly transition from cylindrical bud wrap into sculptural open blade
    float wrapBlend = smoothstep(0.02, 0.55, openAmt);
    vec3 p = mix(pBud, pOpen, wrapBlend);

    // Smooth bud emergence scaling at the tip of growing stems
    float emerge = smoothstep(0.0, 1.0, uBudGrow);
    float sc = mix(0.02, 1.0, easeOutCubic(emerge));
    return p * sc;
  }

  void main() {
    float u = aTepal.x;
    float v = aTepal.y;
    float tepalIdx = aTepal.z;
    float isInner = aTepal.w;

    // Natural whorl staggering: outer 3 sepals unpeel slightly ahead of inner 3 petals
    float tepalJitter = sin(uSeed * 2.3 + tepalIdx * 2.1) * 0.04;
    float outerOpen = smoothstep(0.02, 0.80, uBloom + tepalJitter);
    float innerOpen = smoothstep(0.14, 0.96, uBloom + tepalJitter);
    float openAmt = mix(outerOpen, innerOpen, isInner);

    vec3 pLocal = evalTepalPoint(u, v, tepalIdx, isInner, openAmt);

    // Exact analytical 3D normal via central finite differences in parametric space
    float epsU = 0.028;
    float epsV = 0.018;
    float u0 = clamp(u - epsU, -1.0, 1.0);
    float u1 = clamp(u + epsU, -1.0, 1.0);
    float v0 = clamp(v - epsV, 0.002, 0.998);
    float v1 = clamp(v + epsV, 0.002, 0.998);

    vec3 dPdu = evalTepalPoint(u1, v, tepalIdx, isInner, openAmt) - evalTepalPoint(u0, v, tepalIdx, isInner, openAmt);
    vec3 dPdv = evalTepalPoint(u, v1, tepalIdx, isInner, openAmt) - evalTepalPoint(u, v0, tepalIdx, isInner, openAmt);
    vec3 nLocal = normalize(cross(dPdu, dPdv) + vec3(0.0, 1e-5, 0.0));

    vec4 worldPos4 = uHeadMatrix * vec4(pLocal, 1.0);
    vec3 worldN = normalize(mat3(uHeadMatrix) * nLocal);
    vec4 viewPos = uView * worldPos4;

    vWorldPos = worldPos4.xyz;
    vNormal = worldN;
    vViewPos = viewPos.xyz;
    vPetalData = vec4(u, v, isInner, openAmt);

    gl_Position = uProj * viewPos;
  }
`,ie=`#version 300 es
  precision highp float;

  in vec3 vWorldPos;
  in vec3 vNormal;
  in vec3 vViewPos;
  in vec4 vPetalData; // (u, v, isInner, openAmt)

  uniform mat4 uView;
  uniform vec3 uColThroat;
  uniform vec3 uColMid;
  uniform vec3 uColEdge;
  uniform vec3 uColSpot;
  uniform float uSpotDensity;
  uniform float uSeed;

  layout(location = 0) out vec4 fragColor;
  layout(location = 1) out vec4 fragMeta;

  ${x}

  // Crisp cellular hash for botanical papillae / freckles
  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453);
  }

  float papillaeSpots(vec2 uv, float seed) {
    vec2 p = uv * vec2(11.0, 22.0) + vec2(seed * 3.7, seed * 1.9);
    vec2 i = floor(p);
    vec2 f = fract(p);
    float best = 1.0;

    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y));
        vec2 rnd = hash22(i + g);
        vec2 diff = g + 0.18 + 0.64 * rnd - f;
        // Elongated slightly along petal length like real lily spots
        diff.x *= 1.35;
        float d = length(diff);
        float spotRad = 0.14 + 0.13 * rnd.x;
        float spot = smoothstep(spotRad, spotRad * 0.35, d) * step(0.32, rnd.y);
        best = min(best, 1.0 - spot);
      }
    }
    return 1.0 - best;
  }

  void main() {
    float u = vPetalData.x;
    float v = vPetalData.y;
    float isInner = vPetalData.z;
    float openAmt = vPetalData.w;
    float absU = abs(u);

    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;

    // 1. Nectar star throat radiating out along central midrib
    float midRibMask = exp(-absU * absU * 14.0);
    float throatMask =
      smoothstep(0.38, 0.04, v) * (0.55 + 0.45 * midRibMask) +
      smoothstep(0.56, 0.14, v) * midRibMask * 0.45;
    throatMask = clamp(throatMask, 0.0, 1.0);

    // 2. Mid-body to crisp outer ruffled margin color transition
    float marginMask = smoothstep(0.64, 0.95, absU) * smoothstep(0.20, 0.52, v);
    float tipMask = smoothstep(0.80, 0.98, v);
    float edgeBlend = clamp(max(marginMask, tipMask * 0.68), 0.0, 1.0);

    vec3 innerAlbedo = mix(uColMid, uColEdge, edgeBlend);
    innerAlbedo = mix(innerAlbedo, uColThroat, throatMask);

    // Crisp bright central midvein streak + subtle fluted shading along midrib
    float midLine = exp(-absU * absU * 75.0) * smoothstep(0.04, 0.22, v) * smoothstep(0.95, 0.52, v);
    float midShade = 1.0 - 0.14 * exp(-pow((absU - 0.14) * 9.0, 2.0)) * smoothstep(0.08, 0.45, v);
    innerAlbedo = mix(innerAlbedo * midShade, mix(uColThroat, uColEdge, 0.50) * 1.12, midLine * 0.38);

    // 3. Authentic monocot longitudinal parallel veins
    float veinWave = cos(absU * 30.0 - v * 2.2);
    float veinFade = smoothstep(0.94, 0.18, absU) * smoothstep(0.06, 0.22, v);
    innerAlbedo *= 1.0 + 0.085 * veinWave * veinFade;

    // 4. Anatomical botanical speckles / raised papillae (bold crisp freckles on inner petal face)
    float spotZone =
      smoothstep(0.11, 0.22, v) *
      smoothstep(0.70, 0.42, v) *
      smoothstep(0.76, 0.18, absU);
    float spotVal = papillaeSpots(vec2(u, v), uSeed + isInner * 7.3) * spotZone * uSpotDensity;
    if (gl_FrontFacing) {
      innerAlbedo = mix(innerAlbedo, uColSpot, spotVal * 0.94);
    }

    // 5. Outer sepal back / closed bud blush coloration
    vec3 budGreen = vec3(0.28, 0.58, 0.24);
    vec3 outerBack = mix(uColMid * 0.78, uColEdge * 0.88, clamp(edgeBlend + 0.18, 0.0, 1.0));
    outerBack = mix(outerBack, budGreen, smoothstep(0.56, 0.04, v) * mix(0.90, 0.42, openAmt));
    outerBack = mix(outerBack, uColEdge * 0.94, exp(-absU * absU * 34.0) * 0.24);

    vec3 albedo = gl_FrontFacing ? innerAlbedo : outerBack;

    // 6. Sculptural trumpet throat Ambient Occlusion (keeps deep cup contrast while letting nectar star glow)
    float throatAO = mix(0.42, 1.0, smoothstep(0.0, 0.36, v));
    float ao = gl_FrontFacing ? throatAO : mix(0.62, 1.0, smoothstep(0.0, 0.36, v));

    // Petal translucency is higher near thin margins & tips
    float thicknessSSS = mix(0.32, 0.80, clamp(edgeBlend + v * 0.42, 0.0, 1.0));
    vec3 sssTint = mix(uColMid, uColEdge, 0.28);

    vec3 lit = shadeBotanical(
      albedo,
      vWorldPos,
      N,
      thicknessSSS,
      gl_FrontFacing ? (0.28 + 0.16 * midLine) : 0.14,
      32.0,
      ao,
      sssTint
    );

    // Delicate luminous glow inside the chartreuse nectar star when open
    if (gl_FrontFacing) {
      lit += uColThroat * throatMask * 0.18 * openAmt * (1.0 - spotVal * 0.6);
    }

    vec3 viewN = normalize(mat3(uView) * N);
    fragColor = vec4(lit, 1.0);
    fragMeta = vec4(viewN.xy * 0.5 + 0.5, encodeLinearDepth(vViewPos.z), 0.60);
  }
`,ae=`#version 300 es
  precision highp float;

  layout(location = 0) in vec3 aOrganPos;
  layout(location = 1) in vec4 aOrganMeta; // (partType, organIndex, paramA, paramB)

  uniform mat4 uView;
  uniform mat4 uProj;
  uniform mat4 uHeadMatrix;
  uniform float uBloom;
  uniform float uBudGrow;
  uniform float uSeed;
  uniform float uTime;
  uniform float uWindStrength;

  out vec3 vWorldPos;
  out vec3 vNormal;
  out vec3 vViewPos;
  out vec4 vMeta;

  const float PI = 3.14159265359;

  float easeOutCubic(float x) {
    float inv = 1.0 - clamp(x, 0.0, 1.0);
    return 1.0 - inv * inv * inv;
  }

  // Centerline of stamen filament s (0..5) at parameter v (0..1)
  vec3 evalStamenCurve(float idx, float v, float spread) {
    float phi = (idx + 0.5) * (PI / 3.0);
    float len = mix(0.32, 0.78, spread);
    // Graceful outward flare then slight upturned hook at tip
    float rad = mix(0.02, 0.29, spread) * pow(v, 1.18) * (1.0 - 0.14 * v * v);
    float y = v * len + 0.04 * sin(v * PI) * spread;
    float sway = sin(uTime * 2.1 + uSeed + idx * 1.3) * 0.014 * v * v * spread * uWindStrength;
    return vec3(cos(phi) * (rad + sway), y, sin(phi) * (rad + sway));
  }

  vec3 evalPistilCurve(float v, float spread) {
    float len = mix(0.36, 0.92, spread);
    float sway = sin(uTime * 1.5 + uSeed) * 0.012 * v * v * spread * uWindStrength;
    // Characteristic gentle upward/lateral curve of Lilium style
    float bend = 0.09 * v * v * spread;
    return vec3(bend * 0.7 + sway, v * len, bend * 0.7);
  }

  void main() {
    float pType = aOrganMeta.x;
    float oIdx = aOrganMeta.y;
    float emerge = easeOutCubic(smoothstep(0.0, 1.0, uBudGrow));
    float spread = easeOutCubic(smoothstep(0.22, 0.94, uBloom));

    vec3 pLocal = vec3(0.0);
    vec3 nLocal = vec3(0.0, 1.0, 0.0);

    if (pType < 0.5) {
      // Part 0: Green Receptacle / Calyx Collar
      pLocal = aOrganPos * mix(0.15, 1.0, emerge);
      nLocal = normalize(vec3(aOrganPos.x, 0.15, aOrganPos.z) + vec3(0.0, 1e-4, 0.0));
    } else if (pType < 1.5) {
      // Part 1: Stamen Filament Tube (aOrganPos = (angle, vAlong, radius))
      float ang = aOrganPos.x;
      float v = aOrganPos.y;
      float rad = aOrganPos.z * mix(0.6, 1.0, spread);
      vec3 c0 = evalStamenCurve(oIdx, v, spread);
      vec3 c1 = evalStamenCurve(oIdx, min(1.0, v + 0.03), spread);
      vec3 tanDir = normalize(c1 - c0 + vec3(0.0, 1e-4, 0.0));
      vec3 ref = abs(tanDir.y) > 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
      vec3 right = normalize(cross(ref, tanDir));
      vec3 fwd = cross(tanDir, right);
      nLocal = cos(ang) * right + sin(ang) * fwd;
      pLocal = (c0 + nLocal * rad) * emerge;
    } else if (pType < 2.5) {
      // Part 2: Versatile Bilobed Anther Capsule mounted crosswise at filament tip
      vec3 tip = evalStamenCurve(oIdx, 1.0, spread);
      vec3 prev = evalStamenCurve(oIdx, 0.92, spread);
      vec3 tanDir = normalize(tip - prev + vec3(0.0, 1e-4, 0.0));
      float phi = (oIdx + 0.5) * (PI / 3.0);
      vec3 radial = vec3(cos(phi), 0.0, sin(phi));
      vec3 crossAxis = normalize(cross(tanDir, radial) + vec3(1e-4, 0.0, 0.0));
      vec3 antherUp = normalize(cross(crossAxis, tanDir));

      // Tilt versatile anther slightly tangential/angled like real lily pollen sacs
      float tilt = 0.42 + 0.25 * sin(uSeed + oIdx * 1.9);
      vec3 axX = normalize(crossAxis * cos(tilt) + tanDir * sin(tilt));
      vec3 axY = antherUp;
      vec3 axZ = normalize(cross(axX, axY));

      float aScale = mix(0.32, 1.08, spread) * emerge;
      pLocal = tip * emerge + (axX * aOrganPos.x + axY * aOrganPos.y + axZ * aOrganPos.z) * aScale;
      nLocal = normalize(axX * (aOrganPos.x / 0.115) + axY * (aOrganPos.y / 0.036) + axZ * (aOrganPos.z / 0.028) + vec3(0.0, 1e-4, 0.0));
    } else if (pType < 3.5) {
      // Part 3: Central Pistil Style
      float ang = aOrganPos.x;
      float v = aOrganPos.y;
      float rad = aOrganPos.z;
      vec3 c0 = evalPistilCurve(v, spread);
      vec3 c1 = evalPistilCurve(min(1.0, v + 0.03), spread);
      vec3 tanDir = normalize(c1 - c0 + vec3(0.0, 1e-4, 0.0));
      vec3 ref = abs(tanDir.y) > 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
      vec3 right = normalize(cross(ref, tanDir));
      vec3 fwd = cross(tanDir, right);
      nLocal = cos(ang) * right + sin(ang) * fwd;
      pLocal = (c0 + nLocal * rad) * emerge;
    } else {
      // Part 4: 3-Lobed Stigma Head at Pistil Apex
      vec3 tip = evalPistilCurve(1.0, spread);
      float sScale = mix(0.45, 1.05, spread) * emerge;
      pLocal = tip * emerge + aOrganPos * sScale;
      nLocal = normalize(aOrganPos + vec3(0.0, 0.01, 0.0));
    }

    vec4 worldPos4 = uHeadMatrix * vec4(pLocal, 1.0);
    vec3 worldN = normalize(mat3(uHeadMatrix) * nLocal);
    vec4 viewPos = uView * worldPos4;

    vWorldPos = worldPos4.xyz;
    vNormal = worldN;
    vViewPos = viewPos.xyz;
    vMeta = aOrganMeta;

    gl_Position = uProj * viewPos;
  }
`,oe=`#version 300 es
  precision highp float;

  in vec3 vWorldPos;
  in vec3 vNormal;
  in vec3 vViewPos;
  in vec4 vMeta;

  uniform mat4 uView;
  uniform vec3 uFoliageBase;
  uniform vec3 uColThroat;
  uniform vec3 uColMid;
  uniform vec3 uColAnther;

  layout(location = 0) out vec4 fragColor;
  layout(location = 1) out vec4 fragMeta;

  ${x}

  void main() {
    float pType = vMeta.x;
    float paramA = vMeta.z;
    float paramB = vMeta.w;
    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;

    vec3 albedo;
    float matCode = 0.80;
    float sss = 0.35;
    float spec = 0.25;

    if (pType < 0.5) {
      // Green receptacle
      albedo = uFoliageBase * 0.92;
      matCode = 0.20;
    } else if (pType < 1.5) {
      // Slender stamen filament: chartreuse base fading to pale ivory/rose tip
      albedo = mix(uColThroat * 0.95, mix(vec3(0.96, 0.95, 0.90), uColMid, 0.25), smoothstep(0.15, 0.92, paramB));
      matCode = 0.60;
      sss = 0.55;
    } else if (pType < 2.5) {
      // Fuzzy pollen-dusted versatile anther (rich cinnamon-amber-rust!)
      float pollenGrain = 0.86 + 0.14 * sin(paramA * 44.0) * cos(paramB * 36.0);
      albedo = uColAnther * pollenGrain * 1.18;
      matCode = 0.80;
      sss = 0.22;
      spec = 0.12;
    } else if (pType < 3.5) {
      // Central pistil style
      albedo = mix(uColThroat * 0.88, vec3(0.84, 0.92, 0.72), smoothstep(0.2, 0.95, paramB));
      matCode = 0.60;
      sss = 0.50;
    } else {
      // 3-lobed glossy stigma
      albedo = mix(uColThroat * 0.95, vec3(0.92, 0.96, 0.82), 0.45);
      matCode = 0.80;
      spec = 0.52;
    }

    vec3 lit = shadeBotanical(albedo, vWorldPos, N, sss, spec, 28.0, 1.0, albedo);
    if (pType > 1.5 && pType < 2.5) {
      // Slight warm pollen luminance lift so anthers stand out crisply in ASCII!
      lit += uColAnther * 0.18;
    }

    vec3 viewN = normalize(mat3(uView) * N);
    fragColor = vec4(lit, 1.0);
    fragMeta = vec4(viewN.xy * 0.5 + 0.5, encodeLinearDepth(vViewPos.z), matCode);
  }
`,C=` .,:;-=+*xX%#&@`,w=` .,:;-=+*xX%#&@|/-\\`,se=.6;function ce(){let e=document.createElement(`canvas`);e.width=456,e.height=40;let t=e.getContext(`2d`);if(!t)throw Error(`Canvas 2D no disponible`);t.font=`35px "IBM Plex Mono", monospace`,t.fontKerning=`none`,t.textAlign=`center`,t.textBaseline=`alphabetic`,t.fillStyle=`#fff`;for(let e=1;e<19;e++)t.fillText(w[e],(e+.5)*24,30);return e}var le=`#version 300 es
const vec2 positions[3] = vec2[3](vec2(-1,-1), vec2(3,-1), vec2(-1,3));
out vec2 uv;
void main() {
  vec2 p = positions[gl_VertexID];
  uv = p * .5 + .5;
  gl_Position = vec4(p, 0., 1.);
}`,ue=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D scene;
uniform sampler2D depthInfo;
uniform vec2 grid;
out vec4 cell;

float value(vec3 color) {
  return mix(dot(color, vec3(.299,.587,.114)), max(max(color.r,color.g),color.b), .33);
}

void main() {
  vec2 stepUV = 1. / grid;
  float coverage = 0.;
  float light = 0.;
  float material = 0.;
  float depth = 0.;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 tap = uv + vec2(float(x),float(y)) * stepUV * .29;
      vec4 color = texture(scene,tap);
      vec4 info = texture(depthInfo,tap);
      coverage += color.a;
      light += value(color.rgb);
      material = max(material,info.a);
      depth += info.z * color.a;
    }
  }
  if (coverage < .17) {
    cell = vec4(0.);
    return;
  }

  depth /= coverage;
  vec4 left = texture(depthInfo, uv - vec2(stepUV.x, 0.));
  vec4 right = texture(depthInfo, uv + vec2(stepUV.x, 0.));
  vec4 below = texture(depthInfo, uv - vec2(0., stepUV.y));
  vec4 above = texture(depthInfo, uv + vec2(0., stepUV.y));
  vec4 neighbor = vec4(left.a,right.a,below.a,above.a);
  vec4 covered = step(vec4(.08),neighbor);
  vec4 closer = step(vec4(.013) + vec4(left.z,right.z,below.z,above.z),vec4(depth));
  float shadow = 1. - .22 * min(dot(covered,closer),2.);
  float studio = (light / coverage) * shadow;
  float density = smoothstep(.10,.98,studio);
  vec2 parity = mod(floor(gl_FragCoord.xy),2.);
  float grain = (parity.x * 2. + parity.y * 3. - 2.5) * .019;
  float filled = smoothstep(.16,6.7,coverage);
  float index = floor(clamp(1.25 + (density + grain) * 12.7 * mix(.23,1.,filled), 1., ${C.length-1}.0) + .5);

  vec2 gradient = vec2(covered.y-covered.x,covered.w-covered.z);
  if (material > .12 && material < .3 && length(gradient) > .1) {
    float angle = mod(atan(gradient.y,gradient.x) + 4.712389,3.14159265);
    float stroke = angle > 2.74 || angle <= .39 ? 2. : angle <= 1.18 ? 1. : angle <= 1.96 ? 0. : 3.;
    index = ${C.length}.0 + stroke;
  }
  // Red is the character code. Green stores ink coverage for the display pass.
  float ink = mix(.51,1.,smoothstep(.0,.72,studio)) * mix(.62,1.,filled);
  cell = vec4(index / 255., ink, 0., 1.);
}`,de=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D cells;
uniform sampler2D atlas;
uniform vec2 grid;
uniform vec3 ink;
out vec4 pixel;

void main() {
  vec2 position = uv * grid;
  vec2 within = fract(position);
  ivec2 address = ivec2(floor(position));
  vec2 mark = texelFetch(cells,address,0).rg;
  float index = floor(mark.r * 255. + .5);
  vec2 glyphUV = vec2((index + clamp(within.x,.03,.97)) / ${w.length}.0, 1. - within.y);
  float shape = texture(atlas,glyphUV).a;
  pixel = vec4(ink, shape * mark.g);
}`,fe=145e4;function pe(e,t){let n=1/Math.tan(37.5*Math.PI/360);e[0]=n/t,e[5]=n,e[10]=-40.15/39.85,e[11]=-1,e[14]=-12/39.85}function me(e,t,n){let[r,i,a]=o(t.map((e,t)=>e-n[t])),[s,,c]=o([a,0,-r]),l=i*c,u=a*s-r*c,d=-i*s;e.set([s,l,r,0,0,u,i,0,c,d,a,0,-(s*t[0]+c*t[2]),-(l*t[0]+u*t[1]+d*t[2]),-(r*t[0]+i*t[1]+a*t[2]),1])}var he=(e,t,n)=>Math.max(t,Math.min(n,e)),ge=o([-.54,.72,.68]),_e=o([.61,.52,-.74]),ve=[0,0,0];function T(e){let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!1});if(!t)throw Error(`WebGL2 no disponible`);let r=[],i=[],a=[],s=[],c=[],y=[],b=(e,n)=>{for(let r of e.splice(0))n.call(t,r)};function x(){Fe(),b(r,t.deleteBuffer),b(i,t.deleteProgram),b(a,t.deleteVertexArray),t.deleteTexture(T)}function C(e,n,r){let a=t.createProgram();i.push(a);for(let[r,i]of[[t.VERTEX_SHADER,e],[t.FRAGMENT_SHADER,n]]){let e=t.createShader(r);t.shaderSource(e,i),t.compileShader(e);let n=t.getShaderParameter(e,t.COMPILE_STATUS);if(t.attachShader(a,e),t.deleteShader(e),!n)throw Error(t.getShaderInfoLog(e))}if(t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))throw Error(t.getProgramInfoLog(a));return{handle:a,u:Object.fromEntries(r.split(` `).map(e=>[e,t.getUniformLocation(a,e)]))}}function w(e,n){let i=t.createVertexArray();a.push(i),t.bindVertexArray(i);for(let[n,[i,a]]of e.entries()){let e=t.createBuffer();r.push(e),t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.enableVertexAttribArray(n),t.vertexAttribPointer(n,a,t.FLOAT,!1,0,0)}let o=t.createBuffer();return r.push(o),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,o),t.bufferData(t.ELEMENT_ARRAY_BUFFER,n,t.STATIC_DRAW),{vao:i,count:n.length}}let T=null,ye,be,E,xe,D,O,k,A,Se,Ce,j;try{let e=`uView uProj uTime uWindStrength uBreeze uKeyLightDir uRimLightDir uCameraPos`,n=`uFoliageBase uFoliageTip uShade`,r=`uHeadMatrix uBloom uBudGrow uSeed uColThroat uColMid`;ye=C(S,ee,`${e} ${n} uP0 uP1 uP2 uP3 uRadii uGrow`),be=C(te,ne,`${e} ${n} uRootPos uParams uDims`),E=C(re,ie,`${e} ${r} uReflex uColEdge uColSpot uSpotDensity`),xe=C(ae,oe,`${e} ${r} uFoliageBase uColAnther`),D=C(le,ue,`scene depthInfo grid`),O=C(le,de,`cells atlas grid ink`);let i=m(7,23),o=h(5,12),s=g(13,20),c=_();k=w([[i.vertices,2]],i.indices),A=w([[o.vertices,2]],o.indices),Se=w([[s.vertices,4]],s.indices),Ce=w([[c.positions,3],[c.meta,4]],c.indices),j=t.createVertexArray(),a.push(j),T=t.createTexture(),t.bindTexture(t.TEXTURE_2D,T),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,ce()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}catch(e){throw x(),e}let we=new Float32Array(16),Te=new Float32Array(16),M,N,P,Ee,F,I,L,R=0,z=0,B,V,H,U,W,G,De,K,q=0,Oe=0,ke,Ae,J,Y=f[0],je=new Float32Array([0,0,0,0]),Me=new Float32Array([.5,.5,1,0]),Ne=new Float32Array([1]);function X(e,n,r){let i=t.createTexture();return c.push(i),t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e,n,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),i}function Pe(e,n,r,i){let a=t.createFramebuffer();s.push(a),t.bindFramebuffer(t.FRAMEBUFFER,a);let o=e.map((e,n)=>{let r=t.COLOR_ATTACHMENT0+n;return t.framebufferTexture2D(t.FRAMEBUFFER,r,t.TEXTURE_2D,e,0),r});if(i){let e=t.createRenderbuffer();y.push(e),t.bindRenderbuffer(t.RENDERBUFFER,e),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,n,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e)}if(t.drawBuffers(o),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error(`Retícula WebGL incompleta`);return a}function Fe(){b(s,t.deleteFramebuffer),b(c,t.deleteTexture),b(y,t.deleteRenderbuffer)}function Ie(n,r,i,a=n<580,o=!1){let s=Math.min(i,2,Math.sqrt(fe/(n*r))),c=Math.max(1,Math.round(n*s)),l=Math.max(1,Math.round(r*s)),u=he(Math.round(n/(a?4.6:5.9)),32,150),d=Math.max(12,Math.round(u*r/n*se));if(c===e.width&&l===e.height&&R===u&&z===d&&B===a)return;e.width=c,e.height=l,B!==a&&(B=a,V=p(B),H=V.flowers.map(()=>new Float32Array(16))),G=n/r;let f=o&&!a,m=o&&a;W=[m?.08:a?0:-.03,f?2.12:2.18,0],q=Math.max(a?7.85:f?9.14:8.02,(m?6.02:a?6.01:6.15)/G),Oe=a?-.15:-.24,J=void 0,pe(we,G),(R!==u||z!==d)&&(R=u,z=d,I=R*4,L=z*6,Fe(),M=X(I,L,t.LINEAR),N=X(I,L,t.NEAREST),Ee=Pe([M,N],I,L,!0),P=X(R,z,t.NEAREST),F=Pe([P],R,z,!1),t.bindFramebuffer(t.FRAMEBUFFER,null))}function Z(e,n,r,i,a){t.useProgram(e.handle),t.bindVertexArray(n.vao);let o=e.u;return t.uniformMatrix4fv(o.uView,!1,Te),t.uniformMatrix4fv(o.uProj,!1,we),t.uniform1f(o.uTime,r),t.uniform1f(o.uWindStrength,i),t.uniform3fv(o.uBreeze,a),t.uniform3fv(o.uKeyLightDir,ge),t.uniform3fv(o.uRimLightDir,_e),t.uniform3fv(o.uCameraPos,U),o}function Q(e){t.drawElements(t.TRIANGLES,e.count,t.UNSIGNED_SHORT,0)}function Le(e){t.uniform3fv(e.uFoliageBase,Y.foliageTint),t.uniform3fv(e.uFoliageTip,Y.foliageTip)}function $(e,n,r){t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,n),t.uniform1i(r,e)}function Re(e,t,n){if(ke===e&&Ae===t&&J===n)return;ke=e,Ae=t,J=n;let r=Oe+e,i=Math.atan2(.65,q)+t,a=Math.hypot(.65,q)/n,o=Math.cos(i)*a;U=[Math.sin(r)*o,W[1]+Math.sin(i)*a,Math.cos(r)*o],K=2*q/n*Math.tan(37.5*Math.PI/360),De=K*G,me(Te,U,W)}function ze(r,i,a,s){if(!R)return;Re(s?.yaw??0,s?.pitch??0,s?.zoom??1);let c=.82,f=a?[W[0]+(a.x-.5)*De,W[1]+(.5-a.y)*K,a.strength]:ve;t.bindFramebuffer(t.FRAMEBUFFER,Ee),t.viewport(0,0,I,L),t.clearBufferfv(t.COLOR,0,je),t.clearBufferfv(t.COLOR,1,Me),t.clearBufferfv(t.DEPTH,0,Ne),t.enable(t.DEPTH_TEST);let p=Z(ye,k,r,c,f);Le(p),t.uniform1f(p.uGrow,1);for(let e of V.stems)t.uniform3fv(p.uP0,e.p0),t.uniform3fv(p.uP1,e.p1),t.uniform3fv(p.uP2,e.p2),t.uniform3fv(p.uP3,e.p3),t.uniform2f(p.uRadii,e.baseRadius,e.tipRadius),t.uniform1f(p.uShade,e.shade),Q(k);p=Z(be,A,r,c,f),Le(p);for(let e of V.leaves){let i=e.rootPos;if(!i){let t=l(e.p0,e.p1,e.p2,e.p3,e.tAttach);i=n(t,u(t,r,c,f))}t.uniform3fv(p.uRootPos,i),t.uniform4f(p.uParams,e.azimuth,e.pitch,e.arch,e.twist),t.uniform4f(p.uDims,e.length,e.width,1,e.phase),t.uniform1f(p.uShade,e.shade),Q(A)}let m=V.flowers.map((e,t)=>{let i=V.stems[e.stemId],a=n(i.p3,u(i.p3,r,c,f)),p=l(i.p0,i.p1,i.p2,i.p3,.97),m=n(p,u(p,r,c,f)),h=o(a.map((e,t)=>e-m[t])),g=Math.hypot(a[0]-f[0],a[1]-f[1]),_=he(((s?.bloom??1)-(e.bloomStart-.25))/.72,0,1),y=_*_*(3-2*_)*(e.maxBloom+Math.abs(f[2])*.58*(1-e.maxBloom)*Math.exp(-3*g*g));return v(H[t],a,h,e.facing,e.roll,y,e.scale),{opening:y,flower:e,cultivar:d[Y.mapping[t%Y.mapping.length]]}});for(let[e,n]of[[E,Se],[xe,Ce]]){p=Z(e,n,r,c,f),t.uniform3fv(p.uFoliageBase??null,Y.foliageTint),t.uniform1f(p.uBudGrow,1);for(let[r,{opening:i,flower:a,cultivar:o}]of m.entries())t.uniformMatrix4fv(p.uHeadMatrix,!1,H[r]),t.uniform1f(p.uBloom,i),t.uniform1f(p.uSeed,a.seed),t.uniform3fv(p.uColThroat,o.throat),t.uniform3fv(p.uColMid,o.mid),e===E?(t.uniform1f(p.uReflex,o.reflex),t.uniform3fv(p.uColEdge,o.edge),t.uniform3fv(p.uColSpot,o.spot),t.uniform1f(p.uSpotDensity,o.spotDensity)):t.uniform3fv(p.uColAnther,o.anther),Q(n)}t.disable(t.DEPTH_TEST),t.bindVertexArray(j),t.bindFramebuffer(t.FRAMEBUFFER,F),t.viewport(0,0,R,z),t.useProgram(D.handle),$(0,M,D.u.scene),$(1,N,D.u.depthInfo),t.uniform2f(D.u.grid,R,z),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.width,e.height),t.useProgram(O.handle),$(0,P,O.u.cells),$(1,T,O.u.atlas),t.uniform2f(O.u.grid,R,z),t.uniform3fv(O.u.ink,i),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null)}function Be(){let e=new Uint8Array(R*z*4);return t.bindFramebuffer(t.FRAMEBUFFER,F),t.readPixels(0,0,R,z,t.RGBA,t.UNSIGNED_BYTE,e),t.bindFramebuffer(t.FRAMEBUFFER,null),{art:Array.from({length:z},(t,n)=>Array.from({length:R},(t,r)=>` .,:;-=+*xX%#&@|/-\\`[e[((z-1-n)*R+r)*4]]??` `).join(``).trimEnd()).join(`
`),columns:R,rows:z}}return{resize:Ie,frame:ze,captureText:Be,dispose:x}}export{T as createGardenRenderer};