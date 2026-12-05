import{n as K,a5 as q,e as M,al as ne,G as J,c as B,aQ as re,aR as se,o as z,C as G,$ as P,g as oe,p as F,M as _,aS as Z,aT as ie,aU as le,aV as ce,a7 as ue,aW as de,aX as ge,aY as fe,aZ as me,a_ as ee,a$ as he,b0 as ve,b1 as Se,b2 as we,b3 as xe,B as be,t as H,S as ye,b as pe,Z as Me,d as _e,a0 as Re,b4 as Ae,b5 as Te,b6 as Oe}from"./Planet-Cn8gRbBf.js";const Q=[{name:"pos_z",origin:[-1,-1,1],u:[2,0,0],v:[0,2,0]},{name:"neg_z",origin:[1,-1,-1],u:[-2,0,0],v:[0,2,0]},{name:"pos_x",origin:[1,-1,1],u:[0,0,-2],v:[0,2,0]},{name:"neg_x",origin:[-1,-1,-1],u:[0,0,2],v:[0,2,0]},{name:"pos_y",origin:[-1,1,1],u:[2,0,0],v:[0,0,-2]},{name:"neg_y",origin:[-1,-1,-1],u:[2,0,0],v:[0,0,2]}],V=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,j=`
precision highp float;

${me}
${ee}
${he}
${ve}
${Se}
${we}
${xe}

uniform vec3 uFaceOrigin;
uniform vec3 uFaceU;
uniform vec3 uFaceV;
uniform bool uBakeLighting;

varying vec2 vUv;

void main() {
  vec3 cube = uFaceOrigin + vUv.x * uFaceU + vUv.y * uFaceV;
  vec3 dir = normalize(cube);

  vec3 grad;
  float cLow, mtn;
  float h = heightField(dir, grad, cLow, mtn);
  float r = uRadius + h * uHeightScale + paintHeight(dir);
  vec3 finalGrad = grad * uHeightScale + paintGradient(dir);
  h += paintHeight(dir) / max(uHeightScale, 1e-6);
  vec3 gt = finalGrad - dir * dot(finalGrad, dir);
  vec3 n = normalize(dir - gt / r);
  float slope = 1.0 - clamp(dot(n, dir), 0.0, 1.0);
  // texel footprint in world units: detail finer than a texel filters out
  vec3 wp = dir * r;
  float fp = max(length(dFdx(wp)), length(dFdy(wp)));
  vec4 gully = h > uSeaLevel ? erosionGullies(wp, n, gt / r, fp) : vec4(0.0);
  n = normalize(n - gully.yzw);
  vec3 dSlope;
  float det = surfaceDetail(wp, fp, dSlope);
  float rock, snow;
  vec3 col = surfaceAlbedo(dir, h, slope, cLow, mtn, det, rock, snow);
  col = gullyTone(col, gully.x, snow);
  col = paintedAlbedo(dir, col, rock, snow);

  if (uBakeLighting) {
    float diff = toonShade(max(dot(n, uSunDir), 0.0));
    col *= uAmbient + diff * uSunIntensity;
  }

  gl_FragColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}
`,Ce=`
varying vec3 vN;
varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`,ke=`
uniform vec3 uColor;
uniform float uStrength;
uniform float uShell;      // shell radius / body radius
uniform float uAdditive;   // 1 = pure glow (adds light, hides nothing)
varying vec3 vN;
varying vec3 vV;
void main() {
  float x = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
  float b = sqrt(max(1.0 - x * x, 0.0)) * uShell;
  float a = b >= 1.0
    ? pow(clamp(1.0 - (b - 1.0) / max(uShell - 1.0, 1e-3), 0.0, 1.0), 2.5)
    : pow(b, 8.0);
  a *= uStrength;
  // encode the colour first, then premultiply: the sRGB curve would lift
  // the faint (premultiplied) fringe into a visible band
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - uAdditive));
}
`;function Le(r,e,t,a=t){const s=new Uint8Array(t*a*4);r.readRenderTargetPixels(e,0,0,t,a,s);const n=document.createElement("canvas");n.width=t,n.height=a;const l=n.getContext("2d"),u=l.createImageData(t,a);for(let f=0;f<a;f++){const i=(a-1-f)*t*4;u.data.set(s.subarray(i,i+t*4),f*t*4)}return l.putImageData(u,0,0),n}function E(r,e={}){const t={uFaceOrigin:{value:new M},uFaceU:{value:new M},uFaceV:{value:new M},uBakeLighting:{value:!!e.bakeLighting}};for(const[a,s]of Object.entries(r)){const n=s.value,l=n&&typeof n.clone=="function"&&!n.isTexture;t[a]={value:l?n.clone():n}}return t}function U(r,e,t,a){const s=new ye,n=new pe(-1,1,1,-1,0,1),l=new _(new Me(2,2),e);l.frustumCulled=!1,s.add(l);const u=new _e(t,a),f=r.getRenderTarget();r.setRenderTarget(u),r.render(s,n),r.setRenderTarget(f);const i=Le(r,u,t,a);u.dispose(),l.geometry.dispose();const c=new Re(i);return c.colorSpace=P,c.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy()),c._exportCanvas=i,c}const C=(r,e,t,a)=>Math.max(e,Math.min(t,parseInt(r,10)||a));async function Be(r,e,t,a={},s=()=>{}){return e=JSON.parse(JSON.stringify(e)),t=E(t,a),e.mode==="star"?Ee(r,e,t,a,s):e.mode==="gas"?Fe(r,e,t,a,s):Ge(r,e,t,a,s)}function Ge(r,e,t,a,s){const n=C(a.meshRes,8,1024,128),l=C(a.texRes,64,4096,1024),u=a.includeMesh!==!1,f=a.bakeColor!==!1,i=new de({uniforms:t});a.paint&&i.load(a.paint),i.flushUploads();const c=new ge(e,t,a.terrainProgram),o=new J;o.name="Planet";const d=E(fe(t,a.terrainProgram),a),S=new B({defines:{OCTAVES:Math.round(a.terrainProgram?.identityParams?.octaves??e.octaves)},uniforms:d,vertexShader:V,fragmentShader:a.terrainProgram?.glsl?j.replace(ee,a.terrainProgram.glsl):j}),m=new M,g=n+1;if(u)for(let h=0;h<Q.length;h++){const v=Q[h];s(`Building face ${h+1}/6`);const N=new M(...v.origin),R=new M(...v.u),w=new M(...v.v),A=new Float32Array(g*g*3),I=new Float32Array(g*g*2),x=new Uint32Array(n*n*6);let D=0,X=0;for(let b=0;b<g;b++)for(let y=0;y<g;y++){const O=y/n,L=b/n;m.copy(N).addScaledVector(R,O).addScaledVector(w,L).normalize();const p=e.radius+c.heightAtDirection(m)+i.sampleHeightOffset(m);A[D++]=m.x*p,A[D++]=m.y*p,A[D++]=m.z*p,I[X++]=O,I[X++]=L}let T=0;for(let b=0;b<n;b++)for(let y=0;y<n;y++){const O=b*g+y,L=O+1,p=O+g,te=p+1;x[T++]=O,x[T++]=L,x[T++]=p,x[T++]=L,x[T++]=te,x[T++]=p}const k=new be;k.setAttribute("position",new H(A,3)),k.setAttribute("uv",new H(I,2)),k.setIndex(new H(x,1)),k.computeVertexNormals();let $=null;f&&(s(`Baking texture ${h+1}/6`),d.uFaceOrigin.value.copy(N),d.uFaceU.value.copy(R),d.uFaceV.value.copy(w),$=U(r,S,l,l));const ae=new F({name:`Planet_${v.name}`,color:$?16777215:9083498,map:$,roughness:.9,metalness:.03}),Y=new _(k,ae);Y.name=`Planet_${v.name}`,o.add(Y)}if(S.dispose(),i.dispose(),a.exportWater&&e.waterEnabled&&e.seaLevel>0){s("Adding ocean shell");const h=e.radius+e.seaLevel*e.heightScale,v=new _(new z(h,128,96),new F({name:"Planet_Ocean",color:new G().setRGB(...e.colShallow,P),roughness:.15,metalness:.25,transparent:!0,opacity:Math.min(Math.max(e.waterOpacity,.05),.95)}));v.name="Planet_Ocean",o.add(v)}return a.atmosphere&&e.atmoEnabled&&e.atmoStrength>0&&o.add(W(e.radius+e.heightScale*e.seaLevel,e.radius*(1+e.atmoHeight),e.atmoColor,Math.min(1.2,.9*e.atmoStrength))),o}function W(r,e,t,a,s=0){const n=new _(new z(e,96,64),new B({name:"Planet_Atmosphere",uniforms:{uColor:{value:new G().setRGB(...t,P)},uStrength:{value:a},uShell:{value:e/r},uAdditive:{value:s}},vertexShader:Ce,fragmentShader:ke,transparent:!0,depthWrite:!1,blending:Oe,blendSrc:Te,blendDst:Ae}));return n.name="Planet_Atmosphere",n}function Fe(r,e,t,a,s){const n=C(a.meshRes,16,1024,128),l=C(a.texRes,128,4096,1024),u=a.includeMesh!==!1,f=a.bakeColor!==!1,i=new J;i.name="GasPlanet";let c=null;if(u&&f){s("Baking gas texture");const o=new B({defines:{OCTAVES:Z},uniforms:E(t,a),vertexShader:V,fragmentShader:ie()});c=U(r,o,l,Math.max(64,l/2)),o.dispose()}if(u){s("Building gas planet mesh");const o=new z(e.radius,n,Math.max(8,Math.round(n/2))),d=new F({name:"GasPlanet_Surface",color:c?16777215:new G().setRGB(...e.gasColorZone,P),map:c,roughness:.85,metalness:0}),S=new _(o,d);S.name="GasPlanet_Surface",i.add(S)}if(a.rings&&e.gasRingsEnabled){s("Baking rings");const o=1024,d=new B({defines:{OCTAVES:Z},uniforms:E(t,a),vertexShader:V,fragmentShader:le(o)}),S=U(r,d,o,1);d.dispose();const m=e.radius*e.gasRingInner,g=e.radius*e.gasRingOuter,h=new ce(m,g,256,1),v=h.attributes.position,N=h.attributes.uv;for(let w=0;w<v.count;w++){const A=Math.hypot(v.getX(w),v.getY(w));N.setXY(w,(A-m)/Math.max(g-m,1e-6),.5)}h.rotateX(-Math.PI/2);const R=new _(h,new F({name:"GasPlanet_Rings",map:S,transparent:!0,side:ue,depthWrite:!1,roughness:1,metalness:0}));R.name="GasPlanet_Rings",R.renderOrder=1,i.add(R)}return a.atmosphere&&e.gasAtmoStrength>0&&i.add(W(e.radius,e.radius*1.025,e.gasAtmoColor,Math.min(1,1.5*e.gasAtmoStrength))),i}function Ee(r,e,t,a,s){const n=C(a.meshRes,16,1024,128),l=C(a.texRes,128,4096,1024),u=a.includeMesh!==!1,f=a.bakeColor!==!1,i=a.starShaderBody||ne,c=new J;c.name="Star";let o=null;if(u&&f){s("Baking star texture");const d=new B({defines:{OCTAVES:re},uniforms:E(t,a),vertexShader:V,fragmentShader:se(i)});o=U(r,d,l,Math.max(64,l/2)),d.dispose()}if(u){s("Building star mesh");const d=new z(e.radius,n,Math.max(8,Math.round(n/2))),S=new G().setRGB(...e.starTint,P),m=a.starMaterial==="basic"?new oe({name:"Star_Surface",color:o?16777215:S,map:o}):new F({name:"Star_Surface",color:o?16777215:S,map:o,emissive:o?new G(16777215):S,emissiveMap:o,roughness:1,metalness:0}),g=new _(d,m);g.name="Star_Surface",c.add(g)}return a.atmosphere&&e.starCoronaEnabled&&c.add(W(e.radius,e.radius*(1.05+.25*e.starCoronaSize),e.starCoronaColor,Math.min(2,2.2*e.starCoronaStrength),1)),c}function Pe(r){r.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(const t of["map","emissiveMap"])e.material[t]?.dispose();e.material.dispose()}})}const Ne=new Set(["planet","meshResolution","textureSize","bakeLighting","water","atmosphere","rings","onProgress","starMaterial"]);async function Ue(r,e={}){let t=e.planet;if(t?.isPlanet){const a=t;t=K.fromJSON(a.serialize(),{starShader:a.starShaderBody}),t.time=a.time,t.cloudTime=a.cloudTime}else{const a={};for(const[s,n]of Object.entries(e))Ne.has(s)||(a[s]=n);t=new K(a)}try{t._prepareFrame(),t._bakeFrame(r);const a=await Be(r,t.params,t.uniforms,{meshRes:e.meshResolution??128,texRes:e.textureSize??1024,bakeLighting:!!e.bakeLighting,exportWater:e.water!==!1,atmosphere:e.atmosphere!==!1,rings:e.rings!==!1,starMaterial:e.starMaterial??"basic",starShaderBody:t.starShaderBody,terrain:t.terrain,paint:t.paint,terrainProgram:t._terrainProgram},e.onProgress??(()=>{}));return t.params.mode==="gas"&&(a.rotation.set(0,0,0),a.rotateY(q.degToRad(45)),a.rotateX(q.degToRad(t.params.gasTilt))),a.userData.params=JSON.parse(JSON.stringify(t.params)),a.userData.paint=t.paint,a.userData.terrain=JSON.parse(JSON.stringify(t.terrain??{mode:"procedural",graph:null})),a.dispose=()=>Pe(a),a}finally{t.dispose()}}export{Be as a,Ue as b,E as c,Pe as d};
