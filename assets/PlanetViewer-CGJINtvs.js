import{d as f,a4 as _,ad as u,R as g,N as v,V as d,M as w,Z as S,S as x,b7 as R,W as z,P as b,n as m,O as y,a as C,e as M,a1 as P,a5 as F}from"./Planet-Cn8gRbBf.js";import{P as k}from"./PlanetRenderer-DZsPZF87.js";const T=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,L=`
precision highp float;
uniform sampler2D tSource;
uniform vec2 uSourceSize;
uniform bool uSpatial;
varying vec2 vUv;

// Catmull-Rom reconstruction: sharper than linear interpolation. Clamp to
// the central 2x2 neighbourhood to prevent ringing along bright silhouettes.
vec4 cubicWeights(float t) {
  float t2 = t * t;
  float t3 = t2 * t;
  return vec4(-0.5 * t + t2 - 0.5 * t3,
              1.0 - 2.5 * t2 + 1.5 * t3,
              0.5 * t + 2.0 * t2 - 1.5 * t3,
             -0.5 * t2 + 0.5 * t3);
}

void main() {
  if (!uSpatial) {
    gl_FragColor = texture2D(tSource, vUv);
    return;
  }
  vec2 pixel = vUv * uSourceSize - 0.5;
  vec2 base = floor(pixel);
  vec2 f = fract(pixel);
  vec4 wx = cubicWeights(f.x);
  vec4 wy = cubicWeights(f.y);
  vec3 colour = vec3(0.0);
  vec3 lo = vec3(1.0);
  vec3 hi = vec3(0.0);
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) {
      vec2 sampleUv = (base + vec2(float(x - 1), float(y - 1)) + 0.5) / uSourceSize;
      vec3 c = texture2D(tSource, sampleUv).rgb;
      colour += c * wx[x] * wy[y];
      if (x >= 1 && x <= 2 && y >= 1 && y <= 2) {
        lo = min(lo, c);
        hi = max(hi, c);
      }
    }
  }
  gl_FragColor = vec4(clamp(colour, lo, hi), 1.0);
}`;class D{constructor(){this.target=new f(1,1,{minFilter:u,magFilter:u,depthBuffer:!1,generateMipmaps:!1,colorSpace:_}),this.material=new g({name:"pp.upscale",vertexShader:T,fragmentShader:L,uniforms:{tSource:{value:this.target.texture},uSourceSize:{value:new d(1,1)},uSpatial:{value:!1}},depthTest:!1,depthWrite:!1,blending:v,toneMapped:!1}),this.quad=new w(new S(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new x,this.scene.add(this.quad),this.camera=new R}setSize(e,t,s){const i=Math.max(1,Math.floor(e*s)),a=Math.max(1,Math.floor(t*s));(this.target.width!==i||this.target.height!==a)&&this.target.setSize(i,a),this.material.uniforms.uSourceSize.value.set(i,a)}render(e,t){this.material.uniforms.uSpatial.value=t==="spatial";const s=e.getRenderTarget(),i=e.autoClear;try{e.setRenderTarget(null),e.autoClear=!1,e.render(this.scene,this.camera)}finally{e.autoClear=i,e.setRenderTarget(s)}}dispose(){this.target.dispose(),this.material.dispose(),this.quad.geometry.dispose()}}const E=new M,U=new P,W=()=>new Promise(c=>{const e=setTimeout(c,100);requestAnimationFrame(()=>{clearTimeout(e),c()})});class q{constructor(e={}){const{canvas:t,container:s,controls:i=!0,autoStart:a=!0,pixelRatio:n=2}=e;this.cb={...e.callbacks??{}},e.onStats&&(this.cb.onStats=e.onStats),this._disposed=!1,this._upscaler=null,this._drawingSize=new d;let r=t;if(!r){if(!s)throw new Error("[procedural-planets] PlanetViewer needs a canvas or a container");r=document.createElement("canvas"),r.style.width="100%",r.style.height="100%",r.style.display="block",s.appendChild(r),this._ownsCanvas=!0}this.canvas=r,this.renderer=new z({canvas:r,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,n)),this.renderer.setClearColor(0,1),this.renderer.info.autoReset=!1,this.planetRenderer=new k(this.renderer,{background:"stars",scissor:!1,depthTest:!1,depthWrite:!1,autoUpdate:!1}),this.camera=new b(55,1,1,1e6),this._ownsPlanet=!e.planet?.isPlanet,this.planet=e.planet?.isPlanet?e.planet:new m(e.planet??{}),i?(this.controls=new y(this.camera,r),this.controls.enableDamping=!0,this.controls.dampingFactor=.08):this.controls=null,this.frame(),this._onResize=()=>{!this._disposed&&!this._running&&this.renderOnce()},window.addEventListener("resize",this._onResize),this._resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(this._onResize),this._resizeObserver?.observe(r),this._viewportSize=new d,this._resize(),this._frames=0,this._fpsTime=performance.now(),this._fps=0,this._clock=new C,this._running=!1,this._afterFrame=[],a&&this.start()}async prepare(e={}){this._applyControlLimits(),this.walker?.active||(this._fitControls(),this.controls?.update()),await this.planetRenderer.prepare(this.planet,this.camera,e);for(let t=0;t<240&&!this._disposed&&(this._renderFrame(0),this.planetRenderer.pending!==0);t++)await W();return this}captureThumbnail(e=480,t=Math.round(e*9/16),s="image/webp",i=.82){return new Promise(a=>{this._afterFrame.push(n=>{if(!n)return!1;const r=this.renderer.domElement,o=document.createElement("canvas");o.width=e,o.height=t;const h=Math.min(r.width/e,r.height/t),p=e*h,l=t*h;return o.getContext("2d").drawImage(r,(r.width-p)/2,(r.height-l)/2,p,l,0,0,e,t),a(o.toDataURL(s,i)),!0}),this._thumbResolvers=[...this._thumbResolvers??[],a]})}frame(){const e=this.planet.params.radius;return this.camera.position.set(e*2.4,e*1.4,e*2.4),this.camera.lookAt(0,0,0),this.controls&&(this.controls.target.set(0,0,0),this._applyControlLimits(),this.controls.update()),this}setPlanet(e){return this._ownsPlanet&&this.planet.dispose(),this._ownsPlanet=!e?.isPlanet,this.planet=e?.isPlanet?e:new m(e??{}),this.frame(),this.planet}_applyControlLimits(){if(!this.controls)return;const e=this.planet.params;this.controls.minDistance=e.radius+e.heightScale*2.2,this.controls.maxDistance=e.radius*12,this._fitControls()}_fitControls(){const e=this.controls,t=this.planet;if(!e||!t||!t.params)return;const s=t.params,i=s.heightScale*2.2;if(s.mode!=="planet"||typeof t.getSurfaceRadius!="function"){e.minDistance=s.radius+i,e.zoomSpeed=1,e.rotateSpeed=1;return}t.updateMatrixWorld?.();const a=E.copy(this.camera.position);t.matrixWorld&&a.applyMatrix4(U.copy(t.matrixWorld).invert());const n=a.length();if(!(n>0))return;const r=a.divideScalar(n);let o=t.getSurfaceRadius(r);s.waterEnabled&&(o=Math.max(o,s.radius+s.seaLevel*s.heightScale));const h=Math.max(60/Math.max(s.unitScale??100,1e-6),s.radius*2e-6);e.minDistance=Math.min(s.radius+i,o+h);const p=Math.max(n-o,h),l=Math.min(1,p/i);e.zoomSpeed=Math.max(.01,l),e.rotateSpeed=Math.max(.002,l)}start(){return this._running||this._disposed?this:(this._running=!0,this._clock.getDelta(),this.renderer.setAnimationLoop(()=>this._tick()),this)}stop(){return this._running=!1,this.renderer.setAnimationLoop(null),this}get running(){return this._running}_renderFrame(e,{native:t=!1}={}){this.renderer.info.reset();const s=this.planet.params.renderResolution,i=t||!Number.isFinite(s)?1:F.clamp(s,.25,1);if(i<1?(this._upscaler??=new D,this.renderer.getDrawingBufferSize(this._drawingSize),this._upscaler.setSize(this._drawingSize.x,this._drawingSize.y,i),this.planetRenderer.render(this.planet,this.camera,{target:this._upscaler.target,delta:e}),this.planetRenderer.pending===0&&this._upscaler.render(this.renderer,this.planet.params.upscaler)):(!t&&this._upscaler&&(this._upscaler.dispose(),this._upscaler=null),this.planetRenderer.render(this.planet,this.camera,{target:null,delta:e})),this._afterFrame.length){const a=this.planetRenderer.pending===0&&this.planetRenderer.info.planets>0;this._afterFrame=this._afterFrame.filter(n=>!n(a))}}renderOnce(){this._resize(),this.walker?.active||(this._fitControls(),this.controls?.update()),this._renderFrame(0)}screenshot(e=1920,t=1080){const s=new d;this.renderer.getSize(s);const i=this.renderer.getPixelRatio();this.renderer.setPixelRatio(1),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();try{return this._renderFrame(0,{native:!0}),this.renderer.domElement.toDataURL("image/png")}finally{this.renderer.setPixelRatio(i),this.renderer.setSize(s.x,s.y,!1),this.renderOnce()}}_resize(){const e=this.renderer.domElement,t=e.clientWidth,s=e.clientHeight;if(!t||!s)return;this.renderer.getSize(this._viewportSize),(this._viewportSize.x!==t||this._viewportSize.y!==s)&&this.renderer.setSize(t,s,!1);const i=t/s;this.camera.aspect!==i&&(this.camera.aspect=i,this.camera.updateProjectionMatrix())}_tick(){if(this._disposed)return;const e=Math.min(this._clock.getDelta(),.05);this._applyControlLimits(),this.walker?.active||(this._fitControls(),this.controls?.update()),this._resize(),this._renderFrame(e),this._frames++;const t=performance.now();t-this._fpsTime>500&&(this._fps=Math.round(this._frames*1e3/(t-this._fpsTime)),this._frames=0,this._fpsTime=t,this.cb.onStats?.({fps:this._fps,triangles:this.renderer.info.render.triangles,drawCalls:this.renderer.info.render.calls,chunks:this.planet.world.chunkCount,pending:this.planetRenderer.pending}))}dispose(){this._disposed=!0;for(const e of this._thumbResolvers??[])e(null);this._afterFrame=[],this.stop(),window.removeEventListener("resize",this._onResize),this._resizeObserver?.disconnect(),this.controls?.dispose(),this._ownsPlanet&&this.planet.dispose(),this.planetRenderer.dispose(),this._upscaler?.dispose(),this.renderer.dispose(),this._ownsCanvas&&this.canvas.remove()}}export{q as P};
