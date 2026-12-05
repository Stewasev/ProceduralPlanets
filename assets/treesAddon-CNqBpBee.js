import{bu as nt,a6 as Le,a4 as it,ah as Et,af as Ue,ad as De,e as R,B as Pt,F as ee,bv as It,bw as Bt,G as Lt,a_ as qe,a1 as Oe,c as ve,V as Ut,bc as rt,S as Pe,M as pe,Z as Dt,b as Ie,a7 as ct,bx as lt,by as Ot,bz as Wt,bs as Vt,d as Be,bA as he,aa as ge,bi as Gt,b8 as Nt,bB as Ht,b9 as $t,aZ as ut,a$ as ht,b0 as dt,b1 as qt,b2 as Xt,bC as ft,bD as jt,bj as Kt,bE as Yt,t as Me,bF as Zt,bG as Jt,C as Re}from"./Planet-Cn8gRbBf.js";const vt=["broadleaf","tropical","conifer","palm"];function ye(n){let e=n*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}const ke=(n,e,t)=>{const a=Math.min(1,Math.max(0,(t-n)/(e-n)));return a*a*(3-2*a)};class We{constructor(){this.pos=[],this.nrm=[],this.uv=[],this.leaf=[],this.ao=[],this.can=[],this.wind=[],this.idx=[]}vert(e,t,a,s,o,i,r,h){return this.pos.push(e.x,e.y,e.z),this.nrm.push(t.x,t.y,t.z),this.uv.push(a,s),this.leaf.push(o),this.ao.push(i),this.can.push(r.x,r.y,r.z),this.wind.push(h),this.pos.length/3-1}tube(e,t,{ao:a=r=>1,wind:s=r=>0,uvScale:o=1,cap:i=!1}={}){const r=e.length,h=e.map((l,d)=>{const y=e[Math.max(0,d-1)].p;return e[Math.min(r-1,d+1)].p.clone().sub(y).normalize()});let u=new R(0,0,1);Math.abs(h[0].z)>.9&&u.set(1,0,0),u.sub(h[0].clone().multiplyScalar(u.dot(h[0]))).normalize();const c=Math.max(2*Math.PI*e[0].r,1e-4);let f=0;const m=[];for(let l=0;l<r;l++){if(l>0){const v=new R().crossVectors(h[l-1],h[l]),w=v.length();w>1e-6&&u.applyAxisAngle(v.normalize(),Math.asin(Math.min(1,w))),f+=e[l].p.distanceTo(e[l-1].p)}const d=new R().crossVectors(h[l],u).normalize(),y=[];for(let v=0;v<=t;v++){const w=v/t*Math.PI*2,F=u.clone().multiplyScalar(Math.cos(w)).addScaledVector(d,Math.sin(w)),C=e[l].p.clone().addScaledVector(F,e[l].r);y.push(this.vert(C,F,v/t*o,f/c*o,0,a(l/(r-1)),F,s(C)))}m.push(y)}for(let l=0;l<r-1;l++)for(let d=0;d<t;d++){const y=m[l][d],v=m[l][d+1],w=m[l+1][d],F=m[l+1][d+1];this.idx.push(y,w,v,v,w,F)}if(i){const l=e[r-1],d=this.vert(l.p,h[r-1],.5,f/c*o,0,a(1),h[r-1],s(l.p));for(let y=0;y<t;y++)this.idx.push(m[r-1][y],d,m[r-1][y+1])}}card(e,t,a,s,o,i,r,h,u,c=0){const f=new R().crossVectors(t,a).normalize(),l=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,y])=>{const v=e.clone().addScaledVector(t,d*s).addScaledVector(a,y*o).addScaledVector(f,-c*(d*d)*s);return this.vert(v,f,i[0]+(d*.5+.5)*(i[2]-i[0]),i[1]+(y*.5+.5)*(i[3]-i[1]),1,h,r,u)});this.idx.push(l[0],l[1],l[2],l[0],l[2],l[3])}geometry(){const e=new Pt;e.setAttribute("position",new ee(this.pos,3)),e.setAttribute("normal",new ee(this.nrm,3)),e.setAttribute("uv",new ee(this.uv,2)),e.setAttribute("aLeaf",new ee(this.leaf,1)),e.setAttribute("aAO",new ee(this.ao,1)),e.setAttribute("aCanopy",new ee(this.can,3)),e.setAttribute("aWind",new ee(this.wind,1));const t=this.pos.length/3;return e.setIndex(t>65535?new It(this.idx,1):new Bt(this.idx,1)),e.computeBoundingBox(),e.computeBoundingSphere(),e}}const Ve={broadleaf:[0,.5,.5,1],tropical:[.5,.5,1,1],conifer:[0,0,.5,.5],palm:[.5,0,1,.5]};function Ce(n,e,t,a,s,o,i,r){const h=[],u=e.clone().normalize(),c=n.clone();for(let f=0;f<=r;f++){const m=f/r;h.push({p:c.clone(),r:a+(s-a)*m}),u.lerp(o,i/r).normalize(),c.addScaledVector(u,t/r)}return h}const N=new R(0,1,0);function me(n){const e=n()*2-1,t=n()*Math.PI*2,a=Math.sqrt(1-e*e);return new R(a*Math.cos(t),e,a*Math.sin(t))}function pt(n,e){const t=Math.abs(n.y)<.95?N:new R(1,0,0),a=new R().crossVectors(t,n).normalize(),s=new R().crossVectors(n,a).normalize(),o=(e()-.5)*Math.PI,i=a.clone().multiplyScalar(Math.cos(o)).addScaledVector(s,Math.sin(o)),r=s.clone().multiplyScalar(Math.cos(o)).addScaledVector(a,-Math.sin(o));return[i,r]}function Xe(n,e){const t=ye(n),a=new We,{trunkH:s,crownY:o,crownR:i,crownH:r,limbs:h,limbLen:u,limbUp:c,cards:f,cardSize:m,cell:l,flat:d}=e,y=new R(0,o,0),v=p=>{const g=p.clone().sub(y),x=Math.sqrt((g.x*g.x+g.z*g.z)/(i*i)+g.y*g.y/(r*r));return .3+.7*ke(.25,1,x)*(.75+.25*ke(-r,r,g.y))},w=p=>Math.min(1,Math.pow(Math.max(p.y,0)/(o+r),2)*.6+Math.max(0,Math.hypot(p.x,p.z)-.02)*1.4),F=new R((t()-.5)*.06,1,(t()-.5)*.06).normalize(),C=[],T=.024*e.girth;for(let p=0;p<=6;p++){const g=p/6,x=F.clone().multiplyScalar(s*g);x.x+=Math.sin(g*5+n)*.008,C.push({p:x,r:T*(1-.35*g)*(p===0?1.5:p===1?1.12:1)})}a.tube(C,9,{ao:p=>.55+.25*p,wind:w,uvScale:2});const k=C[C.length-1].p,M=[];for(let p=0;p<h;p++){const g=p/h*Math.PI*2+t()*.8,x=c+(t()-.5)*.35,z=new R(Math.cos(g)*Math.cos(x),Math.sin(x),Math.sin(g)*Math.cos(x)),A=k.clone().addScaledVector(F,-s*(.12+t()*.2)),E=u*(.75+t()*.45),P=d?new R(z.x,.15,z.z).normalize():N,W=Ce(A,z,E,T*.62,T*.16,P,d?.6:.35,4);a.tube(W,6,{ao:I=>.5+.4*I,wind:w});const L=W[W.length-1].p;M.push(L);const U=2+Math.floor(t()*3);for(let I=0;I<U;I++){const V=W[1+Math.floor(t()*(W.length-2))],oe=z.clone().add(me(t).multiplyScalar(.9)).add(N.clone().multiplyScalar(.35)).normalize(),Y=Ce(V.p,oe,E*(.35+t()*.3),V.r*.55,.0012,N,.2,3);a.tube(Y,4,{ao:()=>.6,wind:w}),M.push(Y[Y.length-1].p)}}const S=Ve[l];for(let p=0;p<f;p++){let g;if(p<f*.55)g=M[p%M.length].clone().add(me(t).multiplyScalar(i*(.1+t()*.28)));else{const U=me(t);U.y<-.55&&(U.y=-U.y*.4);const I=.55+.45*Math.sqrt(t());g=y.clone().add(new R(U.x*i,U.y*r,U.z*i).multiplyScalar(I))}const x=g.clone().sub(y),z=Math.sqrt((x.x*x.x+x.z*x.z)/(i*i)+x.y*x.y/(r*r));z>1.12&&(g=y.clone().add(x.multiplyScalar(1.12/z)));const A=new R(x.x/i,x.y/r,x.z/i).normalize(),E=A.clone().multiplyScalar(.7).add(me(t).multiplyScalar(.55)).add(N.clone().multiplyScalar(.3)).normalize(),[P,W]=pt(E,t),L=m*(.75+t()*.5);a.card(g,P,W,L,L,S,A,v(g),1,.25)}return a}function Qt(n){const e=ye(n),t=new We,a=u=>Math.min(1,Math.pow(Math.max(u.y,0),2)*.5+Math.hypot(u.x,u.z)*2),s=[],o=.02;for(let u=0;u<=8;u++){const c=u/8;s.push({p:new R(Math.sin(c*4+n)*.004,c*.99,0),r:o*(1-.92*c)*(u===0?1.4:1)})}t.tube(s,8,{ao:u=>.45+.4*u,wind:a,uvScale:2});const i=Ve.conifer,r=.16;for(let u=r;u<.97;u+=.034+e()*.012){const c=(u-r)/(1-r),f=.03+.25*Math.pow(1-c,.95),m=5+Math.floor(e()*3),l=e()*Math.PI*2;for(let d=0;d<m;d++){const y=l+d/m*Math.PI*2+(e()-.5)*.4,v=new R(Math.cos(y),0,Math.sin(y)),w=v.clone().addScaledVector(N,.25-.45*(1-c)+(e()-.5)*.15).normalize(),F=new R(0,u,0),C=new R(v.x,-.6,v.z).normalize(),T=Ce(F,w,f,.0045*(1-c*.6),8e-4,C,.25,3);f>.08&&t.tube(T,3,{ao:()=>.45+.3*c,wind:a});const k=Math.max(2,Math.round(f/.04));for(let M=0;M<k;M++){const S=.18+.86*(M+.5)/k,p=Math.min(S,1)*(T.length-1),g=Math.min(T.length-2,Math.floor(p)),x=T[g].p.clone().lerp(T[g+1].p,p-g);S>1&&x.addScaledVector(w,(S-1)*f);const z=T[g+1].p.clone().sub(T[g].p).normalize(),E=new R().crossVectors(N,z).normalize().clone().multiplyScalar(.94).addScaledVector(N,.34).add(me(e).multiplyScalar(.12)).normalize(),P=.55+.45*(1-c),W=.048*(.85+e()*.3),L=.036*P*(.8+e()*.4)*(1.1-.4*S),U=Math.hypot(x.x,x.z),I=.04+.27*(1-c),V=new R(x.x,0,x.z).normalize().multiplyScalar(.9).addScaledVector(N,.45).normalize(),oe=.28+.72*ke(0,1,U/I)*(.7+.3*c);t.card(x,z,E,W,L,i,V,oe,1,.12);const Y=E.clone().applyAxisAngle(z,(e()<.5?-1:1)*(.9+e()*.3));t.card(x,z,Y,W*.9,L*.8,i,V,oe*.9,1,.1)}}}const h=new R(0,.97,0);for(let u=0;u<3;u++){const[c,f]=pt(new R(Math.cos(u*2.1),0,Math.sin(u*2.1)),e);t.card(h,f.y>0?c:c.negate(),N,.025,.05,i,N,1,1)}return t}function ea(n){const e=ye(n),t=new We,a=c=>Math.min(1,Math.pow(Math.max(c.y,0),2)*.7+Math.hypot(c.x,c.z)*1.2),s=new R(Math.cos(n),0,Math.sin(n)),o=[],i=.86;for(let c=0;c<=10;c++){const f=c/10,m=new R(0,i*f,0).addScaledVector(s,.1*f*f);o.push({p:m,r:.017*(1.25-.4*f)*(c===0?1.35:1)})}t.tube(o,8,{ao:c=>.6+.3*c,wind:a,uvScale:3});const r=o[10].p,h=Ve.palm,u=13;for(let c=0;c<u;c++){const f=c/u*Math.PI*2+e()*.3,m=c%4===0,l=new R(Math.cos(f),0,Math.sin(f)),d=m?.9+e()*.3:.15+e()*.55,y=(m?.22:.34)*(.85+e()*.3),v=l.clone().multiplyScalar(Math.cos(d)).addScaledVector(N,Math.sin(d)),w=Ce(r,v,y,0,0,new R(l.x,-1.2,l.z).normalize(),m?.3:.9,7),F=new R().crossVectors(N,l).normalize(),C=[];for(let T=0;T<w.length;T++){const k=T/(w.length-1),M=.075*Math.sin(Math.PI*Math.min(1,k*1.15))+.004,S=w[T].p,p=N.clone().multiplyScalar(-.35*M),g=S.clone().addScaledVector(F,-M).add(p),x=S.clone().addScaledVector(F,M).add(p),z=S.clone().sub(r).normalize().addScaledVector(N,.5).normalize(),A=.55+.45*k,E=N.clone();C.push([t.vert(g,E,h[0],h[1]+k*(h[3]-h[1]),1,A,z,1),t.vert(S,E,(h[0]+h[2])*.5,h[1]+k*(h[3]-h[1]),1,A,z,1),t.vert(x,E,h[2],h[1]+k*(h[3]-h[1]),1,A,z,1)])}for(let T=0;T<C.length-1;T++)for(let k=0;k<2;k++){const M=C[T][k],S=C[T][k+1],p=C[T+1][k],g=C[T+1][k+1];t.idx.push(M,p,S,S,p,g)}}return t}function ta(n){const e=n.pos,t=n.nrm,a=new Float32Array(t.length);for(let s=0;s<n.idx.length;s+=3){const[o,i,r]=[n.idx[s],n.idx[s+1],n.idx[s+2]];if(!n.leaf[o])continue;const h=e[i*3]-e[o*3],u=e[i*3+1]-e[o*3+1],c=e[i*3+2]-e[o*3+2],f=e[r*3]-e[o*3],m=e[r*3+1]-e[o*3+1],l=e[r*3+2]-e[o*3+2],d=u*l-c*m,y=c*f-h*l,v=h*m-u*f;for(const w of[o,i,r])a[w*3]+=d,a[w*3+1]+=y,a[w*3+2]+=v}for(let s=0;s<n.leaf.length;s++){const o=Math.hypot(a[s*3],a[s*3+1],a[s*3+2]);o>0&&(t[s*3]=a[s*3]/o,t[s*3+1]=a[s*3+1]/o,t[s*3+2]=a[s*3+2]/o)}}function mt(){const n=[Xe(11,{trunkH:.42,crownY:.64,crownR:.34,crownH:.3,limbs:6,limbLen:.3,limbUp:.75,cards:260,cardSize:.085,cell:"broadleaf",flat:!1,girth:1}),Xe(23,{trunkH:.62,crownY:.82,crownR:.42,crownH:.17,limbs:7,limbLen:.36,limbUp:.45,cards:250,cardSize:.095,cell:"tropical",flat:!0,girth:.9}),Qt(37),ea(5)];return ta(n[3]),n.map((e,t)=>{const a=e.geometry(),s=a.boundingBox,o=(s.min.y+s.max.y)*.5,i=(s.max.y-s.min.y)*.5,r=Math.max(-s.min.x,s.max.x,-s.min.z,s.max.z),h=Math.hypot(i,r)*1.02;return{name:vt[t],geometry:a,bounds:{centerY:o,radius:h}}})}function aa(n){return{size:n,data:new Uint8Array(n*n*4)}}function de(n,e,t,a,s,o,i,r={}){const{data:h,size:u}=n,c=Math.cos(o),f=Math.sin(o),m=Math.ceil(Math.max(a,s))+2,l=Math.max(0,Math.floor(e-m)),d=Math.min(u-1,Math.ceil(e+m)),y=Math.max(0,Math.floor(t-m)),v=Math.min(u-1,Math.ceil(t+m));for(let w=y;w<=v;w++)for(let F=l;F<=d;F++){const C=F+.5-e,T=w+.5-t,k=(C*c+T*f)/a,M=(-C*f+T*c)/s,S=(k+1)*.5,p=r.needle?1:Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,S))),.75)*(S<.15?S/.15:1),g=Math.abs(M)/Math.max(p,.001);if(k<-1||k>1||g>1)continue;const x=Math.exp(-Math.pow(M/.08,2))*(r.needle?0:.18),z=ke(.7,1,g)*.25,A=r.needle?0:Math.max(0,Math.sin((k*6+Math.abs(M)*3)*Math.PI))*.05,E=Math.min(1,i[3]*(1+x+A-z)*(.88+.12*(1-S))),P=(w*u+F)*4;h[P]=Math.min(255,i[0]*E*255),h[P+1]=Math.min(255,i[1]*E*255),h[P+2]=Math.min(255,i[2]*E*255),h[P+3]=255}}function be(n,e,t,a,s,o,i){const{data:r,size:h}=n,u=Math.max(0,Math.floor(Math.min(e,a)-o)),c=Math.min(h-1,Math.ceil(Math.max(e,a)+o)),f=Math.max(0,Math.floor(Math.min(t,s)-o)),m=Math.min(h-1,Math.ceil(Math.max(t,s)+o)),l=a-e,d=s-t,y=Math.max(l*l+d*d,1e-6);for(let v=f;v<=m;v++)for(let w=u;w<=c;w++){const F=w+.5-e,C=v+.5-t,T=Math.min(1,Math.max(0,(F*l+C*d)/y)),k=F-l*T,M=C-d*T;if(k*k+M*M>o*o)continue;const S=(v*h+w)*4;r[S]=i[0]*255,r[S+1]=i[1]*255,r[S+2]=i[2]*255,r[S+3]=255}}function fe(n){const e=n(),t=.62+n()*.38;return[.86+e*.14,1,.8+(1-e)*.12,t]}function sa(n=1024){const e=yt(n);for(;;){const t=e.next();if(t.done)return t.value}}async function oa(n=1024,e=()=>new Promise(t=>setTimeout(t,0))){const t=yt(n);for(;;){const a=t.next();if(a.done)return a.value;await e()}}function*yt(n){const e=aa(n),t=n/2,a=ye(97),s=[.5,.42,.3];{const h=t;for(let u=0;u<7;u++){u%3===2&&(yield);const c=0+t*(.2+a()*.6),f=h+t*(.2+a()*.6),m=a()*Math.PI*2,l=t*.32,d=c+Math.cos(m)*l,y=f+Math.sin(m)*l;be(e,c,f,d,y,1.6,s);for(let v=0;v<9;v++){const w=v/8,F=c+(d-c)*w,C=f+(y-f)*w,T=v%2?1:-1,k=m+T*(.7+a()*.4),M=t*(.055+a()*.03);de(e,F+Math.cos(k)*M*.9,C+Math.sin(k)*M*.9,M,M*.5,k,fe(a))}}for(let u=0;u<70;u++){const c=t*(.045+a()*.035);de(e,0+t*(.1+a()*.8),h+t*(.1+a()*.8),c,c*.5,a()*6.28,fe(a))}}yield;{const r=t,h=t;for(let u=0;u<34;u++){const c=t*(.09+a()*.06),f=a()*6.28,m=r+t*(.15+a()*.7),l=h+t*(.15+a()*.7);be(e,m-Math.cos(f)*c*1.2,l-Math.sin(f)*c*1.2,m,l,1.4,s),de(e,m+Math.cos(f)*c*.2,l+Math.sin(f)*c*.2,c,c*.36,f,fe(a))}}yield;{const u=0+t*.5,c=0+t*.03,f=0+t*.97,m=[[c,u,f,u]];for(let l=0;l<9;l++){const d=.08+l*.1,y=c+(f-c)*d,v=t*.42*(1-d*.75);for(const w of[-1,1]){const F=w*(.62+a()*.2);m.push([y,u,y+Math.cos(F)*v,u+Math.sin(F)*v])}}for(let l=0;l<m.length;l++){l%4===3&&(yield);const[d,y,v,w]=m[l];be(e,d,y,v,w,1.8,s);const F=Math.hypot(v-d,w-y),C=Math.atan2(w-y,v-d),T=Math.round(F/2.2);for(let k=0;k<T;k++){const M=(k+a())/T,S=d+(v-d)*M,p=y+(w-y)*M;for(const g of[-1,1]){const x=C+g*(.75+a()*.3),z=t*(.05+a()*.018)*(1-.45*M),A=fe(a);A[3]*=.9,de(e,S+Math.cos(x)*z,p+Math.sin(x)*z,z,1.6,x,A,{needle:!0})}}}}yield;{const r=t,h=0,u=r+t*.5;be(e,u,h,u,h+t,2.2,s);for(let c=0;c<46;c++){c%4===3&&(yield);const f=(c+.5)/46,m=h+t*f;for(const l of[-1,1]){const d=t*.23*Math.sin(Math.PI*Math.min(1,f*1.1))+4,y=l>0?-.35:Math.PI+.35;de(e,u+Math.cos(y)*d,m+Math.sin(y)*d,d,3.2,y,fe(a))}}}yield;const{data:o}=e;for(let r=0;r<o.length;r+=4)o[r+3]===0&&(o[r]=150,o[r+1]=170,o[r+2]=130);const i=new nt(o,n,n,Le);return i.colorSpace=it,i.generateMipmaps=!0,i.minFilter=Ue,i.magFilter=De,i.anisotropy=4,i.flipY=!1,i.needsUpdate=!0,i}function xt(n=256){const e=new Uint8Array(n*n*4),t=ye(41),a=Array.from({length:6},(o,i)=>({f:2+i*3+Math.floor(t()*3),p:t()*6.28,a:.6/(i+1),g:1+Math.floor(t()*3)}));for(let o=0;o<n;o++)for(let i=0;i<n;i++){const r=i/n,h=o/n;let u=0;for(const d of a)u+=Math.sin((r*d.f+Math.sin(h*Math.PI*2*d.g+d.p)*.08)*Math.PI*2+d.p)*d.a;const c=Math.pow(Math.max(0,1-Math.abs(u)*1.6),3),f=.5+.5*Math.sin((h*7+Math.sin(r*6.28*3)*.3)*Math.PI*2),m=.75-c*.5+f*.08+(t()-.5)*.08,l=(o*n+i)*4;e[l]=Math.max(0,Math.min(255,m*255)),e[l+1]=Math.max(0,Math.min(255,m*245)),e[l+2]=Math.max(0,Math.min(255,m*230)),e[l+3]=255}const s=new nt(e,n,n,Le);return s.colorSpace=it,s.wrapS=s.wrapT=Et,s.generateMipmaps=!0,s.minFilter=Ue,s.magFilter=De,s.needsUpdate=!0,s}const na=`
uniform vec4  uTile;            // equal-angle origin (a0, b0), angular size, face
uniform vec2  uSlot;            // atlas texel origin of the tile
uniform float uTileSeed;
uniform float uAccept;          // candidate density correction ((spacing ratio)^2)

const vec3 TF_N[6] = vec3[6](vec3(1,0,0), vec3(-1,0,0), vec3(0,1,0), vec3(0,-1,0), vec3(0,0,1), vec3(0,0,-1));
const vec3 TF_U[6] = vec3[6](vec3(0,0,-1), vec3(0,0,1), vec3(1,0,0), vec3(1,0,0), vec3(1,0,0), vec3(-1,0,0));
const vec3 TF_V[6] = vec3[6](vec3(0,1,0), vec3(0,1,0), vec3(0,0,-1), vec3(0,0,1), vec3(0,1,0), vec3(0,1,0));

ivec2 rankCell(int k) {
  int r = 0;
  for (int i = 0; i < 10; i++) r |= ((k >> i) & 1) << (9 - i);
  int x = 0, y = 0;
  for (int i = 0; i < 5; i++) {
    x |= ((r >> (2 * i)) & 1) << i;
    y |= ((r >> (2 * i + 1)) & 1) << i;
  }
  return ivec2(x, y);
}

void main() {
  ivec2 t = ivec2(gl_FragCoord.xy - uSlot);
  int k = t.y * 32 + t.x;
  ivec2 cell = rankCell(k);
  // (hash33 is signed: -1 .. 1)
  vec3 hs = hash33(vec3(vec2(cell) * 1.37, uTileSeed)) * 0.5 + 0.5;
  vec2 ab = uTile.xy + (vec2(cell) + 0.1 + 0.8 * hs.xy) * (uTile.z / 32.0);
  int face = int(uTile.w + 0.5);
  vec2 tn = tan(ab);
  vec3 dir = normalize(TF_N[face] + tn.x * TF_U[face] + tn.y * TF_V[face]);

  vec3 grad;
  float cLow, mtn;
  float h = heightField(dir, grad, cLow, mtn);
  float ph = paintHeight(dir);
  float r = uRadius + h * uHeightScale + ph;
  vec3 fg = grad * uHeightScale + paintGradient(dir);
  h += ph / max(uHeightScale, 1e-6);
  vec3 gt = fg - dir * dot(fg, dir);
  vec3 n = normalize(dir - gt / r);
  float slope = 1.0 - clamp(dot(n, dir), 0.0, 1.0);

  // equal-angle cells shrink toward the face edges (area ~ 0.71 .. 1):
  // accept in proportion for an even density
  vec2 s2 = 1.0 + tn * tn;
  float area = s2.x * s2.y / pow(1.0 + tn.x * tn.x + tn.y * tn.y, 1.5);

  vec4 sp;
  float dry, cold;
  float cover = treeCover(dir, h, slope, cLow, mtn, sp, dry, cold);
  // full cover: one tree per (0.38 H)^2 — the crowns (~0.65 H across)
  // overlap into a closed canopy with a few gaps
  if (hs.z >= cover * area * uAccept) { gl_FragColor = vec4(0.0); return; }

  vec3 h2 = hash33(vec3(vec2(cell) * 0.73 + 5.1, uTileSeed + 3.7)) * 0.5 + 0.5;
  float u = h2.x;
  int species = u < sp.x ? 0 : u < sp.x + sp.y ? 1 : u < sp.x + sp.y + sp.z ? 2 : 3;
  // stunted near the tree line and on poor (dry / steep) ground
  float size = (0.78 + 0.44 * h2.y) * (1.0 - 0.3 * dry - 0.35 * smoothstep(0.1, 0.3, slope));
  int sizeBits = int(clamp((size - 0.5) / 0.9 * 31.0 + 0.5, 0.0, 31.0));
  // foliage tint: lush green -> olive / yellow when dry, darker when cold,
  // and every tree a little different
  vec3 v = hash33(vec3(vec2(cell) * 2.11, uTileSeed + 9.3)) * 0.5;
  vec3 tint = vec3(1.0) + v.x * 0.16 + vec3(v.y, v.z, -v.y) * 0.08;
  tint *= mix(vec3(1.0), vec3(1.22, 1.08, 0.62), dry * 0.75);
  tint *= mix(vec3(1.0), vec3(0.78, 0.86, 0.95), cold * 0.6);
  ivec3 tb = ivec3(clamp((tint - 0.55) / 0.9 * 15.0 + 0.5, 0.0, 15.0));
  int rot = int(h2.z * 32.0) & 31;
  int packed = species | (sizeBits << 2) | (tb.r << 7) | (tb.g << 11) | (tb.b << 15) | (rot << 19);
  // trunks sink a little into slopes (the ground mesh is only an
  // approximation of the height field between its vertices)
  float sink = uTreeH * (0.02 + slope * 0.25);
  gl_FragColor = vec4(dir * (r - sink), float(packed + 1));
}
`,ia=`
uniform vec4  uSpecies[4];      // impostor sphere: x centre height, y radius (tree heights)
uniform vec3  uBarkCol;
uniform float uTreeWind;
uniform vec3  uViewPos;         // the viewer (LOD distances; the shadow pass looks from the sun)

struct Tree {
  vec3 pos;
  vec3 up, T, B;                // local frame: model x -> T, y -> up, z -> B
  int species;
  float size;
  vec3 tint;
};

Tree decodeTree(vec4 tx) {
  Tree t;
  int p = int(tx.w + 0.5) - 1;
  t.pos = tx.xyz;
  t.species = p & 3;
  t.size = 0.5 + float((p >> 2) & 31) / 31.0 * 0.9;
  t.tint = 0.55 + vec3(float((p >> 7) & 15), float((p >> 11) & 15), float((p >> 15) & 15)) / 15.0 * 0.9;
  float a = float((p >> 19) & 31) / 32.0 * 6.2831853;
  t.up = normalize(tx.xyz);
  vec3 ref = abs(t.up.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 t0 = normalize(cross(ref, t.up));
  vec3 b0 = cross(t0, t.up);
  t.T = t0 * cos(a) + b0 * sin(a);
  t.B = cross(t.T, t.up);
  return t;
}

// far-field thinning: full density inside uTreeRanges.y, then a falling
// share of the candidates (the rank prefix), drawn a little larger
float treeKeep(float d) {
  float k = uTreeRanges.y / max(d, 1e-4);
  return min(1.0, k * k);
}

float treeIgn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

// sway: the crown leans with the gusts, leaves flutter
vec3 treeWind(vec3 wp, Tree t, float w, float scale) {
  float ph = dot(t.pos, vec3(0.37, 0.71, 0.53)) / max(uTreeH, 1e-4);
  float gust = sin(uTime * 0.9 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.25;
  float flutter = sin(uTime * 7.0 + dot(wp, vec3(13.0, 17.0, 11.0)) / max(uTreeH, 1e-4)) * 0.15;
  return (t.T * (gust + flutter) + t.B * flutter * 0.6) * (w * w * 0.025 * scale * uTreeWind);
}

// foliage lighting: wrapped diffuse (light scatters through the crown),
// back-lit translucency, sky light occluded inside the crown
vec3 treeShade(vec3 albedo, vec3 n, vec3 v, vec3 wp, float ao, float leaf, vec3 sun) {
  float ndl = dot(n, uSunDir);
  float wrap = mix(0.0, 0.4, leaf);
  float diff = max((ndl + wrap) / (1.0 + wrap), 0.0);
  // inner leaves are shaded by the outer ones
  float shadow = mix(1.0, smoothstep(0.25, 0.95, ao), 0.85);
  float back = leaf * (pow(sat(dot(-v, uSunDir)), 4.0) * 0.6 + sat(-ndl) * 0.2) * shadow;
  vec3 sky = skyIrradiance(wp, n) * (0.35 + 0.65 * ao);
  return albedo * (sun * (diff * shadow + back * vec3(0.9, 1.05, 0.55)) + sky) / PI;
}
`,wt=`
attribute float aLeaf;
attribute float aAO;
attribute vec3  aCanopy;
attribute float aWind;
attribute vec4  iTree;          // placement texel
varying vec2  vUv;
varying float vLeaf;
varying float vAO;
varying vec3  vN;
varying vec3  vCanopy;
varying vec3  vWorld;
varying vec3  vSun;
varying vec3  vColor;
varying float vFade;

void main() {
#ifdef TREE_BAKE
  vUv = uv;
  vLeaf = aLeaf;
  vAO = aAO;
  vN = normal;
  vCanopy = aCanopy;
  vWorld = position;
  vSun = vec3(0.0);
  vColor = vec3(1.0);
  vFade = 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
#else
  Tree t = decodeTree(iTree);
  float scale = uTreeH * t.size;
  vec3 local = position * scale;
  vec3 wp = t.pos + t.T * local.x + t.up * local.y + t.B * local.z;
  wp += treeWind(wp, t, aWind, scale);
  vUv = uv;
  vLeaf = aLeaf;
  vAO = aAO;
  vN = t.T * normal.x + t.up * normal.y + t.B * normal.z;
  vCanopy = t.T * aCanopy.x + t.up * aCanopy.y + t.B * aCanopy.z;
  vWorld = wp;
  // sun and cloud shadow at the tree (the same for all of its vertices)
  vec3 top = t.pos + t.up * scale * 0.7;
  vSun = sunIrradiance(top) * (1.0 - cloudShadow(top));
  vColor = aLeaf > 0.5 ? uLeafCol[t.species] * t.tint : uBarkCol;
  float d = distance(uViewPos, t.pos);
  vFade = 1.0 - smoothstep(uTreeRanges.x - uTreeRanges.w, uTreeRanges.x, d);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
#endif
}
`,gt=`
uniform sampler2D uLeafTex;
uniform sampler2D uBarkTex;
uniform float uBakeMode;        // bake: 0 albedo + coverage, 1 view normal + flags + depth
uniform float uBakeSpecies;
uniform vec3  uBakeRight;       // the view's axes (model space) and sphere
uniform vec3  uBakeUp;
uniform vec3  uBakeDir;
uniform vec4  uBakeSphere;      // centre xyz, radius
varying vec2  vUv;
varying float vLeaf;
varying float vAO;
varying vec3  vN;
varying vec3  vCanopy;
varying vec3  vWorld;
varying vec3  vSun;
varying vec3  vColor;
varying float vFade;

void main() {
  bool leaf = vLeaf > 0.5;
  vec4 tex;
  if (leaf) {
    tex = texture2D(uLeafTex, vUv);
    // coverage-preserving cutout: the mips' averaged alpha would thin the
    // foliage out with distance
    vec2 sz = vUv * 1024.0;
    float lod = log2(max(max(length(dFdx(sz)), length(dFdy(sz))), 1.0));
    if (tex.a < mix(0.5, 0.18, sat(lod / 4.0))) discard;
  } else {
    tex = texture2D(uBarkTex, vUv);
  }
  vec3 fn = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
  // foliage: mostly the crown's normal (one leafy volume), a little of the card's
  vec3 n = leaf ? normalize(mix(fn, normalize(vCanopy), 0.7)) : fn;
#ifdef TREE_BAKE
  if (uBakeMode < 0.5) {
    // final albedo (sRGB-encoded for 8-bit precision); the per-tree tint
    // multiplies it at draw time
    vec3 c = srgbToLinear(tex.rgb) * (leaf ? uLeafCol[int(uBakeSpecies + 0.5)] : uBarkCol);
    gl_FragColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
  } else {
    // normal in the view's frame (a hemisphere toward the viewer: blends
    // without folds), flags, and the depth toward the viewer in sphere radii
    vec3 nv = vec3(dot(n, uBakeRight), dot(n, uBakeUp), max(dot(n, uBakeDir), 0.0));
    nv = normalize(nv + vec3(0.0, 0.0, 1e-3));
    float depth = dot(vWorld - uBakeSphere.xyz, uBakeDir) / uBakeSphere.w;
    gl_FragColor = vec4(nv.xy * 0.5 + 0.5, (leaf ? 0.5 : 0.0) + sat(vAO) * 0.49, depth * 0.5 + 0.5);
  }
#else
  if (vFade < 0.999 && treeIgn(gl_FragCoord.xy) >= vFade) discard;
  vec3 albedo = srgbToLinear(tex.rgb) * vColor;
  vec3 v = normalize(cameraPosition - vWorld);
  vec3 sun = vSun * treeShadow(vWorld, uTreeH * 0.3);
  vec3 col = treeShade(albedo, n, v, vWorld, vAO, leaf ? 1.0 : 0.0, sun);
  gl_FragColor = vec4(col, 1.0);
#endif
}
`,_e=`
vec2 hemiOctEncode(vec3 d) {
  d /= abs(d.x) + abs(d.y) + abs(d.z);
  return vec2(d.x + d.z, d.x - d.z) * 0.5 + 0.5;
}
vec3 hemiOctDecode(vec2 uv) {
  vec2 p = uv * 2.0 - 1.0;
  vec2 xz = vec2(p.x + p.y, p.x - p.y) * 0.5;
  return normalize(vec3(xz.x, 1.0 - abs(xz.x) - abs(xz.y), xz.y));
}
void frameAxes(vec3 D, out vec3 right, out vec3 up) {
  right = abs(D.y) > 0.9999 ? vec3(1.0, 0.0, 0.0) : normalize(cross(vec3(0.0, 1.0, 0.0), D));
  up = cross(D, right);
}
`,je=`
uniform highp sampler2D uPlaceTex;
uniform float uFrames;          // N (views per side)
attribute vec2  aCorner;        // billboard corner (-1 .. 1)
attribute float aIndex;         // candidate within the chunk (0 .. 63)
attribute vec4  iChunk;         // tile texel origin (xy), first candidate (z), mesh range (w, 0 = none)
varying vec2  vUv0, vUv1, vUv2;
varying vec3  vW;
varying vec4  vG01;             // grid coords of the three views (g0, g1) ...
varying vec4  vG2C;             // ... (g2) and the species' cell origin
varying vec3  vT, vUp, vB;
varying vec3  vWorld;
varying vec3  vSun;
varying vec3  vColor;
varying float vFade;
varying float vRad;

vec2 frameUV(vec2 f, vec3 P) {
  vec3 right, up;
  frameAxes(hemiOctDecode(f / (uFrames - 1.0)), right, up);
  return vec2(dot(P, right), dot(P, up)) * 0.5 + 0.5;
}

void main() {
  int k = int(iChunk.z + aIndex + 0.5);
  vec4 tx = texelFetch(uPlaceTex, ivec2(int(iChunk.x) + (k & 31), int(iChunk.y) + (k >> 5)), 0);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);   // culled unless placed below
  vUv0 = vUv1 = vUv2 = vec2(0.0);
  vW = vec3(0.0);
  vG01 = vG2C = vec4(0.0);
  vT = vUp = vB = vWorld = vSun = vColor = vec3(0.0);
  vFade = 0.0;
  vRad = 0.0;
  if (tx.w < 0.5) return;
  Tree t = decodeTree(tx);
  float d = distance(uViewPos, t.pos);
  float keep = treeKeep(d);
  float rank = (float(k) + 0.5) / 1024.0;
  float vis = (1.0 - smoothstep(keep * 0.8, keep, rank)) * (1.0 - smoothstep(uTreeRanges.z * 0.6, uTreeRanges.z, d));
  // inside the mesh range the full trees take over (dithered hand-over)
  float meshF = iChunk.w > 0.0 ? 1.0 - smoothstep(iChunk.w - uTreeRanges.w, iChunk.w, d) : 0.0;
  if (vis <= 0.0 || meshF >= 1.0) return;
  float scale = uTreeH * t.size * min(inversesqrt(keep), 1.5) * vis;
  vec4 sp = uSpecies[t.species];
  vec3 center = t.pos + t.up * (sp.x * scale);
  float rad = sp.y * scale;
  vec3 Z = normalize(cameraPosition - center);
  vec3 X = cross(t.up, Z);
  X = length(X) < 1e-4 ? t.T : normalize(X);
  vec3 Y = cross(Z, X);
  vec3 off = (X * aCorner.x + Y * aCorner.y) * rad;
  // (the fragments sit at their baked depth: crowns intersect as volumes)
  vec3 wp = center + off;
  float sway = (aCorner.y * 0.5 + 0.5);
  wp += treeWind(wp, t, sway, scale) * 0.6;

  // view direction in the tree's frame -> the three nearest baked views
  vec3 vl = vec3(dot(Z, t.T), dot(Z, t.up), dot(Z, t.B));
  vl.y = max(vl.y, 0.0);
  vl = normalize(vl + vec3(0.0, 1e-4, 0.0));
  vec2 g = hemiOctEncode(vl) * (uFrames - 1.0);
  vec2 g0 = min(floor(g), vec2(uFrames - 2.0));
  vec2 fr = g - g0;
  vec2 g2 = g0 + (fr.x > fr.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0));
  vec2 g1 = g0 + 1.0;
  vW = fr.x > fr.y ? vec3(1.0 - fr.x, fr.y, fr.x - fr.y) : vec3(1.0 - fr.y, fr.x, fr.y - fr.x);
  // the billboard point in the tree frame, in sphere radii
  vec3 P = vec3(dot(off, t.T), dot(off, t.up), dot(off, t.B)) / rad;
  vec2 cellOrigin = vec2(float(t.species & 1), float(t.species >> 1)) * uFrames;
  float inv = 1.0 / (2.0 * uFrames);
  vUv0 = (cellOrigin + g0 + frameUV(g0, P)) * inv;
  vUv1 = (cellOrigin + g1 + frameUV(g1, P)) * inv;
  vUv2 = (cellOrigin + g2 + frameUV(g2, P)) * inv;
  vG01 = vec4(g0, g1);
  vG2C = vec4(g2, cellOrigin);
  vT = t.T; vUp = t.up; vB = t.B;
  vWorld = wp;
  vRad = rad;
#ifndef TREE_SHADOW
  vec3 top = t.pos + t.up * scale * 0.7;
  vSun = sunIrradiance(top) * (1.0 - cloudShadow(top));
#endif
  vColor = t.tint;
  vFade = 1.0 - meshF;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Ke=`
uniform sampler2D uImpAlbedo;
uniform sampler2D uImpNormal;
uniform float uAtlasSize;
uniform float uFrames;
uniform mat4 projectionMatrix;
varying vec2  vUv0, vUv1, vUv2;
varying vec3  vW;
varying vec4  vG01;
varying vec4  vG2C;
varying vec3  vT, vUp, vB;
varying vec3  vWorld;
varying vec3  vSun;
varying vec3  vColor;
varying float vFade;
varying float vRad;

vec2 inFrame(vec2 uv, vec2 g) {
  float inv = 1.0 / (2.0 * uFrames);
  vec2 lo = (vG2C.zw + g) * inv, hi = lo + inv;
  vec2 m = vec2(1.5 / uAtlasSize);
  return clamp(uv, lo + m, hi - m);
}

// a baked view's normal (stored in its own frame) back in the tree frame
vec3 viewNormal(vec4 s, vec2 g) {
  vec3 right, up;
  vec3 D = hemiOctDecode(g / (uFrames - 1.0));
  frameAxes(D, right, up);
  vec2 xy = s.xy * 2.0 - 1.0;
  float z = sqrt(max(1.0 - dot(xy, xy), 0.0));
  return right * xy.x + up * xy.y + D * z;
}

void main() {
  if (vFade < 0.999 && treeIgn(gl_FragCoord.xy + 0.5) < 1.0 - vFade) discard;
  vec2 g0 = vG01.xy, g1 = vG01.zw, g2 = vG2C.xy;
  vec2 u0 = inFrame(vUv0, g0), u1 = inFrame(vUv1, g1), u2 = inFrame(vUv2, g2);
  vec4 a = texture2D(uImpAlbedo, u0) * vW.x + texture2D(uImpAlbedo, u1) * vW.y + texture2D(uImpAlbedo, u2) * vW.z;
  vec2 sz = vUv0 * uAtlasSize;
  float lod = log2(max(max(length(dFdx(sz)), length(dFdy(sz))), 1.0));
  if (a.a < mix(0.45, 0.2, sat(lod / 3.0))) discard;
  vec4 s0 = texture2D(uImpNormal, u0), s1 = texture2D(uImpNormal, u1), s2 = texture2D(uImpNormal, u2);
  // per-pixel depth: the crown's surface, not the card (neighbouring
  // crowns intersect as volumes: no flat cards cutting each other)
  float depth = (s0.a * vW.x + s1.a * vW.y + s2.a * vW.z) * 2.0 - 1.0;
  vec3 toEye = normalize(cameraPosition - vWorld);
  vec3 wpos = vWorld + toEye * (depth * vRad);
  vec4 clip = projectionMatrix * viewMatrix * vec4(wpos, 1.0);
  gl_FragDepth = clamp(clip.z / clip.w * 0.5 + 0.5, 0.0, 1.0);
#ifdef TREE_SHADOW
  gl_FragColor = vec4(0.0);
#else
  vec3 nl = normalize(viewNormal(s0, g0) * vW.x + viewNormal(s1, g1) * vW.y + viewNormal(s2, g2) * vW.z);
  vec3 n = normalize(vT * nl.x + vUp * nl.y + vB * nl.z);
  float fl = s0.b * vW.x + s1.b * vW.y + s2.b * vW.z;
  float leaf = step(0.5, fl);
  float ao = sat((fl - leaf * 0.5) / 0.49);
  vec3 albedo = srgbToLinear(a.rgb) * vColor;
  vec3 sun = vSun * treeShadow(wpos, uTreeH * 0.3);
  vec3 col = treeShade(albedo, n, toEye, wpos, ao, leaf, sun);
  gl_FragColor = vec4(col, 1.0);
#endif
}
`,O=32,ie=O*O,H=64,J=8,te=128,ae=te*J*2,Fe=32,ra=[[0,768,32],[768,1280,16],[1280,2048,8]],Ye=[8,16,32],ca=320,la=8,Mt=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],bt=[[0,0,-1],[0,0,1],[1,0,0],[1,0,0],[1,0,0],[-1,0,0]],_t=[[0,1,0],[0,1,0],[0,0,-1],[0,0,1],[0,1,0],[0,1,0]];function Ze(n,e,t,a){const s=Math.tan(e),o=Math.tan(t),i=Mt[n],r=bt[n],h=_t[n];return a.set(i[0]+s*r[0]+o*h[0],i[1]+s*r[1]+o*h[1],i[2]+s*r[2]+o*h[2]),a.normalize()}const ua=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function Je(n,e){return`precision highp float;
#define OCTAVES ${n}
${ut}
${e}
${ht}
${dt}
${qt}
${Xt}
${ft}
${jt}
${na}`}const Q=`
${ut}
${ht}
${dt}
${Kt}
${ft}
${Yt}
${ia}
`;let se=null,Qe=null;function Tt(){return se||(se={trees:mt(),leafTex:sa(),barkTex:xt()}),se}const Te=()=>new Promise(n=>setTimeout(n,0));function ha(){return se?Promise.resolve(se):(Qe??=(async()=>{await Te();const n=mt();await Te();const e=await oa(1024,Te);await Te();const t=xt();return se??={trees:n,leafTex:e,barkTex:t},se})(),Qe)}const et=new WeakMap;function da(n,e,t){const a=n*2-1,s=e*2-1,o=(a+s)*.5,i=(a-s)*.5;return t.set(o,1-Math.abs(o)-Math.abs(i),i).normalize()}function fa(n,e,t){let a=et.get(n);a||(a=new Map,et.set(n,a));const s=a.get(e);if(s)return s.refs++,s;const{trees:o,leafTex:i,barkTex:r}=Tt(),h=()=>new Be(ae,ae,{generateMipmaps:!0,minFilter:Ue,magFilter:De,depthBuffer:!0}),u=h(),c=h(),f=new ve({name:"pp.trees.bake",defines:{TREE_BAKE:1},uniforms:{...t,uLeafTex:{value:i},uBarkTex:{value:r},uBakeMode:{value:0},uBakeSpecies:{value:0},uBakeRight:{value:new R},uBakeUp:{value:new R},uBakeDir:{value:new R},uBakeSphere:{value:new rt}},vertexShader:Q+wt,fragmentShader:Q+gt,side:ct}),m=new Pe,l=new pe(o[0].geometry,f);l.frustumCulled=!1,m.add(l);const d=new Ie(-1,1,1,-1,.01,10);d.matrixAutoUpdate=!1;const y=n.getRenderTarget(),v=n.getClearColor(new Re),w=n.getClearAlpha(),F=n.autoClear;n.autoClear=!1;const C=new R,T=new R,k=new R,M=new R,S=new R(0,1,0);for(const[g,x]of[[0,u],[1,c]]){x.texture.generateMipmaps=!1,f.uniforms.uBakeMode.value=g,x.scissorTest=!1,x.viewport.set(0,0,ae,ae),n.setRenderTarget(x),g===0?n.setClearColor(new Re(.32,.38,.24),0):n.setClearColor(new Re(.5,.5,.75),.5),n.clear(!0,!0,!1),x.scissorTest=!0;for(let z=0;z<o.length;z++){const{geometry:A,bounds:E}=o[z];l.geometry=A,f.uniforms.uBakeSpecies.value=z;const P=(z&1)*J*te,W=(z>>1)*J*te,L=E.radius;d.left=-L,d.right=L,d.top=L,d.bottom=-L,d.near=.01,d.far=L*4,d.updateProjectionMatrix();for(let U=0;U<J;U++)for(let I=0;I<J;I++)da(I/(J-1),U/(J-1),C),Math.abs(C.y)>.9999?T.set(1,0,0):T.crossVectors(S,C).normalize(),k.crossVectors(C,T),M.set(0,E.centerY,0).addScaledVector(C,L*2),d.matrixWorld.makeBasis(T,k,C).setPosition(M),f.uniforms.uBakeRight.value.copy(T),f.uniforms.uBakeUp.value.copy(k),f.uniforms.uBakeDir.value.copy(C),f.uniforms.uBakeSphere.value.set(0,E.centerY,0,L),d.matrixWorldInverse.copy(d.matrixWorld).invert(),x.viewport.set(P+I*te,W+U*te,te,te),x.scissor.copy(x.viewport),n.setRenderTarget(x),n.clear(!1,!0,!1),n.render(m,d)}x.scissorTest=!1,x.viewport.set(0,0,ae,ae),x.texture.generateMipmaps=!0,l.visible=!1,n.setRenderTarget(x),n.render(m,d),l.visible=!0}n.setClearColor(v,w),n.autoClear=F,n.setRenderTarget(y),f.dispose();const p={albedo:u,normal:c,refs:1,key:e,map:a};return a.set(e,p),p}function tt(n){!n||--n.refs>0||(n.map.delete(n.key),n.albedo.dispose(),n.normal.dispose())}function at(){const n=new lt,e=new Float32Array(H*4*2),t=new Float32Array(H*4),a=new Uint16Array(H*6),s=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let o=0;o<H;o++){for(let i=0;i<4;i++)e[(o*4+i)*2]=s[i][0],e[(o*4+i)*2+1]=s[i][1],t[o*4+i]=o;a.set([o*4,o*4+1,o*4+2,o*4,o*4+2,o*4+3],o*6)}return n.setAttribute("position",new Me(new Float32Array(H*4*3),3)),n.setAttribute("aCorner",new Me(e,2)),n.setAttribute("aIndex",new Me(t,1)),n.setIndex(new Me(a,1)),n.instanceCount=0,n}function Ae(n,e,t,a,s){let o=n.attributes[e];if(!o||o.array.length<s*t){let i=o?o.array.length/t:256;for(;i<s;)i*=2;o&&n.dispose(),delete n._maxInstanceCount,o=new Zt(new Float32Array(i*t),t),o.setUsage(Jt),n.setAttribute(e,o)}o.array.set(a.subarray(0,s*t)),o.clearUpdateRanges(),o.addUpdateRange(0,Math.max(1,s)*t),o.needsUpdate=!0,n.instanceCount=s}class va{constructor(e,t,a){this.gl=e,this.buf=e.createBuffer(),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buf),e.bufferData(e.PIXEL_PACK_BUFFER,ie*16,e.STREAM_READ),e.readPixels(t,a,O,O,e.RGBA,e.FLOAT,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),this.data=null}poll(){if(this.data||!this.sync)return this.data;const e=this.gl,t=e.clientWaitSync(this.sync,0,0);if(t===e.TIMEOUT_EXPIRED)return null;if(e.deleteSync(this.sync),this.sync=null,t===e.WAIT_FAILED)return this.dispose(),null;const a=new Float32Array(ie*4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buf),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,a),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(this.buf),this.buf=null,this.data=a,a}dispose(){const e=this.gl;this.sync&&e.deleteSync(this.sync),this.buf&&e.deleteBuffer(this.buf),this.sync=null,this.buf=null}}const st=new R,pa=new Vt,ma=new R,Ee=new R,ya=new R,ot=new R,xa=new Oe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Se=new Oe;class wa{constructor(e,t,a){this.uniforms=t,this.surfaceRadius=a,this.group=new Lt,this.group.visible=!1,e.add(this.group),this.config={enabled:!1,density:.9,height:22,distance:4e3,unitScale:100,leaf:[[.2,.33,.12],[.16,.34,.1],[.12,.22,.12],[.33,.42,.16]],bark:[.32,.26,.2]},this.info={tiles:0,baked:0,chunks:0,meshes:0,candidates:0},this._tiles=new Map,this._list=[],this._listCam=new R(1/0,0,0),this._key="",this._terrainKey="",this._placeRT=null,this._free={8:[],16:[],32:[]},this._chunkData=new Float32Array(4*1024),this._meshData=vt.map(()=>new Float32Array(4*256)),this._impostorEntry=null,this._impostorKey="",this._octaves=6,this._functions=qe,this._ready=!1,this._busy=!0,this._sortAge=0,this._lastCam=new R(1/0,0,0),this._lastPV=new Oe,this._planeData=new Float32Array(16),this._lastVisible=!1,this._lastChunks=0,this._lastMeshes=0;const{trees:s,leafTex:o,barkTex:i}=Tt();s.forEach((u,c)=>t.uSpecies.value[c].set(u.bounds.centerY,u.bounds.radius,0,0)),this.placeMat=new ve({name:"pp.trees.place",uniforms:{...t,uTile:{value:new rt},uSlot:{value:new Ut},uTileSeed:{value:0},uAccept:{value:1}},vertexShader:ua,fragmentShader:Je(this._octaves,this._functions),depthTest:!1,depthWrite:!1}),this._placeScene=new Pe;const r=new pe(new Dt(2,2),this.placeMat);r.frustumCulled=!1,this._placeScene.add(r),this._placeCam=new Ie(-1,1,1,-1,0,1);const h={...t,uPlaceTex:{value:null},uFrames:{value:J},uImpAlbedo:{value:null},uImpNormal:{value:null},uAtlasSize:{value:ae},uLeafTex:{value:o},uBarkTex:{value:i},uBakeMode:{value:0},uBakeSpecies:{value:0}};this._common=h,this.impostorMat=new ve({name:"pp.trees.impostor",uniforms:h,vertexShader:Q+_e+je,fragmentShader:Q+_e+Ke}),this.meshMat=new ve({name:"pp.trees.mesh",uniforms:h,vertexShader:Q+wt,fragmentShader:Q+gt,side:ct}),this.impostors=new pe(at(),this.impostorMat),this.impostors.frustumCulled=!1,this.impostors.renderOrder=-1,this.group.add(this.impostors),this.shadowMat=new ve({name:"pp.trees.shadow",defines:{TREE_SHADOW:1},uniforms:h,vertexShader:Q+_e+je,fragmentShader:Q+_e+Ke,colorWrite:!1}),this._shadowScene=new Pe,this.shadowCasters=new pe(at(),this.shadowMat),this.shadowCasters.frustumCulled=!1,this._shadowScene.add(this.shadowCasters),this._shadowCams=[0,1].map(()=>new Ie(-1,1,1,-1,.1,10)),this._shadowRTs=null,this._shadowData=new Float32Array(4*1024),this._lastSun=new R,this.meshes=s.map(u=>{const c=new lt;for(const[m,l]of Object.entries(u.geometry.attributes))c.setAttribute(m,l);c.setIndex(u.geometry.index),c.instanceCount=0;const f=new pe(c,this.meshMat);return f.frustumCulled=!1,f.renderOrder=-2,f.visible=!1,this.group.add(f),f})}get materials(){return[this.placeMat,this.impostorMat,this.meshMat,this.shadowMat]}configure(e){this.config=Ot(e),Wt(this.uniforms,this.config)}setTerrain(e,t){if(e===this._terrainMaterial&&t===this._terrainProgram)return;this._terrainMaterial=e,this._terrainProgram=t;const a=(t?.identityParams?null:t)?.glsl??qe,s=e.defines.OCTAVES;Object.assign(this.placeMat.uniforms,e.uniforms),!(a===this._functions&&s===this._octaves)&&(this._functions=a,this._octaves=s,this.placeMat.fragmentShader=Je(s,a),this.placeMat.needsUpdate=!0,this._clearTiles())}_clearTiles(){this._busy=!0;for(const e of this._tiles.values())e.readback?.dispose();if(this._tiles.clear(),this._list.length=0,this._listCam.set(1/0,0,0),this._free={8:[],16:[],32:[]},this._placeRT)for(const[e,t,a]of ra)for(let s=t-1;s>=e;s--){const o=s%Fe*O,i=Math.floor(s/Fe)*O;for(let r=O/a-1;r>=0;r--)this._free[a].push({x:o,y:i+r*a,cap:a})}}update(e,t,a,s,o=!0){const i=this.config,r=this.uniforms;this.group.visible=!1;const h=r.uTreeShadowOn.value;if(r.uTreeShadowOn.value=0,this.info.chunks=0,this.info.meshes=0,this.info.ready=o,!i.enabled||!o||!e.capabilities.isWebGL2)return;const u=r.uRadius.value,c=r.uHeightScale.value,f=r.uPaintExtent?.value??0,m=r.uTreeH.value,[l,d,y]=r.uTreeRanges.value.toArray(),v=t.length(),w=u+c+f;if(Math.max(0,v-w)>y)return;const C=m*.38,T=Math.min(22,Math.max(3,Math.ceil(Math.log2(u*Math.PI/2/(O*C))))),k=Math.PI/2/(1<<T),M=u*k/O;this.placeMat.uniforms.uAccept.value=Math.min(1,(M/C)**2);const S=`${s}|${T}|${r.uTreeDensity.value}|${m}|${r.uSeaLevel.value}|${f}|${r.uPaintActive?.value}`;this._placeRT||this._allocAtlas(),S!==this._key&&(this._key=S,this._clearTiles()),this._ensureImpostors(e);const p=u*k;let g=!1;if(this._listCam.distanceToSquared(t)>(p*.3)**2&&(this._listCam.copy(t),this._enumerate(t,T,k,y,u,w),g=!0),a.updateMatrixWorld(),Se.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r.uViewPos.value.copy(t),!g&&!this._busy&&this._lastCam.equals(t)&&this._lastPV.equals(Se)&&this._lastSun.equals(r.uSunDir.value)){this.group.visible=this._lastVisible,r.uTreeShadowOn.value=h,this.info.chunks=this._lastChunks,this.info.meshes=this._lastMeshes;return}this._lastCam.copy(t),this._lastPV.copy(Se),this._lastSun.copy(r.uSunDir.value);const x=pa.setFromProjectionMatrix(Se).planes,z=this._planeData;for(let _=0;_<4;_++)z[_*4]=x[_].normal.x,z[_*4+1]=x[_].normal.y,z[_*4+2]=x[_].normal.z,z[_*4+3]=x[_].constant;const A=this._list,E=t.x,P=t.y,W=t.z,L=p*.75;for(let _=0;_<A.length;_++){const b=A[_],B=(b.dir.x*E+b.dir.y*P+b.dir.z*W)/v,D=Math.min(Math.max(v*B,b.rMin),b.rMax),G=v*v+D*D-2*v*D*B,X=Math.max(0,Math.sqrt(Math.max(G,0))-L);b.dmin=X;let ce=!0;for(let j=0;j<16;j+=4)if(z[j]*b.px+z[j+1]*b.py+z[j+2]*b.pz+z[j+3]<-b.rad){ce=!1;break}b.visible=ce;const ne=d/Math.max(X,1e-4),le=ne>=1?1:ne*ne;b.keep=le,b.wantRows=X<l*1.5?O:Math.min(O,2*Math.ceil((le*ie+H)/(2*O)))}(g||++this._sortAge>15)&&(this._sortAge=0,A.sort((_,b)=>_.dmin-b.dmin));let U=la,I=!1;for(const _ of A){if(_.dmin>d*2.5)break;if(!_.bounded){if(U<=0){I=!0;break}this._bound(_,k),U--}}let V=ca;const oe=e.getRenderTarget(),Y={8:!1,16:!1,32:!1};for(let _=0;_<2&&V>0;_++)for(const b of A){if(V<=0){I=!0;break}if(b.rows>=b.wantRows||_===0&&!b.visible||!b.visible&&b.dmin>Math.max(l*2,this._shadowR0()))continue;if(!b.slot||b.slot.cap<b.wantRows){const D=Ye.find(G=>G>=b.wantRows);if(Y[D]||!this._allocSlot(b,D)){Y[D]=!0;continue}}const B=Math.min(b.wantRows-b.rows,V);this._bake(e,b,b.rows,B),b.rows+=B,V-=B,b.readback&&(b.readback.dispose(),b.readback=null,b.data=null,b.alive=null)}const St=e.getContext();for(const _ of A)_.dmin>l*1.2||_.rows<O||_.readback||(e.setRenderTarget(this._placeRT),_.readback=new va(St,_.sx,_.sy));e.setRenderTarget(oe);for(const _ of A){if(!_.readback||_.data)continue;const b=_.readback.poll();if(!b){I=!0;continue}_.data=b;const B=[];for(let D=0;D<ie;D++)b[D*4+3]>=.5&&B.push(D);_.alive=Int32Array.from(B)}this._busy=I;let $=0,q=this._chunkData;for(const _ of A){if(!_.visible||_.rows<=0||!_.slot)continue;const b=_.keep,B=Math.min(_.rows*O/H,Math.ceil(b*ie/H+.5));if(q.length<($+B)*4){const G=new Float32Array(q.length*2+B*4);G.set(q),q=this._chunkData=G}const D=_.data?l:0;for(let G=0;G<B;G++)q[$*4]=_.sx,q[$*4+1]=_.sy,q[$*4+2]=G*H,q[$*4+3]=D,$++}Ae(this.impostors.geometry,"iChunk",4,q,$),this.impostors.visible=$>0,this.info.chunks=$;const re=[0,0,0,0],kt=r.uSpecies.value,Ct=l*l;for(const _ of A){if(!_.alive||_.dmin>l)continue;const b=_.data;for(const B of _.alive){const D=b[B*4],G=b[B*4+1],X=b[B*4+2],ce=b[B*4+3],ne=D-E,le=G-P,j=X-W;if(ne*ne+le*le+j*j>Ct)continue;const Ge=Math.round(ce)-1,ue=Ge&3,Ne=m*(.5+(Ge>>2&31)/31*.9),He=kt[ue],ze=He.x*Ne/Math.sqrt(D*D+G*G+X*X),zt=D+D*ze,Rt=G+G*ze,Ft=X+X*ze,At=He.y*Ne;let $e=!0;for(let K=0;K<16;K+=4)if(z[K]*zt+z[K+1]*Rt+z[K+2]*Ft+z[K+3]<-At){$e=!1;break}if(!$e)continue;let Z=this._meshData[ue];const we=re[ue]++;if(Z.length<re[ue]*4){const K=new Float32Array(Z.length*2);K.set(Z),Z=this._meshData[ue]=K}Z[we*4]=b[B*4],Z[we*4+1]=b[B*4+1],Z[we*4+2]=b[B*4+2],Z[we*4+3]=ce}}let xe=0;this.meshes.forEach((_,b)=>{Ae(_.geometry,"iTree",4,this._meshData[b],re[b]),_.visible=re[b]>0,xe+=re[b]}),this.info.meshes=xe,this.info.tiles=A.length,this.group.visible=$>0||xe>0,this._renderShadows(e,t,A,m,d),this._lastVisible=this.group.visible,this._lastChunks=$,this._lastMeshes=xe}_shadowR0(){return Math.max(this.uniforms.uTreeRanges.value.x*2.5,this.uniforms.uTreeH.value*20)}_renderShadows(e,t,a,s,o){const i=this.uniforms,r=i.uSunDir.value,h=i.uRadius.value,u=t.length(),c=st.copy(t).divideScalar(u);if(r.dot(c)<.03||!this.group.visible){i.uTreeShadowOn.value=0;return}this._shadowRTs||(this._shadowRTs=[0,1].map(()=>{const M=new Be(he,he,{format:Gt,depthBuffer:!0,generateMipmaps:!1,minFilter:ge,magFilter:ge});return M.depthTexture=new Nt(he,he,Ht),M}),i.uShadowMap0.value=this._shadowRTs[0].depthTexture,i.uShadowMap1.value=this._shadowRTs[1].depthTexture);const f=[this._shadowR0(),Math.min(i.uTreeRanges.value.z,s*120)],m=Math.min(u,h+i.uSeaLevel.value*i.uHeightScale.value);let l=0,d=0,y=this._shadowData;for(let M=0;M<2;M++){for(const S of a){if(S.rows<=0||!S.slot)continue;const p=S.dmin<=f[0]*1.42+s*2;if(M===0?!p:p||S.dmin>f[1]+s*2)continue;const g=Math.min(S.rows*O/H,Math.ceil(S.keep*ie/H+.5));if(y.length<(l+g)*4){const x=new Float32Array(y.length*2+g*4);x.set(y),y=this._shadowData=x}for(let x=0;x<g;x++)y[l*4]=S.sx,y[l*4+1]=S.sy,y[l*4+2]=x*H,y[l*4+3]=0,l++}M===0&&(d=l)}if(Ae(this.shadowCasters.geometry,"iChunk",4,y,l),!l){i.uTreeShadowOn.value=0;return}const v=e.getRenderTarget(),w=e.autoClear;e.autoClear=!1;const F=Math.abs(r.y)<.99?Ee.set(0,1,0):Ee.set(1,0,0),C=ma.crossVectors(F,r).normalize(),T=Ee.crossVectors(r,C),k=ya.copy(c).multiplyScalar(m);for(let M=0;M<2;M++){const S=f[M],p=this._shadowCams[M],g=2*S/he,x=Math.round(k.dot(C)/g)*g,z=Math.round(k.dot(T)/g)*g,A=k.dot(r),E=S*2+i.uHeightScale.value+s*4;ot.copy(C).multiplyScalar(x).addScaledVector(T,z).addScaledVector(r,A+E),p.left=-S,p.right=S,p.top=S,p.bottom=-S,p.near=.01,p.far=E*2,p.updateProjectionMatrix(),p.matrixAutoUpdate=!1,p.matrixWorld.makeBasis(C,T,r).setPosition(ot),p.matrixWorldInverse.copy(p.matrixWorld).invert();const P=this._shadowRTs[M];this.shadowCasters.geometry.instanceCount=M===0?d:l,e.setRenderTarget(P),e.clear(!1,!0,!1),e.render(this._shadowScene,p),(M===0?i.uShadowMat0:i.uShadowMat1).value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).premultiply(xa),M===0?i.uShadowInfo.value.y=g:(i.uShadowInfo.value.z=g,i.uShadowInfo.value.w=S)}e.autoClear=w,e.setRenderTarget(v),i.uTreeShadowOn.value=1}_allocAtlas(){this._placeRT=new Be(Fe*O,2048,{type:$t,format:Le,minFilter:ge,magFilter:ge,depthBuffer:!1,generateMipmaps:!1}),this._common.uPlaceTex.value=this._placeRT.texture,this._clearTiles()}_ensureImpostors(e){const t=this.config,a=JSON.stringify([t.leaf,t.bark]);if(a===this._impostorKey&&this._impostorEntry)return;const s=fa(e,a,this.uniforms);tt(this._impostorEntry),this._impostorEntry=s,this._impostorKey=a,this._common.uImpAlbedo.value=s.albedo.texture,this._common.uImpNormal.value=s.normal.texture}_enumerate(e,t,a,s,o,i){const r=e.length(),h=Math.max(0,r-i),u=Math.sqrt(Math.max(s*s-h*h,0))/o,c=st.copy(e).normalize(),f=1<<t,m=new Set,l=[],d=a*.75,y=new R;for(let v=0;v<6;v++){const w=Mt[v],F=bt[v],C=_t[v],T=c.x*w[0]+c.y*w[1]+c.z*w[2];if(T<=.05||Math.acos(Math.min(1,T))>.9554+u)continue;const k=Math.atan2(c.x*F[0]+c.y*F[1]+c.z*F[2],T),M=Math.atan2(c.x*C[0]+c.y*C[1]+c.z*C[2],T),S=u*1.6+a,p=Math.PI/4,g=Math.max(0,Math.floor((k-S+p)/a)),x=Math.min(f-1,Math.floor((k+S+p)/a)),z=Math.max(0,Math.floor((M-S+p)/a)),A=Math.min(f-1,Math.floor((M+S+p)/a));for(let E=z;E<=A;E++)for(let P=g;P<=x;P++){const W=-p+P*a,L=-p+E*a;if(Ze(v,W+a*.5,L+a*.5,y),Math.acos(Math.min(1,y.dot(c)))-d>u)continue;const I=`${v}:${P}:${E}`;m.add(I);let V=this._tiles.get(I);V||(V={key:I,face:v,i:P,j:E,a0:W,b0:L,dir:y.clone(),slot:null,sx:0,sy:0,rows:0,wantRows:0,rMin:o-(this.uniforms.uPaintExtent?.value??0),rMax:i,bounded:!1,readback:null,data:null,alive:null,dmin:0,keep:1,visible:!1,px:0,py:0,pz:0,reach:0,rad:0,seed:(P*73856093^E*19349663^v*83492791)%9973},this._place(V,a),this._tiles.set(I,V)),l.push(V)}}for(const[v,w]of this._tiles)m.has(v)||(this._freeTile(w),this._tiles.delete(v));this._list=l}_bound(e,t){let a=1/0,s=-1/0;const o=new R;for(const[h,u]of[[.5,.5],[0,0],[1,0],[0,1],[1,1]]){Ze(e.face,e.a0+h*t,e.b0+u*t,o);const c=this.surfaceRadius(o);a=Math.min(a,c),s=Math.max(s,c)}const i=this.uniforms.uRadius.value,r=(s-a)*.5+i*t*.08;e.rMin=a-r,e.rMax=s+r+this.uniforms.uTreeH.value*1.5,e.bounded=!0,this._place(e,t)}_place(e,t){const a=this.uniforms.uRadius.value*t*.75,s=.5*(e.rMin+e.rMax),o=.5*(e.rMax-e.rMin);e.px=e.dir.x*s,e.py=e.dir.y*s,e.pz=e.dir.z*s,e.reach=a+o,e.rad=Math.sqrt(a*a+(o+this.uniforms.uTreeH.value*1.5)**2)}_allocSlot(e,t){e.slot&&this._freeTile(e);let a=null;for(const s of Ye)if(s>=t&&this._free[s].length){a=this._free[s].pop();break}if(!a){let s=null;for(const o of this._list)o.slot&&o.slot.cap>=t&&o!==e&&(!s||o.dmin>s.dmin)&&(s=o);if(!s||s.dmin<=e.dmin)return!1;a=s.slot,this._freeTile(s),this._free[a.cap].pop()}return e.slot=a,e.sx=a.x,e.sy=a.y,e.rows=0,!0}_freeTile(e){e.slot&&this._free[e.slot.cap].push(e.slot),e.slot=null,e.rows=0,e.readback?.dispose(),e.readback=null,e.data=null,e.alive=null}_bake(e,t,a,s){const o=this.placeMat.uniforms;o.uTile.value.set(t.a0,t.b0,Math.PI/2/this._tileCount(),t.face),o.uSlot.value.set(t.sx,t.sy),o.uTileSeed.value=t.seed;const i=this._placeRT;i.viewport.set(t.sx,t.sy+a,O,s),i.scissor.copy(i.viewport),i.scissorTest=!0,e.setRenderTarget(i),e.render(this._placeScene,this._placeCam),i.scissorTest=!1,this.info.baked+=s*O}_tileCount(){const e=this.uniforms,t=e.uRadius.value,a=e.uTreeH.value*.38;return 1<<Math.min(22,Math.max(3,Math.ceil(Math.log2(t*Math.PI/2/(O*a)))))}dispose(){this._clearTiles(),this._placeRT?.dispose(),tt(this._impostorEntry),this._impostorEntry=null,this.placeMat.dispose(),this.impostorMat.dispose(),this.meshMat.dispose(),this.shadowMat.dispose(),this.impostors.geometry.dispose(),this.shadowCasters.geometry.dispose();for(const e of this._shadowRTs??[])e.depthTexture.dispose(),e.dispose();this.uniforms.uTreeShadowOn.value=0;for(const e of this.meshes)e.geometry.dispose();this._placeScene.children[0].geometry.dispose(),this.group.removeFromParent()}}const Ma=Object.freeze({name:"trees",prepare:ha,createForest:(n,e,t)=>new wa(n,e,t)});export{Ma as TreesAddon};
