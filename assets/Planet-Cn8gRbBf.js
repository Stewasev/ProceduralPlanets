(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yo="160",Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hp=0,Oc=1,dp=2,Eg=3,Ag=0,Vu=1,fp=2,Nn=3,yn=0,en=1,Cn=2,Cg=2,li=0,us=1,Uc=2,Fc=3,Bc=4,Wu=5,Fn=100,pp=101,mp=102,zc=103,kc=104,qu=200,Xu=201,gp=202,vp=203,Fo=204,Qs=205,_p=206,xp=207,yp=208,Sp=209,bp=210,wp=211,Mp=212,Tp=213,Ep=214,Ap=0,Cp=1,Rp=2,Vr=3,Pp=4,Lp=5,Ip=6,Dp=7,ua=0,Np=1,Op=2,ci=0,Up=1,Fp=2,Bp=3,zp=4,kp=5,Gp=6,Gc="attached",Hp="detached",$o=300,hi=301,Pi=302,Wr=303,qr=304,ar=306,fs=1e3,kt=1001,Xr=1002,ut=1003,Bo=1004,Rg=1004,Lr=1005,Pg=1005,pt=1006,Yu=1007,Lg=1007,di=1008,Ig=1008,Pn=1009,Vp=1010,Wp=1011,Jo=1012,$u=1013,ri=1014,Qt=1015,er=1016,Ju=1017,Zu=1018,Ei=1020,qp=1021,It=1023,Xp=1024,Yp=1025,Ai=1026,ps=1027,ju=1028,Ku=1029,$p=1030,Qu=1031,eh=1033,Co=33776,Ro=33777,Po=33778,Lo=33779,Hc=35840,Vc=35841,Wc=35842,qc=35843,th=36196,Xc=37492,Yc=37496,$c=37808,Jc=37809,Zc=37810,jc=37811,Kc=37812,Qc=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,au=37820,ou=37821,Io=36492,lu=36494,cu=36495,Jp=36283,uu=36284,hu=36285,du=36286,Zp=2200,jp=2201,Kp=2202,Yr=2300,$r=2301,Do=2302,rs=2400,as=2401,Jr=2402,Zo=2500,nh=2501,Dg=0,Ng=1,Og=2,ih=3e3,Ci=3001,Qp=3200,em=3201,Di=0,tm=1,fn="",xt="srgb",Hn="srgb-linear",jo="display-p3",ha="display-p3-linear",Zr="linear",ct="srgb",jr="rec709",Kr="p3",Ug=0,ts=7680,Fg=7681,Bg=7682,zg=7683,kg=34055,Gg=34056,Hg=5386,Vg=512,Wg=513,qg=514,Xg=515,Yg=516,$g=517,Jg=518,fu=519,nm=512,im=513,sm=514,sh=515,rm=516,am=517,om=518,lm=519,Qr=35044,cm=35048,Zg=35040,jg=35045,Kg=35049,Qg=35041,ev=35046,tv=35050,nv=35042,iv="100",pu="300 es",zo=1035,Rn=2e3,tr=2001;class Vn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zh=1234567;const hs=Math.PI/180,nr=180/Math.PI;function mn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[s&255]+Vt[s>>8&255]+Vt[s>>16&255]+Vt[s>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function yt(s,e,t){return Math.max(e,Math.min(t,s))}function rh(s,e){return(s%e+e)%e}function sv(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rv(s,e,t){return s!==e?(t-s)/(e-s):0}function Ir(s,e,t){return(1-t)*s+t*e}function av(s,e,t,n){return Ir(s,e,1-Math.exp(-t*n))}function ov(s,e=1){return e-Math.abs(rh(s,e*2)-e)}function lv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function uv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hv(s,e){return s+Math.random()*(e-s)}function dv(s){return s*(.5-Math.random())}function fv(s){s!==void 0&&(Zh=s);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pv(s){return s*hs}function mv(s){return s*nr}function mu(s){return(s&s-1)===0&&s!==0}function gv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ko(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vv(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ye(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ti={DEG2RAD:hs,RAD2DEG:nr,generateUUID:mn,clamp:yt,euclideanModulo:rh,mapLinear:sv,inverseLerp:rv,lerp:Ir,damp:av,pingpong:ov,smoothstep:lv,smootherstep:cv,randInt:uv,randFloat:hv,randFloatSpread:dv,seededRandom:fv,degToRad:pv,radToDeg:mv,isPowerOfTwo:mu,ceilPowerOfTwo:gv,floorPowerOfTwo:ko,setQuaternionFromProperEuler:vv,normalize:Ye,denormalize:on};class K{constructor(e=0,t=0){K.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,i,r,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],_=i[4],y=i[7],A=i[2],b=i[5],E=i[8];return r[0]=a*v+o*x+l*A,r[3]=a*p+o*_+l*b,r[6]=a*m+o*y+l*E,r[1]=c*v+u*x+h*A,r[4]=c*p+u*_+h*b,r[7]=c*m+u*y+h*E,r[2]=d*v+f*x+g*A,r[5]=d*p+f*_+g*b,r[8]=d*m+f*y+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nl=new $e;function um(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}const _v={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Xs(s,e){return new _v[s](e)}function ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hm(){const s=ea("canvas");return s.style.display="block",s}const jh={};function Dr(s){s in jh||(jh[s]=!0,console.warn(s))}const Kh=new $e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qh=new $e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ma={[Hn]:{transfer:Zr,primaries:jr,toReference:s=>s,fromReference:s=>s},[xt]:{transfer:ct,primaries:jr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ha]:{transfer:Zr,primaries:Kr,toReference:s=>s.applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Kh)},[jo]:{transfer:ct,primaries:Kr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Kh).convertLinearToSRGB()}},xv=new Set([Hn,ha]),ot={enabled:!0,_workingColorSpace:Hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!xv.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const n=Ma[e].toReference,i=Ma[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Ma[s].primaries},getTransfer:function(s){return s===fn?Zr:Ma[s].transfer}};function Zs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ol(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ms;class ah{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ms===void 0&&(Ms=ea("canvas")),Ms.width=e.width,Ms.height=e.height;const n=Ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zs(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zs(t[n]/255)*255):t[n]=Zs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yv=0;class os{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=mn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ul(i[a].image)):r.push(Ul(i[a]))}else r=Ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ah.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sv=0;class Tt extends Vn{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=kt,i=kt,r=pt,a=di,o=It,l=Pn,c=Tt.DEFAULT_ANISOTROPY,u=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=mn(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ci?xt:fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$o)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case kt:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case kt:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?Ci:ih}set encoding(e){Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ci?xt:fn}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=$o;Tt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(f+1)/2,A=(m+1)/2,b=(u+d)/4,E=(h+v)/4,L=(g+p)/4;return _>y&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=E/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=L/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=L/r),this.set(n,i,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dm extends Vn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:1};n.encoding!==void 0&&(Dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ci?xt:fn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new os(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends dm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class da extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ut,this.minFilter=ut,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bv extends gn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new da(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class oh extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ut,this.minFilter=ut,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fm extends gn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new oh(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class wv extends gn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLMultipleRenderTargets=!0;const r=this.texture;this.texture=[];for(let a=0;a<n;a++)this.texture[a]=r.clone(),this.texture[a].isRenderTargetTexture=!0}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=e,this.texture[i].image.height=t,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}copy(e){this.dispose(),this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.texture.length=0;for(let t=0,n=e.texture.length;t<n;t++)this.texture[t]=e.texture[t].clone(),this.texture[t].isRenderTargetTexture=!0;return this}}class Gt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let p=1-o;const m=l*d+c*f+u*g+h*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const A=Math.sqrt(_),b=Math.atan2(A,m*x);p=Math.sin(p*b)/A,o=Math.sin(o*b)/A}const y=o*x;if(l=l*p+d*y,c=c*p+f*y,u=u*p+g*y,h=h*p+v*y,p===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class M{constructor(e=0,t=0,n=0){M.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fl=new M,ed=new Gt;class tn{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Ea.subVectors(this.max,pr),Ts.subVectors(e.a,pr),Es.subVectors(e.b,pr),As.subVectors(e.c,pr),pi.subVectors(Es,Ts),mi.subVectors(As,Es),ki.subVectors(Ts,As);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-ki.z,ki.y,pi.z,0,-pi.x,mi.z,0,-mi.x,ki.z,0,-ki.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-ki.y,ki.x,0];return!Bl(t,Ts,Es,As,Ea)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,Ts,Es,As,Ea))?!1:(Aa.crossVectors(pi,mi),t=[Aa.x,Aa.y,Aa.z],Bl(t,Ts,Es,As,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yn=[new M,new M,new M,new M,new M,new M,new M,new M],Sn=new M,Ta=new tn,Ts=new M,Es=new M,As=new M,pi=new M,mi=new M,ki=new M,pr=new M,Ea=new M,Aa=new M,Gi=new M;function Bl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Gi.fromArray(s,r);const o=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Mv=new tn,mr=new M,zl=new M;class zt{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Mv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);const t=mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(zl)),this.expandByPoint(mr.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $n=new M,kl=new M,Ca=new M,gi=new M,Gl=new M,Ra=new M,Hl=new M;class Ni{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kl.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(kl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ca),o=gi.dot(this.direction),l=-gi.dot(Ca),c=gi.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(kl).addScaledVector(Ca,d),f}intersectSphere(e,t){$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),i=$n.dot($n)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,r){Gl.subVectors(t,e),Ra.subVectors(n,e),Hl.crossVectors(Gl,Ra);let a=this.direction.dot(Hl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,e);const l=o*this.direction.dot(Ra.crossVectors(gi,Ra));if(l<0)return null;const c=o*this.direction.dot(Gl.cross(gi));if(c<0||l+c>a)return null;const u=-o*gi.dot(Hl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(e,t,n,i,r,a,o,l,c,u,h,d,f,g,v,p){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,v,p)}set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tv,e,Ev)}lookAt(e,t,n){const i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),vi.crossVectors(n,un),vi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),vi.crossVectors(n,un)),vi.normalize(),Pa.crossVectors(un,vi),i[0]=vi.x,i[4]=Pa.x,i[8]=un.x,i[1]=vi.y,i[5]=Pa.y,i[9]=un.y,i[2]=vi.z,i[6]=Pa.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],_=n[7],y=n[11],A=n[15],b=i[0],E=i[4],L=i[8],S=i[12],T=i[1],P=i[5],F=i[9],B=i[13],D=i[2],U=i[6],k=i[10],H=i[14],q=i[3],z=i[7],Z=i[11],J=i[15];return r[0]=a*b+o*T+l*D+c*q,r[4]=a*E+o*P+l*U+c*z,r[8]=a*L+o*F+l*k+c*Z,r[12]=a*S+o*B+l*H+c*J,r[1]=u*b+h*T+d*D+f*q,r[5]=u*E+h*P+d*U+f*z,r[9]=u*L+h*F+d*k+f*Z,r[13]=u*S+h*B+d*H+f*J,r[2]=g*b+v*T+p*D+m*q,r[6]=g*E+v*P+p*U+m*z,r[10]=g*L+v*F+p*k+m*Z,r[14]=g*S+v*B+p*H+m*J,r[3]=x*b+_*T+y*D+A*q,r[7]=x*E+_*P+y*U+A*z,r[11]=x*L+_*F+y*k+A*Z,r[15]=x*S+_*B+y*H+A*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*l*h-i*c*h-r*o*d+n*c*d+i*o*f-n*l*f)+v*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*u-r*l*u)+p*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+m*(-i*o*u-t*l*h+t*o*d+i*a*h-n*a*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=h*p*c-v*d*c+v*l*f-o*p*f-h*l*m+o*d*m,_=g*d*c-u*p*c-g*l*f+a*p*f+u*l*m-a*d*m,y=u*v*c-g*h*c+g*o*f-a*v*f-u*o*m+a*h*m,A=g*h*l-u*v*l-g*o*d+a*v*d+u*o*p-a*h*p,b=t*x+n*_+i*y+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=x*E,e[1]=(v*d*r-h*p*r-v*i*f+n*p*f+h*i*m-n*d*m)*E,e[2]=(o*p*r-v*l*r+v*i*c-n*p*c-o*i*m+n*l*m)*E,e[3]=(h*l*r-o*d*r-h*i*c+n*d*c+o*i*f-n*l*f)*E,e[4]=_*E,e[5]=(u*p*r-g*d*r+g*i*f-t*p*f-u*i*m+t*d*m)*E,e[6]=(g*l*r-a*p*r-g*i*c+t*p*c+a*i*m-t*l*m)*E,e[7]=(a*d*r-u*l*r+u*i*c-t*d*c-a*i*f+t*l*f)*E,e[8]=y*E,e[9]=(g*h*r-u*v*r-g*n*f+t*v*f+u*n*m-t*h*m)*E,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*m+t*o*m)*E,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*f-t*o*f)*E,e[12]=A*E,e[13]=(u*v*i-g*h*i+g*n*d-t*v*d-u*n*p+t*h*p)*E,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*p-t*o*p)*E,e[15]=(a*h*i-u*o*i+u*n*l-t*h*l-a*n*d+t*o*d)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,v=a*u,p=a*h,m=o*h,x=l*c,_=l*u,y=l*h,A=n.x,b=n.y,E=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+y)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+m))*b,i[6]=(p+x)*b,i[7]=0,i[8]=(g+_)*E,i[9]=(p-x)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Cs.set(i[0],i[1],i[2]).length();const a=Cs.set(i[4],i[5],i[6]).length(),o=Cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);const c=1/r,u=1/a,h=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Rn){const l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===Rn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===tr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Rn){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(a-r),d=(t+e)*c,f=(n+i)*u;let g,v;if(o===Rn)g=(a+r)*h,v=-2*h;else if(o===tr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Cs=new M,bn=new Ne,Tv=new M(0,0,0),Ev=new M(1,1,1),vi=new M,Pa=new M,un=new M,td=new Ne,nd=new Gt;class fa{constructor(e=0,t=0,n=0,i=fa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fa.DEFAULT_ORDER="XYZ";class Ko{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Av=0;const id=new M,Rs=new Gt,Jn=new Ne,La=new M,gr=new M,Cv=new M,Rv=new Gt,sd=new M(1,0,0),rd=new M(0,1,0),ad=new M(0,0,1),Pv={type:"added"},Lv={type:"removed"};class st extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=st.DEFAULT_UP.clone();const e=new M,t=new fa,n=new Gt,i=new M(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new $e}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=st.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?La.copy(e):La.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(gr,La,this.up):Jn.lookAt(La,gr,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(Jn),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Pv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lv)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Rv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}st.DEFAULT_UP=new M(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new M,Zn=new M,Vl=new M,jn=new M,Ps=new M,Ls=new M,od=new M,Wl=new M,ql=new M,Xl=new M;let Ia=!1;class an{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wn.subVectors(e,t),i.cross(wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){wn.subVectors(i,t),Zn.subVectors(n,t),Vl.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Zn),l=wn.dot(Vl),c=Zn.dot(Zn),u=Zn.dot(Vl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(e,t,n,i,r,a,o,l){return Ia===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ia=!0),this.getInterpolation(e,t,n,i,r,a,o,l)}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static isFrontFacing(e,t,n,i){return wn.subVectors(n,t),Zn.subVectors(e,t),wn.cross(Zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Ia===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ia=!0),an.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return an.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Ps.subVectors(i,n),Ls.subVectors(r,n),Wl.subVectors(e,n);const l=Ps.dot(Wl),c=Ls.dot(Wl);if(l<=0&&c<=0)return t.copy(n);ql.subVectors(e,i);const u=Ps.dot(ql),h=Ls.dot(ql);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ps,a);Xl.subVectors(e,r);const f=Ps.dot(Xl),g=Ls.dot(Xl);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ls,o);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return od.subVectors(r,i),o=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(od,o);const m=1/(p+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Yl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=rh(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yl(a,r,e+1/3),this.g=Yl(a,r,e),this.b=Yl(a,r,e-1/3)}return ot.toWorkingColorSpace(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){const n=pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}copyLinearToSRGB(e){return this.r=Ol(e.r),this.g=Ol(e.g),this.b=Ol(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return ot.fromWorkingColorSpace(Wt.copy(this),e),Math.round(yt(Wt.r*255,0,255))*65536+Math.round(yt(Wt.g*255,0,255))*256+Math.round(yt(Wt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Wt.copy(this),t);const n=Wt.r,i=Wt.g,r=Wt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=xt){ot.fromWorkingColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,i=Wt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Da);const n=Ir(_i.h,Da.h,t),i=Ir(_i.s,Da.s,t),r=Ir(_i.l,Da.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new _e;_e.NAMES=pm;let Iv=0;class $t extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=us,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Qs,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Qs&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Oi extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const si=Dv();function Dv(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(c&8388608);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function rn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=yt(s,-65504,65504),si.floatView[0]=s;const e=si.uint32View[0],t=e>>23&511;return si.baseTable[t]+((e&8388607)>>si.shiftTable[t])}function Ar(s){const e=s>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[e]+(s&1023)]+si.exponentTable[e],si.floatView[0]}const Nv={toHalfFloat:rn,fromHalfFloat:Ar},At=new M,Na=new K;class lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qr,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ye(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array),r=Ye(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qr&&(e.usage=this.usage),e}}class Ov extends lt{constructor(e,t,n){super(new Int8Array(e),t,n)}}class Uv extends lt{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class Fv extends lt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class Bv extends lt{constructor(e,t,n){super(new Int16Array(e),t,n)}}class lh extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zv extends lt{constructor(e,t,n){super(new Int32Array(e),t,n)}}class Qo extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class kv extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ar(this.array[e*this.itemSize]);return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize]=rn(t),this}getY(e){let t=Ar(this.array[e*this.itemSize+1]);return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+1]=rn(t),this}getZ(e){let t=Ar(this.array[e*this.itemSize+2]);return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+2]=rn(t),this}getW(e){let t=Ar(this.array[e*this.itemSize+3]);return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ye(t,this.array)),this.array[e*this.itemSize+3]=rn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array)),this.array[e+0]=rn(t),this.array[e+1]=rn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.array[e+0]=rn(t),this.array[e+1]=rn(n),this.array[e+2]=rn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array),r=Ye(r,this.array)),this.array[e+0]=rn(t),this.array[e+1]=rn(n),this.array[e+2]=rn(i),this.array[e+3]=rn(r),this}}class Me extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}class Gv extends lt{constructor(e,t,n){super(new Float64Array(e),t,n)}}let Hv=0;const xn=new Ne,$l=new st,Is=new M,hn=new tn,vr=new tn,Ut=new M;class Je extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(um(e)?Qo:lh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Me(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new M,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(hn.min,vr.min),hn.expandByPoint(Ut),Ut.addVectors(hn.max,vr.max),hn.expandByPoint(Ut)):(hn.expandByPoint(vr.min),hn.expandByPoint(vr.max))}hn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(e,c),Ut.add(Is)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let T=0;T<o;T++)c[T]=new M,u[T]=new M;const h=new M,d=new M,f=new M,g=new K,v=new K,p=new K,m=new M,x=new M;function _(T,P,F){h.fromArray(i,T*3),d.fromArray(i,P*3),f.fromArray(i,F*3),g.fromArray(a,T*2),v.fromArray(a,P*2),p.fromArray(a,F*2),d.sub(h),f.sub(h),v.sub(g),p.sub(g);const B=1/(v.x*p.y-p.x*v.y);isFinite(B)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(f,-v.y).multiplyScalar(B),x.copy(f).multiplyScalar(v.x).addScaledVector(d,-p.x).multiplyScalar(B),c[T].add(m),c[P].add(m),c[F].add(m),u[T].add(x),u[P].add(x),u[F].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let T=0,P=y.length;T<P;++T){const F=y[T],B=F.start,D=F.count;for(let U=B,k=B+D;U<k;U+=3)_(n[U+0],n[U+1],n[U+2])}const A=new M,b=new M,E=new M,L=new M;function S(T){E.fromArray(r,T*3),L.copy(E);const P=c[T];A.copy(P),A.sub(E.multiplyScalar(E.dot(P))).normalize(),b.crossVectors(L,P);const B=b.dot(u[T])<0?-1:1;l[T*4]=A.x,l[T*4+1]=A.y,l[T*4+2]=A.z,l[T*4+3]=B}for(let T=0,P=y.length;T<P;++T){const F=y[T],B=F.start,D=F.count;for(let U=B,k=B+D;U<k;U+=3)S(n[U+0]),S(n[U+1]),S(n[U+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new M,r=new M,a=new M,o=new M,l=new M,c=new M,u=new M,h=new M;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new lt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Je,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ld=new Ne,Hi=new Ni,Oa=new zt,cd=new M,Ds=new M,Ns=new M,Os=new M,Jl=new M,Ua=new M,Fa=new K,Ba=new K,za=new K,ud=new M,hd=new M,dd=new M,ka=new M,Ga=new M;class dt extends st{constructor(e=new Je,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Jl.fromBufferAttribute(h,e),a?Ua.addScaledVector(Jl,u):Ua.addScaledVector(Jl.sub(t),u))}t.add(Ua)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Oa.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Oa,cd)===null||Hi.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,A=_;y<A;y+=3){const b=o.getX(y),E=o.getX(y+1),L=o.getX(y+2);i=Ha(this,m,e,n,c,u,h,b,E,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);i=Ha(this,a,e,n,c,u,h,x,_,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,A=_;y<A;y+=3){const b=y,E=y+1,L=y+2;i=Ha(this,m,e,n,c,u,h,b,E,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,_=p+1,y=p+2;i=Ha(this,a,e,n,c,u,h,x,_,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Vv(s,e,t,n,i,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===yn,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ga);return c<t.near||c>t.far?null:{distance:c,point:Ga.clone(),object:s}}function Ha(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Ds),s.getVertexPosition(l,Ns),s.getVertexPosition(c,Os);const u=Vv(s,e,t,n,Ds,Ns,Os,ka);if(u){i&&(Fa.fromBufferAttribute(i,o),Ba.fromBufferAttribute(i,l),za.fromBufferAttribute(i,c),u.uv=an.getInterpolation(ka,Ds,Ns,Os,Fa,Ba,za,new K)),r&&(Fa.fromBufferAttribute(r,o),Ba.fromBufferAttribute(r,l),za.fromBufferAttribute(r,c),u.uv1=an.getInterpolation(ka,Ds,Ns,Os,Fa,Ba,za,new K),u.uv2=u.uv1),a&&(ud.fromBufferAttribute(a,o),hd.fromBufferAttribute(a,l),dd.fromBufferAttribute(a,c),u.normal=an.getInterpolation(ka,Ds,Ns,Os,ud,hd,dd,new M),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new M,materialIndex:0};an.getNormal(Ds,Ns,Os,h.normal),u.face=h}return u}class ys extends Je{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(h,2));function g(v,p,m,x,_,y,A,b,E,L,S){const T=y/E,P=A/L,F=y/2,B=A/2,D=b/2,U=E+1,k=L+1;let H=0,q=0;const z=new M;for(let Z=0;Z<k;Z++){const J=Z*P-B;for(let te=0;te<U;te++){const W=te*T-F;z[v]=W*x,z[p]=J*_,z[m]=D,c.push(z.x,z.y,z.z),z[v]=0,z[p]=0,z[m]=b>0?1:-1,u.push(z.x,z.y,z.z),h.push(te/E),h.push(1-Z/L),H+=1}}for(let Z=0;Z<L;Z++)for(let J=0;J<E;J++){const te=d+J+U*Z,W=d+J+U*(Z+1),Q=d+(J+1)+U*(Z+1),ie=d+(J+1)+U*Z;l.push(te,W,ie),l.push(W,Q,ie),q+=6}o.addGroup(f,q,S),f+=q,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ir(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){const e={};for(let t=0;t<s.length;t++){const n=ir(s[t]);for(const i in n)e[i]=n[i]}return e}function Wv(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mm(s){return s.getRenderTarget()===null?s.outputColorSpace:ot.workingColorSpace}const gm={clone:ir,merge:jt};var qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class el extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Rn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Bt extends el{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Us=-90,Fs=1;class vm extends st{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Bt(Us,Fs,e,t);i.layers=this.layers,this.add(i);const r=new Bt(Us,Fs,e,t);r.layers=this.layers,this.add(r);const a=new Bt(Us,Fs,e,t);a.layers=this.layers,this.add(a);const o=new Bt(Us,Fs,e,t);o.layers=this.layers,this.add(o);const l=new Bt(Us,Fs,e,t);l.layers=this.layers,this.add(l);const c=new Bt(Us,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class pa extends Tt{constructor(e,t,n,i,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:hi,super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _m extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ci?xt:fn),this.texture=new pa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ys(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:li});r.uniforms.tEquirect.value=t;const a=new dt(i,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=pt),new vm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const Zl=new M,Yv=new M,$v=new $e;class ni{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Zl.subVectors(n,t).cross(Yv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$v.getNormalMatrix(e),i=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new zt,Va=new M;class or{constructor(e=new ni,t=new ni,n=new ni,i=new ni,r=new ni,a=new ni){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],v=i[10],p=i[11],m=i[12],x=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,p-f,y-m).normalize(),n[1].setComponents(l+r,d+c,p+f,y+m).normalize(),n[2].setComponents(l+a,d+u,p+g,y+x).normalize(),n[3].setComponents(l-a,d-u,p-g,y-x).normalize(),n[4].setComponents(l-o,d-h,p-v,y-_).normalize(),t===Rn)n[5].setComponents(l+o,d+h,p+v,y+_).normalize();else if(t===tr)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Va.x=i.normal.x>0?e.max.x:e.min.x,Va.y=i.normal.y>0?e.max.y:e.min.y,Va.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xm(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Jv(s,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const h=c.array,d=c.usage,f=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,d),c.onUploadCallback();let v;if(h instanceof Float32Array)v=s.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=s.SHORT;else if(h instanceof Uint32Array)v=s.UNSIGNED_INT;else if(h instanceof Int32Array)v=s.INT;else if(h instanceof Int8Array)v=s.BYTE;else if(h instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,u,h){const d=u.array,f=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,c),f.count===-1&&g.length===0&&s.bufferSubData(h,0,d),g.length!==0){for(let v=0,p=g.length;v<p;v++){const m=g[v];t?s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);if(h===void 0)n.set(c,i(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}class Ss extends Je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const x=m*d-a;for(let _=0;_<c;_++){const y=_*h-r;g.push(y,-x,0),v.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const _=x+c*m,y=x+c*(m+1),A=x+1+c*(m+1),b=x+1+c*m;f.push(_,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.widthSegments,e.heightSegments)}}var Zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,t_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,i_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s_=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,r_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,c_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,u_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,x_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,S_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",A_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,C_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,V_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,J_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Z_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ax=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,hx=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ny=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,iy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,py=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,by=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ay=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:Zv,alphahash_pars_fragment:jv,alphamap_fragment:Kv,alphamap_pars_fragment:Qv,alphatest_fragment:e_,alphatest_pars_fragment:t_,aomap_fragment:n_,aomap_pars_fragment:i_,batching_pars_vertex:s_,batching_vertex:r_,begin_vertex:a_,beginnormal_vertex:o_,bsdfs:l_,iridescence_fragment:c_,bumpmap_pars_fragment:u_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:f_,clipping_planes_vertex:p_,color_fragment:m_,color_pars_fragment:g_,color_pars_vertex:v_,color_vertex:__,common:x_,cube_uv_reflection_fragment:y_,defaultnormal_vertex:S_,displacementmap_pars_vertex:b_,displacementmap_vertex:w_,emissivemap_fragment:M_,emissivemap_pars_fragment:T_,colorspace_fragment:E_,colorspace_pars_fragment:A_,envmap_fragment:C_,envmap_common_pars_fragment:R_,envmap_pars_fragment:P_,envmap_pars_vertex:L_,envmap_physical_pars_fragment:V_,envmap_vertex:I_,fog_vertex:D_,fog_pars_vertex:N_,fog_fragment:O_,fog_pars_fragment:U_,gradientmap_pars_fragment:F_,lightmap_fragment:B_,lightmap_pars_fragment:z_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:G_,lights_pars_begin:H_,lights_toon_fragment:W_,lights_toon_pars_fragment:q_,lights_phong_fragment:X_,lights_phong_pars_fragment:Y_,lights_physical_fragment:$_,lights_physical_pars_fragment:J_,lights_fragment_begin:Z_,lights_fragment_maps:j_,lights_fragment_end:K_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:ox,metalnessmap_pars_fragment:lx,morphcolor_vertex:cx,morphnormal_vertex:ux,morphtarget_pars_vertex:hx,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:vx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:wx,packing:Mx,premultiplied_alpha_fragment:Tx,project_vertex:Ex,dithering_fragment:Ax,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Dx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ox,skinning_pars_vertex:Ux,skinning_vertex:Fx,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:kx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Hx,transmission_fragment:Vx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:Xx,uv_vertex:Yx,worldpos_vertex:$x,background_vert:Jx,background_frag:Zx,backgroundCube_vert:jx,backgroundCube_frag:Kx,cube_vert:Qx,cube_frag:ey,depth_vert:ty,depth_frag:ny,distanceRGBA_vert:iy,distanceRGBA_frag:sy,equirect_vert:ry,equirect_frag:ay,linedashed_vert:oy,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:uy,meshlambert_vert:hy,meshlambert_frag:dy,meshmatcap_vert:fy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:vy,meshphong_frag:_y,meshphysical_vert:xy,meshphysical_frag:yy,meshtoon_vert:Sy,meshtoon_frag:by,points_vert:wy,points_frag:My,shadow_vert:Ty,shadow_frag:Ey,sprite_vert:Ay,sprite_frag:Cy},fe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},An={basic:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:jt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:jt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:jt([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:jt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:jt([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:jt([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:jt([fe.common,fe.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:jt([fe.lights,fe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};An.physical={uniforms:jt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Wa={r:0,b:0,g:0};function Ry(s,e,t,n,i,r,a){const o=new _e(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(p,m){let x=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),x=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ar)?(u===void 0&&(u=new dt(new ys(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ir(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=ot.getTransfer(_.colorSpace)!==ct,(h!==_||d!==_.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=s.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new dt(new Ss(2,2),new nn({name:"BackgroundMaterial",uniforms:ir(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ot.getTransfer(_.colorSpace)!==ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,m){p.getRGB(Wa,mm(s)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(o,l)},render:g}}function Py(s,e,t,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null);let c=l,u=!1;function h(D,U,k,H,q){let z=!1;if(a){const Z=v(H,k,U);c!==Z&&(c=Z,f(c.object)),z=m(D,H,k,q),z&&x(D,H,k,q)}else{const Z=U.wireframe===!0;(c.geometry!==H.id||c.program!==k.id||c.wireframe!==Z)&&(c.geometry=H.id,c.program=k.id,c.wireframe=Z,z=!0)}q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(z||u)&&(u=!1,L(D,U,k,H),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(D){return n.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function v(D,U,k){const H=k.wireframe===!0;let q=o[D.id];q===void 0&&(q={},o[D.id]=q);let z=q[U.id];z===void 0&&(z={},q[U.id]=z);let Z=z[H];return Z===void 0&&(Z=p(d()),z[H]=Z),Z}function p(D){const U=[],k=[],H=[];for(let q=0;q<i;q++)U[q]=0,k[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:H,object:D,attributes:{},index:null}}function m(D,U,k,H){const q=c.attributes,z=U.attributes;let Z=0;const J=k.getAttributes();for(const te in J)if(J[te].location>=0){const Q=q[te];let ie=z[te];if(ie===void 0&&(te==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),te==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),Q===void 0||Q.attribute!==ie||ie&&Q.data!==ie.data)return!0;Z++}return c.attributesNum!==Z||c.index!==H}function x(D,U,k,H){const q={},z=U.attributes;let Z=0;const J=k.getAttributes();for(const te in J)if(J[te].location>=0){let Q=z[te];Q===void 0&&(te==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),te==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));const ie={};ie.attribute=Q,Q&&Q.data&&(ie.data=Q.data),q[te]=ie,Z++}c.attributes=q,c.attributesNum=Z,c.index=H}function _(){const D=c.newAttributes;for(let U=0,k=D.length;U<k;U++)D[U]=0}function y(D){A(D,0)}function A(D,U){const k=c.newAttributes,H=c.enabledAttributes,q=c.attributeDivisors;k[D]=1,H[D]===0&&(s.enableVertexAttribArray(D),H[D]=1),q[D]!==U&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,U),q[D]=U)}function b(){const D=c.newAttributes,U=c.enabledAttributes;for(let k=0,H=U.length;k<H;k++)U[k]!==D[k]&&(s.disableVertexAttribArray(k),U[k]=0)}function E(D,U,k,H,q,z,Z){Z===!0?s.vertexAttribIPointer(D,U,k,q,z):s.vertexAttribPointer(D,U,k,H,q,z)}function L(D,U,k,H){if(n.isWebGL2===!1&&(D.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();const q=H.attributes,z=k.getAttributes(),Z=U.defaultAttributeValues;for(const J in z){const te=z[J];if(te.location>=0){let W=q[J];if(W===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const Q=W.normalized,ie=W.itemSize,pe=t.get(W);if(pe===void 0)continue;const de=pe.buffer,Ee=pe.type,Le=pe.bytesPerElement,xe=n.isWebGL2===!0&&(Ee===s.INT||Ee===s.UNSIGNED_INT||W.gpuType===$u);if(W.isInterleavedBufferAttribute){const Ae=W.data,N=Ae.stride,le=W.offset;if(Ae.isInstancedInterleavedBuffer){for(let j=0;j<te.locationSize;j++)A(te.location+j,Ae.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let j=0;j<te.locationSize;j++)y(te.location+j);s.bindBuffer(s.ARRAY_BUFFER,de);for(let j=0;j<te.locationSize;j++)E(te.location+j,ie/te.locationSize,Ee,Q,N*Le,(le+ie/te.locationSize*j)*Le,xe)}else{if(W.isInstancedBufferAttribute){for(let Ae=0;Ae<te.locationSize;Ae++)A(te.location+Ae,W.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ae=0;Ae<te.locationSize;Ae++)y(te.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,de);for(let Ae=0;Ae<te.locationSize;Ae++)E(te.location+Ae,ie/te.locationSize,Ee,Q,ie*Le,ie/te.locationSize*Ae*Le,xe)}}else if(Z!==void 0){const Q=Z[J];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(te.location,Q);break;case 3:s.vertexAttrib3fv(te.location,Q);break;case 4:s.vertexAttrib4fv(te.location,Q);break;default:s.vertexAttrib1fv(te.location,Q)}}}}b()}function S(){F();for(const D in o){const U=o[D];for(const k in U){const H=U[k];for(const q in H)g(H[q].object),delete H[q];delete U[k]}delete o[D]}}function T(D){if(o[D.id]===void 0)return;const U=o[D.id];for(const k in U){const H=U[k];for(const q in H)g(H[q].object),delete H[q];delete U[k]}delete o[D.id]}function P(D){for(const U in o){const k=o[U];if(k[D.id]===void 0)continue;const H=k[D.id];for(const q in H)g(H[q].object),delete H[q];delete k[D.id]}}function F(){B(),u=!0,c!==l&&(c=l,f(c.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:y,disableUnusedAttributes:b}}function Ly(s,e,t,n){const i=n.isWebGL2;let r;function a(u){r=u}function o(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),t.update(h,r,d)}function c(u,h,d){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Iy(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let o=t.precision!==void 0?t.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,y=a||e.has("OES_texture_float"),A=_&&y,b=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:y,floatVertexTextures:A,maxSamples:b}}function Dy(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ni,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,_=x*4;let y=m.clippingState||null;l.value=y,y=u(g,d,_,f);for(let A=0;A!==_;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Ny(s){let e=new WeakMap;function t(a,o){return o===Wr?a.mapping=hi:o===qr&&(a.mapping=Pi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Wr||o===qr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new _m(l.height/2);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class ma extends el{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ys=4,fd=[.125,.215,.35,.446,.526,.582],ss=20,jl=new ma,pd=new _e;let Kl=null,Ql=0,ec=0;const ns=(1+Math.sqrt(5))/2,Bs=1/ns,md=[new M(1,1,1),new M(-1,1,1),new M(1,1,-1),new M(-1,1,-1),new M(0,ns,Bs),new M(0,ns,-Bs),new M(Bs,0,ns),new M(-Bs,0,ns),new M(ns,Bs,0),new M(-ns,Bs,0)];class gu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Kl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,Ql,ec),e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hi||e.mapping===Pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pt,minFilter:pt,generateMipmaps:!1,type:er,format:It,colorSpace:Hn,depthBuffer:!1},i=gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oy(r)),this._blurMaterial=Uy(r,e,t)}return i}_compileMaterial(e){const t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,n,i){const o=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(pd),u.toneMapping=ci,u.autoClear=!1;const f=new Oi({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new dt(new ys,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(pd),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):x===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const _=this._cubeSize;qa(i,x*_,m>2?_:0,_,_),u.setRenderTarget(i),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===hi||e.mapping===Pi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;qa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,jl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=md[(i-1)%md.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new dt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):ss;p>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ss}`);const m=[];let x=0;for(let E=0;E<ss;++E){const L=E/v,S=Math.exp(-L*L/2);m.push(S),E===0?x+=S:E<p&&(x+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const y=this._sizeLods[i],A=3*y*(i>_-Ys?i-_+Ys:0),b=4*(this._cubeSize-y);qa(t,A,b,3*y,2*y),l.setRenderTarget(t),l.render(h,jl)}}function Oy(s){const e=[],t=[],n=[];let i=s;const r=s-Ys+1+fd.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Ys?l=fd[a-s+Ys-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),_=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,L=b>2?0:-1,S=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];x.set(S,v*g*b),_.set(d,p*g*b);const T=[b,b,b,b,b,b];y.set(T,m*g*b)}const A=new Je;A.setAttribute("position",new lt(x,v)),A.setAttribute("uv",new lt(_,p)),A.setAttribute("faceIndex",new lt(y,m)),e.push(A),i>Ys&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gd(s,e,t){const n=new gn(s,e,t);return n.texture.mapping=ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Uy(s,e,t){const n=new Float32Array(ss),i=new M(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function vd(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function _d(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Fy(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Wr||l===qr,u=l===hi||l===Pi;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new gu(s)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{const h=o.image;if(c&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new gu(s));const d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function By(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zy(s,e,t,n){const i={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)e.update(v[p],s.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){const A=x[_+0],b=x[_+1],E=x[_+2];d.push(A,b,b,E,E,A)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const A=_+0,b=_+1,E=_+2;d.push(A,b,b,E,E,A)}}else return;const p=new(um(d)?Qo:lh)(d,1);p.version=v;const m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function ky(s,e,t,n){const i=n.isWebGL2;let r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function u(f,g){s.drawElements(r,g,o,f*l),t.update(g,r,1)}function h(f,g,v){if(v===0)return;let p,m;if(i)p=s,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,f*l,v),t.update(g,r,v)}function d(f,g,v){if(v===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<v;m++)this.render(f[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,f,0,v);let m=0;for(let x=0;x<v;x++)m+=g[x];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Gy(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Hy(s,e){return s[0]-e[0]}function Vy(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Wy(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,a=new tt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){const d=c.morphTargetInfluences;if(e.isWebGL2===!0){const f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0;let v=r.get(u);if(v===void 0||v.count!==g){let D=function(){F.dispose(),r.delete(u),u.removeEventListener("dispose",D)};v!==void 0&&v.texture.dispose();const x=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,A=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],E=u.morphAttributes.color||[];let L=0;x===!0&&(L=1),_===!0&&(L=2),y===!0&&(L=3);let S=u.attributes.position.count*L,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const P=new Float32Array(S*T*4*g),F=new da(P,S,T,g);F.type=Qt,F.needsUpdate=!0;const B=L*4;for(let U=0;U<g;U++){const k=A[U],H=b[U],q=E[U],z=S*T*4*U;for(let Z=0;Z<k.count;Z++){const J=Z*B;x===!0&&(a.fromBufferAttribute(k,Z),P[z+J+0]=a.x,P[z+J+1]=a.y,P[z+J+2]=a.z,P[z+J+3]=0),_===!0&&(a.fromBufferAttribute(H,Z),P[z+J+4]=a.x,P[z+J+5]=a.y,P[z+J+6]=a.z,P[z+J+7]=0),y===!0&&(a.fromBufferAttribute(q,Z),P[z+J+8]=a.x,P[z+J+9]=a.y,P[z+J+10]=a.z,P[z+J+11]=q.itemSize===4?a.w:1)}}v={count:g,texture:F,size:new K(S,T)},r.set(u,v),u.addEventListener("dispose",D)}let p=0;for(let x=0;x<d.length;x++)p+=d[x];const m=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",m),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{const f=d===void 0?0:d.length;let g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<f;_++){const y=g[_];y[0]=_,y[1]=d[_]}g.sort(Vy);for(let _=0;_<8;_++)_<f&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Hy);const v=u.morphAttributes.position,p=u.morphAttributes.normal;let m=0;for(let _=0;_<8;_++){const y=o[_],A=y[0],b=y[1];A!==Number.MAX_SAFE_INTEGER&&b?(v&&u.getAttribute("morphTarget"+_)!==v[A]&&u.setAttribute("morphTarget"+_,v[A]),p&&u.getAttribute("morphNormal"+_)!==p[A]&&u.setAttribute("morphNormal"+_,p[A]),i[_]=b,m+=b):(v&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}const x=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",x),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function qy(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class uh extends Tt{constructor(e,t,n,i,r,a,o,l,c,u){if(u=u!==void 0?u:Ai,u!==Ai&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ai&&(n=ri),n===void 0&&u===ps&&(n=Ei),super(null,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ut,this.minFilter=l!==void 0?l:ut,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ym=new Tt,Sm=new uh(1,1);Sm.compareFunction=sh;const bm=new da,wm=new oh,Mm=new pa,xd=[],yd=[],Sd=new Float32Array(16),bd=new Float32Array(9),wd=new Float32Array(4);function lr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=xd[i];if(r===void 0&&(r=new Float32Array(i),xd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Dt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function tl(s,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Yy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2fv(this.addr,e),Nt(t,e)}}function $y(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;s.uniform3fv(this.addr,e),Nt(t,e)}}function Jy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4fv(this.addr,e),Nt(t,e)}}function Zy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;wd.set(n),s.uniformMatrix2fv(this.addr,!1,wd),Nt(t,n)}}function jy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;bd.set(n),s.uniformMatrix3fv(this.addr,!1,bd),Nt(t,n)}}function Ky(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Sd.set(n),s.uniformMatrix4fv(this.addr,!1,Sd),Nt(t,n)}}function Qy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function e1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2iv(this.addr,e),Nt(t,e)}}function t1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3iv(this.addr,e),Nt(t,e)}}function n1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4iv(this.addr,e),Nt(t,e)}}function i1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function s1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2uiv(this.addr,e),Nt(t,e)}}function r1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3uiv(this.addr,e),Nt(t,e)}}function a1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4uiv(this.addr,e),Nt(t,e)}}function o1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?Sm:ym;t.setTexture2D(e||r,i)}function l1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wm,i)}function c1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mm,i)}function u1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bm,i)}function h1(s){switch(s){case 5126:return Xy;case 35664:return Yy;case 35665:return $y;case 35666:return Jy;case 35674:return Zy;case 35675:return jy;case 35676:return Ky;case 5124:case 35670:return Qy;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(s,e){s.uniform1fv(this.addr,e)}function f1(s,e){const t=lr(e,this.size,2);s.uniform2fv(this.addr,t)}function p1(s,e){const t=lr(e,this.size,3);s.uniform3fv(this.addr,t)}function m1(s,e){const t=lr(e,this.size,4);s.uniform4fv(this.addr,t)}function g1(s,e){const t=lr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function v1(s,e){const t=lr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function _1(s,e){const t=lr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function x1(s,e){s.uniform1iv(this.addr,e)}function y1(s,e){s.uniform2iv(this.addr,e)}function S1(s,e){s.uniform3iv(this.addr,e)}function b1(s,e){s.uniform4iv(this.addr,e)}function w1(s,e){s.uniform1uiv(this.addr,e)}function M1(s,e){s.uniform2uiv(this.addr,e)}function T1(s,e){s.uniform3uiv(this.addr,e)}function E1(s,e){s.uniform4uiv(this.addr,e)}function A1(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||ym,r[a])}function C1(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||wm,r[a])}function R1(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Mm,r[a])}function P1(s,e,t){const n=this.cache,i=e.length,r=tl(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||bm,r[a])}function L1(s){switch(s){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return M1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}class I1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}}class D1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}}class N1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const tc=/(\w+)(\])?(\[|\.)?/g;function Md(s,e){s.seq.push(e),s.map[e.id]=e}function O1(s,e,t){const n=s.name,i=n.length;for(tc.lastIndex=0;;){const r=tc.exec(n),a=tc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Md(t,c===void 0?new I1(o,s,e):new D1(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new N1(o),Md(t,h)),t=h}}}class No{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);O1(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Td(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const U1=37297;let F1=0;function B1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function z1(s){const e=ot.getPrimaries(ot.workingColorSpace),t=ot.getPrimaries(s);let n;switch(e===t?n="":e===Kr&&t===jr?n="LinearDisplayP3ToLinearSRGB":e===jr&&t===Kr&&(n="LinearSRGBToLinearDisplayP3"),s){case Hn:case ha:return[n,"LinearTransferOETF"];case xt:case jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ed(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+B1(s.getShaderSource(e),a)}else return i}function k1(s,e){const t=z1(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function G1(s,e){let t;switch(e){case Up:t="Linear";break;case Fp:t="Reinhard";break;case Bp:t="OptimizedCineon";break;case zp:t="ACESFilmic";break;case Gp:t="AgX";break;case kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function H1(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($s).join(`
`)}function V1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter($s).join(`
`)}function W1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function $s(s){return s!==""}function Ad(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(s){return s.replace(X1,$1)}const Y1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function $1(s,e){let t=Xe[e];if(t===void 0){const n=Y1.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vu(t)}const J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(s){return s.replace(J1,Z1)}function Z1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pd(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===fp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function K1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case hi:case Pi:e="ENVMAP_TYPE_CUBE";break;case ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Pi:e="ENVMAP_MODE_REFRACTION";break}return e}function eS(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ua:e="ENVMAP_BLENDING_MULTIPLY";break;case Np:e="ENVMAP_BLENDING_MIX";break;case Op:e="ENVMAP_BLENDING_ADD";break}return e}function tS(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function nS(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=j1(t),c=K1(t),u=Q1(t),h=eS(t),d=tS(t),f=t.isWebGL2?"":H1(t),g=V1(t),v=W1(r),p=i.createProgram();let m,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter($s).join(`
`),m.length>0&&(m+=`
`),x=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter($s).join(`
`),x.length>0&&(x+=`
`)):(m=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),x=[f,Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ci?G1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,k1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),a=vu(a),a=Ad(a,t),a=Cd(a,t),o=vu(o),o=Ad(o,t),o=Cd(o,t),a=Rd(a),o=Rd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const y=_+m+a,A=_+x+o,b=Td(i,i.VERTEX_SHADER,y),E=Td(i,i.FRAGMENT_SHADER,A);i.attachShader(p,b),i.attachShader(p,E),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function L(F){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(p).trim(),D=i.getShaderInfoLog(b).trim(),U=i.getShaderInfoLog(E).trim();let k=!0,H=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,E);else{const q=Ed(i,b,"vertex"),z=Ed(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+q+`
`+z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||U==="")&&(H=!1);H&&(F.diagnostics={runnable:k,programLog:B,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:x}})}i.deleteShader(b),i.deleteShader(E),S=new No(i,p),T=q1(i,p)}let S;this.getUniforms=function(){return S===void 0&&L(this),S};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,U1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}let iS=0;class sS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new rS(e),t.set(e,n)),n}}class rS{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}}function aS(s,e,t,n,i,r,a){const o=new Ko,l=new sS,c=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function p(S,T,P,F,B){const D=F.fog,U=B.geometry,k=S.isMeshStandardMaterial?F.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),q=H&&H.mapping===ar?H.image.height:null,z=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=Z!==void 0?Z.length:0;let te=0;U.morphAttributes.position!==void 0&&(te=1),U.morphAttributes.normal!==void 0&&(te=2),U.morphAttributes.color!==void 0&&(te=3);let W,Q,ie,pe;if(z){const St=An[z];W=St.vertexShader,Q=St.fragmentShader}else W=S.vertexShader,Q=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),pe=l.getFragmentShaderID(S);const de=s.getRenderTarget(),Ee=B.isInstancedMesh===!0,Le=B.isBatchedMesh===!0,xe=!!S.map,Ae=!!S.matcap,N=!!H,le=!!S.aoMap,j=!!S.lightMap,ce=!!S.bumpMap,ee=!!S.normalMap,Ce=!!S.displacementMap,ve=!!S.emissiveMap,C=!!S.metalnessMap,w=!!S.roughnessMap,G=S.anisotropy>0,ae=S.clearcoat>0,se=S.iridescence>0,ne=S.sheen>0,Te=S.transmission>0,me=G&&!!S.anisotropyMap,Se=ae&&!!S.clearcoatMap,De=ae&&!!S.clearcoatNormalMap,Ve=ae&&!!S.clearcoatRoughnessMap,re=se&&!!S.iridescenceMap,nt=se&&!!S.iridescenceThicknessMap,Ze=ne&&!!S.sheenColorMap,ke=ne&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,ye=!!S.specularColorMap,I=!!S.specularIntensityMap,ue=Te&&!!S.transmissionMap,Re=Te&&!!S.thicknessMap,we=!!S.gradientMap,oe=!!S.alphaMap,O=S.alphaTest>0,he=!!S.alphaHash,ge=!!S.extensions,Ue=!!U.attributes.uv1,Oe=!!U.attributes.uv2,Qe=!!U.attributes.uv3;let et=ci;return S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(et=s.toneMapping),{isWebGL2:u,shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:Q,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:pe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Le,instancing:Ee,instancingColor:Ee&&B.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Hn,map:xe,matcap:Ae,envMap:N,envMapMode:N&&H.mapping,envMapCubeUVHeight:q,aoMap:le,lightMap:j,bumpMap:ce,normalMap:ee,displacementMap:d&&Ce,emissiveMap:ve,normalMapObjectSpace:ee&&S.normalMapType===tm,normalMapTangentSpace:ee&&S.normalMapType===Di,metalnessMap:C,roughnessMap:w,anisotropy:G,anisotropyMap:me,clearcoat:ae,clearcoatMap:Se,clearcoatNormalMap:De,clearcoatRoughnessMap:Ve,iridescence:se,iridescenceMap:re,iridescenceThicknessMap:nt,sheen:ne,sheenColorMap:Ze,sheenRoughnessMap:ke,specularMap:Ie,specularColorMap:ye,specularIntensityMap:I,transmission:Te,transmissionMap:ue,thicknessMap:Re,gradientMap:we,opaque:S.transparent===!1&&S.blending===us,alphaMap:oe,alphaTest:O,alphaHash:he,combine:S.combine,mapUv:xe&&v(S.map.channel),aoMapUv:le&&v(S.aoMap.channel),lightMapUv:j&&v(S.lightMap.channel),bumpMapUv:ce&&v(S.bumpMap.channel),normalMapUv:ee&&v(S.normalMap.channel),displacementMapUv:Ce&&v(S.displacementMap.channel),emissiveMapUv:ve&&v(S.emissiveMap.channel),metalnessMapUv:C&&v(S.metalnessMap.channel),roughnessMapUv:w&&v(S.roughnessMap.channel),anisotropyMapUv:me&&v(S.anisotropyMap.channel),clearcoatMapUv:Se&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:De&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(S.sheenRoughnessMap.channel),specularMapUv:Ie&&v(S.specularMap.channel),specularColorMapUv:ye&&v(S.specularColorMap.channel),specularIntensityMapUv:I&&v(S.specularIntensityMap.channel),transmissionMapUv:ue&&v(S.transmissionMap.channel),thicknessMapUv:Re&&v(S.thicknessMap.channel),alphaMapUv:oe&&v(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ee||G),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Oe,vertexUv3s:Qe,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(xe||oe),fog:!!D,useFog:S.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,useLegacyLights:s._useLegacyLights,decodeVideoTexture:xe&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Cn,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:ge&&S.extensions.derivatives===!0,extensionFragDepth:ge&&S.extensions.fragDepth===!0,extensionDrawBuffers:ge&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function m(S){const T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)T.push(P),T.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(T,S),_(T,S),T.push(s.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function x(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function _(S,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function y(S){const T=g[S.type];let P;if(T){const F=An[T];P=gm.clone(F.uniforms)}else P=S.uniforms;return P}function A(S,T){let P;for(let F=0,B=c.length;F<B;F++){const D=c[F];if(D.cacheKey===T){P=D,++P.usedTimes;break}}return P===void 0&&(P=new nS(s,T,S,r),c.push(P)),P}function b(S){if(--S.usedTimes===0){const T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),S.destroy()}}function E(S){l.remove(S)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:L}}function oS(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function lS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ld(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Id(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,f,g,v,p){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},s[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),e++,m}function o(h,d,f,g,v,p){const m=a(h,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(h,d,f,g,v,p){const m=a(h,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||lS),n.length>1&&n.sort(d||Ld),i.length>1&&i.sort(d||Ld)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function cS(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Id,s.set(n,[a])):i>=r.length?(a=new Id,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function uS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new _e};break;case"SpotLight":t={position:new M,direction:new M,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new M,halfWidth:new M,halfHeight:new M};break}return s[e.id]=t,t}}}function hS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let dS=0;function fS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function pS(s,e){const t=new uS,n=hS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new M);const r=new M,a=new Ne,o=new Ne;function l(u,h){let d=0,f=0,g=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let v=0,p=0,m=0,x=0,_=0,y=0,A=0,b=0,E=0,L=0,S=0;u.sort(fS);const T=h===!0?Math.PI:1;for(let F=0,B=u.length;F<B;F++){const D=u[F],U=D.color,k=D.intensity,H=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=U.r*k*T,f+=U.g*k*T,g+=U.b*k*T;else if(D.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(D.sh.coefficients[z],k);S++}else if(D.isDirectionalLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity*T),D.castShadow){const Z=D.shadow,J=n.get(D);J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,i.directionalShadow[v]=J,i.directionalShadowMap[v]=q,i.directionalShadowMatrix[v]=D.shadow.matrix,y++}i.directional[v]=z,v++}else if(D.isSpotLight){const z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(U).multiplyScalar(k*T),z.distance=H,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,i.spot[m]=z;const Z=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,Z.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[m]=Z.matrix,D.castShadow){const J=n.get(D);J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,i.spotShadow[m]=J,i.spotShadowMap[m]=q,b++}m++}else if(D.isRectAreaLight){const z=t.get(D);z.color.copy(U).multiplyScalar(k),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),i.rectArea[x]=z,x++}else if(D.isPointLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity*T),z.distance=D.distance,z.decay=D.decay,D.castShadow){const Z=D.shadow,J=n.get(D);J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=q,i.pointShadowMatrix[p]=D.shadow.matrix,A++}i.point[p]=z,p++}else if(D.isHemisphereLight){const z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(k*T),z.groundColor.copy(D.groundColor).multiplyScalar(k*T),i.hemi[_]=z,_++}}x>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;const P=i.hash;(P.directionalLength!==v||P.pointLength!==p||P.spotLength!==m||P.rectAreaLength!==x||P.hemiLength!==_||P.numDirectionalShadows!==y||P.numPointShadows!==A||P.numSpotShadows!==b||P.numSpotMaps!==E||P.numLightProbes!==S)&&(i.directional.length=v,i.spot.length=m,i.rectArea.length=x,i.point.length=p,i.hemi.length=_,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=b+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=S,P.directionalLength=v,P.pointLength=p,P.spotLength=m,P.rectAreaLength=x,P.hemiLength=_,P.numDirectionalShadows=y,P.numPointShadows=A,P.numSpotShadows=b,P.numSpotMaps=E,P.numLightProbes=S,i.version=dS++)}function c(u,h){let d=0,f=0,g=0,v=0,p=0;const m=h.matrixWorldInverse;for(let x=0,_=u.length;x<_;x++){const y=u[x];if(y.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(y.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),o.identity(),a.copy(y.matrixWorld),a.premultiply(m),o.extractRotation(a),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function Dd(s,e){const t=new pS(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(h){n.push(h)}function o(h){i.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mS(s,e){let t=new WeakMap;function n(r,a=0){const o=t.get(r);let l;return o===void 0?(l=new Dd(s,e),t.set(r,[l])):a>=o.length?(l=new Dd(s,e),o.push(l)):l=o[a],l}function i(){t=new WeakMap}return{get:n,dispose:i}}class hh extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dh extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _S(s,e,t){let n=new or;const i=new K,r=new K,a=new tt,o=new hh({depthPacking:em}),l=new dh,c={},u=t.maxTextureSize,h={[yn]:en,[en]:yn,[Cn]:Cn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:gS,fragmentShader:vS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Je;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let m=this.type;this.render=function(b,E,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),T=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(li),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=m!==Nn&&this.type===Nn,D=m===Nn&&this.type!==Nn;for(let U=0,k=b.length;U<k;U++){const H=b[U],q=H.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const z=q.getFrameExtents();if(i.multiply(z),r.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/z.x),i.x=r.x*z.x,q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/z.y),i.y=r.y*z.y,q.mapSize.y=r.y)),q.map===null||B===!0||D===!0){const J=this.type!==Nn?{minFilter:ut,magFilter:ut}:{};q.map!==null&&q.map.dispose(),q.map=new gn(i.x,i.y,J),q.map.texture.name=H.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const Z=q.getViewportCount();for(let J=0;J<Z;J++){const te=q.getViewport(J);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),F.viewport(a),q.updateMatrices(H,J),n=q.getFrustum(),y(E,L,q.camera,H,this.type)}q.isPointLightShadow!==!0&&this.type===Nn&&x(q,L),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(S,T,P)};function x(b,E){const L=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,L,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,L,f,v,null)}function _(b,E,L,S){let T=null;const P=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)T=P;else if(T=L.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const F=T.uuid,B=E.uuid;let D=c[F];D===void 0&&(D={},c[F]=D);let U=D[B];U===void 0&&(U=T.clone(),D[B]=U,E.addEventListener("dispose",A)),T=U}if(T.visible=E.visible,T.wireframe=E.wireframe,S===Nn?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:h[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const F=s.properties.get(T);F.light=L}return T}function y(b,E,L,S,T){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Nn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const B=e.update(b),D=b.material;if(Array.isArray(D)){const U=B.groups;for(let k=0,H=U.length;k<H;k++){const q=U[k],z=D[q.materialIndex];if(z&&z.visible){const Z=_(b,z,S,T);b.onBeforeShadow(s,b,E,L,B,Z,q),s.renderBufferDirect(L,null,B,Z,b,q),b.onAfterShadow(s,b,E,L,B,Z,q)}}}else if(D.visible){const U=_(b,D,S,T);b.onBeforeShadow(s,b,E,L,B,U,null),s.renderBufferDirect(L,null,B,U,b,null),b.onAfterShadow(s,b,E,L,B,U,null)}}const F=b.children;for(let B=0,D=F.length;B<D;B++)y(F[B],E,L,S,T)}function A(b){b.target.removeEventListener("dispose",A);for(const L in c){const S=c[L],T=b.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function xS(s,e,t){const n=t.isWebGL2;function i(){let O=!1;const he=new tt;let ge=null;const Ue=new tt(0,0,0,0);return{setMask:function(Oe){ge!==Oe&&!O&&(s.colorMask(Oe,Oe,Oe,Oe),ge=Oe)},setLocked:function(Oe){O=Oe},setClear:function(Oe,Qe,et,gt,St){St===!0&&(Oe*=gt,Qe*=gt,et*=gt),he.set(Oe,Qe,et,gt),Ue.equals(he)===!1&&(s.clearColor(Oe,Qe,et,gt),Ue.copy(he))},reset:function(){O=!1,ge=null,Ue.set(-1,0,0,0)}}}function r(){let O=!1,he=null,ge=null,Ue=null;return{setTest:function(Oe){Oe?Le(s.DEPTH_TEST):xe(s.DEPTH_TEST)},setMask:function(Oe){he!==Oe&&!O&&(s.depthMask(Oe),he=Oe)},setFunc:function(Oe){if(ge!==Oe){switch(Oe){case Ap:s.depthFunc(s.NEVER);break;case Cp:s.depthFunc(s.ALWAYS);break;case Rp:s.depthFunc(s.LESS);break;case Vr:s.depthFunc(s.LEQUAL);break;case Pp:s.depthFunc(s.EQUAL);break;case Lp:s.depthFunc(s.GEQUAL);break;case Ip:s.depthFunc(s.GREATER);break;case Dp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=Oe}},setLocked:function(Oe){O=Oe},setClear:function(Oe){Ue!==Oe&&(s.clearDepth(Oe),Ue=Oe)},reset:function(){O=!1,he=null,ge=null,Ue=null}}}function a(){let O=!1,he=null,ge=null,Ue=null,Oe=null,Qe=null,et=null,gt=null,St=null;return{setTest:function(rt){O||(rt?Le(s.STENCIL_TEST):xe(s.STENCIL_TEST))},setMask:function(rt){he!==rt&&!O&&(s.stencilMask(rt),he=rt)},setFunc:function(rt,Et,Dn){(ge!==rt||Ue!==Et||Oe!==Dn)&&(s.stencilFunc(rt,Et,Dn),ge=rt,Ue=Et,Oe=Dn)},setOp:function(rt,Et,Dn){(Qe!==rt||et!==Et||gt!==Dn)&&(s.stencilOp(rt,Et,Dn),Qe=rt,et=Et,gt=Dn)},setLocked:function(rt){O=rt},setClear:function(rt){St!==rt&&(s.clearStencil(rt),St=rt)},reset:function(){O=!1,he=null,ge=null,Ue=null,Oe=null,Qe=null,et=null,gt=null,St=null}}}const o=new i,l=new r,c=new a,u=new WeakMap,h=new WeakMap;let d={},f={},g=new WeakMap,v=[],p=null,m=!1,x=null,_=null,y=null,A=null,b=null,E=null,L=null,S=new _e(0,0,0),T=0,P=!1,F=null,B=null,D=null,U=null,k=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,z=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=z>=1):Z.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=z>=2);let J=null,te={};const W=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),ie=new tt().fromArray(W),pe=new tt().fromArray(Q);function de(O,he,ge,Ue){const Oe=new Uint8Array(4),Qe=s.createTexture();s.bindTexture(O,Qe),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<ge;et++)n&&(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)?s.texImage3D(he,0,s.RGBA,1,1,Ue,0,s.RGBA,s.UNSIGNED_BYTE,Oe):s.texImage2D(he+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Oe);return Qe}const Ee={};Ee[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ee[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Le(s.DEPTH_TEST),l.setFunc(Vr),ve(!1),C(Oc),Le(s.CULL_FACE),ee(li);function Le(O){d[O]!==!0&&(s.enable(O),d[O]=!0)}function xe(O){d[O]!==!1&&(s.disable(O),d[O]=!1)}function Ae(O,he){return f[O]!==he?(s.bindFramebuffer(O,he),f[O]=he,n&&(O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=he),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=he)),!0):!1}function N(O,he){let ge=v,Ue=!1;if(O)if(ge=g.get(he),ge===void 0&&(ge=[],g.set(he,ge)),O.isWebGLMultipleRenderTargets){const Oe=O.texture;if(ge.length!==Oe.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Qe=0,et=Oe.length;Qe<et;Qe++)ge[Qe]=s.COLOR_ATTACHMENT0+Qe;ge.length=Oe.length,Ue=!0}}else ge[0]!==s.COLOR_ATTACHMENT0&&(ge[0]=s.COLOR_ATTACHMENT0,Ue=!0);else ge[0]!==s.BACK&&(ge[0]=s.BACK,Ue=!0);Ue&&(t.isWebGL2?s.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function le(O){return p!==O?(s.useProgram(O),p=O,!0):!1}const j={[Fn]:s.FUNC_ADD,[pp]:s.FUNC_SUBTRACT,[mp]:s.FUNC_REVERSE_SUBTRACT};if(n)j[zc]=s.MIN,j[kc]=s.MAX;else{const O=e.get("EXT_blend_minmax");O!==null&&(j[zc]=O.MIN_EXT,j[kc]=O.MAX_EXT)}const ce={[qu]:s.ZERO,[Xu]:s.ONE,[gp]:s.SRC_COLOR,[Fo]:s.SRC_ALPHA,[bp]:s.SRC_ALPHA_SATURATE,[yp]:s.DST_COLOR,[_p]:s.DST_ALPHA,[vp]:s.ONE_MINUS_SRC_COLOR,[Qs]:s.ONE_MINUS_SRC_ALPHA,[Sp]:s.ONE_MINUS_DST_COLOR,[xp]:s.ONE_MINUS_DST_ALPHA,[wp]:s.CONSTANT_COLOR,[Mp]:s.ONE_MINUS_CONSTANT_COLOR,[Tp]:s.CONSTANT_ALPHA,[Ep]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(O,he,ge,Ue,Oe,Qe,et,gt,St,rt){if(O===li){m===!0&&(xe(s.BLEND),m=!1);return}if(m===!1&&(Le(s.BLEND),m=!0),O!==Wu){if(O!==x||rt!==P){if((_!==Fn||b!==Fn)&&(s.blendEquation(s.FUNC_ADD),_=Fn,b=Fn),rt)switch(O){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uc:s.blendFunc(s.ONE,s.ONE);break;case Fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Uc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,A=null,E=null,L=null,S.set(0,0,0),T=0,x=O,P=rt}return}Oe=Oe||he,Qe=Qe||ge,et=et||Ue,(he!==_||Oe!==b)&&(s.blendEquationSeparate(j[he],j[Oe]),_=he,b=Oe),(ge!==y||Ue!==A||Qe!==E||et!==L)&&(s.blendFuncSeparate(ce[ge],ce[Ue],ce[Qe],ce[et]),y=ge,A=Ue,E=Qe,L=et),(gt.equals(S)===!1||St!==T)&&(s.blendColor(gt.r,gt.g,gt.b,St),S.copy(gt),T=St),x=O,P=!1}function Ce(O,he){O.side===Cn?xe(s.CULL_FACE):Le(s.CULL_FACE);let ge=O.side===en;he&&(ge=!ge),ve(ge),O.blending===us&&O.transparent===!1?ee(li):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);const Ue=O.stencilWrite;c.setTest(Ue),Ue&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),G(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Le(s.SAMPLE_ALPHA_TO_COVERAGE):xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(O){F!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),F=O)}function C(O){O!==hp?(Le(s.CULL_FACE),O!==B&&(O===Oc?s.cullFace(s.BACK):O===dp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xe(s.CULL_FACE),B=O}function w(O){O!==D&&(q&&s.lineWidth(O),D=O)}function G(O,he,ge){O?(Le(s.POLYGON_OFFSET_FILL),(U!==he||k!==ge)&&(s.polygonOffset(he,ge),U=he,k=ge)):xe(s.POLYGON_OFFSET_FILL)}function ae(O){O?Le(s.SCISSOR_TEST):xe(s.SCISSOR_TEST)}function se(O){O===void 0&&(O=s.TEXTURE0+H-1),J!==O&&(s.activeTexture(O),J=O)}function ne(O,he,ge){ge===void 0&&(J===null?ge=s.TEXTURE0+H-1:ge=J);let Ue=te[ge];Ue===void 0&&(Ue={type:void 0,texture:void 0},te[ge]=Ue),(Ue.type!==O||Ue.texture!==he)&&(J!==ge&&(s.activeTexture(ge),J=ge),s.bindTexture(O,he||Ee[O]),Ue.type=O,Ue.texture=he)}function Te(){const O=te[J];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ze(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function I(O){ie.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),ie.copy(O))}function ue(O){pe.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),pe.copy(O))}function Re(O,he){let ge=h.get(he);ge===void 0&&(ge=new WeakMap,h.set(he,ge));let Ue=ge.get(O);Ue===void 0&&(Ue=s.getUniformBlockIndex(he,O.name),ge.set(O,Ue))}function we(O,he){const Ue=h.get(he).get(O);u.get(he)!==Ue&&(s.uniformBlockBinding(he,Ue,O.__bindingPointIndex),u.set(he,Ue))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},J=null,te={},f={},g=new WeakMap,v=[],p=null,m=!1,x=null,_=null,y=null,A=null,b=null,E=null,L=null,S=new _e(0,0,0),T=0,P=!1,F=null,B=null,D=null,U=null,k=null,ie.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Le,disable:xe,bindFramebuffer:Ae,drawBuffers:N,useProgram:le,setBlending:ee,setMaterial:Ce,setFlipSided:ve,setCullFace:C,setLineWidth:w,setPolygonOffset:G,setScissorTest:ae,activeTexture:se,bindTexture:ne,unbindTexture:Te,compressedTexImage2D:me,compressedTexImage3D:Se,texImage2D:Ie,texImage3D:ye,updateUBOMapping:Re,uniformBlockBinding:we,texStorage2D:Ze,texStorage3D:ke,texSubImage2D:De,texSubImage3D:Ve,compressedTexSubImage2D:re,compressedTexSubImage3D:nt,scissor:I,viewport:ue,reset:oe}}function yS(s,e,t,n,i,r,a){const o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return f?new OffscreenCanvas(C,w):ea("canvas")}function v(C,w,G,ae){let se=1;if((C.width>ae||C.height>ae)&&(se=ae/Math.max(C.width,C.height)),se<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const ne=w?ko:Math.floor,Te=ne(se*C.width),me=ne(se*C.height);h===void 0&&(h=g(Te,me));const Se=G?g(Te,me):h;return Se.width=Te,Se.height=me,Se.getContext("2d").drawImage(C,0,0,Te,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Te+"x"+me+")."),Se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return mu(C.width)&&mu(C.height)}function m(C){return o?!1:C.wrapS!==kt||C.wrapT!==kt||C.minFilter!==ut&&C.minFilter!==pt}function x(C,w){return C.generateMipmaps&&w&&C.minFilter!==ut&&C.minFilter!==pt}function _(C){s.generateMipmap(C)}function y(C,w,G,ae,se=!1){if(o===!1)return w;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne=w;if(w===s.RED&&(G===s.FLOAT&&(ne=s.R32F),G===s.HALF_FLOAT&&(ne=s.R16F),G===s.UNSIGNED_BYTE&&(ne=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(ne=s.R8UI),G===s.UNSIGNED_SHORT&&(ne=s.R16UI),G===s.UNSIGNED_INT&&(ne=s.R32UI),G===s.BYTE&&(ne=s.R8I),G===s.SHORT&&(ne=s.R16I),G===s.INT&&(ne=s.R32I)),w===s.RG&&(G===s.FLOAT&&(ne=s.RG32F),G===s.HALF_FLOAT&&(ne=s.RG16F),G===s.UNSIGNED_BYTE&&(ne=s.RG8)),w===s.RGBA){const Te=se?Zr:ot.getTransfer(ae);G===s.FLOAT&&(ne=s.RGBA32F),G===s.HALF_FLOAT&&(ne=s.RGBA16F),G===s.UNSIGNED_BYTE&&(ne=Te===ct?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function A(C,w,G){return x(C,G)===!0||C.isFramebufferTexture&&C.minFilter!==ut&&C.minFilter!==pt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function b(C){return C===ut||C===Bo||C===Lr?s.NEAREST:s.LINEAR}function E(C){const w=C.target;w.removeEventListener("dispose",E),S(w),w.isVideoTexture&&u.delete(w)}function L(C){const w=C.target;w.removeEventListener("dispose",L),P(w)}function S(C){const w=n.get(C);if(w.__webglInit===void 0)return;const G=C.source,ae=d.get(G);if(ae){const se=ae[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(C),Object.keys(ae).length===0&&d.delete(G)}n.remove(C)}function T(C){const w=n.get(C);s.deleteTexture(w.__webglTexture);const G=C.source,ae=d.get(G);delete ae[w.__cacheKey],a.memory.textures--}function P(C){const w=C.texture,G=n.get(C),ae=n.get(w);if(ae.__webglTexture!==void 0&&(s.deleteTexture(ae.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(G.__webglFramebuffer[se]))for(let ne=0;ne<G.__webglFramebuffer[se].length;ne++)s.deleteFramebuffer(G.__webglFramebuffer[se][ne]);else s.deleteFramebuffer(G.__webglFramebuffer[se]);G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer[se])}else{if(Array.isArray(G.__webglFramebuffer))for(let se=0;se<G.__webglFramebuffer.length;se++)s.deleteFramebuffer(G.__webglFramebuffer[se]);else s.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&s.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let se=0;se<G.__webglColorRenderbuffer.length;se++)G.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(G.__webglColorRenderbuffer[se]);G.__webglDepthRenderbuffer&&s.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let se=0,ne=w.length;se<ne;se++){const Te=n.get(w[se]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(w[se])}n.remove(w),n.remove(C)}let F=0;function B(){F=0}function D(){const C=F;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),F+=1,C}function U(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function k(C,w){const G=n.get(C);if(C.isVideoTexture&&Ce(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(G,C,w);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function H(C,w){const G=n.get(C);if(C.version>0&&G.__version!==C.version){ie(G,C,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function q(C,w){const G=n.get(C);if(C.version>0&&G.__version!==C.version){ie(G,C,w);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function z(C,w){const G=n.get(C);if(C.version>0&&G.__version!==C.version){pe(G,C,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const Z={[fs]:s.REPEAT,[kt]:s.CLAMP_TO_EDGE,[Xr]:s.MIRRORED_REPEAT},J={[ut]:s.NEAREST,[Bo]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[pt]:s.LINEAR,[Yu]:s.LINEAR_MIPMAP_NEAREST,[di]:s.LINEAR_MIPMAP_LINEAR},te={[nm]:s.NEVER,[lm]:s.ALWAYS,[im]:s.LESS,[sh]:s.LEQUAL,[sm]:s.EQUAL,[om]:s.GEQUAL,[rm]:s.GREATER,[am]:s.NOTEQUAL};function W(C,w,G){if(G?(s.texParameteri(C,s.TEXTURE_WRAP_S,Z[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Z[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Z[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,J[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,J[w.minFilter])):(s.texParameteri(C,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(C,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(w.wrapS!==kt||w.wrapT!==kt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(C,s.TEXTURE_MAG_FILTER,b(w.magFilter)),s.texParameteri(C,s.TEXTURE_MIN_FILTER,b(w.minFilter)),w.minFilter!==ut&&w.minFilter!==pt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ae=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===ut||w.minFilter!==Lr&&w.minFilter!==di||w.type===Qt&&e.has("OES_texture_float_linear")===!1||o===!1&&w.type===er&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(s.texParameterf(C,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function Q(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));const ae=w.source;let se=d.get(ae);se===void 0&&(se={},d.set(ae,se));const ne=U(w);if(ne!==C.__cacheKey){se[ne]===void 0&&(se[ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[ne].usedTimes++;const Te=se[C.__cacheKey];Te!==void 0&&(se[C.__cacheKey].usedTimes--,Te.usedTimes===0&&T(w)),C.__cacheKey=ne,C.__webglTexture=se[ne].texture}return G}function ie(C,w,G){let ae=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=s.TEXTURE_3D);const se=Q(C,w),ne=w.source;t.bindTexture(ae,C.__webglTexture,s.TEXTURE0+G);const Te=n.get(ne);if(ne.version!==Te.__version||se===!0){t.activeTexture(s.TEXTURE0+G);const me=ot.getPrimaries(ot.workingColorSpace),Se=w.colorSpace===fn?null:ot.getPrimaries(w.colorSpace),De=w.colorSpace===fn||me===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ve=m(w)&&p(w.image)===!1;let re=v(w.image,Ve,!1,i.maxTextureSize);re=ve(w,re);const nt=p(re)||o,Ze=r.convert(w.format,w.colorSpace);let ke=r.convert(w.type),Ie=y(w.internalFormat,Ze,ke,w.colorSpace,w.isVideoTexture);W(ae,w,nt);let ye;const I=w.mipmaps,ue=o&&w.isVideoTexture!==!0&&Ie!==th,Re=Te.__version===void 0||se===!0,we=A(w,re,nt);if(w.isDepthTexture)Ie=s.DEPTH_COMPONENT,o?w.type===Qt?Ie=s.DEPTH_COMPONENT32F:w.type===ri?Ie=s.DEPTH_COMPONENT24:w.type===Ei?Ie=s.DEPTH24_STENCIL8:Ie=s.DEPTH_COMPONENT16:w.type===Qt&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Ai&&Ie===s.DEPTH_COMPONENT&&w.type!==Jo&&w.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=ri,ke=r.convert(w.type)),w.format===ps&&Ie===s.DEPTH_COMPONENT&&(Ie=s.DEPTH_STENCIL,w.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Ei,ke=r.convert(w.type))),Re&&(ue?t.texStorage2D(s.TEXTURE_2D,1,Ie,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,Ie,re.width,re.height,0,Ze,ke,null));else if(w.isDataTexture)if(I.length>0&&nt){ue&&Re&&t.texStorage2D(s.TEXTURE_2D,we,Ie,I[0].width,I[0].height);for(let oe=0,O=I.length;oe<O;oe++)ye=I[oe],ue?t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ye.width,ye.height,Ze,ke,ye.data):t.texImage2D(s.TEXTURE_2D,oe,Ie,ye.width,ye.height,0,Ze,ke,ye.data);w.generateMipmaps=!1}else ue?(Re&&t.texStorage2D(s.TEXTURE_2D,we,Ie,re.width,re.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,re.width,re.height,Ze,ke,re.data)):t.texImage2D(s.TEXTURE_2D,0,Ie,re.width,re.height,0,Ze,ke,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,we,Ie,I[0].width,I[0].height,re.depth);for(let oe=0,O=I.length;oe<O;oe++)ye=I[oe],w.format!==It?Ze!==null?ue?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,Ze,ye.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,Ie,ye.width,ye.height,re.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,Ze,ke,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,Ie,ye.width,ye.height,re.depth,0,Ze,ke,ye.data)}else{ue&&Re&&t.texStorage2D(s.TEXTURE_2D,we,Ie,I[0].width,I[0].height);for(let oe=0,O=I.length;oe<O;oe++)ye=I[oe],w.format!==It?Ze!==null?ue?t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,ye.width,ye.height,Ze,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,Ie,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ye.width,ye.height,Ze,ke,ye.data):t.texImage2D(s.TEXTURE_2D,oe,Ie,ye.width,ye.height,0,Ze,ke,ye.data)}else if(w.isDataArrayTexture)ue?(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,we,Ie,re.width,re.height,re.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ze,ke,re.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ie,re.width,re.height,re.depth,0,Ze,ke,re.data);else if(w.isData3DTexture)ue?(Re&&t.texStorage3D(s.TEXTURE_3D,we,Ie,re.width,re.height,re.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ze,ke,re.data)):t.texImage3D(s.TEXTURE_3D,0,Ie,re.width,re.height,re.depth,0,Ze,ke,re.data);else if(w.isFramebufferTexture){if(Re)if(ue)t.texStorage2D(s.TEXTURE_2D,we,Ie,re.width,re.height);else{let oe=re.width,O=re.height;for(let he=0;he<we;he++)t.texImage2D(s.TEXTURE_2D,he,Ie,oe,O,0,Ze,ke,null),oe>>=1,O>>=1}}else if(I.length>0&&nt){ue&&Re&&t.texStorage2D(s.TEXTURE_2D,we,Ie,I[0].width,I[0].height);for(let oe=0,O=I.length;oe<O;oe++)ye=I[oe],ue?t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Ze,ke,ye):t.texImage2D(s.TEXTURE_2D,oe,Ie,Ze,ke,ye);w.generateMipmaps=!1}else ue?(Re&&t.texStorage2D(s.TEXTURE_2D,we,Ie,re.width,re.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ze,ke,re)):t.texImage2D(s.TEXTURE_2D,0,Ie,Ze,ke,re);x(w,nt)&&_(ae),Te.__version=ne.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function pe(C,w,G){if(w.image.length!==6)return;const ae=Q(C,w),se=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);const ne=n.get(se);if(se.version!==ne.__version||ae===!0){t.activeTexture(s.TEXTURE0+G);const Te=ot.getPrimaries(ot.workingColorSpace),me=w.colorSpace===fn?null:ot.getPrimaries(w.colorSpace),Se=w.colorSpace===fn||Te===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const De=w.isCompressedTexture||w.image[0].isCompressedTexture,Ve=w.image[0]&&w.image[0].isDataTexture,re=[];for(let oe=0;oe<6;oe++)!De&&!Ve?re[oe]=v(w.image[oe],!1,!0,i.maxCubemapSize):re[oe]=Ve?w.image[oe].image:w.image[oe],re[oe]=ve(w,re[oe]);const nt=re[0],Ze=p(nt)||o,ke=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),ye=y(w.internalFormat,ke,Ie,w.colorSpace),I=o&&w.isVideoTexture!==!0,ue=ne.__version===void 0||ae===!0;let Re=A(w,nt,Ze);W(s.TEXTURE_CUBE_MAP,w,Ze);let we;if(De){I&&ue&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,ye,nt.width,nt.height);for(let oe=0;oe<6;oe++){we=re[oe].mipmaps;for(let O=0;O<we.length;O++){const he=we[O];w.format!==It?ke!==null?I?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O,0,0,he.width,he.height,ke,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O,ye,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O,0,0,he.width,he.height,ke,Ie,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O,ye,he.width,he.height,0,ke,Ie,he.data)}}}else{we=w.mipmaps,I&&ue&&(we.length>0&&Re++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,ye,re[0].width,re[0].height));for(let oe=0;oe<6;oe++)if(Ve){I?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,re[oe].width,re[oe].height,ke,Ie,re[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ye,re[oe].width,re[oe].height,0,ke,Ie,re[oe].data);for(let O=0;O<we.length;O++){const ge=we[O].image[oe].image;I?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O+1,0,0,ge.width,ge.height,ke,Ie,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O+1,ye,ge.width,ge.height,0,ke,Ie,ge.data)}}else{I?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ke,Ie,re[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ye,ke,Ie,re[oe]);for(let O=0;O<we.length;O++){const he=we[O];I?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O+1,0,0,ke,Ie,he.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,O+1,ye,ke,Ie,he.image[oe])}}}x(w,Ze)&&_(s.TEXTURE_CUBE_MAP),ne.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function de(C,w,G,ae,se,ne){const Te=r.convert(G.format,G.colorSpace),me=r.convert(G.type),Se=y(G.internalFormat,Te,me,G.colorSpace);if(!n.get(w).__hasExternalTextures){const Ve=Math.max(1,w.width>>ne),re=Math.max(1,w.height>>ne);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ne,Se,Ve,re,w.depth,0,Te,me,null):t.texImage2D(se,ne,Se,Ve,re,0,Te,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ee(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,se,n.get(G).__webglTexture,0,ce(w)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,se,n.get(G).__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let ae=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(G||ee(w)){const se=w.depthTexture;se&&se.isDepthTexture&&(se.type===Qt?ae=s.DEPTH_COMPONENT32F:se.type===ri&&(ae=s.DEPTH_COMPONENT24));const ne=ce(w);ee(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,ae,w.width,w.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,ae,w.width,w.height)}else s.renderbufferStorage(s.RENDERBUFFER,ae,w.width,w.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){const ae=ce(w);G&&ee(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,w.width,w.height):ee(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,C)}else{const ae=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let se=0;se<ae.length;se++){const ne=ae[se],Te=r.convert(ne.format,ne.colorSpace),me=r.convert(ne.type),Se=y(ne.internalFormat,Te,me,ne.colorSpace),De=ce(w);G&&ee(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,Se,w.width,w.height):ee(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,Se,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Se,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);const ae=n.get(w.depthTexture).__webglTexture,se=ce(w);if(w.depthTexture.format===Ai)ee(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(w.depthTexture.format===ps)ee(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function xe(C){const w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Le(w.__webglFramebuffer,C)}else if(G){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]=s.createRenderbuffer(),Ee(w.__webglDepthbuffer[ae],C,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=s.createRenderbuffer(),Ee(w.__webglDepthbuffer,C,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(C,w,G){const ae=n.get(C);w!==void 0&&de(ae.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&xe(C)}function N(C){const w=C.texture,G=n.get(C),ae=n.get(w);C.addEventListener("dispose",L),C.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=w.version,a.memory.textures++);const se=C.isWebGLCubeRenderTarget===!0,ne=C.isWebGLMultipleRenderTargets===!0,Te=p(C)||o;if(se){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(o&&w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let Se=0;Se<w.mipmaps.length;Se++)G.__webglFramebuffer[me][Se]=s.createFramebuffer()}else G.__webglFramebuffer[me]=s.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<w.mipmaps.length;me++)G.__webglFramebuffer[me]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ne)if(i.drawBuffers){const me=C.texture;for(let Se=0,De=me.length;Se<De;Se++){const Ve=n.get(me[Se]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&ee(C)===!1){const me=ne?w:[w];G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Se=0;Se<me.length;Se++){const De=me[Se];G.__webglColorRenderbuffer[Se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Se]);const Ve=r.convert(De.format,De.colorSpace),re=r.convert(De.type),nt=y(De.internalFormat,Ve,re,De.colorSpace,C.isXRRenderTarget===!0),Ze=ce(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,nt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,G.__webglColorRenderbuffer[Se])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(se){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),W(s.TEXTURE_CUBE_MAP,w,Te);for(let me=0;me<6;me++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)de(G.__webglFramebuffer[me][Se],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else de(G.__webglFramebuffer[me],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);x(w,Te)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){const me=C.texture;for(let Se=0,De=me.length;Se<De;Se++){const Ve=me[Se],re=n.get(Ve);t.bindTexture(s.TEXTURE_2D,re.__webglTexture),W(s.TEXTURE_2D,Ve,Te),de(G.__webglFramebuffer,C,Ve,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,0),x(Ve,Te)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?me=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(me,ae.__webglTexture),W(me,w,Te),o&&w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)de(G.__webglFramebuffer[Se],C,w,s.COLOR_ATTACHMENT0,me,Se);else de(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,me,0);x(w,Te)&&_(me),t.unbindTexture()}C.depthBuffer&&xe(C)}function le(C){const w=p(C)||o,G=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ae=0,se=G.length;ae<se;ae++){const ne=G[ae];if(x(ne,w)){const Te=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,me=n.get(ne).__webglTexture;t.bindTexture(Te,me),_(Te),t.unbindTexture()}}}function j(C){if(o&&C.samples>0&&ee(C)===!1){const w=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],G=C.width,ae=C.height;let se=s.COLOR_BUFFER_BIT;const ne=[],Te=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(C),Se=C.isWebGLMultipleRenderTargets===!0;if(Se)for(let De=0;De<w.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let De=0;De<w.length;De++){ne.push(s.COLOR_ATTACHMENT0+De),C.depthBuffer&&ne.push(Te);const Ve=me.__ignoreDepthValues!==void 0?me.__ignoreDepthValues:!1;if(Ve===!1&&(C.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),Se&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[De]),Ve===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Te]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Te])),Se){const re=n.get(w[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,re,0)}s.blitFramebuffer(0,0,G,ae,0,0,G,ae,se,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Se)for(let De=0;De<w.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,me.__webglColorRenderbuffer[De]);const Ve=n.get(w[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,Ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}}function ce(C){return Math.min(i.maxSamples,C.samples)}function ee(C){const w=n.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ce(C){const w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function ve(C,w){const G=C.colorSpace,ae=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===zo||G!==Hn&&G!==fn&&(ot.getTransfer(G)===ct?o===!1?e.has("EXT_sRGB")===!0&&ae===It?(C.format=zo,C.minFilter=pt,C.generateMipmaps=!1):w=ah.sRGBToLinear(w):(ae!==It||se!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=Ae,this.setupRenderTarget=N,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ee}function Tm(s,e,t){const n=t.isWebGL2;function i(r,a=fn){let o;const l=ot.getTransfer(a);if(r===Pn)return s.UNSIGNED_BYTE;if(r===Ju)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Zu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Vp)return s.BYTE;if(r===Wp)return s.SHORT;if(r===Jo)return s.UNSIGNED_SHORT;if(r===$u)return s.INT;if(r===ri)return s.UNSIGNED_INT;if(r===Qt)return s.FLOAT;if(r===er)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===qp)return s.ALPHA;if(r===It)return s.RGBA;if(r===Xp)return s.LUMINANCE;if(r===Yp)return s.LUMINANCE_ALPHA;if(r===Ai)return s.DEPTH_COMPONENT;if(r===ps)return s.DEPTH_STENCIL;if(r===zo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ju)return s.RED;if(r===Ku)return s.RED_INTEGER;if(r===$p)return s.RG;if(r===Qu)return s.RG_INTEGER;if(r===eh)return s.RGBA_INTEGER;if(r===Co||r===Ro||r===Po||r===Lo)if(l===ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Co)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Co)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ro)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hc||r===Vc||r===Wc||r===qc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Hc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Wc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===qc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===th)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Xc||r===Yc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Xc)return l===ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Yc)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===$c||r===Jc||r===Zc||r===jc||r===Kc||r===Qc||r===eu||r===tu||r===nu||r===iu||r===su||r===ru||r===au||r===ou)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===$c)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Jc)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zc)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===jc)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kc)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qc)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===eu)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===tu)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===nu)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===iu)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===su)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ru)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===au)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ou)return l===ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Io||r===lu||r===cu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Io)return l===ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===lu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===cu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jp||r===uu||r===hu||r===du)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Io)return o.COMPRESSED_RED_RGTC1_EXT;if(r===uu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===hu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===du)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ei?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class Em extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ai extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}}const SS={type:"move"};class nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(SS)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class bS extends Vn{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=t.getContextAttributes();let p=null,m=null;const x=[],_=[],y=new K;let A=null;const b=new Bt;b.layers.enable(1),b.viewport=new tt;const E=new Bt;E.layers.enable(2),E.viewport=new tt;const L=[b,E],S=new Em;S.layers.enable(1),S.layers.enable(2);let T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=x[W];return Q===void 0&&(Q=new nc,x[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=x[W];return Q===void 0&&(Q=new nc,x[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=x[W];return Q===void 0&&(Q=new nc,x[W]=Q),Q.getHandSpace()};function F(W){const Q=_.indexOf(W.inputSource);if(Q===-1)return;const ie=x[Q];ie!==void 0&&(ie.update(W.inputSource,W.frame,c||a),ie.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",D);for(let W=0;W<x.length;W++){const Q=_[W];Q!==null&&(_[W]=null,x[W].disconnect(Q))}T=null,P=null,e.setRenderTarget(p),f=null,d=null,h=null,i=null,m=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",B),i.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(y),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const Q={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new gn(f.framebufferWidth,f.framebufferHeight,{format:It,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Q=null,ie=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?ps:Ai,ie=v.stencil?Ei:ri);const de={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(de),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new gn(d.textureWidth,d.textureHeight,{format:It,type:Pn,depthTexture:new uh(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});const Ee=e.properties.get(m);Ee.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function D(W){for(let Q=0;Q<W.removed.length;Q++){const ie=W.removed[Q],pe=_.indexOf(ie);pe>=0&&(_[pe]=null,x[pe].disconnect(ie))}for(let Q=0;Q<W.added.length;Q++){const ie=W.added[Q];let pe=_.indexOf(ie);if(pe===-1){for(let Ee=0;Ee<x.length;Ee++)if(Ee>=_.length){_.push(ie),pe=Ee;break}else if(_[Ee]===null){_[Ee]=ie,pe=Ee;break}if(pe===-1)break}const de=x[pe];de&&de.connect(ie)}}const U=new M,k=new M;function H(W,Q,ie){U.setFromMatrixPosition(Q.matrixWorld),k.setFromMatrixPosition(ie.matrixWorld);const pe=U.distanceTo(k),de=Q.projectionMatrix.elements,Ee=ie.projectionMatrix.elements,Le=de[14]/(de[10]-1),xe=de[14]/(de[10]+1),Ae=(de[9]+1)/de[5],N=(de[9]-1)/de[5],le=(de[8]-1)/de[0],j=(Ee[8]+1)/Ee[0],ce=Le*le,ee=Le*j,Ce=pe/(-le+j),ve=Ce*-le;Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ve),W.translateZ(Ce),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();const C=Le+Ce,w=xe+Ce,G=ce-ve,ae=ee+(pe-ve),se=Ae*xe/w*C,ne=N*xe/w*C;W.projectionMatrix.makePerspective(G,ae,se,ne,C,w),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function q(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;S.near=E.near=b.near=W.near,S.far=E.far=b.far=W.far,(T!==S.near||P!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,P=S.far);const Q=W.parent,ie=S.cameras;q(S,Q);for(let pe=0;pe<ie.length;pe++)q(ie[pe],Q);ie.length===2?H(S,b,E):S.projectionMatrix.copy(b.projectionMatrix),z(W,S,Q)};function z(W,Q,ie){ie===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(ie.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=nr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)};let Z=null;function J(W,Q){if(u=Q.getViewerPose(c||a),g=Q,u!==null){const ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let pe=!1;ie.length!==S.cameras.length&&(S.cameras.length=0,pe=!0);for(let de=0;de<ie.length;de++){const Ee=ie[de];let Le=null;if(f!==null)Le=f.getViewport(Ee);else{const Ae=h.getViewSubImage(d,Ee);Le=Ae.viewport,de===0&&(e.setRenderTargetTextures(m,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(m))}let xe=L[de];xe===void 0&&(xe=new Bt,xe.layers.enable(de),xe.viewport=new tt,L[de]=xe),xe.matrix.fromArray(Ee.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Ee.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Le.x,Le.y,Le.width,Le.height),de===0&&(S.matrix.copy(xe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),pe===!0&&S.cameras.push(xe)}}for(let ie=0;ie<x.length;ie++){const pe=_[ie],de=x[ie];pe!==null&&de!==void 0&&de.update(pe,Q,c||a)}Z&&Z(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const te=new xm;te.setAnimationLoop(J),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}}function wS(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mm(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;const _=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function MS(s,e,t,n){let i={},r={},a=[];const o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function c(x,_){let y=i[x.id];y===void 0&&(g(x),y=u(x),i[x.id]=y,x.addEventListener("dispose",p));const A=_.program;n.updateUBOMapping(x,A);const b=e.render.frame;r[x.id]!==b&&(d(x),r[x.id]=b)}function u(x){const _=h();x.__bindingPointIndex=_;const y=s.createBuffer(),A=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const _=i[x.id],y=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,E=y.length;b<E;b++){const L=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,T=L.length;S<T;S++){const P=L[S];if(f(P,b,S,A)===!0){const F=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let D=0;for(let U=0;U<B.length;U++){const k=B[U],H=v(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,F+D,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,_,y,A){const b=x.value,E=_+"_"+y;if(A[E]===void 0)return typeof b=="number"||typeof b=="boolean"?A[E]=b:A[E]=b.clone(),!0;{const L=A[E];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return A[E]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(x){const _=x.uniforms;let y=0;const A=16;for(let E=0,L=_.length;E<L;E++){const S=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,P=S.length;T<P;T++){const F=S[T],B=Array.isArray(F.value)?F.value:[F.value];for(let D=0,U=B.length;D<U;D++){const k=B[D],H=v(k),q=y%A;q!==0&&A-q<H.boundary&&(y+=A-q),F.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=H.storage}}}const b=y%A;return b>0&&(y+=A-b),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){const _=x.target;_.removeEventListener("dispose",p);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}class Am{constructor(e={}){const{canvas:t=hm(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=ci,this.toneMappingExposure=1;const _=this;let y=!1,A=0,b=0,E=null,L=-1,S=null;const T=new tt,P=new tt;let F=null;const B=new _e(0);let D=0,U=t.width,k=t.height,H=1,q=null,z=null;const Z=new tt(0,0,U,k),J=new tt(0,0,U,k);let te=!1;const W=new or;let Q=!1,ie=!1,pe=null;const de=new Ne,Ee=new K,Le=new M,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ae(){return E===null?H:1}let N=n;function le(R,V){for(let Y=0;Y<R.length;Y++){const $=R[Y],X=t.getContext($,V);if(X!==null)return X}return null}try{const R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){const V=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&V.shift(),N=le(V,R),N===null)throw le(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let j,ce,ee,Ce,ve,C,w,G,ae,se,ne,Te,me,Se,De,Ve,re,nt,Ze,ke,Ie,ye,I,ue;function Re(){j=new By(N),ce=new Iy(N,j,e),j.init(ce),ye=new Tm(N,j,ce),ee=new xS(N,j,ce),Ce=new Gy(N),ve=new oS,C=new yS(N,j,ee,ve,ce,ye,Ce),w=new Ny(_),G=new Fy(_),ae=new Jv(N,ce),I=new Py(N,j,ae,ce),se=new zy(N,ae,Ce,I),ne=new qy(N,se,ae,Ce),Ze=new Wy(N,ce,C),Ve=new Dy(ve),Te=new aS(_,w,G,j,ce,I,Ve),me=new wS(_,ve),Se=new cS,De=new mS(j,ce),nt=new Ry(_,w,G,ee,ne,d,l),re=new _S(_,ne,ce),ue=new MS(N,Ce,ce,ee),ke=new Ly(N,j,Ce,ce),Ie=new ky(N,j,Ce,ce),Ce.programs=Te.programs,_.capabilities=ce,_.extensions=j,_.properties=ve,_.renderLists=Se,_.shadowMap=re,_.state=ee,_.info=Ce}Re();const we=new bS(_,N);this.xr=we,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=j.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=j.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(U,k,!1))},this.getSize=function(R){return R.set(U,k)},this.setSize=function(R,V,Y=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,k=V,t.width=Math.floor(R*H),t.height=Math.floor(V*H),Y===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(U*H,k*H).floor()},this.setDrawingBufferSize=function(R,V,Y){U=R,k=V,H=Y,t.width=Math.floor(R*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,V,Y,$){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,V,Y,$),ee.viewport(T.copy(Z).multiplyScalar(H).floor())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,V,Y,$){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,V,Y,$),ee.scissor(P.copy(J).multiplyScalar(H).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){ee.setScissorTest(te=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){z=R},this.getClearColor=function(R){return R.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(R=!0,V=!0,Y=!0){let $=0;if(R){let X=!1;if(E!==null){const be=E.texture.format;X=be===eh||be===Qu||be===Ku}if(X){const be=E.texture.type,Pe=be===Pn||be===ri||be===Jo||be===Ei||be===Ju||be===Zu,Fe=nt.getClearColor(),Ge=nt.getClearAlpha(),je=Fe.r,We=Fe.g,qe=Fe.b;Pe?(f[0]=je,f[1]=We,f[2]=qe,f[3]=Ge,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=je,g[1]=We,g[2]=qe,g[3]=Ge,N.clearBufferiv(N.COLOR,0,g))}else $|=N.COLOR_BUFFER_BIT}V&&($|=N.DEPTH_BUFFER_BIT),Y&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Se.dispose(),De.dispose(),ve.dispose(),w.dispose(),G.dispose(),ne.dispose(),I.dispose(),ue.dispose(),Te.dispose(),we.dispose(),we.removeEventListener("sessionstart",St),we.removeEventListener("sessionend",rt),pe&&(pe.dispose(),pe=null),Et.stop()};function oe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const R=Ce.autoReset,V=re.enabled,Y=re.autoUpdate,$=re.needsUpdate,X=re.type;Re(),Ce.autoReset=R,re.enabled=V,re.autoUpdate=Y,re.needsUpdate=$,re.type=X}function he(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ge(R){const V=R.target;V.removeEventListener("dispose",ge),Ue(V)}function Ue(R){Oe(R),ve.remove(R)}function Oe(R){const V=ve.get(R).programs;V!==void 0&&(V.forEach(function(Y){Te.releaseProgram(Y)}),R.isShaderMaterial&&Te.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Y,$,X,be){V===null&&(V=xe);const Pe=X.isMesh&&X.matrixWorld.determinant()<0,Fe=bg(R,V,Y,$,X);ee.setMaterial($,Pe);let Ge=Y.index,je=1;if($.wireframe===!0){if(Ge=se.getWireframeAttribute(Y),Ge===void 0)return;je=2}const We=Y.drawRange,qe=Y.attributes.position;let bt=We.start*je,cn=(We.start+We.count)*je;be!==null&&(bt=Math.max(bt,be.start*je),cn=Math.min(cn,(be.start+be.count)*je)),Ge!==null?(bt=Math.max(bt,0),cn=Math.min(cn,Ge.count)):qe!=null&&(bt=Math.max(bt,0),cn=Math.min(cn,qe.count));const Ot=cn-bt;if(Ot<0||Ot===1/0)return;I.setup(X,$,Fe,Y,Ge);let Xn,ft=ke;if(Ge!==null&&(Xn=ae.get(Ge),ft=Ie,ft.setIndex(Xn)),X.isMesh)$.wireframe===!0?(ee.setLineWidth($.wireframeLinewidth*Ae()),ft.setMode(N.LINES)):ft.setMode(N.TRIANGLES);else if(X.isLine){let Ke=$.linewidth;Ke===void 0&&(Ke=1),ee.setLineWidth(Ke*Ae()),X.isLineSegments?ft.setMode(N.LINES):X.isLineLoop?ft.setMode(N.LINE_LOOP):ft.setMode(N.LINE_STRIP)}else X.isPoints?ft.setMode(N.POINTS):X.isSprite&&ft.setMode(N.TRIANGLES);if(X.isBatchedMesh)ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)ft.renderInstances(bt,Ot,X.count);else if(Y.isInstancedBufferGeometry){const Ke=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pl=Math.min(Y.instanceCount,Ke);ft.renderInstances(bt,Ot,Pl)}else ft.render(bt,Ot)};function Qe(R,V,Y){R.transparent===!0&&R.side===Cn&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,wa(R,V,Y),R.side=yn,R.needsUpdate=!0,wa(R,V,Y),R.side=Cn):wa(R,V,Y)}this.compile=function(R,V,Y=null){Y===null&&(Y=R),p=De.get(Y),p.init(),x.push(p),Y.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights(_._useLegacyLights);const $=new Set;return R.traverse(function(X){const be=X.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){const Fe=be[Pe];Qe(Fe,Y,X),$.add(Fe)}else Qe(be,Y,X),$.add(be)}),x.pop(),p=null,$},this.compileAsync=function(R,V,Y=null){const $=this.compile(R,V,Y);return new Promise(X=>{function be(){if($.forEach(function(Pe){ve.get(Pe).currentProgram.isReady()&&$.delete(Pe)}),$.size===0){X(R);return}setTimeout(be,10)}j.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let et=null;function gt(R){et&&et(R)}function St(){Et.stop()}function rt(){Et.start()}const Et=new xm;Et.setAnimationLoop(gt),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(R){et=R,we.setAnimationLoop(R),R===null?Et.stop():Et.start()},we.addEventListener("sessionstart",St),we.addEventListener("sessionend",rt),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(V),V=we.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,E),p=De.get(R,x.length),p.init(),x.push(p),de.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(de),ie=this.localClippingEnabled,Q=Ve.init(this.clippingPlanes,ie),v=Se.get(R,m.length),v.init(),m.push(v),Dn(R,V,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(q,z),this.info.render.frame++,Q===!0&&Ve.beginShadows();const Y=p.state.shadowsArray;if(re.render(Y,R,V),Q===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(v,R),p.setupLights(_._useLegacyLights),V.isArrayCamera){const $=V.cameras;for(let X=0,be=$.length;X<be;X++){const Pe=$[X];Wh(v,R,Pe,Pe.viewport)}}else Wh(v,R,V);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,V),I.resetDefaultState(),L=-1,S=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Dn(R,V,Y,$){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){$&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);const Pe=ne.update(R),Fe=R.material;Fe.visible&&v.push(R,Pe,Fe,Y,Le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){const Pe=ne.update(R),Fe=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Le.copy(Pe.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Fe)){const Ge=Pe.groups;for(let je=0,We=Ge.length;je<We;je++){const qe=Ge[je],bt=Fe[qe.materialIndex];bt&&bt.visible&&v.push(R,Pe,bt,Y,Le.z,qe)}}else Fe.visible&&v.push(R,Pe,Fe,Y,Le.z,null)}}const be=R.children;for(let Pe=0,Fe=be.length;Pe<Fe;Pe++)Dn(be[Pe],V,Y,$)}function Wh(R,V,Y,$){const X=R.opaque,be=R.transmissive,Pe=R.transparent;p.setupLightsView(Y),Q===!0&&Ve.setGlobalState(_.clippingPlanes,Y),be.length>0&&Sg(X,be,V,Y),$&&ee.viewport(T.copy($)),X.length>0&&ba(X,V,Y),be.length>0&&ba(be,V,Y),Pe.length>0&&ba(Pe,V,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Sg(R,V,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;const be=ce.isWebGL2;pe===null&&(pe=new gn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")?er:Pn,minFilter:di,samples:be?4:0})),_.getDrawingBufferSize(Ee),be?pe.setSize(Ee.x,Ee.y):pe.setSize(ko(Ee.x),ko(Ee.y));const Pe=_.getRenderTarget();_.setRenderTarget(pe),_.getClearColor(B),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear();const Fe=_.toneMapping;_.toneMapping=ci,ba(R,Y,$),C.updateMultisampleRenderTarget(pe),C.updateRenderTargetMipmap(pe);let Ge=!1;for(let je=0,We=V.length;je<We;je++){const qe=V[je],bt=qe.object,cn=qe.geometry,Ot=qe.material,Xn=qe.group;if(Ot.side===Cn&&bt.layers.test($.layers)){const ft=Ot.side;Ot.side=en,Ot.needsUpdate=!0,qh(bt,Y,$,cn,Ot,Xn),Ot.side=ft,Ot.needsUpdate=!0,Ge=!0}}Ge===!0&&(C.updateMultisampleRenderTarget(pe),C.updateRenderTargetMipmap(pe)),_.setRenderTarget(Pe),_.setClearColor(B,D),_.toneMapping=Fe}function ba(R,V,Y){const $=V.isScene===!0?V.overrideMaterial:null;for(let X=0,be=R.length;X<be;X++){const Pe=R[X],Fe=Pe.object,Ge=Pe.geometry,je=$===null?Pe.material:$,We=Pe.group;Fe.layers.test(Y.layers)&&qh(Fe,V,Y,Ge,je,We)}}function qh(R,V,Y,$,X,be){R.onBeforeRender(_,V,Y,$,X,be),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(_,V,Y,$,R,be),X.transparent===!0&&X.side===Cn&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,_.renderBufferDirect(Y,V,$,X,R,be),X.side=yn,X.needsUpdate=!0,_.renderBufferDirect(Y,V,$,X,R,be),X.side=Cn):_.renderBufferDirect(Y,V,$,X,R,be),R.onAfterRender(_,V,Y,$,X,be)}function wa(R,V,Y){V.isScene!==!0&&(V=xe);const $=ve.get(R),X=p.state.lights,be=p.state.shadowsArray,Pe=X.state.version,Fe=Te.getParameters(R,X.state,be,V,Y),Ge=Te.getProgramCacheKey(Fe);let je=$.programs;$.environment=R.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(R.isMeshStandardMaterial?G:w).get(R.envMap||$.environment),je===void 0&&(R.addEventListener("dispose",ge),je=new Map,$.programs=je);let We=je.get(Ge);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===Pe)return Yh(R,Fe),We}else Fe.uniforms=Te.getUniforms(R),R.onBuild(Y,Fe,_),R.onBeforeCompile(Fe,_),We=Te.acquireProgram(Fe,Ge),je.set(Ge,We),$.uniforms=Fe.uniforms;const qe=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=Ve.uniform),Yh(R,Fe),$.needsLights=Mg(R),$.lightsStateVersion=Pe,$.needsLights&&(qe.ambientLightColor.value=X.state.ambient,qe.lightProbe.value=X.state.probe,qe.directionalLights.value=X.state.directional,qe.directionalLightShadows.value=X.state.directionalShadow,qe.spotLights.value=X.state.spot,qe.spotLightShadows.value=X.state.spotShadow,qe.rectAreaLights.value=X.state.rectArea,qe.ltc_1.value=X.state.rectAreaLTC1,qe.ltc_2.value=X.state.rectAreaLTC2,qe.pointLights.value=X.state.point,qe.pointLightShadows.value=X.state.pointShadow,qe.hemisphereLights.value=X.state.hemi,qe.directionalShadowMap.value=X.state.directionalShadowMap,qe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qe.spotShadowMap.value=X.state.spotShadowMap,qe.spotLightMatrix.value=X.state.spotLightMatrix,qe.spotLightMap.value=X.state.spotLightMap,qe.pointShadowMap.value=X.state.pointShadowMap,qe.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function Xh(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=No.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Yh(R,V){const Y=ve.get(R);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function bg(R,V,Y,$,X){V.isScene!==!0&&(V=xe),C.resetTextureUnits();const be=V.fog,Pe=$.isMeshStandardMaterial?V.environment:null,Fe=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Hn,Ge=($.isMeshStandardMaterial?G:w).get($.envMap||Pe),je=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,We=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),qe=!!Y.morphAttributes.position,bt=!!Y.morphAttributes.normal,cn=!!Y.morphAttributes.color;let Ot=ci;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ot=_.toneMapping);const Xn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ft=Xn!==void 0?Xn.length:0,Ke=ve.get($),Pl=p.state.lights;if(Q===!0&&(ie===!0||R!==S)){const _n=R===S&&$.id===L;Ve.setState($,R,_n)}let vt=!1;$.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Pl.state.version||Ke.outputColorSpace!==Fe||X.isBatchedMesh&&Ke.batching===!1||!X.isBatchedMesh&&Ke.batching===!0||X.isInstancedMesh&&Ke.instancing===!1||!X.isInstancedMesh&&Ke.instancing===!0||X.isSkinnedMesh&&Ke.skinning===!1||!X.isSkinnedMesh&&Ke.skinning===!0||X.isInstancedMesh&&Ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ke.instancingColor===!1&&X.instanceColor!==null||Ke.envMap!==Ge||$.fog===!0&&Ke.fog!==be||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Ve.numPlanes||Ke.numIntersection!==Ve.numIntersection)||Ke.vertexAlphas!==je||Ke.vertexTangents!==We||Ke.morphTargets!==qe||Ke.morphNormals!==bt||Ke.morphColors!==cn||Ke.toneMapping!==Ot||ce.isWebGL2===!0&&Ke.morphTargetsCount!==ft)&&(vt=!0):(vt=!0,Ke.__version=$.version);let Bi=Ke.currentProgram;vt===!0&&(Bi=wa($,V,X));let $h=!1,fr=!1,Ll=!1;const Ht=Bi.getUniforms(),zi=Ke.uniforms;if(ee.useProgram(Bi.program)&&($h=!0,fr=!0,Ll=!0),$.id!==L&&(L=$.id,fr=!0),$h||S!==R){Ht.setValue(N,"projectionMatrix",R.projectionMatrix),Ht.setValue(N,"viewMatrix",R.matrixWorldInverse);const _n=Ht.map.cameraPosition;_n!==void 0&&_n.setValue(N,Le.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&Ht.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ht.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,fr=!0,Ll=!0)}if(X.isSkinnedMesh){Ht.setOptional(N,X,"bindMatrix"),Ht.setOptional(N,X,"bindMatrixInverse");const _n=X.skeleton;_n&&(ce.floatVertexTextures?(_n.boneTexture===null&&_n.computeBoneTexture(),Ht.setValue(N,"boneTexture",_n.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(Ht.setOptional(N,X,"batchingTexture"),Ht.setValue(N,"batchingTexture",X._matricesTexture,C));const Il=Y.morphAttributes;if((Il.position!==void 0||Il.normal!==void 0||Il.color!==void 0&&ce.isWebGL2===!0)&&Ze.update(X,Y,Bi),(fr||Ke.receiveShadow!==X.receiveShadow)&&(Ke.receiveShadow=X.receiveShadow,Ht.setValue(N,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(zi.envMap.value=Ge,zi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),fr&&(Ht.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&wg(zi,Ll),be&&$.fog===!0&&me.refreshFogUniforms(zi,be),me.refreshMaterialUniforms(zi,$,H,k,pe),No.upload(N,Xh(Ke),zi,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(No.upload(N,Xh(Ke),zi,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ht.setValue(N,"center",X.center),Ht.setValue(N,"modelViewMatrix",X.modelViewMatrix),Ht.setValue(N,"normalMatrix",X.normalMatrix),Ht.setValue(N,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const _n=$.uniformsGroups;for(let Dl=0,Tg=_n.length;Dl<Tg;Dl++)if(ce.isWebGL2){const Jh=_n[Dl];ue.update(Jh,Bi),ue.bind(Jh,Bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bi}function wg(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Mg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,V,Y){ve.get(R.texture).__webglTexture=V,ve.get(R.depthTexture).__webglTexture=Y;const $=ve.get(R);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,V){const Y=ve.get(R);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,Y=0){E=R,A=V,b=Y;let $=!0,X=null,be=!1,Pe=!1;if(R){const Ge=ve.get(R);Ge.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(N.FRAMEBUFFER,null),$=!1):Ge.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ge.__hasExternalTextures&&C.rebindTextures(R,ve.get(R.texture).__webglTexture,ve.get(R.depthTexture).__webglTexture);const je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Pe=!0);const We=ve.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[V])?X=We[V][Y]:X=We[V],be=!0):ce.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?X=ve.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[Y]:X=We,T.copy(R.viewport),P.copy(R.scissor),F=R.scissorTest}else T.copy(Z).multiplyScalar(H).floor(),P.copy(J).multiplyScalar(H).floor(),F=te;if(ee.bindFramebuffer(N.FRAMEBUFFER,X)&&ce.drawBuffers&&$&&ee.drawBuffers(R,X),ee.viewport(T),ee.scissor(P),ee.setScissorTest(F),be){const Ge=ve.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ge.__webglTexture,Y)}else if(Pe){const Ge=ve.get(R.texture),je=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.__webglTexture,Y||0,je)}L=-1},this.readRenderTargetPixels=function(R,V,Y,$,X,be,Pe){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){ee.bindFramebuffer(N.FRAMEBUFFER,Fe);try{const Ge=R.texture,je=Ge.format,We=Ge.type;if(je!==It&&ye.convert(je)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const qe=We===er&&(j.has("EXT_color_buffer_half_float")||ce.isWebGL2&&j.has("EXT_color_buffer_float"));if(We!==Pn&&ye.convert(We)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(We===Qt&&(ce.isWebGL2||j.has("OES_texture_float")||j.has("WEBGL_color_buffer_float")))&&!qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-$&&Y>=0&&Y<=R.height-X&&N.readPixels(V,Y,$,X,ye.convert(je),ye.convert(We),be)}finally{const Ge=E!==null?ve.get(E).__webglFramebuffer:null;ee.bindFramebuffer(N.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(R,V,Y=0){const $=Math.pow(2,-Y),X=Math.floor(V.image.width*$),be=Math.floor(V.image.height*$);C.setTexture2D(V,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,R.x,R.y,X,be),ee.unbindTexture()},this.copyTextureToTexture=function(R,V,Y,$=0){const X=V.image.width,be=V.image.height,Pe=ye.convert(Y.format),Fe=ye.convert(Y.type);C.setTexture2D(Y,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment),V.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,$,R.x,R.y,X,be,Pe,Fe,V.image.data):V.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,$,R.x,R.y,V.mipmaps[0].width,V.mipmaps[0].height,Pe,V.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,$,R.x,R.y,Pe,Fe,V.image),$===0&&Y.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(R,V,Y,$,X=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const be=R.max.x-R.min.x+1,Pe=R.max.y-R.min.y+1,Fe=R.max.z-R.min.z+1,Ge=ye.convert($.format),je=ye.convert($.type);let We;if($.isData3DTexture)C.setTexture3D($,0),We=N.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)C.setTexture2DArray($,0),We=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);const qe=N.getParameter(N.UNPACK_ROW_LENGTH),bt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),cn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ot=N.getParameter(N.UNPACK_SKIP_ROWS),Xn=N.getParameter(N.UNPACK_SKIP_IMAGES),ft=Y.isCompressedTexture?Y.mipmaps[X]:Y.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,R.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,R.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,R.min.z),Y.isDataTexture||Y.isData3DTexture?N.texSubImage3D(We,X,V.x,V.y,V.z,be,Pe,Fe,Ge,je,ft.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(We,X,V.x,V.y,V.z,be,Pe,Fe,Ge,ft.data)):N.texSubImage3D(We,X,V.x,V.y,V.z,be,Pe,Fe,Ge,je,ft),N.pixelStorei(N.UNPACK_ROW_LENGTH,qe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,cn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ot),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xn),X===0&&$.generateMipmaps&&N.generateMipmap(We),ee.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),ee.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,ee.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===jo?"display-p3":"srgb",t.unpackColorSpace=ot.workingColorSpace===ha?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?Ci:ih}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ci?xt:Hn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Cm extends Am{}Cm.prototype.isWebGL1Renderer=!0;class nl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class il{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new il(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ga extends st{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class sl{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qr,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new M;class ms{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}setX(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ye(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ye(t,this.array),n=Ye(n,this.array),i=Ye(i,this.array),r=Ye(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ms(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fh extends $t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const _r=new M,ks=new M,Gs=new M,Hs=new K,xr=new K,Rm=new Ne,Xa=new M,yr=new M,Ya=new M,Nd=new K,ic=new K,Od=new K;class Pm extends st{constructor(e=new fh){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new Je;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sl(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new ms(n,3,0,!1)),zs.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=zs,this.material=e,this.center=new K(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Gs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;$a(Xa.set(-.5,-.5,0),Gs,a,ks,i,r),$a(yr.set(.5,-.5,0),Gs,a,ks,i,r),$a(Ya.set(.5,.5,0),Gs,a,ks,i,r),Nd.set(0,0),ic.set(1,0),Od.set(1,1);let o=e.ray.intersectTriangle(Xa,yr,Ya,!1,_r);if(o===null&&($a(yr.set(-.5,.5,0),Gs,a,ks,i,r),ic.set(0,1),o=e.ray.intersectTriangle(Xa,Ya,yr,!1,_r),o===null))return;const l=e.ray.origin.distanceTo(_r);l<e.near||l>e.far||t.push({distance:l,point:_r.clone(),uv:an.getInterpolation(_r,Xa,yr,Ya,Nd,ic,Od,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function $a(s,e,t,n,i,r){Hs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(xr.x=r*Hs.x-i*Hs.y,xr.y=i*Hs.x+r*Hs.y):xr.copy(Hs),s.copy(e),s.x+=xr.x,s.y+=xr.y,s.applyMatrix4(Rm)}const Ja=new M,Ud=new M;class Lm extends st{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ja.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(Ja);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Ja.setFromMatrixPosition(e.matrixWorld),Ud.setFromMatrixPosition(this.matrixWorld);const n=Ja.distanceTo(Ud)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}}const Fd=new M,Bd=new tt,zd=new tt,TS=new M,kd=new Ne,Za=new M,sc=new zt,Gd=new Ne,rc=new Ni;class Im extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zt),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(i),e.ray.intersectsSphere(sc)!==!1&&(Gd.copy(i).invert(),rc.copy(e.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Bd.fromBufferAttribute(i.attributes.skinIndex,e),zd.fromBufferAttribute(i.attributes.skinWeight,e),Fd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=zd.getComponent(r);if(a!==0){const o=Bd.getComponent(r);kd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(TS.copy(Fd).applyMatrix4(kd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class ph extends st{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zn extends Tt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=ut,u=ut,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hd=new Ne,ES=new Ne;class rl{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:ES;Hd.multiplyMatrices(o,t[r]),Hd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new rl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zn(t,e,e,It,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ph),this.bones.push(a),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class gs extends lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vs=new Ne,Vd=new Ne,ja=[],Wd=new tn,AS=new Ne,Sr=new dt,br=new zt;class Dm extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,AS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Wd.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Wd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),br.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vs),Vd.multiplyMatrices(n,Vs),Sr.matrixWorld=Vd,Sr.raycast(e,ja);for(let a=0,o=ja.length;a<o;a++){const l=ja[a];l.instanceId=r,l.object=this,t.push(l)}ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}function CS(s,e){return s.z-e.z}function RS(s,e){return e.z-s.z}class PS{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){const n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});const r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}}const Ws="batchId",xi=new Ne,qd=new Ne,LS=new Ne,Xd=new Ne,ac=new or,Ka=new tn,Wi=new zt,wr=new M,oc=new PS,qt=new dt,Qa=[];function IS(s,e,t=0){const n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}class Nm extends dt{get maxGeometryCount(){return this._maxGeometryCount}constructor(e,t,n=t*2,i){super(new Je,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxGeometryCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new zn(t,e,e,It,Qt);this._matricesTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(const o in e.attributes){const l=e.getAttribute(o),{array:c,itemSize:u,normalized:h}=l,d=new c.constructor(n*u),f=new l.constructor(d,u,h);f.setUsage(l.usage),t.setAttribute(o,f)}if(e.getIndex()!==null){const o=n>65536?new Uint32Array(r):new Uint16Array(r);t.setIndex(new lt(o,1))}const a=i>65536?new Uint32Array(n):new Uint16Array(n);t.setAttribute(Ws,new lt(a,1)),this._geometryInitialized=!0}}_validateGeometry(e){if(e.getAttribute(Ws))throw new Error(`BatchedMesh: Geometry cannot use attribute "${Ws}"`);const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(n===Ws)continue;if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);const e=this._geometryCount,t=this.boundingBox,n=this._active;t.makeEmpty();for(let i=0;i<e;i++)n[i]!==!1&&(this.getMatrixAt(i,xi),this.getBoundingBoxAt(i,Ka).applyMatrix4(xi),t.union(Ka))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zt);const e=this._geometryCount,t=this.boundingSphere,n=this._active;t.makeEmpty();for(let i=0;i<e;i++)n[i]!==!1&&(this.getMatrixAt(i,xi),this.getBoundingSphereAt(i,Wi).applyMatrix4(xi),t.union(Wi))}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let r=null;const a=this._reservedRanges,o=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(r=a[a.length-1]),t===-1?i.vertexCount=e.getAttribute("position").count:i.vertexCount=t,r===null?i.vertexStart=0:i.vertexStart=r.vertexStart+r.vertexCount;const c=e.getIndex(),u=c!==null;if(u&&(n===-1?i.indexCount=c.count:i.indexCount=n,r===null?i.indexStart=0:i.indexStart=r.indexStart+r.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const h=this._visibility,d=this._active,f=this._matricesTexture,g=this._matricesTexture.image.data;h.push(!0),d.push(!0);const v=this._geometryCount;this._geometryCount++,LS.toArray(g,v*16),f.needsUpdate=!0,a.push(i),o.push({start:u?i.indexStart:i.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new tn,sphereInitialized:!1,sphere:new zt});const p=this.geometry.getAttribute(Ws);for(let m=0;m<i.vertexCount;m++)p.setX(i.vertexStart+m,v);return p.needsUpdate=!0,this.setGeometryAt(v,e),v}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._reservedRanges[e];if(i&&a.count>o.indexCount||t.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const l=o.vertexStart,c=o.vertexCount;for(const f in n.attributes){if(f===Ws)continue;const g=t.getAttribute(f),v=n.getAttribute(f);IS(g,v,l);const p=g.itemSize;for(let m=g.count,x=c;m<x;m++){const _=l+m;for(let y=0;y<p;y++)v.setComponent(_,y,0)}v.needsUpdate=!0}if(i){const f=o.indexStart;for(let g=0;g<a.count;g++)r.setX(f+g,l+a.getX(g));for(let g=a.count,v=o.indexCount;g<v;g++)r.setX(f+g,l);r.needsUpdate=!0}const u=this._bounds[e];t.boundingBox!==null?(u.box.copy(t.boundingBox),u.boxInitialized=!0):u.boxInitialized=!1,t.boundingSphere!==null?(u.sphere.copy(t.boundingSphere),u.sphereInitialized=!0):u.sphereInitialized=!1;const h=this._drawRanges[e],d=t.getAttribute("position");return h.count=i?a.count:d.count,this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._active;return e>=t.length||t[e]===!1?this:(t[e]=!1,this._visibilityChanged=!0,this)}getBoundingBoxAt(e,t){if(this._active[e]===!1)return this;const i=this._bounds[e],r=i.box,a=this.geometry;if(i.boxInitialized===!1){r.makeEmpty();const o=a.index,l=a.attributes.position,c=this._drawRanges[e];for(let u=c.start,h=c.start+c.count;u<h;u++){let d=u;o&&(d=o.getX(d)),r.expandByPoint(wr.fromBufferAttribute(l,d))}i.boxInitialized=!0}return t.copy(r),t}getBoundingSphereAt(e,t){if(this._active[e]===!1)return this;const i=this._bounds[e],r=i.sphere,a=this.geometry;if(i.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(e,Ka),Ka.getCenter(r.center);const o=a.index,l=a.attributes.position,c=this._drawRanges[e];let u=0;for(let h=c.start,d=c.start+c.count;h<d;h++){let f=h;o&&(f=o.getX(f)),wr.fromBufferAttribute(l,f),u=Math.max(u,r.center.distanceToSquared(wr))}r.radius=Math.sqrt(u),i.sphereInitialized=!0}return t.copy(r),t}setMatrixAt(e,t){const n=this._active,i=this._matricesTexture,r=this._matricesTexture.image.data,a=this._geometryCount;return e>=a||n[e]===!1?this:(t.toArray(r,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){const n=this._active,i=this._matricesTexture.image.data,r=this._geometryCount;return e>=r||n[e]===!1?null:t.fromArray(i,e*16)}setVisibleAt(e,t){const n=this._visibility,i=this._active,r=this._geometryCount;return e>=r||i[e]===!1||n[e]===t?this:(n[e]=t,this._visibilityChanged=!0,this)}getVisibleAt(e){const t=this._visibility,n=this._active,i=this._geometryCount;return e>=i||n[e]===!1?!1:t[e]}raycast(e,t){const n=this._visibility,i=this._active,r=this._drawRanges,a=this._geometryCount,o=this.matrixWorld,l=this.geometry;qt.material=this.material,qt.geometry.index=l.index,qt.geometry.attributes=l.attributes,qt.geometry.boundingBox===null&&(qt.geometry.boundingBox=new tn),qt.geometry.boundingSphere===null&&(qt.geometry.boundingSphere=new zt);for(let c=0;c<a;c++){if(!n[c]||!i[c])continue;const u=r[c];qt.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(c,qt.matrixWorld).premultiply(o),this.getBoundingBoxAt(c,qt.geometry.boundingBox),this.getBoundingSphereAt(c,qt.geometry.boundingSphere),qt.raycast(e,Qa);for(let h=0,d=Qa.length;h<d;h++){const f=Qa[h];f.object=this,f.batchId=c,t.push(f)}Qa.length=0}qt.material=null,qt.geometry.index=null,qt.geometry.attributes={},qt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map(t=>({...t})),this._reservedRanges=e._reservedRanges.map(t=>({...t})),this._visibility=e._visibility.slice(),this._active=e._active.slice(),this._bounds=e._bounds.map(t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()})),this._maxGeometryCount=e._maxGeometryCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._visibility,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._drawRanges,d=this.perObjectFrustumCulled;d&&(Xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),ac.setFromProjectionMatrix(Xd,e.isWebGPURenderer?tr:Rn));let f=0;if(this.sortObjects){qd.copy(this.matrixWorld).invert(),wr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(qd);for(let p=0,m=l.length;p<m;p++)if(l[p]){this.getMatrixAt(p,xi),this.getBoundingSphereAt(p,Wi).applyMatrix4(xi);let x=!1;if(d&&(x=!ac.intersectsSphere(Wi)),!x){const _=wr.distanceTo(Wi.center);oc.push(h[p],_)}}const g=oc.list,v=this.customSort;v===null?g.sort(r.transparent?RS:CS):v.call(this,g,n);for(let p=0,m=g.length;p<m;p++){const x=g[p];c[f]=x.start*o,u[f]=x.count,f++}oc.reset()}else for(let g=0,v=l.length;g<v;g++)if(l[g]){let p=!1;if(d&&(this.getMatrixAt(g,xi),this.getBoundingSphereAt(g,Wi).applyMatrix4(xi),p=!ac.intersectsSphere(Wi)),!p){const m=h[g];c[f]=m.start*o,u[f]=m.count,f++}}this._multiDrawCount=f,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,a){this.onBeforeRender(e,null,i,r,a)}}class sn extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yd=new M,$d=new M,Jd=new Ne,lc=new Ni,eo=new zt;class Li extends st{constructor(e=new Je,t=new sn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yd.fromBufferAttribute(t,i-1),$d.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yd.distanceTo($d);e.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;Jd.copy(i).invert(),lc.copy(e.ray).applyMatrix4(Jd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new M,u=new M,h=new M,d=new M,f=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){const m=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let _=m,y=x-1;_<y;_+=f){const A=g.getX(_),b=g.getX(_+1);if(c.fromBufferAttribute(p,A),u.fromBufferAttribute(p,b),lc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const L=e.ray.origin.distanceTo(d);L<e.near||L>e.far||t.push({distance:L,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let _=m,y=x-1;_<y;_+=f){if(c.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),lc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const b=e.ray.origin.distanceTo(d);b<e.near||b>e.far||t.push({distance:b,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Zd=new M,jd=new M;class Wn extends Li{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zd.fromBufferAttribute(t,i),jd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zd.distanceTo(jd);e.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Om extends Li{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class mh extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kd=new Ne,_u=new Ni,to=new zt,no=new M;class Um extends st{constructor(e=new Je,t=new mh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(i),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Kd.copy(i).invert(),_u.copy(e.ray).applyMatrix4(Kd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);no.fromBufferAttribute(h,p),Qd(no,p,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f;g<v;g++)no.fromBufferAttribute(h,g),Qd(no,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Qd(s,e,t,n,i,r,a){const o=_u.distanceSqToPoint(s);if(o<t){const l=new M;_u.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}class DS extends Tt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:pt,this.magFilter=r!==void 0?r:pt,this.generateMipmaps=!1;const u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class NS extends Tt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=ut,this.minFilter=ut,this.generateMipmaps=!1,this.needsUpdate=!0}}class al extends Tt{constructor(e,t,n,i,r,a,o,l,c,u,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class OS extends al{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=kt}}class US extends al{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class FS extends Tt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new K:new M);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new M,i=[],r=[],a=[],o=new M,l=new Ne;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new M)}r[0]=new M,a[0]=new M;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(yt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(yt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ol extends Ln{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){const n=t||new K,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Fm extends ol{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function gh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const io=new M,cc=new gh,uc=new gh,hc=new gh;class Bm extends Ln{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new M){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(io.subVectors(i[0],i[1]).add(i[0]),c=io);const h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(io.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=io),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),cc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,p),uc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,p),hc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),uc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),hc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(cc.calc(l),uc.calc(l),hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new M().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ef(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function BS(s,e){const t=1-s;return t*t*e}function zS(s,e){return 2*(1-s)*s*e}function kS(s,e){return s*s*e}function Nr(s,e,t,n){return BS(s,e)+zS(s,t)+kS(s,n)}function GS(s,e){const t=1-s;return t*t*t*e}function HS(s,e){const t=1-s;return 3*t*t*s*e}function VS(s,e){return 3*(1-s)*s*s*e}function WS(s,e){return s*s*s*e}function Or(s,e,t,n,i){return GS(s,e)+HS(s,t)+VS(s,n)+WS(s,i)}class vh extends Ln{constructor(e=new K,t=new K,n=new K,i=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new K){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,i.x,r.x,a.x,o.x),Or(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zm extends Ln{constructor(e=new M,t=new M,n=new M,i=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new M){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,i.x,r.x,a.x,o.x),Or(e,i.y,r.y,a.y,o.y),Or(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _h extends Ln{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class km extends Ln{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xh extends Ln{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,i.x,r.x,a.x),Nr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yh extends Ln{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,i.x,r.x,a.x),Nr(e,i.y,r.y,a.y),Nr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sh extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(ef(o,l.x,c.x,u.x,h.x),ef(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new K().fromArray(i))}return this}}var Go=Object.freeze({__proto__:null,ArcCurve:Fm,CatmullRomCurve3:Bm,CubicBezierCurve:vh,CubicBezierCurve3:zm,EllipseCurve:ol,LineCurve:_h,LineCurve3:km,QuadraticBezierCurve:xh,QuadraticBezierCurve3:yh,SplineCurve:Sh});class Gm extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Go[i.type]().fromJSON(i))}return this}}class ta extends Gm{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new _h(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new xh(this.currentPoint.clone(),new K(e,t),new K(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new vh(this.currentPoint.clone(),new K(e,t),new K(n,i),new K(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Sh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new ol(e,t,n,i,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class va extends Je{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=yt(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new M,d=new K,f=new M,g=new M,v=new M;let p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){const _=n+x*u*i,y=Math.sin(_),A=Math.cos(_);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*y,h.y=e[b].y,h.z=e[b].x*A,a.push(h.x,h.y,h.z),d.x=x/t,d.y=b/(e.length-1),o.push(d.x,d.y);const E=l[3*b+0]*y,L=l[3*b+1],S=l[3*b+0]*A;c.push(E,L,S)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){const y=_+x*e.length,A=y,b=y+e.length,E=y+e.length+1,L=y+1;r.push(A,b,L),r.push(E,L,b)}this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.points,e.segments,e.phiStart,e.phiLength)}}class ll extends va{constructor(e=1,t=1,n=4,i=8){const r=new ta;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new ll(e.radius,e.length,e.capSegments,e.radialSegments)}}class cl extends Je{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new M,u=new K;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class cr extends Je{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function x(){const y=new M,A=new M;let b=0;const E=(t-e)/n;for(let L=0;L<=r;L++){const S=[],T=L/r,P=T*(t-e)+e;for(let F=0;F<=i;F++){const B=F/i,D=B*l+o,U=Math.sin(D),k=Math.cos(D);A.x=P*U,A.y=-T*n+p,A.z=P*k,h.push(A.x,A.y,A.z),y.set(U,E,k).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-T),S.push(g++)}v.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){const T=v[S][L],P=v[S+1][L],F=v[S+1][L+1],B=v[S][L+1];u.push(T,P,B),u.push(P,F,B),b+=6}c.addGroup(m,b,0),m+=b}function _(y){const A=g,b=new K,E=new M;let L=0;const S=y===!0?e:t,T=y===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,p*T,0),d.push(0,T,0),f.push(.5,.5),g++;const P=g;for(let F=0;F<=i;F++){const D=F/i*l+o,U=Math.cos(D),k=Math.sin(D);E.x=S*k,E.y=p*T,E.z=S*U,h.push(E.x,E.y,E.z),d.push(0,T,0),b.x=U*.5+.5,b.y=k*.5*T+.5,f.push(b.x,b.y),g++}for(let F=0;F<i;F++){const B=A+F,D=P+F;y===!0?u.push(D,D+1,B):u.push(D+1,D,B),L+=3}c.addGroup(m,L,y===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ul extends cr{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ul(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui extends Je{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const _=new M,y=new M,A=new M;for(let b=0;b<t.length;b+=3)f(t[b+0],_),f(t[b+1],y),f(t[b+2],A),l(_,y,A,x)}function l(x,_,y,A){const b=A+1,E=[];for(let L=0;L<=b;L++){E[L]=[];const S=x.clone().lerp(y,L/b),T=_.clone().lerp(y,L/b),P=b-L;for(let F=0;F<=P;F++)F===0&&L===b?E[L][F]=S:E[L][F]=S.clone().lerp(T,F/P)}for(let L=0;L<b;L++)for(let S=0;S<2*(b-L)-1;S++){const T=Math.floor(S/2);S%2===0?(d(E[L][T+1]),d(E[L+1][T]),d(E[L][T])):(d(E[L][T+1]),d(E[L+1][T+1]),d(E[L+1][T]))}}function c(x){const _=new M;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){const x=new M;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const y=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(y,1-A)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){const _=a[x+0],y=a[x+2],A=a[x+4],b=Math.max(_,y,A),E=Math.min(_,y,A);b>.9&&E<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){const y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){const x=new M,_=new M,y=new M,A=new M,b=new K,E=new K,L=new K;for(let S=0,T=0;S<r.length;S+=9,T+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),b.set(a[T+0],a[T+1]),E.set(a[T+2],a[T+3]),L.set(a[T+4],a[T+5]),A.copy(x).add(_).add(y).divideScalar(3);const P=p(A);v(b,T+0,x,P),v(E,T+2,_,P),v(L,T+4,y,P)}}function v(x,_,y,A){A<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.vertices,e.indices,e.radius,e.details)}}class hl extends Ui{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hl(e.radius,e.detail)}}const so=new M,ro=new M,dc=new M,ao=new an;class Hm extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(hs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:p,c:m}=ao;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ao.getNormal(dc),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){const _=(x+1)%3,y=h[x],A=h[_],b=ao[u[x]],E=ao[u[_]],L=`${y}_${A}`,S=`${A}_${y}`;S in d&&d[S]?(dc.dot(d[S].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(E.x,E.y,E.z)),d[S]=null):L in d||(d[L]={index0:c[x],index1:c[_],normal:dc.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:p}=d[g];so.fromBufferAttribute(o,v),ro.fromBufferAttribute(o,p),f.push(so.x,so.y,so.z),f.push(ro.x,ro.y,ro.z)}this.setAttribute("position",new Me(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ds extends ta{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ta().fromJSON(i))}return this}}const qS={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Vm(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,f;if(n&&(r=ZS(s,e,r,t)),s.length>80*t){o=c=s[0],l=u=s[1];for(let g=t;g<i;g+=t)h=s[g],d=s[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return na(r,a,t,o,l,f,0),a}};function Vm(s,e,t,n,i){let r,a;if(i===ob(s,e,t,n)>0)for(r=e;r<t;r+=n)a=tf(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=tf(r,s[r],s[r+1],a);return a&&dl(a,a.next)&&(sa(a),a=a.next),a}function vs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(dl(t,t.next)||mt(t.prev,t,t.next)===0)){if(sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function na(s,e,t,n,i,r,a){if(!s)return;!a&&r&&tb(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?YS(s,n,i,r):XS(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),sa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=$S(vs(s),e,t),na(s,e,t,n,i,r,2)):a===2&&JS(s,e,t,n,i,r):na(vs(s),e,t,n,i,r,1);break}}}function XS(s){const e=s.prev,t=s,n=s.next;if(mt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=i<r?i<a?i:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Js(i,o,r,l,a,c,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function YS(s,e,t,n){const i=s.prev,r=s,a=s.next;if(mt(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,u=i.y,h=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=o>l?o>c?o:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=xu(f,g,e,t,n),x=xu(v,p,e,t,n);let _=s.prevZ,y=s.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==a&&Js(o,u,l,h,c,d,_.x,_.y)&&mt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==a&&Js(o,u,l,h,c,d,y.x,y.y)&&mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==a&&Js(o,u,l,h,c,d,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==a&&Js(o,u,l,h,c,d,y.x,y.y)&&mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $S(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!dl(i,r)&&Wm(i,n,n.next,r)&&ia(i,r)&&ia(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),sa(n),sa(n.next),n=s=r),n=n.next}while(n!==s);return vs(n)}function JS(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sb(a,o)){let l=qm(a,o);a=vs(a,a.next),l=vs(l,l.next),na(a,e,t,n,i,r,0),na(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ZS(s,e,t,n){const i=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Vm(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(ib(c));for(i.sort(jS),r=0;r<i.length;r++)t=KS(i[r],t);return t}function jS(s,e){return s.x-e.x}function KS(s,e){const t=QS(s,e);if(!t)return e;const n=qm(t,s);return vs(n,n.next),vs(t,t.next)}function QS(s,e){let t=e,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,l=i.x,c=i.y;let u=1/0,h;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Js(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),ia(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&eb(i,t)))&&(i=t,u=h)),t=t.next;while(t!==o);return i}function eb(s,e){return mt(s.prev,s,e.prev)<0&&mt(e.next,s,s.next)<0}function tb(s,e,t,n){let i=s;do i.z===0&&(i.z=xu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,nb(i)}function nb(s){let e,t,n,i,r,a,o,l,c=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(a>1);return s}function xu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ib(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Js(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function sb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!rb(s,e)&&(ia(s,e)&&ia(e,s)&&ab(s,e)&&(mt(s.prev,s,e.prev)||mt(s,e.prev,e))||dl(s,e)&&mt(s.prev,s,s.next)>0&&mt(e.prev,e,e.next)>0)}function mt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function dl(s,e){return s.x===e.x&&s.y===e.y}function Wm(s,e,t,n){const i=lo(mt(s,e,t)),r=lo(mt(s,e,n)),a=lo(mt(t,n,s)),o=lo(mt(t,n,e));return!!(i!==r&&a!==o||i===0&&oo(s,t,e)||r===0&&oo(s,n,e)||a===0&&oo(t,s,n)||o===0&&oo(t,e,n))}function oo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function lo(s){return s>0?1:s<0?-1:0}function rb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Wm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ia(s,e){return mt(s.prev,s,s.next)<0?mt(s,e,s.next)>=0&&mt(s,s.prev,e)>=0:mt(s,e,s.prev)<0||mt(s,s.next,e)<0}function ab(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function qm(s,e){const t=new yu(s.i,s.x,s.y),n=new yu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tf(s,e,t,n){const i=new yu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function sa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function yu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ob(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class kn{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return kn.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];nf(e),sf(n,e);let a=e.length;t.forEach(nf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,sf(n,t[l]);const o=qS.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function nf(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function sf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class fl extends Je{constructor(e=new ds([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Me(i,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:lb;let _,y=!1,A,b,E,L;m&&(_=m.getSpacedPoints(u),y=!0,d=!1,A=m.computeFrenetFrames(u,!1),b=new M,E=new M,L=new M),d||(p=0,f=0,g=0,v=0);const S=o.extractPoints(c);let T=S.shape;const P=S.holes;if(!kn.isClockWise(T)){T=T.reverse();for(let N=0,le=P.length;N<le;N++){const j=P[N];kn.isClockWise(j)&&(P[N]=j.reverse())}}const B=kn.triangulateShape(T,P),D=T;for(let N=0,le=P.length;N<le;N++){const j=P[N];T=T.concat(j)}function U(N,le,j){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(le,j)}const k=T.length,H=B.length;function q(N,le,j){let ce,ee,Ce;const ve=N.x-le.x,C=N.y-le.y,w=j.x-N.x,G=j.y-N.y,ae=ve*ve+C*C,se=ve*G-C*w;if(Math.abs(se)>Number.EPSILON){const ne=Math.sqrt(ae),Te=Math.sqrt(w*w+G*G),me=le.x-C/ne,Se=le.y+ve/ne,De=j.x-G/Te,Ve=j.y+w/Te,re=((De-me)*G-(Ve-Se)*w)/(ve*G-C*w);ce=me+ve*re-N.x,ee=Se+C*re-N.y;const nt=ce*ce+ee*ee;if(nt<=2)return new K(ce,ee);Ce=Math.sqrt(nt/2)}else{let ne=!1;ve>Number.EPSILON?w>Number.EPSILON&&(ne=!0):ve<-Number.EPSILON?w<-Number.EPSILON&&(ne=!0):Math.sign(C)===Math.sign(G)&&(ne=!0),ne?(ce=-C,ee=ve,Ce=Math.sqrt(ae)):(ce=ve,ee=C,Ce=Math.sqrt(ae/2))}return new K(ce/Ce,ee/Ce)}const z=[];for(let N=0,le=D.length,j=le-1,ce=N+1;N<le;N++,j++,ce++)j===le&&(j=0),ce===le&&(ce=0),z[N]=q(D[N],D[j],D[ce]);const Z=[];let J,te=z.concat();for(let N=0,le=P.length;N<le;N++){const j=P[N];J=[];for(let ce=0,ee=j.length,Ce=ee-1,ve=ce+1;ce<ee;ce++,Ce++,ve++)Ce===ee&&(Ce=0),ve===ee&&(ve=0),J[ce]=q(j[ce],j[Ce],j[ve]);Z.push(J),te=te.concat(J)}for(let N=0;N<p;N++){const le=N/p,j=f*Math.cos(le*Math.PI/2),ce=g*Math.sin(le*Math.PI/2)+v;for(let ee=0,Ce=D.length;ee<Ce;ee++){const ve=U(D[ee],z[ee],ce);de(ve.x,ve.y,-j)}for(let ee=0,Ce=P.length;ee<Ce;ee++){const ve=P[ee];J=Z[ee];for(let C=0,w=ve.length;C<w;C++){const G=U(ve[C],J[C],ce);de(G.x,G.y,-j)}}}const W=g+v;for(let N=0;N<k;N++){const le=d?U(T[N],te[N],W):T[N];y?(E.copy(A.normals[0]).multiplyScalar(le.x),b.copy(A.binormals[0]).multiplyScalar(le.y),L.copy(_[0]).add(E).add(b),de(L.x,L.y,L.z)):de(le.x,le.y,0)}for(let N=1;N<=u;N++)for(let le=0;le<k;le++){const j=d?U(T[le],te[le],W):T[le];y?(E.copy(A.normals[N]).multiplyScalar(j.x),b.copy(A.binormals[N]).multiplyScalar(j.y),L.copy(_[N]).add(E).add(b),de(L.x,L.y,L.z)):de(j.x,j.y,h/u*N)}for(let N=p-1;N>=0;N--){const le=N/p,j=f*Math.cos(le*Math.PI/2),ce=g*Math.sin(le*Math.PI/2)+v;for(let ee=0,Ce=D.length;ee<Ce;ee++){const ve=U(D[ee],z[ee],ce);de(ve.x,ve.y,h+j)}for(let ee=0,Ce=P.length;ee<Ce;ee++){const ve=P[ee];J=Z[ee];for(let C=0,w=ve.length;C<w;C++){const G=U(ve[C],J[C],ce);y?de(G.x,G.y+_[u-1].y,_[u-1].x+j):de(G.x,G.y,h+j)}}}Q(),ie();function Q(){const N=i.length/3;if(d){let le=0,j=k*le;for(let ce=0;ce<H;ce++){const ee=B[ce];Ee(ee[2]+j,ee[1]+j,ee[0]+j)}le=u+p*2,j=k*le;for(let ce=0;ce<H;ce++){const ee=B[ce];Ee(ee[0]+j,ee[1]+j,ee[2]+j)}}else{for(let le=0;le<H;le++){const j=B[le];Ee(j[2],j[1],j[0])}for(let le=0;le<H;le++){const j=B[le];Ee(j[0]+k*u,j[1]+k*u,j[2]+k*u)}}n.addGroup(N,i.length/3-N,0)}function ie(){const N=i.length/3;let le=0;pe(D,le),le+=D.length;for(let j=0,ce=P.length;j<ce;j++){const ee=P[j];pe(ee,le),le+=ee.length}n.addGroup(N,i.length/3-N,1)}function pe(N,le){let j=N.length;for(;--j>=0;){const ce=j;let ee=j-1;ee<0&&(ee=N.length-1);for(let Ce=0,ve=u+p*2;Ce<ve;Ce++){const C=k*Ce,w=k*(Ce+1),G=le+ce+C,ae=le+ee+C,se=le+ee+w,ne=le+ce+w;Le(G,ae,se,ne)}}}function de(N,le,j){l.push(N),l.push(le),l.push(j)}function Ee(N,le,j){xe(N),xe(le),xe(j);const ce=i.length/3,ee=x.generateTopUV(n,i,ce-3,ce-2,ce-1);Ae(ee[0]),Ae(ee[1]),Ae(ee[2])}function Le(N,le,j,ce){xe(N),xe(le),xe(ce),xe(le),xe(j),xe(ce);const ee=i.length/3,Ce=x.generateSideWallUV(n,i,ee-6,ee-3,ee-2,ee-1);Ae(Ce[0]),Ae(Ce[1]),Ae(Ce[3]),Ae(Ce[1]),Ae(Ce[2]),Ae(Ce[3])}function xe(N){i.push(l[N*3+0]),i.push(l[N*3+1]),i.push(l[N*3+2])}function Ae(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cb(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Go[i.type]().fromJSON(i)),new fl(n,e.options)}}const lb={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new K(r,a),new K(o,l),new K(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new K(a,1-l),new K(c,1-h),new K(d,1-g),new K(v,1-m)]:[new K(o,1-l),new K(u,1-h),new K(f,1-g),new K(p,1-m)]}};function cb(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pl extends Ui{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pl(e.radius,e.detail)}}class _a extends Ui{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _a(e.radius,e.detail)}}class xa extends Je{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/i,f=new M,g=new K;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=r+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,_=x,y=x+n+1,A=x+n+2,b=x+1;o.push(_,y,b),o.push(y,A,b)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ml extends Je{constructor(e=new ds([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(i,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(a,2));function c(u){const h=i.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;kn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];kn.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=kn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){const x=f[p];i.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],_=x[0]+h,y=x[1]+h,A=x[2]+h;n.push(_,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return ub(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const a=t[e.shapes[i]];n.push(a)}return new ml(n,e.curveSegments)}}function ub(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class _s extends Je{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new M,d=new M,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],_=m/n;let y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){const b=A/t;h.x=-e*Math.cos(i+b*r)*Math.sin(a+_*o),h.y=e*Math.cos(a+_*o),h.z=e*Math.sin(i+b*r)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(b+y,1-_),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const _=u[m][x+1],y=u[m][x],A=u[m+1][x],b=u[m+1][x+1];(m!==0||a>0)&&f.push(_,y,b),(m!==n-1||l<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gl extends Ui{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gl(e.radius,e.detail)}}class vl extends Je{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],u=new M,h=new M,d=new M;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,p=f/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,x=(i+1)*f+g;a.push(v,p,x),a.push(p,m,x)}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class _l extends Je{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);const o=[],l=[],c=[],u=[],h=new M,d=new M,f=new M,g=new M,v=new M,p=new M,m=new M;for(let _=0;_<=n;++_){const y=_/n*r*Math.PI*2;x(y,r,a,e,f),x(y+.01,r,a,e,g),p.subVectors(g,f),m.addVectors(g,f),v.crossVectors(p,m),m.crossVectors(v,p),v.normalize(),m.normalize();for(let A=0;A<=i;++A){const b=A/i*Math.PI*2,E=-t*Math.cos(b),L=t*Math.sin(b);h.x=f.x+(E*m.x+L*v.x),h.y=f.y+(E*m.y+L*v.y),h.z=f.z+(E*m.z+L*v.z),l.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(_/n),u.push(A/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){const A=(i+1)*(_-1)+(y-1),b=(i+1)*_+(y-1),E=(i+1)*_+y,L=(i+1)*(_-1)+y;o.push(A,b,L),o.push(b,E,L)}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(u,2));function x(_,y,A,b,E){const L=Math.cos(_),S=Math.sin(_),T=A/y*_,P=Math.cos(T);E.x=b*(2+P)*.5*L,E.y=b*(2+P)*S*.5,E.z=b*Math.sin(T)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _l(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class xl extends Je{constructor(e=new yh(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new M,l=new M,c=new K;let u=new M;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function v(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),x(),m()}function p(_){u=e.getPointAt(_/t,u);const y=a.normals[_],A=a.binormals[_];for(let b=0;b<=i;b++){const E=b/i*Math.PI*2,L=Math.sin(E),S=-Math.cos(E);l.x=S*y.x+L*A.x,l.y=S*y.y+L*A.y,l.z=S*y.z+L*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=i;y++){const A=(i+1)*(_-1)+(y-1),b=(i+1)*_+(y-1),E=(i+1)*_+y,L=(i+1)*(_-1)+y;g.push(A,b,L),g.push(b,E,L)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=i;y++)c.x=_/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xl(new Go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Xm extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new M,r=new M;if(e.index!==null){const a=e.attributes.position,o=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const h=l[c],d=h.start,f=h.count;for(let g=d,v=d+f;g<v;g+=3)for(let p=0;p<3;p++){const m=o.getX(g+p),x=o.getX(g+(p+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,x),rf(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const u=3*o+c,h=3*o+(c+1)%3;i.fromBufferAttribute(a,u),r.fromBufferAttribute(a,h),rf(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Me(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function rf(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var af=Object.freeze({__proto__:null,BoxGeometry:ys,CapsuleGeometry:ll,CircleGeometry:cl,ConeGeometry:ul,CylinderGeometry:cr,DodecahedronGeometry:hl,EdgesGeometry:Hm,ExtrudeGeometry:fl,IcosahedronGeometry:pl,LatheGeometry:va,OctahedronGeometry:_a,PlaneGeometry:Ss,PolyhedronGeometry:Ui,RingGeometry:xa,ShapeGeometry:ml,SphereGeometry:_s,TetrahedronGeometry:gl,TorusGeometry:vl,TorusKnotGeometry:_l,TubeGeometry:xl,WireframeGeometry:Xm});class Ym extends $t{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class $m extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bh extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jm extends bh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Zm extends $t{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jm extends $t{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Km extends $t{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Qm extends $t{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class e0 extends $t{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new _e(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t0 extends sn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function ls(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function n0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function i0(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Su(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function wh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function hb(s,e,t,n,i=30){const r=s.clone();r.name=e;const a=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],u=c.getValueSize(),h=[],d=[];for(let f=0;f<c.times.length;++f){const g=c.times[f]*i;if(!(g<t||g>=n)){h.push(c.times[f]);for(let v=0;v<u;++v)d.push(c.values[f*u+v])}}h.length!==0&&(c.times=ls(h,c.times.constructor),c.values=ls(d,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function db(s,e=0,t=s,n=30){n<=0&&(n=30);const i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){const o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let u=0;const h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const g=o.times.length-1;let v;if(r<=o.times[0]){const m=u,x=h-u;v=o.values.slice(m,x)}else if(r>=o.times[g]){const m=g*h+u,x=m+h-u;v=o.values.slice(m,x)}else{const m=o.createInterpolant(),x=u,_=h-u;m.evaluate(r),v=m.resultBuffer.slice(x,_)}l==="quaternion"&&new Gt().fromArray(v).normalize().conjugate().toArray(v);const p=c.times.length;for(let m=0;m<p;++m){const x=m*f+d;if(l==="quaternion")Gt.multiplyQuaternionsFlat(c.values,x,v,0,c.values,x);else{const _=f-d*2;for(let y=0;y<_;++y)c.values[x+y]-=v[y]}}}return s.blendMode=nh,s}const fb={convertArray:ls,isTypedArray:n0,getKeyframeOrder:i0,sortedArray:Su,flattenJSON:wh,subclip:hb,makeClipAdditive:db};class ya{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class s0 extends ya{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rs,endingEnd:rs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case as:r=e,o=2*t-n;break;case Jr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case as:a=e,l=2*n-t;break;case Jr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*p+(1.5+f)*v+.5*g,y=f*p-f*v;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+x*a[c+A]+_*a[l+A]+y*a[h+A];return r}}class Mh extends ya{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class r0 extends ya{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class In{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ls(t,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ls(e.times,Array),values:ls(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new r0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new s0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Do}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&n0(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Do,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const v=t[h+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=$r;class bs extends In{}bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Yr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Th extends In{}Th.prototype.ValueTypeName="color";class ra extends In{}ra.prototype.ValueTypeName="number";class a0 extends ya{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Gt.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ur extends In{InterpolantFactoryMethodLinear(e){return new a0(this.times,this.values,this.getValueSize(),e)}}ur.prototype.ValueTypeName="quaternion";ur.prototype.DefaultInterpolation=$r;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class ws extends In{}ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Yr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;class aa extends In{}aa.prototype.ValueTypeName="vector";class oa{constructor(e,t=-1,n,i=Zo){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(mb(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=i0(l);l=Su(l,1,u),c=Su(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ra(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,v){if(f.length!==0){const p=[],m=[];wh(f,p,m,g),p.length!==0&&v.push(new h(d,p,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let x=0;x!==d[g].morphTargets.length;++x){const _=d[g];p.push(_.time),m.push(_.morphTarget===v?1:0)}i.push(new ra(".morphTargetInfluence["+v+"]",p,m))}l=f.length*a}else{const f=".bones["+t[h].name+"]";n(aa,f+".position",d,"pos",i),n(ur,f+".quaternion",d,"rot",i),n(aa,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function pb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ra;case"vector":case"vector2":case"vector3":case"vector4":return aa;case"color":return Th;case"quaternion":return ur;case"bool":case"boolean":return bs;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function mb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=pb(s.type);if(s.times===void 0){const t=[],n=[];wh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const oi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Eh{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const o0=new Eh;class ln{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ln.DEFAULT_MATERIAL_NAME="__DEFAULT";const Kn={};class gb extends Error{constructor(e,t){super(e),this.response=t}}class fi extends ln{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=oi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Kn[e]!==void 0){Kn[e].push({onLoad:t,onProgress:n,onError:i});return}Kn[e]=[],Kn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Kn[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0;let v=0;const p=new ReadableStream({start(m){x();function x(){h.read().then(({done:_,value:y})=>{if(_)m.close();else{v+=y.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let b=0,E=u.length;b<E;b++){const L=u[b];L.onProgress&&L.onProgress(A)}m.enqueue(y),x()}})}}});return new Response(p)}else throw new gb(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{oi.add(e,c);const u=Kn[e];delete Kn[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Kn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Kn[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class vb extends ln{constructor(e){super(e)}load(e,t,n,i){const r=this,a=new fi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){const t=[];for(let n=0;n<e.length;n++){const i=oa.parse(e[n]);t.push(i)}return t}}class _b extends ln{constructor(e){super(e)}load(e,t,n,i){const r=this,a=[],o=new al,l=new fi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(h){l.load(e[h],function(d){const f=r.parse(d,!0);a[h]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=pt),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let h=0,d=e.length;h<d;++h)u(h);else l.load(e,function(h){const d=r.parse(h,!0);if(d.isCubemap){const f=d.mipmaps.length/d.mipmapCount;for(let g=0;g<f;g++){a[g]={mipmaps:[]};for(let v=0;v<d.mipmapCount;v++)a[g].mipmaps.push(d.mipmaps[g*d.mipmapCount+v]),a[g].format=d.format,a[g].width=d.width,a[g].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=pt),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}}class la extends ln{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=oi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ea("img");function l(){u(),oi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class xb extends ln{constructor(e){super(e)}load(e,t,n,i){const r=new pa;r.colorSpace=xt;const a=new la(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(u){r.images[c]=u,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}}class yb extends ln{constructor(e){super(e)}load(e,t,n,i){const r=this,a=new zn,o=new fi(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:kt,a.wrapT=c.wrapT!==void 0?c.wrapT:kt,a.magFilter=c.magFilter!==void 0?c.magFilter:pt,a.minFilter=c.minFilter!==void 0?c.minFilter:pt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?a.colorSpace=c.colorSpace:c.encoding!==void 0&&(a.encoding=c.encoding),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=di),c.mipmapCount===1&&(a.minFilter=pt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}}class Sb extends ln{constructor(e){super(e)}load(e,t,n,i){const r=new Tt,a=new la(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Fi extends st{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class l0 extends Fi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const fc=new Ne,of=new M,lf=new M;class Ah{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bb extends Ah{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=nr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class c0 extends Fi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const cf=new Ne,Mr=new M,pc=new M;class wb extends Ah{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),pc.copy(n.position),pc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pc),n.updateMatrixWorld(),i.makeTranslation(-Mr.x,-Mr.y,-Mr.z),cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf)}}class u0 extends Fi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Mb extends Ah{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class h0 extends Fi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new Mb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class d0 extends Fi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class f0 extends Fi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class p0{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new M)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}}class m0 extends Fi{constructor(e=new p0,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}class yl extends ln{constructor(e){super(e),this.textures={}}load(e,t,n,i){const r=this,a=new fi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){const t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}const i=yl.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(const r in e.uniforms){const a=e.uniforms[r];switch(i.uniforms[r]={},a.type){case"t":i.uniforms[r].value=n(a.value);break;case"c":i.uniforms[r].value=new _e().setHex(a.value);break;case"v2":i.uniforms[r].value=new K().fromArray(a.value);break;case"v3":i.uniforms[r].value=new M().fromArray(a.value);break;case"v4":i.uniforms[r].value=new tt().fromArray(a.value);break;case"m3":i.uniforms[r].value=new $e().fromArray(a.value);break;case"m4":i.uniforms[r].value=new Ne().fromArray(a.value);break;default:i.uniforms[r].value=a.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new K().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}static createMaterialFromType(e){const t={ShadowMaterial:Ym,SpriteMaterial:fh,RawShaderMaterial:$m,ShaderMaterial:nn,PointsMaterial:mh,MeshPhysicalMaterial:Jm,MeshStandardMaterial:bh,MeshPhongMaterial:Zm,MeshToonMaterial:jm,MeshNormalMaterial:Km,MeshLambertMaterial:Qm,MeshDepthMaterial:hh,MeshDistanceMaterial:dh,MeshBasicMaterial:Oi,MeshMatcapMaterial:e0,LineDashedMaterial:t0,LineBasicMaterial:sn,Material:$t};return new t[e]}}class bu{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ch extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class g0 extends ln{constructor(e){super(e)}load(e,t,n,i){const r=this,a=new fi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){const t={},n={};function i(f,g){if(t[g]!==void 0)return t[g];const p=f.interleavedBuffers[g],m=r(f,p.buffer),x=Xs(p.type,m),_=new sl(x,p.stride);return _.uuid=p.uuid,t[g]=_,_}function r(f,g){if(n[g]!==void 0)return n[g];const p=f.arrayBuffers[g],m=new Uint32Array(p).buffer;return n[g]=m,m}const a=e.isInstancedBufferGeometry?new Ch:new Je,o=e.data.index;if(o!==void 0){const f=Xs(o.type,o.array);a.setIndex(new lt(f,1))}const l=e.data.attributes;for(const f in l){const g=l[f];let v;if(g.isInterleavedBufferAttribute){const p=i(e.data,g.data);v=new ms(p,g.itemSize,g.offset,g.normalized)}else{const p=Xs(g.type,g.array),m=g.isInstancedBufferAttribute?gs:lt;v=new m(p,g.itemSize,g.normalized)}g.name!==void 0&&(v.name=g.name),g.usage!==void 0&&v.setUsage(g.usage),a.setAttribute(f,v)}const c=e.data.morphAttributes;if(c)for(const f in c){const g=c[f],v=[];for(let p=0,m=g.length;p<m;p++){const x=g[p];let _;if(x.isInterleavedBufferAttribute){const y=i(e.data,x.data);_=new ms(y,x.itemSize,x.offset,x.normalized)}else{const y=Xs(x.type,x.array);_=new lt(y,x.itemSize,x.normalized)}x.name!==void 0&&(_.name=x.name),v.push(_)}a.morphAttributes[f]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);const h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let f=0,g=h.length;f!==g;++f){const v=h[f];a.addGroup(v.start,v.count,v.materialIndex)}const d=e.data.boundingSphere;if(d!==void 0){const f=new M;d.center!==void 0&&f.fromArray(d.center),a.boundingSphere=new zt(f,d.radius)}return e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}}class Tb extends ln{constructor(e){super(e)}load(e,t,n,i){const r=this,a=this.path===""?bu.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;const o=new fi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(h){i!==void 0&&i(h),console.error("THREE:ObjectLoader: Can't parse "+e+".",h.message);return}const u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){const n=this,i=this.path===""?bu.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;const r=new fi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);const a=await r.loadAsync(e,t),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){const n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),u=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,u),t!==void 0){let h=!1;for(const d in a)if(a[d].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(c)}return c}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),l}parseShapes(e){const t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){const r=new ds().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){const n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){const o=new rl().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){const n={};if(e!==void 0){const i=new g0;for(let r=0,a=e.length;r<a;r++){let o;const l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in af?o=af[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){const n={},i={};if(e!==void 0){const r=new yl;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){const l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const i=e[n],r=oa.parse(i);t[r.uuid]=r}return t}parseImages(e,t){const n=this,i={};let r;function a(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){const c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(u)}else return l.data?{data:Xs(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){const l=new Eh(t);r=new la(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=e.length;c<u;c++){const h=e[c],d=h.url;if(Array.isArray(d)){const f=[];for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o(p);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new zn(m.data,m.width,m.height)))}i[h.uuid]=new os(f)}else{const f=o(h.url);i[h.uuid]=new os(f)}}}return i}async parseImagesAsync(e){const t=this,n={};let i;async function r(a){if(typeof a=="string"){const o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Xs(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new la(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){const l=e[a],c=l.url;if(Array.isArray(c)){const u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h],g=await r(f);g!==null&&(g instanceof HTMLImageElement?u.push(g):u.push(new zn(g.data,g.width,g.height)))}n[l.uuid]=new os(u)}else{const u=await r(l.url);n[l.uuid]=new os(u)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}const i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){const o=e[r];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);const l=t[o.image],c=l.data;let u;Array.isArray(c)?(u=new pa,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new zn:u=new Tt,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=n(o.mapping,Eb)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=n(o.wrap[0],uf),u.wrapT=n(o.wrap[1],uf)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.encoding!==void 0&&(u.encoding=o.encoding),o.minFilter!==void 0&&(u.minFilter=n(o.minFilter,hf)),o.magFilter!==void 0&&(u.magFilter=n(o.magFilter,hf)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.userData!==void 0&&(u.userData=o.userData),i[o.uuid]=u}return i}parseObject(e,t,n,i,r){let a;function o(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){const f=[];for(let g=0,v=d.length;g<v;g++){const p=d[g];n[p]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",p),f.push(n[p])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let u,h;switch(e.type){case"Scene":a=new ga,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new _e(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new il(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new nl(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity);break;case"PerspectiveCamera":a=new Bt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new ma(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new d0(e.color,e.intensity);break;case"DirectionalLight":a=new h0(e.color,e.intensity);break;case"PointLight":a=new u0(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new f0(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new c0(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay);break;case"HemisphereLight":a=new l0(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new m0().fromJSON(e);break;case"SkinnedMesh":u=o(e.geometry),h=l(e.material),a=new Im(u,h),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":u=o(e.geometry),h=l(e.material),a=new dt(u,h);break;case"InstancedMesh":u=o(e.geometry),h=l(e.material);const d=e.count,f=e.instanceMatrix,g=e.instanceColor;a=new Dm(u,h,d),a.instanceMatrix=new gs(new Float32Array(f.array),16),g!==void 0&&(a.instanceColor=new gs(new Float32Array(g.array),g.itemSize));break;case"BatchedMesh":u=o(e.geometry),h=l(e.material),a=new Nm(e.maxGeometryCount,e.maxVertexCount,e.maxIndexCount,h),a.geometry=u,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._visibility=e.visibility,a._active=e.active,a._bounds=e.bounds.map(v=>{const p=new tn;p.min.fromArray(v.boxMin),p.max.fromArray(v.boxMax);const m=new zt;return m.radius=v.sphereRadius,m.center.fromArray(v.sphereCenter),{boxInitialized:v.boxInitialized,box:p,sphereInitialized:v.sphereInitialized,sphere:m}}),a._maxGeometryCount=e.maxGeometryCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._geometryCount=e.geometryCount,a._matricesTexture=c(e.matricesTexture.uuid);break;case"LOD":a=new Lm;break;case"Line":a=new Li(o(e.geometry),l(e.material));break;case"LineLoop":a=new Om(o(e.geometry),l(e.material));break;case"LineSegments":a=new Wn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Um(o(e.geometry),l(e.material));break;case"Sprite":a=new Pm(l(e.material));break;case"Group":a=new ai;break;case"Bone":a=new ph;break;default:a=new st}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){const d=e.children;for(let f=0;f<d.length;f++)a.add(this.parseObject(d[f],t,n,i,r))}if(e.animations!==void 0){const d=e.animations;for(let f=0;f<d.length;f++){const g=d[f];a.animations.push(r[g])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);const d=e.levels;for(let f=0;f<d.length;f++){const g=d[f],v=a.getObjectByProperty("uuid",g.object);v!==void 0&&a.addLevel(v,g.distance,g.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}}const Eb={UVMapping:$o,CubeReflectionMapping:hi,CubeRefractionMapping:Pi,EquirectangularReflectionMapping:Wr,EquirectangularRefractionMapping:qr,CubeUVReflectionMapping:ar},uf={RepeatWrapping:fs,ClampToEdgeWrapping:kt,MirroredRepeatWrapping:Xr},hf={NearestFilter:ut,NearestMipmapNearestFilter:Bo,NearestMipmapLinearFilter:Lr,LinearFilter:pt,LinearMipmapNearestFilter:Yu,LinearMipmapLinearFilter:di};class Ab extends ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=oi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return oi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),oi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(e,l),r.manager.itemStart(e)}}let co;class Rh{static getContext(){return co===void 0&&(co=new(window.AudioContext||window.webkitAudioContext)),co}static setContext(e){co=e}}class Cb extends ln{constructor(e){super(e)}load(e,t,n,i){const r=this,a=new fi(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{const c=l.slice(0);Rh.getContext().decodeAudioData(c,function(h){t(h)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):console.error(l),r.manager.itemError(e)}}}const df=new Ne,ff=new Ne,qi=new Ne;class Rb{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Bt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Bt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,qi.copy(e.projectionMatrix);const i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(hs*t.fov*.5)/t.zoom;let o,l;ff.elements[12]=-i,df.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,qi.elements[0]=2*t.near/(l-o),qi.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(qi),o=-a*t.aspect-r,l=a*t.aspect-r,qi.elements[0]=2*t.near/(l-o),qi.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(qi)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(ff),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(df)}}class v0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=pf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function pf(){return(typeof performance>"u"?Date:performance).now()}const Xi=new M,mf=new Gt,Pb=new M,Yi=new M;class Lb extends st{constructor(){super(),this.type="AudioListener",this.context=Rh.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new v0}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Xi,mf,Pb),Yi.set(0,0,-1).applyQuaternion(mf),t.positionX){const i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Xi.x,i),t.positionY.linearRampToValueAtTime(Xi.y,i),t.positionZ.linearRampToValueAtTime(Xi.z,i),t.forwardX.linearRampToValueAtTime(Yi.x,i),t.forwardY.linearRampToValueAtTime(Yi.y,i),t.forwardZ.linearRampToValueAtTime(Yi.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(Xi.x,Xi.y,Xi.z),t.setOrientation(Yi.x,Yi.y,Yi.z,n.x,n.y,n.z)}}class _0 extends st{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}const $i=new M,gf=new Gt,Ib=new M,Ji=new M;class Db extends _0{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose($i,gf,Ib),Ji.set(0,0,1).applyQuaternion(gf);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime($i.x,n),t.positionY.linearRampToValueAtTime($i.y,n),t.positionZ.linearRampToValueAtTime($i.z,n),t.orientationX.linearRampToValueAtTime(Ji.x,n),t.orientationY.linearRampToValueAtTime(Ji.y,n),t.orientationZ.linearRampToValueAtTime(Ji.z,n)}else t.setPosition($i.x,$i.y,$i.z),t.setOrientation(Ji.x,Ji.y,Ji.z)}}class Nb{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class x0{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const a=this._workIndex*r;Gt.multiplyQuaternionsFlat(e,a,e,t,e,n),Gt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const Ph="\\[\\]\\.:\\/",Ob=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",Ub="[^"+Ph.replace("\\.","")+"]",Fb=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Bb=/(WCOD+)?/.source.replace("WCOD",Ub),zb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),kb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),Gb=new RegExp("^"+Fb+Bb+zb+kb+"$"),Hb=["material","materials","bones","map"];class Vb{constructor(e,t,n){const i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,n):new it(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ob,"")}static parseTrackName(e){const t=Gb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Hb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Vb;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Wb{constructor(){this.isAnimationObjectGroup=!0,this.uuid=mn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length;let o,l=e.length,c=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){const d=arguments[u],f=d.uuid;let g=t[f];if(g===void 0){g=l++,t[f]=g,e.push(d);for(let v=0,p=a;v!==p;++v)r[v].push(new it(d,n[v],i[v]))}else if(g<c){o=e[g];const v=--c,p=e[v];t[p.uuid]=g,e[g]=p,t[f]=v,e[v]=d;for(let m=0,x=a;m!==x;++m){const _=r[m],y=_[v];let A=_[g];_[g]=y,A===void 0&&(A=new it(d,n[m],i[m])),_[v]=A}}else e[g]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){const l=arguments[a],c=l.uuid,u=t[c];if(u!==void 0&&u>=r){const h=r++,d=e[h];t[d.uuid]=u,e[u]=d,t[c]=h,e[h]=l;for(let f=0,g=i;f!==g;++f){const v=n[f],p=v[h],m=v[u];v[u]=p,v[h]=m}}}this.nCachedObjects_=r}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){const c=arguments[o],u=c.uuid,h=t[u];if(h!==void 0)if(delete t[u],h<r){const d=--r,f=e[d],g=--a,v=e[g];t[f.uuid]=h,e[h]=f,t[v.uuid]=d,e[d]=v,e.pop();for(let p=0,m=i;p!==m;++p){const x=n[p],_=x[d],y=x[g];x[h]=_,x[d]=y,x.pop()}}else{const d=--a,f=e[d];d>0&&(t[f.uuid]=h),e[h]=f,e.pop();for(let g=0,v=i;g!==v;++g){const p=n[g];p[h]=p[d],p.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){const n=this._bindingsIndicesByPath;let i=n[e];const r=this._bindings;if(i!==void 0)return r[i];const a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,h=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(h);for(let d=u,f=l.length;d!==f;++d){const g=l[d];h[d]=new it(g,e,t)}return h}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=e[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}}class y0{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:rs,endingEnd:rs};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=jp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case nh:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Zo:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const a=n===Kp;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Zp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=as,i.endingEnd=as):(e?i.endingStart=this.zeroSlopeAtStart?as:rs:i.endingStart=Jr,t?i.endingEnd=this.zeroSlopeAtEnd?as:rs:i.endingEnd=Jr)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const qb=new Float32Array(1);class Xb extends Vn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=i[h],f=d.name;let g=u[f];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=t&&t._propertyBindings[h].binding.parsedPath;g=new x0(it.create(n,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Mh(new Float32Array(2),new Float32Array(2),1,qb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let a=typeof e=="string"?oa.findByName(i,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Zo),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new y0(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?oa.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Ih{constructor(e){this.value=e}clone(){return new Ih(this.value.clone===void 0?this.value:this.value.clone())}}let Yb=0;class $b extends Vn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Yb++}),this.name="",this.usage=Qr,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){const r=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}}class Jb extends sl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class Zb{constructor(e,t,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}class S0{constructor(e,t,n=0,i=1/0){this.ray=new Ni(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return wu(e,this,n,t),n.sort(vf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)wu(e[i],this,n,t);return n.sort(vf),n}}function vf(s,e){return s.distance-e.distance}function wu(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,a=i.length;r<a;r++)wu(i[r],e,t,!0)}}class Mu{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jb{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}const _f=new K;class Kb{constructor(e=new K(1/0,1/0),t=new K(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_f.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_f).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xf=new M,uo=new M;class Qb{constructor(e=new M,t=new M){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){xf.subVectors(e,this.start),uo.subVectors(this.end,this.start);const n=uo.dot(uo);let r=uo.dot(xf)/n;return t&&(r=yt(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const yf=new M;class ew extends st{constructor(e,t){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new Je,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){const c=a/l*Math.PI*2,u=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new Me(i,3));const r=new sn({fog:!1,toneMapped:!1});this.cone=new Wn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),yf.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(yf),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const yi=new M,ho=new Ne,mc=new Ne;class tw extends Wn{constructor(e){const t=b0(e),n=new Je,i=[],r=[],a=new _e(0,0,1),o=new _e(0,1,0);for(let c=0;c<t.length;c++){const u=t[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(a.r,a.g,a.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new Me(i,3)),n.setAttribute("color",new Me(r,3));const l=new sn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");mc.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){const o=t[r];o.parent&&o.parent.isBone&&(ho.multiplyMatrices(mc,o.matrixWorld),yi.setFromMatrixPosition(ho),i.setXYZ(a,yi.x,yi.y,yi.z),ho.multiplyMatrices(mc,o.parent.matrixWorld),yi.setFromMatrixPosition(ho),i.setXYZ(a+1,yi.x,yi.y,yi.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}}function b0(s){const e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,b0(s.children[t]));return e}class nw extends dt{constructor(e,t,n){const i=new _s(t,4,2),r=new Oi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const iw=new M,Sf=new _e,bf=new _e;class sw extends st{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new _a(t);i.rotateY(Math.PI*.5),this.material=new Oi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new lt(a,3)),this.add(new dt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");Sf.copy(this.light.color),bf.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){const r=n<i/2?Sf:bf;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(iw.setFromMatrixPosition(this.light.matrixWorld).negate())}}class rw extends Wn{constructor(e=10,t=10,n=4473924,i=8947848){n=new _e(n),i=new _e(i);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const v=d===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const u=new Je;u.setAttribute("position",new Me(l,3)),u.setAttribute("color",new Me(c,3));const h=new sn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class aw extends Wn{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new _e(r),a=new _e(a);const o=[],l=[];if(t>1)for(let h=0;h<t;h++){const d=h/t*(Math.PI*2),f=Math.sin(d)*e,g=Math.cos(d)*e;o.push(0,0,0),o.push(f,0,g);const v=h&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let h=0;h<n;h++){const d=h&1?r:a,f=e-e/n*h;for(let g=0;g<i;g++){let v=g/i*(Math.PI*2),p=Math.sin(v)*f,m=Math.cos(v)*f;o.push(p,0,m),l.push(d.r,d.g,d.b),v=(g+1)/i*(Math.PI*2),p=Math.sin(v)*f,m=Math.cos(v)*f,o.push(p,0,m),l.push(d.r,d.g,d.b)}}const c=new Je;c.setAttribute("position",new Me(o,3)),c.setAttribute("color",new Me(l,3));const u=new sn({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const wf=new M,fo=new M,Mf=new M;class ow extends st{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Je;i.setAttribute("position",new Me([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const r=new sn({fog:!1,toneMapped:!1});this.lightPlane=new Li(i,r),this.add(this.lightPlane),i=new Je,i.setAttribute("position",new Me([0,0,0,0,0,1],3)),this.targetLine=new Li(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),wf.setFromMatrixPosition(this.light.matrixWorld),fo.setFromMatrixPosition(this.light.target.matrixWorld),Mf.subVectors(fo,wf),this.lightPlane.lookAt(fo),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(fo),this.targetLine.scale.z=Mf.length()}}const po=new M,_t=new el;class lw extends Wn{constructor(e){const t=new Je,n=new sn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(g,v){l(g),l(v)}function l(g){i.push(0,0,0),r.push(0,0,0),a[g]===void 0&&(a[g]=[]),a[g].push(i.length/3-1)}t.setAttribute("position",new Me(i,3)),t.setAttribute("color",new Me(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();const c=new _e(16755200),u=new _e(16711680),h=new _e(43775),d=new _e(16777215),f=new _e(3355443);this.setColors(c,u,h,d,f)}setColors(e,t,n,i,r){const o=this.geometry.getAttribute("color");o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0}update(){const e=this.geometry,t=this.pointMap,n=1,i=1;_t.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),wt("c",t,e,_t,0,0,-1),wt("t",t,e,_t,0,0,1),wt("n1",t,e,_t,-n,-i,-1),wt("n2",t,e,_t,n,-i,-1),wt("n3",t,e,_t,-n,i,-1),wt("n4",t,e,_t,n,i,-1),wt("f1",t,e,_t,-n,-i,1),wt("f2",t,e,_t,n,-i,1),wt("f3",t,e,_t,-n,i,1),wt("f4",t,e,_t,n,i,1),wt("u1",t,e,_t,n*.7,i*1.1,-1),wt("u2",t,e,_t,-n*.7,i*1.1,-1),wt("u3",t,e,_t,0,i*2,-1),wt("cf1",t,e,_t,-n,0,1),wt("cf2",t,e,_t,n,0,1),wt("cf3",t,e,_t,0,-i,1),wt("cf4",t,e,_t,0,i,1),wt("cn1",t,e,_t,-n,0,-1),wt("cn2",t,e,_t,n,0,-1),wt("cn3",t,e,_t,0,-i,-1),wt("cn4",t,e,_t,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function wt(s,e,t,n,i,r,a){po.set(i,r,a).unproject(n);const o=e[s];if(o!==void 0){const l=t.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],po.x,po.y,po.z)}}const mo=new tn;class cw extends Wn{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(8*3),r=new Je;r.setIndex(new lt(n,1)),r.setAttribute("position",new lt(i,3)),super(r,new sn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&mo.setFromObject(this.object),mo.isEmpty())return;const t=mo.min,n=mo.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=t.x,r[4]=n.y,r[5]=n.z,r[6]=t.x,r[7]=t.y,r[8]=n.z,r[9]=n.x,r[10]=t.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=t.z,r[15]=t.x,r[16]=n.y,r[17]=t.z,r[18]=t.x,r[19]=t.y,r[20]=t.z,r[21]=n.x,r[22]=t.y,r[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class uw extends Wn{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Je;r.setIndex(new lt(n,1)),r.setAttribute("position",new Me(i,3)),super(r,new sn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class hw extends Li{constructor(e,t=1,n=16776960){const i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Je;a.setAttribute("position",new Me(r,3)),a.computeBoundingSphere(),super(a,new sn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Je;l.setAttribute("position",new Me(o,3)),l.computeBoundingSphere(),this.add(new dt(l,new Oi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const Tf=new M;let go,gc;class dw extends st{constructor(e=new M(0,0,1),t=new M(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",go===void 0&&(go=new Je,go.setAttribute("position",new Me([0,0,0,0,1,0],3)),gc=new cr(0,.5,1,5,1),gc.translate(0,-.5,0)),this.position.copy(t),this.line=new Li(go,new sn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new dt(gc,new Oi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Tf.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Tf,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class fw extends Wn{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Je;i.setAttribute("position",new Me(t,3)),i.setAttribute("color",new Me(n,3));const r=new sn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){const i=new _e,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class pw{constructor(){this.type="ShapePath",this.color=new _e,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ta,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){const x=[];for(let _=0,y=m.length;_<y;_++){const A=m[_],b=new ds;b.curves=A.curves,x.push(b)}return x}function n(m,x){const _=x.length;let y=!1;for(let A=_-1,b=0;b<_;A=b++){let E=x[A],L=x[b],S=L.x-E.x,T=L.y-E.y;if(Math.abs(T)>Number.EPSILON){if(T<0&&(E=x[b],S=-S,L=x[A],T=-T),m.y<E.y||m.y>L.y)continue;if(m.y===E.y){if(m.x===E.x)return!0}else{const P=T*(m.x-E.x)-S*(m.y-E.y);if(P===0)return!0;if(P<0)continue;y=!y}}else{if(m.y!==E.y)continue;if(L.x<=m.x&&m.x<=E.x||E.x<=m.x&&m.x<=L.x)return!0}}return y}const i=kn.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l;const c=[];if(r.length===1)return o=r[0],l=new ds,l.curves=o.curves,c.push(l),c;let u=!i(r[0].getPoints());u=e?!u:u;const h=[],d=[];let f=[],g=0,v;d[g]=void 0,f[g]=[];for(let m=0,x=r.length;m<x;m++)o=r[m],v=o.getPoints(),a=i(v),a=e?!a:a,a?(!u&&d[g]&&g++,d[g]={s:new ds,p:v},d[g].s.curves=o.curves,u&&g++,f[g]=[]):f[g].push({h:o,p:v[0]});if(!d[0])return t(r);if(d.length>1){let m=!1,x=0;for(let _=0,y=d.length;_<y;_++)h[_]=[];for(let _=0,y=d.length;_<y;_++){const A=f[_];for(let b=0;b<A.length;b++){const E=A[b];let L=!0;for(let S=0;S<d.length;S++)n(E.p,d[S].p)&&(_!==S&&x++,L?(L=!1,h[S].push(E)):m=!0);L&&h[_].push(E)}}x>0&&m===!1&&(f=h)}let p;for(let m=0,x=d.length;m<x;m++){l=d[m].s,c.push(l),p=f[m];for(let _=0,y=p.length;_<y;_++)l.holes.push(p[_].h)}return c}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);const fE=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:zp,AddEquation:Fn,AddOperation:Op,AdditiveAnimationBlendMode:nh,AdditiveBlending:Uc,AgXToneMapping:Gp,AlphaFormat:qp,AlwaysCompare:lm,AlwaysDepth:Cp,AlwaysStencilFunc:fu,AmbientLight:d0,AnimationAction:y0,AnimationClip:oa,AnimationLoader:vb,AnimationMixer:Xb,AnimationObjectGroup:Wb,AnimationUtils:fb,ArcCurve:Fm,ArrayCamera:Em,ArrowHelper:dw,AttachedBindMode:Gc,Audio:_0,AudioAnalyser:Nb,AudioContext:Rh,AudioListener:Lb,AudioLoader:Cb,AxesHelper:fw,BackSide:en,BasicDepthPacking:Qp,BasicShadowMap:Ag,BatchedMesh:Nm,Bone:ph,BooleanKeyframeTrack:bs,Box2:Kb,Box3:tn,Box3Helper:uw,BoxGeometry:ys,BoxHelper:cw,BufferAttribute:lt,BufferGeometry:Je,BufferGeometryLoader:g0,ByteType:Vp,Cache:oi,Camera:el,CameraHelper:lw,CanvasTexture:FS,CapsuleGeometry:ll,CatmullRomCurve3:Bm,CineonToneMapping:Bp,CircleGeometry:cl,ClampToEdgeWrapping:kt,Clock:v0,Color:_e,ColorKeyframeTrack:Th,ColorManagement:ot,CompressedArrayTexture:OS,CompressedCubeTexture:US,CompressedTexture:al,CompressedTextureLoader:_b,ConeGeometry:ul,ConstantAlphaFactor:Tp,ConstantColorFactor:wp,CubeCamera:vm,CubeReflectionMapping:hi,CubeRefractionMapping:Pi,CubeTexture:pa,CubeTextureLoader:xb,CubeUVReflectionMapping:ar,CubicBezierCurve:vh,CubicBezierCurve3:zm,CubicInterpolant:s0,CullFaceBack:Oc,CullFaceFront:dp,CullFaceFrontBack:Eg,CullFaceNone:hp,Curve:Ln,CurvePath:Gm,CustomBlending:Wu,CustomToneMapping:kp,CylinderGeometry:cr,Cylindrical:jb,Data3DTexture:oh,DataArrayTexture:da,DataTexture:zn,DataTextureLoader:yb,DataUtils:Nv,DecrementStencilOp:zg,DecrementWrapStencilOp:Gg,DefaultLoadingManager:o0,DepthFormat:Ai,DepthStencilFormat:ps,DepthTexture:uh,DetachedBindMode:Hp,DirectionalLight:h0,DirectionalLightHelper:ow,DiscreteInterpolant:r0,DisplayP3ColorSpace:jo,DodecahedronGeometry:hl,DoubleSide:Cn,DstAlphaFactor:_p,DstColorFactor:yp,DynamicCopyUsage:tv,DynamicDrawUsage:cm,DynamicReadUsage:Kg,EdgesGeometry:Hm,EllipseCurve:ol,EqualCompare:sm,EqualDepth:Pp,EqualStencilFunc:qg,EquirectangularReflectionMapping:Wr,EquirectangularRefractionMapping:qr,Euler:fa,EventDispatcher:Vn,ExtrudeGeometry:fl,FileLoader:fi,Float16BufferAttribute:kv,Float32BufferAttribute:Me,Float64BufferAttribute:Gv,FloatType:Qt,Fog:il,FogExp2:nl,FramebufferTexture:NS,FrontSide:yn,Frustum:or,GLBufferAttribute:Zb,GLSL1:iv,GLSL3:pu,GreaterCompare:rm,GreaterDepth:Ip,GreaterEqualCompare:om,GreaterEqualDepth:Lp,GreaterEqualStencilFunc:Jg,GreaterStencilFunc:Yg,GridHelper:rw,Group:ai,HalfFloatType:er,HemisphereLight:l0,HemisphereLightHelper:sw,IcosahedronGeometry:pl,ImageBitmapLoader:Ab,ImageLoader:la,ImageUtils:ah,IncrementStencilOp:Bg,IncrementWrapStencilOp:kg,InstancedBufferAttribute:gs,InstancedBufferGeometry:Ch,InstancedInterleavedBuffer:Jb,InstancedMesh:Dm,Int16BufferAttribute:Bv,Int32BufferAttribute:zv,Int8BufferAttribute:Ov,IntType:$u,InterleavedBuffer:sl,InterleavedBufferAttribute:ms,Interpolant:ya,InterpolateDiscrete:Yr,InterpolateLinear:$r,InterpolateSmooth:Do,InvertStencilOp:Hg,KeepStencilOp:ts,KeyframeTrack:In,LOD:Lm,LatheGeometry:va,Layers:Ko,LessCompare:im,LessDepth:Rp,LessEqualCompare:sh,LessEqualDepth:Vr,LessEqualStencilFunc:Xg,LessStencilFunc:Wg,Light:Fi,LightProbe:m0,Line:Li,Line3:Qb,LineBasicMaterial:sn,LineCurve:_h,LineCurve3:km,LineDashedMaterial:t0,LineLoop:Om,LineSegments:Wn,LinearDisplayP3ColorSpace:ha,LinearEncoding:ih,LinearFilter:pt,LinearInterpolant:Mh,LinearMipMapLinearFilter:Ig,LinearMipMapNearestFilter:Lg,LinearMipmapLinearFilter:di,LinearMipmapNearestFilter:Yu,LinearSRGBColorSpace:Hn,LinearToneMapping:Up,LinearTransfer:Zr,Loader:ln,LoaderUtils:bu,LoadingManager:Eh,LoopOnce:Zp,LoopPingPong:Kp,LoopRepeat:jp,LuminanceAlphaFormat:Yp,LuminanceFormat:Xp,MOUSE:Qi,Material:$t,MaterialLoader:yl,MathUtils:Ti,Matrix3:$e,Matrix4:Ne,MaxEquation:kc,Mesh:dt,MeshBasicMaterial:Oi,MeshDepthMaterial:hh,MeshDistanceMaterial:dh,MeshLambertMaterial:Qm,MeshMatcapMaterial:e0,MeshNormalMaterial:Km,MeshPhongMaterial:Zm,MeshPhysicalMaterial:Jm,MeshStandardMaterial:bh,MeshToonMaterial:jm,MinEquation:zc,MirroredRepeatWrapping:Xr,MixOperation:Np,MultiplyBlending:Bc,MultiplyOperation:ua,NearestFilter:ut,NearestMipMapLinearFilter:Pg,NearestMipMapNearestFilter:Rg,NearestMipmapLinearFilter:Lr,NearestMipmapNearestFilter:Bo,NeverCompare:nm,NeverDepth:Ap,NeverStencilFunc:Vg,NoBlending:li,NoColorSpace:fn,NoToneMapping:ci,NormalAnimationBlendMode:Zo,NormalBlending:us,NotEqualCompare:am,NotEqualDepth:Dp,NotEqualStencilFunc:$g,NumberKeyframeTrack:ra,Object3D:st,ObjectLoader:Tb,ObjectSpaceNormalMap:tm,OctahedronGeometry:_a,OneFactor:Xu,OneMinusConstantAlphaFactor:Ep,OneMinusConstantColorFactor:Mp,OneMinusDstAlphaFactor:xp,OneMinusDstColorFactor:Sp,OneMinusSrcAlphaFactor:Qs,OneMinusSrcColorFactor:vp,OrthographicCamera:ma,P3Primaries:Kr,PCFShadowMap:Vu,PCFSoftShadowMap:fp,PMREMGenerator:gu,Path:ta,PerspectiveCamera:Bt,Plane:ni,PlaneGeometry:Ss,PlaneHelper:hw,PointLight:u0,PointLightHelper:nw,Points:Um,PointsMaterial:mh,PolarGridHelper:aw,PolyhedronGeometry:Ui,PositionalAudio:Db,PropertyBinding:it,PropertyMixer:x0,QuadraticBezierCurve:xh,QuadraticBezierCurve3:yh,Quaternion:Gt,QuaternionKeyframeTrack:ur,QuaternionLinearInterpolant:a0,RED_GREEN_RGTC2_Format:hu,RED_RGTC1_Format:Jp,REVISION:Yo,RGBADepthPacking:em,RGBAFormat:It,RGBAIntegerFormat:eh,RGBA_ASTC_10x10_Format:ru,RGBA_ASTC_10x5_Format:nu,RGBA_ASTC_10x6_Format:iu,RGBA_ASTC_10x8_Format:su,RGBA_ASTC_12x10_Format:au,RGBA_ASTC_12x12_Format:ou,RGBA_ASTC_4x4_Format:$c,RGBA_ASTC_5x4_Format:Jc,RGBA_ASTC_5x5_Format:Zc,RGBA_ASTC_6x5_Format:jc,RGBA_ASTC_6x6_Format:Kc,RGBA_ASTC_8x5_Format:Qc,RGBA_ASTC_8x6_Format:eu,RGBA_ASTC_8x8_Format:tu,RGBA_BPTC_Format:Io,RGBA_ETC2_EAC_Format:Yc,RGBA_PVRTC_2BPPV1_Format:qc,RGBA_PVRTC_4BPPV1_Format:Wc,RGBA_S3TC_DXT1_Format:Ro,RGBA_S3TC_DXT3_Format:Po,RGBA_S3TC_DXT5_Format:Lo,RGB_BPTC_SIGNED_Format:lu,RGB_BPTC_UNSIGNED_Format:cu,RGB_ETC1_Format:th,RGB_ETC2_Format:Xc,RGB_PVRTC_2BPPV1_Format:Vc,RGB_PVRTC_4BPPV1_Format:Hc,RGB_S3TC_DXT1_Format:Co,RGFormat:$p,RGIntegerFormat:Qu,RawShaderMaterial:$m,Ray:Ni,Raycaster:S0,Rec709Primaries:jr,RectAreaLight:f0,RedFormat:ju,RedIntegerFormat:Ku,ReinhardToneMapping:Fp,RenderTarget:dm,RepeatWrapping:fs,ReplaceStencilOp:Fg,ReverseSubtractEquation:mp,RingGeometry:xa,SIGNED_RED_GREEN_RGTC2_Format:du,SIGNED_RED_RGTC1_Format:uu,SRGBColorSpace:xt,SRGBTransfer:ct,Scene:ga,ShaderChunk:Xe,ShaderLib:An,ShaderMaterial:nn,ShadowMaterial:Ym,Shape:ds,ShapeGeometry:ml,ShapePath:pw,ShapeUtils:kn,ShortType:Wp,Skeleton:rl,SkeletonHelper:tw,SkinnedMesh:Im,Source:os,Sphere:zt,SphereGeometry:_s,Spherical:Mu,SphericalHarmonics3:p0,SplineCurve:Sh,SpotLight:c0,SpotLightHelper:ew,Sprite:Pm,SpriteMaterial:fh,SrcAlphaFactor:Fo,SrcAlphaSaturateFactor:bp,SrcColorFactor:gp,StaticCopyUsage:ev,StaticDrawUsage:Qr,StaticReadUsage:jg,StereoCamera:Rb,StreamCopyUsage:nv,StreamDrawUsage:Zg,StreamReadUsage:Qg,StringKeyframeTrack:ws,SubtractEquation:pp,SubtractiveBlending:Fc,TOUCH:es,TangentSpaceNormalMap:Di,TetrahedronGeometry:gl,Texture:Tt,TextureLoader:Sb,TorusGeometry:vl,TorusKnotGeometry:_l,Triangle:an,TriangleFanDrawMode:Og,TriangleStripDrawMode:Ng,TrianglesDrawMode:Dg,TubeGeometry:xl,TwoPassDoubleSide:Cg,UVMapping:$o,Uint16BufferAttribute:lh,Uint32BufferAttribute:Qo,Uint8BufferAttribute:Uv,Uint8ClampedBufferAttribute:Fv,Uniform:Ih,UniformsGroup:$b,UniformsLib:fe,UniformsUtils:gm,UnsignedByteType:Pn,UnsignedInt248Type:Ei,UnsignedIntType:ri,UnsignedShort4444Type:Ju,UnsignedShort5551Type:Zu,UnsignedShortType:Jo,VSMShadowMap:Nn,Vector2:K,Vector3:M,Vector4:tt,VectorKeyframeTrack:aa,VideoTexture:DS,WebGL1Renderer:Cm,WebGL3DRenderTarget:fm,WebGLArrayRenderTarget:bv,WebGLCoordinateSystem:Rn,WebGLCubeRenderTarget:_m,WebGLMultipleRenderTargets:wv,WebGLRenderTarget:gn,WebGLRenderer:Am,WebGLUtils:Tm,WebGPUCoordinateSystem:tr,WireframeGeometry:Xm,WrapAroundEnding:Jr,ZeroCurvatureEnding:rs,ZeroFactor:qu,ZeroSlopeEnding:as,ZeroStencilOp:Ug,_SRGBAFormat:zo,createCanvasElement:hm,sRGBEncoding:Ci},Symbol.toStringTag,{value:"Module"})),Ef={type:"change"},vc={type:"start"},Af={type:"end"},vo=new Ni,Cf=new ni,mw=Math.cos(70*Ti.DEG2RAD);class pE extends Vn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new M,this.cursor=new M,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",De),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",De),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Ef),n.update(),r=i.NONE},this.update=function(){const I=new M,ue=new Gt().setFromUnitVectors(e.up,new M(0,1,0)),Re=ue.clone().invert(),we=new M,oe=new Gt,O=new M,he=2*Math.PI;return function(Ue=null){const Oe=n.object.position;I.copy(Oe).sub(n.target),I.applyQuaternion(ue),o.setFromVector3(I),n.autoRotate&&r===i.NONE&&F(T(Ue)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Qe=n.minAzimuthAngle,et=n.maxAzimuthAngle;isFinite(Qe)&&isFinite(et)&&(Qe<-Math.PI?Qe+=he:Qe>Math.PI&&(Qe-=he),et<-Math.PI?et+=he:et>Math.PI&&(et-=he),Qe<=et?o.theta=Math.max(Qe,Math.min(et,o.theta)):o.theta=o.theta>(Qe+et)/2?Math.max(Qe,o.theta):Math.min(et,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&b||n.object.isOrthographicCamera?o.radius=Z(o.radius):o.radius=Z(o.radius*c),I.setFromSpherical(o),I.applyQuaternion(Re),Oe.copy(n.target).add(I),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let gt=!1;if(n.zoomToCursor&&b){let St=null;if(n.object.isPerspectiveCamera){const rt=I.length();St=Z(rt*c);const Et=rt-St;n.object.position.addScaledVector(y,Et),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const rt=new M(A.x,A.y,0);rt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),gt=!0;const Et=new M(A.x,A.y,0);Et.unproject(n.object),n.object.position.sub(Et).add(rt),n.object.updateMatrixWorld(),St=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;St!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(St).add(n.object.position):(vo.origin.copy(n.object.position),vo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(vo.direction))<mw?e.lookAt(n.target):(Cf.setFromNormalAndCoplanarPoint(n.object.up,n.target),vo.intersectPlane(Cf,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),gt=!0);return c=1,b=!1,gt||we.distanceToSquared(n.object.position)>a||8*(1-oe.dot(n.object.quaternion))>a||O.distanceToSquared(n.target)>0?(n.dispatchEvent(Ef),we.copy(n.object.position),oe.copy(n.object.quaternion),O.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",nt),n.domElement.removeEventListener("pointerdown",C),n.domElement.removeEventListener("pointercancel",G),n.domElement.removeEventListener("wheel",ne),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",G),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",De),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const a=1e-6,o=new Mu,l=new Mu;let c=1;const u=new M,h=new K,d=new K,f=new K,g=new K,v=new K,p=new K,m=new K,x=new K,_=new K,y=new M,A=new K;let b=!1;const E=[],L={};let S=!1;function T(I){return I!==null?2*Math.PI/60*n.autoRotateSpeed*I:2*Math.PI/60/60*n.autoRotateSpeed}function P(I){const ue=Math.abs(I*.01);return Math.pow(.95,n.zoomSpeed*ue)}function F(I){l.theta-=I}function B(I){l.phi-=I}const D=function(){const I=new M;return function(Re,we){I.setFromMatrixColumn(we,0),I.multiplyScalar(-Re),u.add(I)}}(),U=function(){const I=new M;return function(Re,we){n.screenSpacePanning===!0?I.setFromMatrixColumn(we,1):(I.setFromMatrixColumn(we,0),I.crossVectors(n.object.up,I)),I.multiplyScalar(Re),u.add(I)}}(),k=function(){const I=new M;return function(Re,we){const oe=n.domElement;if(n.object.isPerspectiveCamera){const O=n.object.position;I.copy(O).sub(n.target);let he=I.length();he*=Math.tan(n.object.fov/2*Math.PI/180),D(2*Re*he/oe.clientHeight,n.object.matrix),U(2*we*he/oe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(D(Re*(n.object.right-n.object.left)/n.object.zoom/oe.clientWidth,n.object.matrix),U(we*(n.object.top-n.object.bottom)/n.object.zoom/oe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function H(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function z(I,ue){if(!n.zoomToCursor)return;b=!0;const Re=n.domElement.getBoundingClientRect(),we=I-Re.left,oe=ue-Re.top,O=Re.width,he=Re.height;A.x=we/O*2-1,A.y=-(oe/he)*2+1,y.set(A.x,A.y,1).unproject(n.object).sub(n.object.position).normalize()}function Z(I){return Math.max(n.minDistance,Math.min(n.maxDistance,I))}function J(I){h.set(I.clientX,I.clientY)}function te(I){z(I.clientX,I.clientX),m.set(I.clientX,I.clientY)}function W(I){g.set(I.clientX,I.clientY)}function Q(I){d.set(I.clientX,I.clientY),f.subVectors(d,h).multiplyScalar(n.rotateSpeed);const ue=n.domElement;F(2*Math.PI*f.x/ue.clientHeight),B(2*Math.PI*f.y/ue.clientHeight),h.copy(d),n.update()}function ie(I){x.set(I.clientX,I.clientY),_.subVectors(x,m),_.y>0?H(P(_.y)):_.y<0&&q(P(_.y)),m.copy(x),n.update()}function pe(I){v.set(I.clientX,I.clientY),p.subVectors(v,g).multiplyScalar(n.panSpeed),k(p.x,p.y),g.copy(v),n.update()}function de(I){z(I.clientX,I.clientY),I.deltaY<0?q(P(I.deltaY)):I.deltaY>0&&H(P(I.deltaY)),n.update()}function Ee(I){let ue=!1;switch(I.code){case n.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?B(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,n.keyPanSpeed),ue=!0;break;case n.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?B(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,-n.keyPanSpeed),ue=!0;break;case n.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(n.keyPanSpeed,0),ue=!0;break;case n.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(-n.keyPanSpeed,0),ue=!0;break}ue&&(I.preventDefault(),n.update())}function Le(I){if(E.length===1)h.set(I.pageX,I.pageY);else{const ue=ye(I),Re=.5*(I.pageX+ue.x),we=.5*(I.pageY+ue.y);h.set(Re,we)}}function xe(I){if(E.length===1)g.set(I.pageX,I.pageY);else{const ue=ye(I),Re=.5*(I.pageX+ue.x),we=.5*(I.pageY+ue.y);g.set(Re,we)}}function Ae(I){const ue=ye(I),Re=I.pageX-ue.x,we=I.pageY-ue.y,oe=Math.sqrt(Re*Re+we*we);m.set(0,oe)}function N(I){n.enableZoom&&Ae(I),n.enablePan&&xe(I)}function le(I){n.enableZoom&&Ae(I),n.enableRotate&&Le(I)}function j(I){if(E.length==1)d.set(I.pageX,I.pageY);else{const Re=ye(I),we=.5*(I.pageX+Re.x),oe=.5*(I.pageY+Re.y);d.set(we,oe)}f.subVectors(d,h).multiplyScalar(n.rotateSpeed);const ue=n.domElement;F(2*Math.PI*f.x/ue.clientHeight),B(2*Math.PI*f.y/ue.clientHeight),h.copy(d)}function ce(I){if(E.length===1)v.set(I.pageX,I.pageY);else{const ue=ye(I),Re=.5*(I.pageX+ue.x),we=.5*(I.pageY+ue.y);v.set(Re,we)}p.subVectors(v,g).multiplyScalar(n.panSpeed),k(p.x,p.y),g.copy(v)}function ee(I){const ue=ye(I),Re=I.pageX-ue.x,we=I.pageY-ue.y,oe=Math.sqrt(Re*Re+we*we);x.set(0,oe),_.set(0,Math.pow(x.y/m.y,n.zoomSpeed)),H(_.y),m.copy(x);const O=(I.pageX+ue.x)*.5,he=(I.pageY+ue.y)*.5;z(O,he)}function Ce(I){n.enableZoom&&ee(I),n.enablePan&&ce(I)}function ve(I){n.enableZoom&&ee(I),n.enableRotate&&j(I)}function C(I){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(I.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",G)),Ze(I),I.pointerType==="touch"?Ve(I):ae(I))}function w(I){n.enabled!==!1&&(I.pointerType==="touch"?re(I):se(I))}function G(I){ke(I),E.length===0&&(n.domElement.releasePointerCapture(I.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",G)),n.dispatchEvent(Af),r=i.NONE}function ae(I){let ue;switch(I.button){case 0:ue=n.mouseButtons.LEFT;break;case 1:ue=n.mouseButtons.MIDDLE;break;case 2:ue=n.mouseButtons.RIGHT;break;default:ue=-1}switch(ue){case Qi.DOLLY:if(n.enableZoom===!1)return;te(I),r=i.DOLLY;break;case Qi.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enablePan===!1)return;W(I),r=i.PAN}else{if(n.enableRotate===!1)return;J(I),r=i.ROTATE}break;case Qi.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enableRotate===!1)return;J(I),r=i.ROTATE}else{if(n.enablePan===!1)return;W(I),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(vc)}function se(I){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;Q(I);break;case i.DOLLY:if(n.enableZoom===!1)return;ie(I);break;case i.PAN:if(n.enablePan===!1)return;pe(I);break}}function ne(I){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(I.preventDefault(),n.dispatchEvent(vc),de(Te(I)),n.dispatchEvent(Af))}function Te(I){const ue=I.deltaMode,Re={clientX:I.clientX,clientY:I.clientY,deltaY:I.deltaY};switch(ue){case 1:Re.deltaY*=16;break;case 2:Re.deltaY*=100;break}return I.ctrlKey&&!S&&(Re.deltaY*=10),Re}function me(I){I.key==="Control"&&(S=!0,document.addEventListener("keyup",Se,{passive:!0,capture:!0}))}function Se(I){I.key==="Control"&&(S=!1,document.removeEventListener("keyup",Se,{passive:!0,capture:!0}))}function De(I){n.enabled===!1||n.enablePan===!1||Ee(I)}function Ve(I){switch(Ie(I),E.length){case 1:switch(n.touches.ONE){case es.ROTATE:if(n.enableRotate===!1)return;Le(I),r=i.TOUCH_ROTATE;break;case es.PAN:if(n.enablePan===!1)return;xe(I),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case es.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;N(I),r=i.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;le(I),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(vc)}function re(I){switch(Ie(I),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;j(I),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;ce(I),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ce(I),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ve(I),n.update();break;default:r=i.NONE}}function nt(I){n.enabled!==!1&&I.preventDefault()}function Ze(I){E.push(I.pointerId)}function ke(I){delete L[I.pointerId];for(let ue=0;ue<E.length;ue++)if(E[ue]==I.pointerId){E.splice(ue,1);return}}function Ie(I){let ue=L[I.pointerId];ue===void 0&&(ue=new K,L[I.pointerId]=ue),ue.set(I.pageX,I.pageY)}function ye(I){const ue=I.pointerId===E[0]?E[1]:E[0];return L[ue]}n.domElement.addEventListener("contextmenu",nt),n.domElement.addEventListener("pointerdown",C),n.domElement.addEventListener("pointercancel",G),n.domElement.addEventListener("wheel",ne,{passive:!1}),document.addEventListener("keydown",me,{passive:!0,capture:!0}),this.update()}}const Ri=(s,e,t)=>Math.max(e,Math.min(t,s)),mE=(s,e,t=1)=>Math.acos(Ri(s.dot(e),-1,1))*t;function _c(s,e,t,n=new M){const i=2*e-1,r=2*t-1;switch(s){case 0:n.set(i,r,1);break;case 1:n.set(-i,r,-1);break;case 2:n.set(1,r,-i);break;case 3:n.set(-1,r,i);break;case 4:n.set(i,1,-r);break;case 5:n.set(i,-1,r);break;default:throw new Error("Invalid spherical paint face.")}return n.normalize()}function Rf(s){const e=Math.abs(s.x),t=Math.abs(s.y),n=Math.abs(s.z);if(!Number.isFinite(e+t+n)||Math.max(e,t,n)===0)throw new Error("Paint requires a finite nonzero direction.");let i,r,a;return n>=e&&n>=t?(i=s.z>=0?0:1,r=(i===0?s.x:-s.x)/n,a=s.y/n):e>=t?(i=s.x>=0?2:3,r=(i===2?-s.z:s.z)/e,a=s.y/e):(i=s.y>=0?4:5,r=s.x/t,a=(i===4?-s.z:s.z)/t),{face:i,u:Ri((r+1)/2,0,1),v:Ri((a+1)/2,0,1)}}function Tu(s,e=0,t=null){const n=t?t.clone().addScaledVector(s,-t.dot(s)).normalize():new M().crossVectors(Math.abs(s.y)<.9?new M(0,1,0):new M(0,0,1),s).normalize();n.lengthSq()<.5&&n.crossVectors(new M(1,0,0),s).normalize();const i=new M().crossVectors(s,n).normalize();return{east:n.clone().multiplyScalar(Math.cos(e)).addScaledVector(i,Math.sin(e)),north:i.clone().multiplyScalar(Math.cos(e)).addScaledVector(n,-Math.sin(e))}}function w0(s,e,t,n,i,r,a=new M){const o=Math.hypot(n,i);if(o<1e-12)return a.copy(s);const l=o/r;return a.copy(s).multiplyScalar(Math.cos(l)).addScaledVector(e,Math.sin(l)*n/o).addScaledVector(t,Math.sin(l)*i/o).normalize()}const gw=s=>s==="ellipse"?.45:s==="ribbon"?.18:1,vw=(s,e=0)=>.82+.1*Math.sin(s*3+e)+.08*Math.cos(s*5-e);function _w(s=0,e=.55){return Array.from({length:7},(t,n)=>{const i=n*2.3999632297+s,r=n===0?0:Math.sqrt(n/7)*e;return{x:Math.cos(i)*r,y:Math.sin(i)*r,radius:.22}})}function xw(s,e,t,{radius:n,planetRadius:i,falloff:r=.75,shape:a="round",seed:o=0,scatter:l=.55}){const c=Ri(e.dot(s),-1,1),h=Math.acos(c)*i;if(h>n)return 0;const d=Math.sqrt(Math.max(1-c*c,0)),f=d>1e-10?h/(d*n):0,g=s.dot(t.east)*f,v=s.dot(t.north)*f;let p=h/n;if((a==="ellipse"||a==="ribbon")&&(p=Math.hypot(g,v/gw(a))),a==="organic"&&(p/=vw(Math.atan2(v,g),o)),a==="scatter"&&(p=Math.min(..._w(o,l).map(x=>Math.hypot(g-x.x,v-x.y)/x.radius))),p>=1)return 0;if(r<=0||p<=1-r)return 1;const m=Ri((1-p)/r,0,1);return m*m*(3-2*m)}function yw(s,e,t=new M){const{east:n,north:i}=Tu(e),r=2e-4,a=(c,u)=>{const h=w0(e,n,i,c,u,1);return h.multiplyScalar(s.getSurfaceRadius(h))},o=a(r,0).sub(a(-r,0)),l=a(0,r).sub(a(0,-r));return t.crossVectors(o,l).normalize()}function M0(s,e){if(s.params.mode!=="planet")return null;s.updateWorldMatrix(!0,!1);const t=s.matrixWorld.clone().invert(),n=e.clone().applyMatrix4(t),i=s.params.radius+Math.abs(s.params.heightScale)*2+s.paintLayers.maxHeight,r=n.origin.dot(n.direction),a=n.origin.lengthSq()-i*i,o=r*r-a;if(o<0)return null;const l=Math.max(0,-r-Math.sqrt(o)),c=-r+Math.sqrt(o);if(c<l)return null;const u=new M,h=new M,d=p=>{n.at(p,u);const m=u.length();return m<1e-9?-s.params.radius:(h.copy(u).divideScalar(m),m-s.getSurfaceRadius(h))},f=Math.min(4096,Math.max(96,Math.ceil((c-l)/(s.params.radius/s.paintLayers.resolution))));let g=l,v=d(l);for(let p=1;p<=f;p++){const m=l+(c-l)*p/f,x=d(m);if(v>=0&&x<=0){let _=g,y=m;for(let L=0;L<22;L++){const S=(_+y)/2;d(S)>0?_=S:y=S}const A=n.at((_+y)/2,new M),b=A.clone().normalize(),E=A.clone().applyMatrix4(s.matrixWorld);return{direction:b,localPosition:A,worldPosition:E,elevation:A.length()-s.params.radius,normal:yw(s,b),distance:e.origin.distanceTo(E)}}g=m,v=x}return null}class gE{constructor({planet:e,camera:t,domElement:n}){Object.assign(this,{planet:e,camera:t,domElement:n}),this.raycaster=new S0}pickEvent(e){const t=this.domElement.getBoundingClientRect();return t.width<=0||t.height<=0||e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom?null:(this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new K((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.camera),M0(this.planet,this.raycaster.ray))}}var Ct=Uint8Array,pn=Uint16Array,Dh=Int32Array,Sl=new Ct([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bl=new Ct([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Eu=new Ct([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),T0=function(s,e){for(var t=new pn(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new Dh(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},E0=T0(Sl,2),A0=E0.b,Au=E0.r;A0[28]=258,Au[258]=28;var C0=T0(bl,0),Sw=C0.b,Pf=C0.r,Cu=new pn(32768);for(var ht=0;ht<32768;++ht){var Si=(ht&43690)>>1|(ht&21845)<<1;Si=(Si&52428)>>2|(Si&13107)<<2,Si=(Si&61680)>>4|(Si&3855)<<4,Cu[ht]=((Si&65280)>>8|(Si&255)<<8)>>1}var Gn=function(s,e,t){for(var n=s.length,i=0,r=new pn(e);i<n;++i)s[i]&&++r[s[i]-1];var a=new pn(e);for(i=1;i<e;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(t){o=new pn(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=e-s[i],h=a[s[i]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[Cu[h]>>l]=c}else for(o=new pn(n),i=0;i<n;++i)s[i]&&(o[i]=Cu[a[s[i]-1]++]>>15-s[i]);return o},Ii=new Ct(288);for(var ht=0;ht<144;++ht)Ii[ht]=8;for(var ht=144;ht<256;++ht)Ii[ht]=9;for(var ht=256;ht<280;++ht)Ii[ht]=7;for(var ht=280;ht<288;++ht)Ii[ht]=8;var ca=new Ct(32);for(var ht=0;ht<32;++ht)ca[ht]=5;var bw=Gn(Ii,9,0),ww=Gn(Ii,9,1),Mw=Gn(ca,5,0),Tw=Gn(ca,5,1),xc=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},Mn=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},yc=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Nh=function(s){return(s+7)/8|0},wl=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new Ct(s.subarray(e,t))},Ew=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Kt=function(s,e,t){var n=new Error(e||Ew[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Kt),!t)throw n;return n},Aw=function(s,e,t,n){var i=s.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new Ct(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Ct(i*3));var c=function(Ae){var N=t.length;if(Ae>N){var le=new Ct(Math.max(N*2,Ae));le.set(t),t=le}},u=e.f||0,h=e.p||0,d=e.b||0,f=e.l,g=e.d,v=e.m,p=e.n,m=i*8;do{if(!f){u=Mn(s,h,1);var x=Mn(s,h+1,3);if(h+=3,x)if(x==1)f=ww,g=Tw,v=9,p=5;else if(x==2){var b=Mn(s,h,31)+257,E=Mn(s,h+10,15)+4,L=b+Mn(s,h+5,31)+1;h+=14;for(var S=new Ct(L),T=new Ct(19),P=0;P<E;++P)T[Eu[P]]=Mn(s,h+P*3,7);h+=E*3;for(var F=xc(T),B=(1<<F)-1,D=Gn(T,F,1),P=0;P<L;){var U=D[Mn(s,h,B)];h+=U&15;var _=U>>4;if(_<16)S[P++]=_;else{var k=0,H=0;for(_==16?(H=3+Mn(s,h,3),h+=2,k=S[P-1]):_==17?(H=3+Mn(s,h,7),h+=3):_==18&&(H=11+Mn(s,h,127),h+=7);H--;)S[P++]=k}}var q=S.subarray(0,b),z=S.subarray(b);v=xc(q),p=xc(z),f=Gn(q,v,1),g=Gn(z,p,1)}else Kt(1);else{var _=Nh(h)+4,y=s[_-4]|s[_-3]<<8,A=_+y;if(A>i){l&&Kt(0);break}o&&c(d+y),t.set(s.subarray(_,A),d),e.b=d+=y,e.p=h=A*8,e.f=u;continue}if(h>m){l&&Kt(0);break}}o&&c(d+131072);for(var Z=(1<<v)-1,J=(1<<p)-1,te=h;;te=h){var k=f[yc(s,h)&Z],W=k>>4;if(h+=k&15,h>m){l&&Kt(0);break}if(k||Kt(2),W<256)t[d++]=W;else if(W==256){te=h,f=null;break}else{var Q=W-254;if(W>264){var P=W-257,ie=Sl[P];Q=Mn(s,h,(1<<ie)-1)+A0[P],h+=ie}var pe=g[yc(s,h)&J],de=pe>>4;pe||Kt(3),h+=pe&15;var z=Sw[de];if(de>3){var ie=bl[de];z+=yc(s,h)&(1<<ie)-1,h+=ie}if(h>m){l&&Kt(0);break}o&&c(d+131072);var Ee=d+Q;if(d<z){var Le=r-z,xe=Math.min(z,Ee);for(Le+d<0&&Kt(3);d<xe;++d)t[d]=n[Le+d]}for(;d<Ee;++d)t[d]=t[d-z]}}e.l=f,e.p=te,e.b=d,e.f=u,f&&(u=1,e.m=v,e.d=g,e.n=p)}while(!u);return d!=t.length&&a?wl(t,0,d):t.subarray(0,d)},Qn=function(s,e,t){t<<=e&7;var n=e/8|0;s[n]|=t,s[n+1]|=t>>8},Tr=function(s,e,t){t<<=e&7;var n=e/8|0;s[n]|=t,s[n+1]|=t>>8,s[n+2]|=t>>16},Sc=function(s,e){for(var t=[],n=0;n<s.length;++n)s[n]&&t.push({s:n,f:s[n]});var i=t.length,r=t.slice();if(!i)return{t:P0,l:0};if(i==1){var a=new Ct(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(A,b){return A.f-b.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],c=0,u=1,h=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};u!=i-1;)o=t[t[c].f<t[h].f?c++:h++],l=t[c!=u&&t[c].f<t[h].f?c++:h++],t[u++]={s:-1,f:o.f+l.f,l:o,r:l};for(var d=r[0].s,n=1;n<i;++n)r[n].s>d&&(d=r[n].s);var f=new pn(d+1),g=Ru(t[u-1],f,0);if(g>e){var n=0,v=0,p=g-e,m=1<<p;for(r.sort(function(b,E){return f[E.s]-f[b.s]||b.f-E.f});n<i;++n){var x=r[n].s;if(f[x]>e)v+=m-(1<<g-f[x]),f[x]=e;else break}for(v>>=p;v>0;){var _=r[n].s;f[_]<e?v-=1<<e-f[_]++-1:++n}for(;n>=0&&v;--n){var y=r[n].s;f[y]==e&&(--f[y],++v)}g=e}return{t:new Ct(f),l:g}},Ru=function(s,e,t){return s.s==-1?Math.max(Ru(s.l,e,t+1),Ru(s.r,e,t+1)):e[s.s]=t},Lf=function(s){for(var e=s.length;e&&!s[--e];);for(var t=new pn(++e),n=0,i=s[0],r=1,a=function(l){t[n++]=l},o=1;o<=e;++o)if(s[o]==i&&o!=e)++r;else{if(!i&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(i),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(i);r=1,i=s[o]}return{c:t.subarray(0,n),n:e}},Er=function(s,e){for(var t=0,n=0;n<e.length;++n)t+=s[n]*e[n];return t},R0=function(s,e,t){var n=t.length,i=Nh(e+2);s[i]=n&255,s[i+1]=n>>8,s[i+2]=s[i]^255,s[i+3]=s[i+1]^255;for(var r=0;r<n;++r)s[i+r+4]=t[r];return(i+4+n)*8},If=function(s,e,t,n,i,r,a,o,l,c,u){Qn(e,u++,t),++i[256];for(var h=Sc(i,15),d=h.t,f=h.l,g=Sc(r,15),v=g.t,p=g.l,m=Lf(d),x=m.c,_=m.n,y=Lf(v),A=y.c,b=y.n,E=new pn(19),L=0;L<x.length;++L)++E[x[L]&31];for(var L=0;L<A.length;++L)++E[A[L]&31];for(var S=Sc(E,7),T=S.t,P=S.l,F=19;F>4&&!T[Eu[F-1]];--F);var B=c+5<<3,D=Er(i,Ii)+Er(r,ca)+a,U=Er(i,d)+Er(r,v)+a+14+3*F+Er(E,T)+2*E[16]+3*E[17]+7*E[18];if(l>=0&&B<=D&&B<=U)return R0(e,u,s.subarray(l,l+c));var k,H,q,z;if(Qn(e,u,1+(U<D)),u+=2,U<D){k=Gn(d,f,0),H=d,q=Gn(v,p,0),z=v;var Z=Gn(T,P,0);Qn(e,u,_-257),Qn(e,u+5,b-1),Qn(e,u+10,F-4),u+=14;for(var L=0;L<F;++L)Qn(e,u+3*L,T[Eu[L]]);u+=3*F;for(var J=[x,A],te=0;te<2;++te)for(var W=J[te],L=0;L<W.length;++L){var Q=W[L]&31;Qn(e,u,Z[Q]),u+=T[Q],Q>15&&(Qn(e,u,W[L]>>5&127),u+=W[L]>>12)}}else k=bw,H=Ii,q=Mw,z=ca;for(var L=0;L<o;++L){var ie=n[L];if(ie>255){var Q=ie>>18&31;Tr(e,u,k[Q+257]),u+=H[Q+257],Q>7&&(Qn(e,u,ie>>23&31),u+=Sl[Q]);var pe=ie&31;Tr(e,u,q[pe]),u+=z[pe],pe>3&&(Tr(e,u,ie>>5&8191),u+=bl[pe])}else Tr(e,u,k[ie]),u+=H[ie]}return Tr(e,u,k[256]),u+H[256]},Cw=new Dh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),P0=new Ct(0),Rw=function(s,e,t,n,i,r){var a=r.z||s.length,o=new Ct(n+a+5*(1+Math.ceil(a/7e3))+i),l=o.subarray(n,o.length-i),c=r.l,u=(r.r||0)&7;if(e){u&&(l[0]=r.r>>3);for(var h=Cw[e-1],d=h>>13,f=h&8191,g=(1<<t)-1,v=r.p||new pn(32768),p=r.h||new pn(g+1),m=Math.ceil(t/3),x=2*m,_=function(j){return(s[j]^s[j+1]<<m^s[j+2]<<x)&g},y=new Dh(25e3),A=new pn(288),b=new pn(32),E=0,L=0,S=r.i||0,T=0,P=r.w||0,F=0;S+2<a;++S){var B=_(S),D=S&32767,U=p[B];if(v[D]=U,p[B]=D,P<=S){var k=a-S;if((E>7e3||T>24576)&&(k>423||!c)){u=If(s,l,0,y,A,b,L,T,F,S-F,u),T=E=L=0,F=S;for(var H=0;H<286;++H)A[H]=0;for(var H=0;H<30;++H)b[H]=0}var q=2,z=0,Z=f,J=D-U&32767;if(k>2&&B==_(S-J))for(var te=Math.min(d,k)-1,W=Math.min(32767,S),Q=Math.min(258,k);J<=W&&--Z&&D!=U;){if(s[S+q]==s[S+q-J]){for(var ie=0;ie<Q&&s[S+ie]==s[S+ie-J];++ie);if(ie>q){if(q=ie,z=J,ie>te)break;for(var pe=Math.min(J,ie-2),de=0,H=0;H<pe;++H){var Ee=S-J+H&32767,Le=v[Ee],xe=Ee-Le&32767;xe>de&&(de=xe,U=Ee)}}}D=U,U=v[D],J+=D-U&32767}if(z){y[T++]=268435456|Au[q]<<18|Pf[z];var Ae=Au[q]&31,N=Pf[z]&31;L+=Sl[Ae]+bl[N],++A[257+Ae],++b[N],P=S+q,++E}else y[T++]=s[S],++A[s[S]]}}for(S=Math.max(S,P);S<a;++S)y[T++]=s[S],++A[s[S]];u=If(s,l,c,y,A,b,L,T,F,S-F,u),c||(r.r=u&7|l[u/8|0]<<3,u-=7,r.h=p,r.p=v,r.i=S,r.w=P)}else{for(var S=r.w||0;S<a+c;S+=65535){var le=S+65535;le>=a&&(l[u/8|0]=c,le=a),u=R0(l,u+1,s.subarray(S,le))}r.i=a}return wl(o,0,n+Nh(u)+i)},Pw=function(){for(var s=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;s[e]=t}return s}(),Lw=function(){var s=-1;return{p:function(e){for(var t=s,n=0;n<e.length;++n)t=Pw[t&255^e[n]]^t>>>8;s=t},d:function(){return~s}}},L0=function(){var s=1,e=0;return{p:function(t){for(var n=s,i=e,r=t.length|0,a=0;a!=r;){for(var o=Math.min(a+2655,r);a<o;++a)i+=n+=t[a];n=(n&65535)+15*(n>>16),i=(i&65535)+15*(i>>16)}s=n,e=i},d:function(){return s%=65521,e%=65521,(s&255)<<24|(s&65280)<<8|(e&255)<<8|e>>8}}},I0=function(s,e,t,n,i){if(!i&&(i={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),a=new Ct(r.length+s.length);a.set(r),a.set(s,r.length),s=a,i.w=r.length}return Rw(s,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(s.length)))*1.5):20:12+e.mem,t,n,i)},D0=function(s,e){var t={};for(var n in s)t[n]=s[n];for(var n in e)t[n]=e[n];return t},Pt=function(s,e,t){for(;t;++e)s[e]=t,t>>>=8},Iw=function(s,e){var t=e.level,n=t==0?0:t<6?1:t==9?3:2;if(s[0]=120,s[1]=n<<6|(e.dictionary&&32),s[1]|=31-(s[0]<<8|s[1])%31,e.dictionary){var i=L0();i.p(e.dictionary),Pt(s,2,i.d())}},Dw=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&Kt(6,"invalid zlib data"),(s[1]>>5&1)==+!e&&Kt(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function Nw(s,e){return I0(s,e||{},0,0)}function Ow(s,e){e||(e={});var t=L0();t.p(s);var n=I0(s,e,e.dictionary?6:2,4);return Iw(n,e),Pt(n,n.length-4,t.d()),n}function N0(s,e){return Aw(s.subarray(Dw(s,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var O0=function(s,e,t,n){for(var i in s){var r=s[i],a=e+i,o=n;Array.isArray(r)&&(o=D0(n,r[1]),r=r[0]),ArrayBuffer.isView(r)?t[a]=[r,o]:(t[a+="/"]=[new Ct(0),o],O0(r,a,t,n))}},Df=typeof TextEncoder<"u"&&new TextEncoder,Pu=typeof TextDecoder<"u"&&new TextDecoder,Uw=0;try{Pu.decode(P0,{stream:!0}),Uw=1}catch{}var Fw=function(s){for(var e="",t=0;;){var n=s[t++],i=(n>127)+(n>223)+(n>239);if(t+i>s.length)return{s:e,r:wl(s,t-1)};i?i==3?(n=((n&15)<<18|(s[t++]&63)<<12|(s[t++]&63)<<6|s[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|s[t++]&63):e+=String.fromCharCode((n&15)<<12|(s[t++]&63)<<6|s[t++]&63):e+=String.fromCharCode(n)}};function Nf(s,e){var t;if(Df)return Df.encode(s);for(var n=s.length,i=new Ct(s.length+(s.length>>1)),r=0,a=function(c){i[r++]=c},t=0;t<n;++t){if(r+5>i.length){var o=new Ct(r+8+(n-t<<1));o.set(i),i=o}var l=s.charCodeAt(t);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|s.charCodeAt(++t)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return wl(i,0,r)}function vE(s,e){var t;if(Pu)return Pu.decode(s);var n=Fw(s),i=n.s,t=n.r;return t.length&&Kt(8),i}var Lu=function(s){var e=0;if(s)for(var t in s){var n=s[t].length;n>65535&&Kt(9),e+=n+4}return e},Of=function(s,e,t,n,i,r,a,o){var l=n.length,c=t.extra,u=o&&o.length,h=Lu(c);Pt(s,e,a!=null?33639248:67324752),e+=4,a!=null&&(s[e++]=20,s[e++]=t.os),s[e]=20,e+=2,s[e++]=t.flag<<1|(r<0&&8),s[e++]=i&&8,s[e++]=t.compression&255,s[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),f=d.getFullYear()-1980;if((f<0||f>119)&&Kt(10),Pt(s,e,f<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,r!=-1&&(Pt(s,e,t.crc),Pt(s,e+4,r<0?-r-2:r),Pt(s,e+8,t.size)),Pt(s,e+12,l),Pt(s,e+14,h),e+=16,a!=null&&(Pt(s,e,u),Pt(s,e+6,t.attrs),Pt(s,e+10,a),e+=14),s.set(n,e),e+=l,h)for(var g in c){var v=c[g],p=v.length;Pt(s,e,+g),Pt(s,e+2,p),s.set(v,e+4),e+=4+p}return u&&(s.set(o,e),e+=u),e},Bw=function(s,e,t,n,i){Pt(s,e,101010256),Pt(s,e+8,t),Pt(s,e+10,t),Pt(s,e+12,n),Pt(s,e+16,i)};function _E(s,e){e||(e={});var t={},n=[];O0(s,"",t,e);var i=0,r=0;for(var a in t){var o=t[a],l=o[0],c=o[1],u=c.level==0?0:8,h=Nf(a),d=h.length,f=c.comment,g=f&&Nf(f),v=g&&g.length,p=Lu(c.extra);d>65535&&Kt(11);var m=u?Nw(l,c):l,x=m.length,_=Lw();_.p(l),n.push(D0(c,{size:l.length,crc:_.d(),c:m,f:h,m:g,u:d!=a.length||g&&f.length!=v,o:i,compression:u})),i+=30+d+p+x,r+=76+2*(d+p)+(v||0)+x}for(var y=new Ct(r+22),A=i,b=r-i,E=0;E<n.length;++E){var h=n[E];Of(y,h.o,h,h.f,h.u,h.c.length);var L=30+h.f.length+Lu(h.extra);y.set(h.c,h.o+L),Of(y,i,h,h.f,h.u,h.c.length,h.o,h.m),i+=16+L+(h.m?h.m.length:0)}return Bw(y,i,n.length,b,A),y}const Uf=Object.freeze(["coast","sand","vegetation","rock","snow"]),Ff=new Map,Ft=16,Zt=6,bc=3+Ft*Ft*Zt*4,zw=s=>{let e="";for(let t=0;t<s.length;t+=8192)e+=String.fromCharCode(...s.subarray(t,t+8192));return btoa(e)},kw=s=>Uint8Array.from(atob(s),e=>e.charCodeAt(0)),Bf=s=>Number.isInteger(s)&&s>=16&&s<=512;class Gw{constructor({resolution:e=256,uniforms:t={},onChange:n}={}){if(!Bf(e))throw new Error("Paint resolution must be an integer from 16 to 512.");this.uniforms=t,this.onChange=n,this.revision=0,this.dirtyFaces=new Set,this.resolution=e,this.side=e+1,this.faces=[],this.textures=[],this.tiles=[],this.maxHeight=0,this.nonzeroCount=0,this._serialized=null,this.uniforms.uPaintFaces??={value:null},this.dirtyBounds=[],this._rendererRevisions=new WeakMap,this._uploadedRevision=-1,this.uniforms.uPaintResolution??={value:e},this.uniforms.uPaintActive??={value:0}}_ensure(){this.faces.length||this._allocate(this.resolution)}_allocate(e){this.textures?.forEach(r=>r.dispose()),this.resolution=e,this.side=e+1;const t=this.side*this.side;this.faces=Array.from({length:6},()=>new Float32Array(t*Zt));const n=new Float32Array(t*8*6);this._rendererRevisions=new WeakMap,this._uploadedRevision=-1,this.texture=new da(n,this.side,this.side*2,6),this.texture.type=Qt,this.texture.format=It,this.texture.minFilter=this.texture.magFilter=ut,this.texture.needsUpdate=!0,this.textures=[this.texture],this.faceGPU=this.faces.map((r,a)=>n.subarray(a*t*8,(a+1)*t*8)),this.dirtyBounds=[];const i=Ff.get(e);this.tiles=i?.tiles??[],this.directions=i?.directions??this.faces.map((r,a)=>{const o=new Float64Array(t*3),l=new M;for(let c=0;c<this.side;c++)for(let u=0;u<this.side;u++)_c(a,u/e,c/e,l).toArray(o,(c*this.side+u)*3);for(let c=0;c<this.side;c+=Ft)for(let u=0;u<this.side;u+=Ft){const h=Math.min(u+Ft-1,e),d=Math.min(c+Ft-1,e),f=_c(a,(u+h)/(2*e),(c+d)/(2*e)),g=Math.max(...[[u,c],[h,c],[u,d],[h,d]].map(([v,p])=>Math.acos(Ri(f.dot(_c(a,v/e,p/e)),-1,1))));this.tiles.push({face:a,x:u,y:c,x1:h,y1:d,center:f,alpha:g})}return o}),i||Ff.set(e,{tiles:this.tiles,directions:this.directions}),this.uniforms.uPaintFaces.value=this.texture,this.uniforms.uPaintResolution??={value:e},this.uniforms.uPaintResolution.value=e,this.uniforms.uPaintActive??={value:0},this.uniforms.uPaintActive.value=0,this.maxHeight=0,this.nonzeroCount=0,this._serialized=null,this.dirtyFaces.clear()}sample(e,t=0){const{face:n,u:i,v:r}=Rf(e);if(!this.faces.length)return 0;const a=i*this.resolution,o=r*this.resolution,l=Math.floor(a),c=Math.floor(o),u=Math.min(l+1,this.resolution),h=Math.min(c+1,this.resolution),d=a-l,f=o-c,g=this.faces[n],v=(p,m)=>g[(m*this.side+p)*Zt+t];return(v(l,c)*(1-d)+v(u,c)*d)*(1-f)+(v(l,h)*(1-d)+v(u,h)*d)*f}sampleHeightOffset(e){return this.sample(e)}sampleMaterials(e){return Uf.map((t,n)=>this.sample(e,n+1))}isEmpty(){return!this.uniforms.uPaintActive.value}_write(e,t,n,i){const r=this.faces[e],a=t*Zt+n;if(i=Math.fround(i),r[a]===i)return!1;r[a]===0&&i!==0&&this.nonzeroCount++,r[a]!==0&&i===0&&this.nonzeroCount--,r[a]=i;const o=this.faceGPU[e],l=this.side*this.side;o[n<4?t*4+n:(l+t)*4+n-4]=i,this.dirtyFaces.add(e);const c=t%this.side,u=Math.floor(t/this.side),h=this.dirtyBounds[e];return h?(h.x0=Math.min(h.x0,c),h.y0=Math.min(h.y0,u),h.x1=Math.max(h.x1,c),h.y1=Math.max(h.y1,u)):this.dirtyBounds[e]={x0:c,y0:u,x1:c,y1:u},n===0&&(this.maxHeight=Math.max(this.maxHeight,Math.abs(i))),!0}stamp({direction:e,radius:t,planetRadius:n,tool:i="raise",strength:r=.35,falloff:a=.75,shape:o="round",rotation:l=0,tangent:c=null,scatter:u=.55,seed:h=0,targetElevation:d=0,material:f="sand",baseHeightAt:g=()=>0,amount:v=t*.12}){if(!e||!Number.isFinite(t+n+r+d+v+a+l+u+h)||t<=0||n<=0)throw new Error("Invalid paint stamp.");if(!["raise","lower","smooth","flatten","material","erase"].includes(i))throw new Error("Unknown paint tool.");if(!["round","ellipse","organic","scatter","ribbon"].includes(o))throw new Error("Unknown paint brush.");const p=Uf.indexOf(f)+1;if(i==="material"&&p===0)throw new Error("Unknown paint material.");this._ensure();const m=e.clone().normalize();Rf(m);const x=Tu(m,l,c),_=new M,y=[],A=Math.min(t/n,Math.PI);for(const E of this.tiles){if(m.dot(E.center)<Math.cos(Math.min(Math.PI,A+E.alpha)))continue;const{face:L,x:S,y:T,x1:P,y1:F}=E,B=this.directions[L],D=this.faces[L];for(let U=T;U<=F;U++)for(let k=S;k<=P;k++){const H=U*this.side+k;_.fromArray(B,H*3);const z=xw(_,m,x,{radius:t,planetRadius:n,falloff:Ri(a,0,1),shape:o,seed:h,scatter:u})*Ri(r,0,1);if(z<=0)continue;const Z=H*Zt,J=D[Z];if((i==="raise"||i==="lower")&&y.push([L,H,0,J+(i==="lower"?-1:1)*v*z]),i==="flatten"&&y.push([L,H,0,J+(d-g(_)-J)*z]),i==="smooth"){const te=Tu(_),W=new M,Q=Math.max(n*2/this.resolution,t*.18);let ie=0;for(let pe=0;pe<8;pe++){const de=pe*Math.PI/4;w0(_,te.east,te.north,Math.cos(de)*Q,Math.sin(de)*Q,n,W),ie+=g(W)+this.sampleHeightOffset(W)}y.push([L,H,0,J+(ie/8-g(_)-J)*z])}if(i==="material")for(let te=1;te<Zt;te++)y.push([L,H,te,D[Z+te]*(1-z)+(te===p?z:0)]);if(i==="erase")for(let te=0;te<Zt;te++)y.push([L,H,te,D[Z+te]*(1-z)])}}let b=!1;for(const E of y)b=this._write(...E)||b;return b&&this._changed(!0),b}_changed(e){this.uniforms.uPaintActive.value=e&&this.nonzeroCount>0?1:0,this.revision++,this._serialized=null,this.onChange?.()}flushUploads(e){const t=[...this.dirtyFaces];if(!this.texture||!t.length&&(!e||this._rendererRevisions.get(e)===this.revision))return t;if(!e)this.texture.needsUpdate=!0;else{const n=e.properties.get(this.texture),i=this._rendererRevisions.get(e)!==this._uploadedRevision;if((i||!t.length)&&(this.texture.needsUpdate=!0),i||!t.length||!n.__webglTexture||n.__version!==this.texture.version)e.initTexture(this.texture);else{const r=e.getContext(),a=r.getParameter(r.TEXTURE_BINDING_2D_ARRAY),o=[r.UNPACK_ALIGNMENT,r.UNPACK_ROW_LENGTH,r.UNPACK_SKIP_PIXELS,r.UNPACK_SKIP_ROWS,r.UNPACK_IMAGE_HEIGHT,r.UNPACK_SKIP_IMAGES,r.UNPACK_FLIP_Y_WEBGL,r.UNPACK_PREMULTIPLY_ALPHA_WEBGL],l=o.map(c=>r.getParameter(c));try{r.bindTexture(r.TEXTURE_2D_ARRAY,n.__webglTexture),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.pixelStorei(r.UNPACK_ROW_LENGTH,this.side),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,this.side*2),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);for(const c of t){const u=this.dirtyBounds[c]??{x0:0,y0:0,x1:this.resolution,y1:this.resolution};r.pixelStorei(r.UNPACK_SKIP_PIXELS,u.x0);for(let h=0;h<2;h++)r.pixelStorei(r.UNPACK_SKIP_ROWS,u.y0+h*this.side),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,u.x0,u.y0+h*this.side,c,u.x1-u.x0+1,u.y1-u.y0+1,1,r.RGBA,r.FLOAT,this.faceGPU[c])}}finally{o.forEach((c,u)=>r.pixelStorei(c,l[u])),r.bindTexture(r.TEXTURE_2D_ARRAY,a)}}}return e&&this._rendererRevisions.set(e,this.revision),this._uploadedRevision=this.revision,this.dirtyFaces.clear(),this.dirtyBounds=[],t}clear(){this.faces.forEach((e,t)=>{e.fill(0),this.faceGPU[t].fill(0),this.dirtyFaces.add(t)}),this.dirtyBounds=[],this.maxHeight=0,this.nonzeroCount=0,this._changed(!1)}serialize(){if(this._serialized)return{...this._serialized};const e=this.tiles.filter(({face:r,x:a,y:o,x1:l,y1:c})=>{const u=this.faces[r];for(let h=o;h<=c;h++)for(let d=a;d<=l;d++){const f=(h*this.side+d)*Zt;for(let g=0;g<Zt;g++)if(u[f+g]!==0)return!0}return!1}),t=new Uint8Array(4+e.length*bc),n=new DataView(t.buffer);n.setUint32(0,e.length,!0);let i=4;for(const{face:r,x:a,y:o}of e){t[i++]=r,t[i++]=a/Ft,t[i++]=o/Ft;for(let l=0;l<Ft;l++)for(let c=0;c<Ft;c++)for(let u=0;u<Zt;u++){const h=a+c<this.side&&o+l<this.side?this.faces[r][((o+l)*this.side+a+c)*Zt+u]:0;n.setFloat32(i,h,!0),i+=4}}return this._serialized={version:1,mapping:"cube-vertices",resolution:this.resolution,encoding:"sparse-zlib-f32le",data:zw(Ow(t,{level:6}))},{...this._serialized}}load(e){if(e==null){this.clear();return}if(e.version!==1||e.mapping!=="cube-vertices"||e.encoding!=="sparse-zlib-f32le"||!Bf(e.resolution)||typeof e.data!="string"||e.data.length>24*1024*1024)throw new Error("Unsupported or malformed paint document.");const t=6*Math.ceil((e.resolution+1)/Ft)**2,n=N0(kw(e.data),{out:new Uint8Array(4+t*bc)});if(n.length<4)throw new Error("Truncated paint document.");const i=new DataView(n.buffer,n.byteOffset,n.byteLength),r=i.getUint32(0,!0);if(r>t||n.length!==4+r*bc)throw new Error("Invalid paint tile count.");const a=[],o=new Set;let l=4;for(let c=0;c<r;c++){const u=n[l++],h=n[l++]*Ft,d=n[l++]*Ft,f=`${u}/${h}/${d}`;if(u>5||h>e.resolution||d>e.resolution||o.has(f))throw new Error("Invalid paint tile.");o.add(f);const g=new Float32Array(Ft*Ft*Zt);for(let v=0;v<g.length;v++){const p=i.getFloat32(l,!0);if(l+=4,!Number.isFinite(p)||v%Zt!==0&&(p<0||p>1)||Math.abs(p)>1e7)throw new Error("Invalid paint sample.");g[v]=p}a.push({face:u,x:h,y:d,data:g})}if(r===0){this.clear(),this.faces.length||(this.resolution=e.resolution,this.side=this.resolution+1,this.uniforms.uPaintResolution.value=this.resolution),this._serialized={...e};return}!this.faces.length||this.resolution!==e.resolution?this._allocate(e.resolution):this.clear();for(const{face:c,x:u,y:h,data:d}of a)for(let f=0;f<Ft;f++)for(let g=0;g<Ft;g++)if(!(u+g>=this.side||h+f>=this.side))for(let v=0;v<Zt;v++)this._write(c,(h+f)*this.side+u+g,v,d[(f*Ft+g)*Zt+v]);this._changed(r>0),this._serialized={...e}}dispose(){this.textures.forEach(e=>e.dispose())}}const Ml={starTemperature:5772,starTint:[1,.98,.7],starBrightness:1,starNoiseScale:3,starTurbulence:.6,starGranules:.9,starFlowSpeed:1,starFaculae:.8,starSpotsEnabled:!0,starSpots:.4,starSpotScale:2.4,starLimbDarken:1,starBloom:1,starPulseAmount:0,starPulseSpeed:1.2,starCoronaEnabled:!0,starCoronaColor:[1,.94,.86],starCoronaSize:.6,starCoronaStrength:.6,starFlares:.7,starProminences:.5,starChromoColor:[1,.3,.22]},Hw=new Set(Object.keys(Ml)),Tl={gasBandCount:18,gasContrast:.6,gasBandWarp:.5,gasWarp:.75,gasScale:3,gasFlowSpeed:1,gasPolarHaze:.55,gasLimb:.5,gasTilt:8,gasStormsEnabled:!0,gasGreatSpot:.65,gasStorms:.5,gasStormScale:1,gasColorZone:[.82,.74,.6],gasColorBelt:[.56,.4,.29],gasColorAccent:[.68,.38,.23],gasColorStorm:[.7,.33,.2],gasColorPolar:[.52,.53,.56],gasAtmoColor:[.55,.68,1],gasAtmoStrength:.15,gasAtmoHaze:.5,gasRingsEnabled:!1,gasRingInner:1.25,gasRingOuter:2.25,gasRingOpacity:1,gasRingColor:[.86,.8,.69]},Vw=new Set(Object.keys(Tl)),dn={mode:"planet",renderVersion:3,...Ml,...Tl,seed:1337,radius:2e3,heightScale:80,seaLevel:.42,noiseScale:2.6,octaves:6,persistence:.52,lacunarity:2.05,warp:.65,ridge:.55,mountainScale:2.4,craters:0,craterScale:6,continents:.75,erosion:.5,sunAzimuth:100,sunElevation:18,sunIntensity:1,ambient:.25,exposure:1,toonEnabled:!1,toonBands:4,toonSoftness:.06,bandSoftness:.05,snowLine:.62,polarCaps:.55,biomeAmount:1,tempBias:0,moistureScale:2,bioTundra:[.42,.4,.32],bioSteppe:[.48,.46,.3],bioTaiga:[.15,.22,.14],bioShrub:[.5,.44,.3],bioDesert:[.82,.68,.48],bioSavanna:[.55,.48,.28],bioJungle:[.09,.19,.07],biomeVariety:1,biomeNatural:0,bioRainforest:[.08,.17,.1],bioRockDesert:[.66,.42,.27],bioSaltFlat:[.86,.84,.8],bioWetland:[.22,.28,.16],bioAlpine:[.46,.5,.3],colDeep:[.02,.075,.17],colShallow:[.3,.74,.74],colSand:[.78,.71,.56],colGrass:[.3,.38,.17],colForest:[.15,.24,.11],colRock:[.42,.38,.34],colSnow:[.93,.95,.97],colFoam:[.92,.95,.96],treesEnabled:!0,treeDensity:.9,treeHeight:22,treeDistance:4e3,treeWind:1,colTreeLeaf:[.33,.47,.17],colTreeTropical:[.25,.45,.13],colTreeConifer:[.19,.32,.16],colTreePalm:[.44,.54,.21],colTreeBark:[.42,.35,.28],unitScale:100,waterEnabled:!0,waterOpacity:.78,waterClarity:.07,waveSize:6,waveHeight:.8,waveSpeed:1,waterSpec:1,foamWidth:.25,foamAmount:1,whitecaps:.3,riverWidth:1,waterEmissive:0,cloudsEnabled:!0,cloudModel:"classic",cloudCoverage:.45,cloudSoftness:.18,cloudDensity:.8,cloudScale:3.2,cloudDetail:.7,cloudDetailScale:1,cloudAltitude:.004,cloudThickness:.009,cloudSpeed:.6,cloudShadowStrength:.6,cloudQuality:64,cloudResolution:.5,cloudColor:[1,1,1],cloudShadow:[.78,.84,.95],cloudTowering:.55,cloudShear:.25,cloudSilverLining:1,cloudCellSize:1,weatherEnabled:!0,weatherSpeed:1,stormCount:2,hurricaneCount:1,stormSize:1,stormLifetime:120,rainAmount:.5,rainColor:[.6,.64,.7],lightningAmount:.5,lightningBrightness:1,lightningColor:[.78,.84,1],weatherSystems:[],atmoEnabled:!0,atmoColor:[.35,.6,1],atmoStrength:1,atmoHeight:.045,atmoHaze:.3,renderResolution:1,upscaler:"bilinear",chunkRes:32,maxDepth:7,splitFactor:2.4,analyticTerrainDepth:!1,wireframe:!1},Oo=new Set(["octaves","chunkRes","maxDepth","analyticTerrainDepth"]),El={terran:{label:"Terran",patch:{}},desert:{label:"Desert",patch:{seaLevel:.3,ridge:.72,warp:.85,continents:.55,tempBias:.75,moistureScale:2.4,polarCaps:.35,snowLine:.9,bioShrub:[.7,.54,.36],bioSavanna:[.72,.58,.36],bioJungle:[.42,.4,.23],bioDesert:[.86,.66,.44],bioSteppe:[.68,.58,.42],bioTundra:[.7,.64,.54],bioRainforest:[.3,.32,.18],bioRockDesert:[.72,.42,.24],bioSaltFlat:[.92,.88,.8],bioWetland:[.4,.4,.24],bioAlpine:[.62,.54,.38],colDeep:[.03,.14,.22],colShallow:[.42,.86,.78],colSand:[.88,.72,.52],colGrass:[.62,.5,.32],colForest:[.42,.36,.22],colRock:[.56,.38,.26],colSnow:[.96,.93,.89],cloudCoverage:.22,atmoColor:[.55,.62,.85],atmoHaze:.75,stormCount:1,hurricaneCount:0,rainAmount:.2,lightningAmount:.7,cloudTowering:.75}},ice:{label:"Ice",patch:{seaLevel:.38,snowLine:.18,polarCaps:1,tempBias:-.8,bioTundra:[.72,.74,.74],bioSteppe:[.58,.6,.56],bioTaiga:[.26,.32,.29],bioRainforest:[.22,.28,.26],bioRockDesert:[.55,.52,.5],bioSaltFlat:[.85,.88,.9],bioWetland:[.4,.44,.42],bioAlpine:[.6,.62,.58],colDeep:[.02,.07,.14],colShallow:[.3,.7,.78],colSand:[.6,.62,.62],colGrass:[.52,.56,.54],colForest:[.3,.36,.34],colRock:[.4,.42,.44],cloudCoverage:.6,atmoColor:[.4,.62,1],hurricaneCount:0,stormCount:2,cloudTowering:.3,lightningAmount:.1,rainColor:[.86,.89,.93]}},moon:{label:"Moon",patch:{treesEnabled:!1,waterEnabled:!1,cloudsEnabled:!1,atmoEnabled:!1,craters:.9,craterScale:7,ridge:.25,continents:.2,erosion:0,heightScale:60,seaLevel:0,polarCaps:0,snowLine:1.2,biomeAmount:0,cloudShadowStrength:0,ambient:.05,colSand:[.56,.55,.53],colGrass:[.5,.49,.48],colForest:[.42,.41,.4],colRock:[.36,.35,.345],colDeep:[.18,.18,.185],colShallow:[.28,.28,.285],colSnow:[.62,.615,.61]}},lava:{label:"Lava",patch:{treesEnabled:!1,seaLevel:.36,cloudsEnabled:!1,cloudShadowStrength:0,waterEmissive:1,waterClarity:.01,waveSize:14,waveHeight:.35,waveSpeed:.2,waterSpec:.3,foamWidth:.35,foamAmount:1,whitecaps:.9,biomeAmount:0,polarCaps:0,snowLine:1.2,colDeep:[.7,.12,.01],colShallow:[1,.56,.1],colFoam:[.1,.08,.075],colSand:[.2,.16,.15],colGrass:[.18,.15,.14],colForest:[.14,.12,.115],colRock:[.11,.095,.09],colSnow:[.35,.3,.28],atmoColor:[.8,.55,.4],atmoHaze:1,atmoStrength:.8}},ocean:{label:"Ocean",patch:{seaLevel:.52,continents:.5,noiseScale:3.2,warp:.9,ridge:.45,tempBias:.25,moistureScale:2.6,colDeep:[.02,.08,.2],colShallow:[.3,.82,.8],colSand:[.9,.84,.66],cloudCoverage:.52,foamWidth:.3,whitecaps:.5,atmoStrength:1.1,hurricaneCount:2,stormCount:3,rainAmount:.65}},mars:{label:"Mars",patch:{treesEnabled:!1,waterEnabled:!1,cloudsEnabled:!1,cloudShadowStrength:0,atmoStrength:.35,atmoColor:[.95,.8,.7],atmoHaze:1,seaLevel:0,craters:.45,craterScale:9,ridge:.8,mountainScale:3,biomeAmount:0,heightScale:100,continents:.4,colSand:[.76,.48,.3],colGrass:[.68,.4,.24],colForest:[.56,.32,.2],colRock:[.42,.26,.18],colDeep:[.3,.14,.08],colShallow:[.45,.22,.12],colSnow:[.92,.89,.86],snowLine:1.2,polarCaps:.55}},swamp:{label:"Swamp",patch:{seaLevel:.5,heightScale:55,ridge:.2,warp:1.2,continents:.35,tempBias:.35,moistureScale:3.5,waterClarity:.04,waterSpec:.6,waveSize:3,waveHeight:.4,waveSpeed:.4,foamWidth:.12,whitecaps:0,bioJungle:[.1,.2,.08],bioSavanna:[.36,.42,.2],bioDesert:[.52,.5,.32],bioShrub:[.42,.44,.25],bioRainforest:[.08,.16,.07],bioRockDesert:[.5,.46,.3],bioSaltFlat:[.7,.7,.62],bioWetland:[.2,.26,.12],bioAlpine:[.4,.46,.24],colDeep:[.05,.08,.04],colShallow:[.52,.6,.34],colFoam:[.76,.8,.64],colSand:[.46,.44,.3],colGrass:[.26,.34,.15],colForest:[.12,.2,.09],colRock:[.32,.32,.26],colSnow:[.86,.88,.84],snowLine:1,polarCaps:.15,cloudCoverage:.58,cloudColor:[.94,.96,.9],atmoHaze:.7,atmoColor:[.45,.62,.8],hurricaneCount:0,stormCount:4,rainAmount:.85,lightningAmount:.6,rainColor:[.55,.6,.55]}},alien:{label:"Alien",patch:{colTreeLeaf:[.3,.14,.38],colTreeTropical:[.2,.3,.42],colTreeConifer:[.12,.26,.3],colTreePalm:[.45,.3,.5],colTreeBark:[.25,.22,.3],tempBias:.2,moistureScale:3,snowLine:.8,bioTundra:[.56,.62,.6],bioSteppe:[.46,.56,.52],bioTaiga:[.2,.33,.4],bioShrub:[.58,.5,.52],bioDesert:[.78,.7,.56],bioSavanna:[.52,.44,.5],bioJungle:[.26,.1,.3],bioRainforest:[.18,.1,.26],bioRockDesert:[.62,.5,.62],bioSaltFlat:[.9,.96,.94],bioWetland:[.3,.4,.42],bioAlpine:[.5,.62,.58],colDeep:[.12,.02,.18],colShallow:[.7,.42,.88],colFoam:[.95,.88,1],colSand:[.76,.72,.6],colGrass:[.42,.3,.44],colForest:[.22,.12,.28],colRock:[.36,.34,.4],colSnow:[.92,.96,.96],cloudColor:[.96,1,.94],cloudShadow:[.8,.9,.85],atmoColor:[.55,.95,.7],atmoStrength:1.2,lightningColor:[.7,1,.78],rainColor:[.62,.72,.66]}},ashen:{label:"Ashen",patch:{treesEnabled:!1,seaLevel:.24,waterEmissive:1,waterClarity:.01,waveSize:10,waveHeight:.3,waveSpeed:.15,waterSpec:.2,foamWidth:.4,whitecaps:.8,biomeAmount:0,ridge:1,mountainScale:3.2,polarCaps:0,colDeep:[.6,.1,.01],colShallow:[1,.45,.06],colFoam:[.09,.085,.085],colSand:[.18,.17,.17],colGrass:[.22,.21,.21],colForest:[.26,.25,.25],colRock:[.12,.115,.115],colSnow:[.55,.53,.53],snowLine:1.2,cloudCoverage:.45,cloudColor:[.42,.4,.42],cloudShadow:[.4,.38,.42],cloudShadowStrength:.7,hurricaneCount:0,stormCount:4,lightningAmount:1,lightningBrightness:1.4,rainAmount:.4,rainColor:[.33,.31,.32],lightningColor:[1,.86,.78],cloudTowering:.85,atmoColor:[.75,.55,.45],atmoHaze:1,atmoStrength:.9}},candy:{label:"Candy",patch:{colTreeLeaf:[.95,.55,.75],colTreeTropical:[.55,.9,.7],colTreeConifer:[.45,.7,.9],colTreePalm:[.95,.85,.45],colTreeBark:[.7,.5,.45],bioTundra:[.85,.8,.95],bioSteppe:[.65,.85,.8],bioTaiga:[.45,.7,.85],bioShrub:[.95,.75,.6],bioDesert:[1,.8,.65],bioSavanna:[.8,.9,.55],bioJungle:[.3,.7,.55],bioRainforest:[.25,.55,.6],bioRockDesert:[1,.65,.7],bioSaltFlat:[1,.97,1],bioWetland:[.45,.75,.75],bioAlpine:[.75,.95,.75],colDeep:[.3,.08,.36],colShallow:[.95,.55,.85],colSand:[1,.85,.9],colGrass:[.48,.85,.7],colForest:[.25,.65,.6],colRock:[.7,.55,.85],colSnow:[1,.97,1],colFoam:[1,.9,.98],cloudColor:[1,.92,.97],atmoColor:[.95,.6,.95],toonEnabled:!0,toonBands:3,cloudCoverage:.4,lightningColor:[1,.75,.95],rainColor:[.9,.7,.85]}}},Ww=/^(col|bio|water|wave|foam|whitecaps|cloud|atmo|toon)/,qw=["sunIntensity","ambient","exposure","bandSoftness","snowLine","polarCaps","biomeAmount","tempBias"];function Xw(s={},e="terran",t={}){const n=s.renderVersion??1;if(n>=dn.renderVersion)return s;const i={...s,renderVersion:dn.renderVersion};if(n<2){const r=El[e]?.patch??{};for(const a of Object.keys(dn))a.endsWith("Enabled")||(Ww.test(a)||qw.includes(a))&&(i[a]=a in r?r[a]:dn[a]);s.heightScale===130&&(i.heightScale=r.heightScale??dn.heightScale)}if(n<3){for(const o of Object.keys(i))(o.startsWith("gas")||o.startsWith("star"))&&!(o in dn)&&delete i[o];const r=Al[t.gas]?.patch??{},a=Cl[t.star]?.patch??{};Object.assign(i,Tl,r,Ml,a)}return i}const Al={gasGiant:{label:"Jovian",patch:{}},ringed:{label:"Ringed",patch:{gasBandCount:20,gasContrast:.3,gasBandWarp:.3,gasWarp:.35,gasScale:2.6,gasGreatSpot:0,gasStorms:.15,gasPolarHaze:.7,gasLimb:.65,gasTilt:26.7,gasColorZone:[.93,.86,.7],gasColorBelt:[.78,.66,.48],gasColorAccent:[.8,.62,.42],gasColorStorm:[.95,.92,.84],gasColorPolar:[.62,.66,.68],gasAtmoColor:[.8,.78,.7],gasAtmoStrength:.3,gasAtmoHaze:.85,gasRingsEnabled:!0,gasRingInner:1.24,gasRingOuter:2.3,gasRingOpacity:1,gasRingColor:[.88,.82,.7]}},iceGiant:{label:"Ice Giant",patch:{gasBandCount:7,gasContrast:.22,gasBandWarp:.6,gasWarp:.35,gasScale:2.2,gasFlowSpeed:.7,gasGreatSpot:.4,gasStorms:.25,gasStormScale:1.2,gasPolarHaze:.4,gasLimb:.8,gasTilt:28,gasColorZone:[.5,.68,.94],gasColorBelt:[.26,.43,.82],gasColorAccent:[.2,.32,.7],gasColorStorm:[.1,.15,.4],gasColorPolar:[.56,.72,.92],gasAtmoColor:[.3,.55,1],gasAtmoStrength:1.1,gasAtmoHaze:.35,gasRingsEnabled:!0,gasRingInner:1.7,gasRingOuter:2,gasRingOpacity:.05,gasRingColor:[.5,.5,.52]}},toxic:{label:"Toxic",patch:{gasBandCount:11,gasContrast:.55,gasWarp:.9,gasScale:3.4,gasFlowSpeed:1.3,gasGreatSpot:.5,gasStorms:.6,gasPolarHaze:.6,gasColorZone:[.78,.82,.48],gasColorBelt:[.38,.46,.2],gasColorAccent:[.6,.52,.14],gasColorStorm:[.86,.68,.22],gasColorPolar:[.42,.48,.38],gasAtmoColor:[.6,.85,.45],gasAtmoStrength:.5,gasAtmoHaze:.9}},nebular:{label:"Nebular",patch:{gasBandCount:16,gasContrast:.5,gasWarp:1,gasScale:2.8,gasFlowSpeed:.9,gasGreatSpot:.55,gasStorms:.45,gasTilt:18,gasColorZone:[.82,.7,.9],gasColorBelt:[.42,.25,.56],gasColorAccent:[.7,.3,.52],gasColorStorm:[.95,.72,.46],gasColorPolar:[.36,.3,.52],gasAtmoColor:[.7,.55,1],gasAtmoStrength:.45,gasAtmoHaze:.5,gasRingsEnabled:!0,gasRingInner:1.35,gasRingOuter:2,gasRingOpacity:.55,gasRingColor:[.78,.7,.82]}}},Cl={sun:{label:"Sun",patch:{}},redGiant:{label:"Red Giant",patch:{starTint:[1,1,1],starTemperature:3500,starBrightness:1.4,starNoiseScale:1.1,starTurbulence:1.2,starGranules:1,starFlowSpeed:.4,starFaculae:.4,starSpots:.3,starSpotScale:1.4,starLimbDarken:1.3,starPulseAmount:.01,starPulseSpeed:.3,starCoronaColor:[1,.7,.5],starCoronaSize:1,starCoronaStrength:.45,starFlares:.5,starProminences:.2,starChromoColor:[1,.35,.2]}},blueGiant:{label:"Blue Giant",patch:{starTint:[1,1,1],starTemperature:22e3,starBrightness:2.4,starNoiseScale:4.5,starGranules:.35,starTurbulence:.4,starFlowSpeed:1.6,starSpots:0,starFaculae:.3,starLimbDarken:.7,starBloom:1.4,starCoronaColor:[.78,.86,1],starCoronaSize:1,starCoronaStrength:.8,starFlares:.9,starProminences:.15,starChromoColor:[.7,.55,1]}},whiteDwarf:{label:"White Dwarf",patch:{starTint:[1,1,1],starTemperature:12e3,starBrightness:3,starNoiseScale:7,starGranules:.15,starTurbulence:.15,starSpots:0,starFaculae:.1,starLimbDarken:.55,starBloom:1.6,starCoronaColor:[.85,.9,1],starCoronaSize:.25,starCoronaStrength:.35,starFlares:.3,starProminences:0}},ember:{label:"Red Dwarf",patch:{starTint:[1,1,1],starTemperature:3e3,starBrightness:.75,starNoiseScale:2.4,starGranules:.8,starTurbulence:.8,starFlowSpeed:.6,starSpots:.75,starSpotScale:1.8,starFaculae:1,starLimbDarken:1.2,starCoronaColor:[1,.6,.42],starCoronaSize:.35,starCoronaStrength:.4,starFlares:1,starProminences:1,starChromoColor:[1,.3,.18]}},eldritch:{label:"Eldritch",patch:{starTemperature:7e3,starTint:[.55,1,.6],starBrightness:1.8,starNoiseScale:2.6,starTurbulence:1.3,starGranules:1,starFlowSpeed:1.6,starSpots:.55,starSpotScale:3.2,starPulseAmount:.015,starPulseSpeed:1.8,starCoronaColor:[.5,1,.55],starCoronaSize:1.2,starCoronaStrength:1,starFlares:1.3,starProminences:.8,starChromoColor:[.45,1,.3]}}};function Oh(s){let e=s>>>0||1;const t=()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return[t()*512-256,t()*512-256,t()*512-256]}const qn=`
uniform vec3  uSeedOffset;     // random domain offset derived from the seed
uniform float uRadius;         // planet radius (world units)
uniform float uHeightScale;    // max terrain height above r=uRadius
uniform float uSeaLevel;       // 0..1 fraction of uHeightScale
uniform float uNoiseScale;     // base frequency of the continent fbm
uniform float uPersistence;    // fbm amplitude falloff
uniform float uLacunarity;     // fbm frequency growth
uniform float uWarp;           // domain warp strength
uniform float uRidge;          // 0..1 ridged-mountain blend
uniform float uMountainScale;  // frequency of the ridged layer
uniform float uCraters;        // 0..1 crater dent strength
uniform float uCraterScale;    // crater cell frequency
uniform float uContinents;     // continent shelf shaping (0 = raw fbm)
uniform float uErosion;        // 0..1 drainage gullies on slopes (terrain shading)
uniform float uTime;
// always 0: added to loop bounds so the shader compiler cannot unroll them.
// Unrolled noise loops made these programs several times bigger and took
// seconds to compile (ANGLE / D3D11) for no measurable speed-up.
uniform int uLoopBias;
#define DYN(n) ((n) + uLoopBias)
#ifdef OCT_LOD
// Terrain vertex shader only: the vertex spacing expected at this vertex
// (world units). Mountain ridge octaves finer than ~2-4 spacings cannot be
// represented by the mesh: they fade to their mean instead of being
// evaluated (the fragment still evaluates all of them for the shading). Only
// the ridges (on land): fading continent octaves would move coastlines
// against the ocean sphere. A function of the vertex position alone, so
// neighbouring chunks and the geomorph agree.
float gOctSpacing = 0.0;
// 1 = evaluate the octave, 0 = its mean; q = noise units per world unit
float octFade(float q) { return 1.0 - smoothstep(0.25, 0.5, gOctSpacing * q); }
#endif
`,Yt=`
// -- hash / value noise (gas + star shaders) ---------------------------------
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float a = hash13(i);
  float b = hash13(i + vec3(1, 0, 0));
  float c = hash13(i + vec3(0, 1, 0));
  float d = hash13(i + vec3(1, 1, 0));
  float e = hash13(i + vec3(0, 0, 1));
  float g = hash13(i + vec3(1, 0, 1));
  float h = hash13(i + vec3(0, 1, 1));
  float k = hash13(i + vec3(1, 1, 1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y),
             mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}

float fbm(vec3 p) {
  float sum = 0.0;
  float amp = 0.5;
  float norm = 0.0;
  for (int i = 0; i < DYN(OCTAVES); i++) {
    sum += vnoise3(p) * amp;
    norm += amp;
    amp *= uPersistence;
    p *= uLacunarity;
  }
  return sum / max(norm, 1e-5);
}

// ridged variant: sharp crests for mountain ranges
float ridgedFbm(vec3 p) {
  float sum = 0.0;
  float amp = 0.5;
  float norm = 0.0;
  for (int i = 0; i < DYN(OCTAVES); i++) {
    float n = 1.0 - abs(vnoise3(p) * 2.0 - 1.0);
    sum += n * n * amp;
    norm += amp;
    amp *= uPersistence;
    p *= uLacunarity;
  }
  return sum / max(norm, 1e-5);
}

// worley F1 for crater dents
float worley(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float d = 8.0;
  for (int x = -1; x <= DYN(1); x++)
  for (int y = -1; y <= DYN(1); y++)
  for (int z = -1; z <= DYN(1); z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 o = vec3(hash13(i + g), hash13(i + g + 17.1), hash13(i + g + 41.7));
    d = min(d, length(g + o - f));
  }
  return d;
}

// -- gradient noise ------------------------------------------------------------
// Lattice gradient noise (quintic fade) — no value-noise grid streaks. gnoised
// also returns the analytic derivative (IQ), which drives exact terrain
// normals, ocean wave slopes and detail bump mapping.
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx) * 2.0 - 1.0;
}

// x: value (~[-1,1]), yzw: d/dp
vec4 gnoised(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec3 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);

  vec3 ga = hash33(i);
  vec3 gb = hash33(i + vec3(1.0, 0.0, 0.0));
  vec3 gc = hash33(i + vec3(0.0, 1.0, 0.0));
  vec3 gd = hash33(i + vec3(1.0, 1.0, 0.0));
  vec3 ge = hash33(i + vec3(0.0, 0.0, 1.0));
  vec3 gf = hash33(i + vec3(1.0, 0.0, 1.0));
  vec3 gg = hash33(i + vec3(0.0, 1.0, 1.0));
  vec3 gh = hash33(i + vec3(1.0, 1.0, 1.0));

  float va = dot(ga, f);
  float vb = dot(gb, f - vec3(1.0, 0.0, 0.0));
  float vc = dot(gc, f - vec3(0.0, 1.0, 0.0));
  float vd = dot(gd, f - vec3(1.0, 1.0, 0.0));
  float ve = dot(ge, f - vec3(0.0, 0.0, 1.0));
  float vf = dot(gf, f - vec3(1.0, 0.0, 1.0));
  float vg = dot(gg, f - vec3(0.0, 1.0, 1.0));
  float vh = dot(gh, f - vec3(1.0, 1.0, 1.0));

  float k1 = vb - va, k2 = vc - va, k3 = ve - va;
  float k4 = va - vb - vc + vd;
  float k5 = va - vc - ve + vg;
  float k6 = va - vb - ve + vf;
  float k7 = -va + vb + vc - vd + ve - vf - vg + vh;

  float v = va + k1 * u.x + k2 * u.y + k3 * u.z
          + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x
          + k7 * u.x * u.y * u.z;
  vec3 d = ga + (gb - ga) * u.x + (gc - ga) * u.y + (ge - ga) * u.z
         + (ga - gb - gc + gd) * u.x * u.y
         + (ga - gc - ge + gg) * u.y * u.z
         + (ga - gb - ge + gf) * u.z * u.x
         + (-ga + gb + gc - gd + ge - gf - gg + gh) * u.x * u.y * u.z
         + du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z,
                     k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x,
                     k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y);
  return vec4(v, d);
}

// value-only gradient noise (no derivative bookkeeping)
float gnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float va = dot(hash33(i), f);
  float vb = dot(hash33(i + vec3(1.0, 0.0, 0.0)), f - vec3(1.0, 0.0, 0.0));
  float vc = dot(hash33(i + vec3(0.0, 1.0, 0.0)), f - vec3(0.0, 1.0, 0.0));
  float vd = dot(hash33(i + vec3(1.0, 1.0, 0.0)), f - vec3(1.0, 1.0, 0.0));
  float ve = dot(hash33(i + vec3(0.0, 0.0, 1.0)), f - vec3(0.0, 0.0, 1.0));
  float vf = dot(hash33(i + vec3(1.0, 0.0, 1.0)), f - vec3(1.0, 0.0, 1.0));
  float vg = dot(hash33(i + vec3(0.0, 1.0, 1.0)), f - vec3(0.0, 1.0, 1.0));
  float vh = dot(hash33(i + vec3(1.0, 1.0, 1.0)), f - vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y),
             mix(mix(ve, vf, u.x), mix(vg, vh, u.x), u.y), u.z);
}

// Octave rotation (orthonormal): breaks the lattice alignment between octaves
// so no grid-aligned streaks survive in the fractal sums.
const mat3 OCT_ROT = mat3( 0.00,  0.80,  0.60,
                          -0.80,  0.36, -0.48,
                          -0.60, -0.48,  0.64);

// (OCT_ROT^T)^(OCTAVES-1): the fractal sums accumulate their gradients in the
// frame of the latest octave (one mat-vec per octave instead of carrying the
// full Jacobian) and rotate back to the domain frame once at the end.
// Constant-folded by the compiler.
mat3 octaveFrameToDomain() {
  mat3 m = mat3(1.0);
  for (int i = 1; i < OCTAVES; i++) m = m * OCT_ROT;
  return transpose(m);
}

// smoothstep + derivative: x = value, y = d/dt
vec2 smoothstepD(float a, float b, float t) {
  float x = clamp((t - a) / (b - a), 0.0, 1.0);
  return vec2(x * x * (3.0 - 2.0 * x), 6.0 * x * (1.0 - x) / (b - a));
}

// -- planet height field -------------------------------------------------------
const float CONT_GAIN = 1.0;     // maps the fbm spread onto the shelf curve
const float RIDGE_BIAS = 0.70;   // ridged multifractal floor (valleys -> 0)
const float RIDGE_GAIN = 4.4;   // (3.3 with all octaves ridged: same peak heights)
// The ranges' ridges see only part of the continent warp: the full warp
// stretches the domain up to ~3x locally, which squeezes fine ridges into
// parallel streaks. Belts and land masks keep the full warp (the ranges
// still follow the coastlines' shapes).
const float RIDGE_WARP = 0.35;
const float RIDGE_AVG = 0.52;    // mean of one ridged octave (1 - |n|)^2 (faded octaves)
// Only the broad octaves are ridged (the ranges' main crests and spurs).
// Ridged fine octaves carve a crescent crease into every slope (a dune /
// dented-metal look up close); the finer ones are plain gradient noise
// around the ridged octaves' mean (a higher one lifts whole plateaus over
// RIDGE_BIAS: steep rims with an altitude-biome line along them), still
// weighted onto the ridges by the previous octaves. RIDGE_GAIN restores the
// peak heights the ridged fine octaves used to add.
const int RIDGED_OCT = 3;
// The broad crests are rounded a little (smooth |n|): a perfectly sharp
// crease runs across low hills as a fold line; real peaks get their
// sharpness from the finer octaves on top.
const float RIDGE_ROUND = 0.06;
const float FBM_MEAN = 0.52;
const float FBM_SPREAD = 0.9;

// fbm of gradient noise with gradient; cLow = continental low-pass (2 octaves)
vec4 continentFbm(vec3 p, out float cLow) {
  float sum = 0.0;
  vec3 grad = vec3(0.0);   // in the frame of the current octave
  float amp = 0.5, norm = 0.0;
  float lac = 1.0;         // d(q)/d(p) scale of the current octave
  vec3 q = p;
  cLow = 0.0;
  for (int i = 0; i < DYN(OCTAVES); i++) {
    vec4 n = gnoised(q);
    sum += amp * n.x;
    grad = OCT_ROT * grad + (amp * lac) * n.yzw;
    norm += amp;
    if (i == 1) cLow = sum / norm;
    amp *= uPersistence;
    lac *= uLacunarity;
    q = OCT_ROT * q * uLacunarity;
  }
  return vec4(sum, octaveFrameToDomain() * grad) / max(norm, 1e-5);
}

// The continent fbm's first CONT_LOW octaves and the mountain-belt noise are
// smooth at the vertex spacing of the terrain chunks: the terrain evaluates
// them per vertex and interpolates (see materials.js). HeightLow carries
// them: cont = partial fbm sum + its gradient (w.r.t. the warped point),
// cLow2 = the two-octave partial sum behind cLow, belt = belt noise value +
// gradient (w.r.t. its own input).
const int CONT_LOW = OCTAVES < 3 ? OCTAVES : 3;

struct HeightLow { vec4 cont; float cLow2; vec4 belt; };

// R^(CONT_LOW-1): the frame of the last low octave
mat3 contLowFrame() {
  mat3 m = mat3(1.0);
  for (int i = 1; i < CONT_LOW; i++) m = m * OCT_ROT;
  return m;
}

HeightLow heightLow(vec3 pw) {
  HeightLow L;
  float sum = 0.0, amp = 0.5, lac = 1.0;
  vec3 H = vec3(0.0);
  vec3 q = pw;
  L.cLow2 = 0.0;
  for (int i = 0; i < CONT_LOW; i++) {
    vec4 n = gnoised(q);
    sum += amp * n.x;
    H = OCT_ROT * H + (amp * lac) * n.yzw;
    if (i == 1) L.cLow2 = sum;
    amp *= uPersistence;
    lac *= uLacunarity;
    q = OCT_ROT * q * uLacunarity;
  }
  L.cont = vec4(sum, transpose(contLowFrame()) * H);
  L.belt = gnoised(pw * 0.55 + vec3(5.3, 1.7, 9.1));
  return L;
}

// continentFbm continued from (interpolated) low octaves
vec4 continentFbmFrom(vec3 pw, HeightLow L, out float cLow) {
  float amp = 0.5, norm = 0.0, lac = 1.0;
  vec3 q = pw;
  cLow = 0.0;
  for (int i = 0; i < CONT_LOW; i++) {
    norm += amp;
    if (i == 1) cLow = L.cLow2 / norm;
    amp *= uPersistence;
    lac *= uLacunarity;
    q = OCT_ROT * q * uLacunarity;
  }
  float sum = L.cont.x;
  vec3 H = contLowFrame() * L.cont.yzw;
  for (int i = CONT_LOW; i < DYN(OCTAVES); i++) {
    vec4 n = gnoised(q);
    sum += amp * n.x;
    H = OCT_ROT * H + (amp * lac) * n.yzw;
    norm += amp;
    amp *= uPersistence;
    lac *= uLacunarity;
    q = OCT_ROT * q * uLacunarity;
  }
  return vec4(sum, octaveFrameToDomain() * H) / max(norm, 1e-5);
}

// Musgrave ridged multifractal with gradient: sharp crests, and each octave is
// weighted by the previous one so detail piles onto ridgelines while valley
// floors stay smooth (reads like drainage-eroded ranges).
// Gradients (grad, dw) are carried in the frame of the current octave, like
// continentFbm's.
vec4 ridgedMF(vec3 p) {
  float sum = 0.0;
  vec3 grad = vec3(0.0);
  float amp = 0.5, norm = 0.0;
  float w = 1.0;
  vec3 dw = vec3(0.0);
  float lac = 1.0;
  vec3 q = p;
  for (int i = 0; i < DYN(OCTAVES); i++) {
#ifdef OCT_LOD
    float f = octFade(uNoiseScale * uMountainScale * lac / uRadius);
    vec4 n = vec4(0.0);
    if (f > 0.0) n = gnoised(q);
    n.yzw *= f;
#else
    vec4 n = gnoised(q);
#endif
    vec3 gn = lac * n.yzw;
    // both forms from the same sample, selected without a branch (a branch
    // in these loops costs more than the arithmetic it would skip)
    float an = sqrt(n.x * n.x + RIDGE_ROUND * RIDGE_ROUND);
    float r = 1.0 - (an - RIDGE_ROUND);
    float kr = float(i < RIDGED_OCT);
    float s = mix(FBM_MEAN + n.x * FBM_SPREAD, r * r, kr);
    vec3 ds = gn * mix(FBM_SPREAD, -2.0 * r * (n.x / an), kr);
#ifdef OCT_LOD
    s = mix(i < RIDGED_OCT ? RIDGE_AVG : FBM_MEAN, s, f);
#endif
    float sw = s * w;
    vec3 dsw = ds * w + s * dw;
    sum += amp * sw;
    grad = OCT_ROT * grad + amp * dsw;
    norm += amp;
    // weight of the next octave: min(2 sw, 1) with a smooth shoulder (a
    // hard clamp kinks the surface along every contour where it saturates,
    // which shades as long crease lines)
    float wr = clamp(sw * 2.0, 0.0, 1.0);
    w = wr * (2.0 - wr);
    dw = (wr > 0.0 && wr < 1.0) ? OCT_ROT * (dsw * (4.0 - 4.0 * wr)) : vec3(0.0);
    amp *= uPersistence;
    lac *= uLacunarity;
    q = OCT_ROT * q * uLacunarity;
  }
  return vec4(sum, octaveFrameToDomain() * grad) / max(norm, 1e-5);
}

// worley F1 with gradient (crater bowls). Constant bounds on purpose: this
// search runs faster unrolled (bench: moon-near +15% with a dynamic loop).
vec4 worleyD(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float d = 8.0;
  vec3 best = vec3(1.0, 0.0, 0.0);
  for (int x = -1; x <= 1; x++)
  for (int y = -1; y <= 1; y++)
  for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 o = vec3(hash13(i + g), hash13(i + g + 17.1), hash13(i + g + 41.7));
    vec3 r = g + o - f;
    float l = length(r);
    if (l < d) { d = l; best = r; }
  }
  return vec4(d, -best / max(d, 1e-5));
}

// one crater octave: bowl + raised rim, value + gradient (w.r.t. p)
vec4 craterLayer(vec3 p) {
  vec4 w = worleyD(p);
  vec2 b = smoothstepD(0.0, 0.55, w.x);
  float bowl = 1.0 - b.x;
  vec2 r1 = smoothstepD(0.42, 0.55, w.x);
  vec2 r2 = smoothstepD(0.55, 0.75, w.x);
  float rim = r1.x * (1.0 - r2.x);
  float drim = r1.y * (1.0 - r2.x) - r1.x * r2.y;
  float v = rim * 0.35 - bowl * bowl * 0.9;
  float dv = drim * 0.35 + 1.8 * bowl * b.y;
  return vec4(v, w.yzw * dv);
}

// one warp axis: 2 octaves of gradient noise, value + gradient w.r.t. p
vec4 warpAxis(vec3 p, vec3 o1, vec3 o2) {
  vec4 a = gnoised(p * 0.9 + o1);
  vec4 b = gnoised(p * 1.9 + o2);
  return vec4(a.x + 0.5 * b.x, a.yzw * 0.9 + b.yzw * 0.95);
}

// domain warp (2 octaves per axis) — organic coastlines. Returns the warped
// noise-space point; JwT = (dpw/dp)^T keeps gradients exact through the warp.
vec3 warpDomain(vec3 dir, out mat3 JwT) {
  vec3 p = dir * uNoiseScale + uSeedOffset;
  vec4 wx = warpAxis(p, vec3(11.3, 0.0, 0.0), vec3(21.7, 3.1, 0.0));
  vec4 wy = warpAxis(p, vec3(0.0, 47.9, 0.0), vec3(0.0, 57.3, 7.7));
  vec4 wz = warpAxis(p, vec3(0.0, 0.0, 83.1), vec3(5.9, 0.0, 91.3));
  JwT = mat3(1.0) + uWarp * mat3(wx.yzw, wy.yzw, wz.yzw);
  return p + vec3(wx.x, wy.x, wz.x) * uWarp;
}

// dir: unit sphere direction, pw / JwT: its warpDomain(), C / cLowRaw: the
// continent fbm at pw. beltN = the belt noise when beltGiven (else evaluated
// here, on land only). Returns the height fraction in [0,1]; grad =
// d(height)/d(dir) in 3D (take the tangential part for normals). cLow =
// low-pass continent value (continentality), mtn = mountain mask.
float heightFromContinents(vec3 dir, vec3 pw, mat3 JwT, vec4 C, float cLowRaw,
                           bool beltGiven, vec4 beltIn,
                           out vec3 grad, out float cLow, out float mtn) {
  // continents: fbm pushed through a shelf curve so oceans are broad basins
  // and land masses have coherent interiors
  cLow = cLowRaw;
  float c = 0.465 + C.x * CONT_GAIN;
  vec3 dc = C.yzw * CONT_GAIN;
  cLow = 0.465 + cLow * CONT_GAIN;
  // Earth-like hypsometry: broad abyssal plains, a steep continental slope,
  // narrow shallow shelves and low land platforms (relief comes from ranges)
  vec2 shelf = smoothstepD(0.44, 0.54, c);
  float k = uContinents;
  float shaped = 0.28 + shelf.x * 0.18 + (c - 0.5) * 0.35;
  vec3 dShaped = dc * (shelf.y * 0.18 + 0.35);
  dc = mix(dc, dShaped, k);
  c = mix(c, shaped, k);

  // mountain ranges: ridged multifractal, strongest along winding belts
  // (zero-lines of a low-frequency field, like orogenic chains) and faded
  // out below the shoreline so ranges don't spike the ocean floor. The land
  // mask (and its slope) is exactly 0 over the deep ocean: skip the ranges.
  vec2 land = smoothstepD(0.40, 0.50, c);
  float amt = uRidge * 0.8;
  float mountains = 0.0;
  vec3 dMountains = vec3(0.0);
  vec3 dRidge = vec3(0.0);
  mtn = 0.0;
  if (land.x > 0.0 && amt > 0.0) {
    vec3 dLand = land.y * dc;
    vec4 beltN = beltGiven ? beltIn : gnoised(pw * 0.55 + vec3(5.3, 1.7, 9.1));
    float beltSgn = beltN.x >= 0.0 ? 1.0 : -1.0;
    float belt = 1.0 - abs(beltN.x) * 4.5;
    vec3 dBelt = -4.5 * beltSgn * beltN.yzw * 0.55;
    vec2 bm = smoothstepD(0.15, 0.9, belt);
    float beltW = mix(0.12, 1.0, bm.x);
    vec3 dBeltW = 0.88 * bm.y * dBelt;

    // pr = p + RIDGE_WARP * (pw - p), p = the unwarped point
    vec3 pr = mix(dir * uNoiseScale + uSeedOffset, pw, RIDGE_WARP);
    vec4 R = ridgedMF(pr * uMountainScale + 7.7);
    // squared ramp: gentle foothills, sharp high peaks
    float mt = max(R.x - RIDGE_BIAS, 0.0) * RIDGE_GAIN;
    float m = mt * mt;
    vec3 dm = R.x > RIDGE_BIAS ? 2.0 * mt * R.yzw * uMountainScale * RIDGE_GAIN : vec3(0.0);

    mountains = m * land.x * beltW * amt;
    // w.r.t. pr: through (dpr/dp)^T = I + RIDGE_WARP * (JwT - I) below
    dRidge = dm * land.x * beltW * amt;
    dMountains = (m * dLand * beltW + m * land.x * dBeltW) * amt;
    mtn = clamp(mt * land.x * beltW, 0.0, 1.0);
  }

  float h = c + mountains;
  vec3 gp = dc + dMountains;

  // back through the warp and the p = dir * scale mapping
  grad = (JwT * gp + (mat3(1.0) + RIDGE_WARP * (JwT - mat3(1.0))) * dRidge) * uNoiseScale;

  // craters (moon-like styles): two sizes of inverted worley bowls with rims
  if (uCraters > 0.001) {
    vec3 cp = dir * uCraterScale + uSeedOffset;
    vec4 c1 = craterLayer(cp);
    vec4 c2 = craterLayer(cp * 2.3 + 17.0);
    float cs = uCraters * 0.35;
    h += (c1.x + c2.x * 0.45) * cs;
    grad += (c1.yzw * uCraterScale + c2.yzw * uCraterScale * 2.3 * 0.45) * cs;
  }

  if (h <= 0.0 || h >= 1.0) grad = vec3(0.0);
  return clamp(h, 0.0, 1.0);
}

float heightFieldWarped(vec3 dir, vec3 pw, mat3 JwT, out vec3 grad, out float cLow, out float mtn) {
  float cl;
  vec4 C = continentFbm(pw, cl);
  return heightFromContinents(dir, pw, JwT, C, cl, false, vec4(0.0), grad, cLow, mtn);
}

float heightField(vec3 dir, out vec3 grad, out float cLow, out float mtn) {
  mat3 JwT;
  vec3 pw = warpDomain(dir, JwT);
  return heightFieldWarped(dir, pw, JwT, grad, cLow, mtn);
}

float height01(vec3 dir) {
  vec3 g;
  float cl, mt;
  return heightField(dir, g, cl, mt);
}

float terrainHeight(vec3 dir) {
  return height01(dir) * uHeightScale;
}
`;function wc(s){return s-Math.floor(s)}function Uh(s,e,t){return Math.min(Math.max(s,e),t)}function js(s,e,t){const n=Uh((t-s)/Math.max(e-s,1e-8),0,1);return n*n*(3-2*n)}const ze=Math.fround,On=s=>ze(s-Math.floor(s)),Mc=ze(.1031),Tc=ze(31.32);function Ec(s,e,t){let n=On(ze(ze(s)*Mc)),i=On(ze(ze(e)*Mc)),r=On(ze(ze(t)*Mc));const a=ze(ze(ze(n*ze(r+Tc))+i*ze(i+Tc))+r*ze(n+Tc));return n=ze(n+a),i=ze(i+a),r=ze(r+a),On(ze(ze(n+i)*r))}const Yw=ze(.1031),$w=ze(.103),Jw=ze(.0973),Ac=ze(33.33);function Zw(s,e,t,n,i){let r=On(ze(ze(s)*Yw)),a=On(ze(ze(e)*$w)),o=On(ze(ze(t)*Jw));const l=ze(ze(ze(r*ze(a+Ac))+a*ze(r+Ac))+o*ze(o+Ac));r=ze(r+l),a=ze(a+l),o=ze(o+l),n[i]=On(ze(ze(r+a)*o))*2-1,n[i+1]=On(ze(ze(r+r)*a))*2-1,n[i+2]=On(ze(ze(a+r)*r))*2-1}const _o=new Float64Array(24),jw=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];function xs(s,e,t){const n=Math.floor(s),i=Math.floor(e),r=Math.floor(t),a=s-n,o=e-i,l=t-r,c=a*a*a*(a*(a*6-15)+10),u=o*o*o*(o*(o*6-15)+10),h=l*l*l*(l*(l*6-15)+10),d=new Array(8);for(let _=0;_<8;_++){const[y,A,b]=jw[_];Zw(n+y,i+A,r+b,_o,_*3),d[_]=_o[_*3]*(a-y)+_o[_*3+1]*(o-A)+_o[_*3+2]*(l-b)}const f=d[0]+(d[1]-d[0])*c,g=d[2]+(d[3]-d[2])*c,v=d[4]+(d[5]-d[4])*c,p=d[6]+(d[7]-d[6])*c,m=f+(g-f)*u,x=v+(p-v)*u;return m+(x-m)*h}function U0(s,e){const t=s[0],n=s[1],i=s[2];s[0]=(0*t-.8*n-.6*i)*e,s[1]=(.8*t+.36*n-.48*i)*e,s[2]=(.6*t-.48*n+.64*i)*e}function Kw(s,e,t,n,i){let r=0,a=.5,o=0;const l=[s,e,t],c=Math.max(1,Math.round(n.octaves));i.cLow=0;for(let u=0;u<c;u++)r+=a*xs(l[0],l[1],l[2]),o+=a,u===1&&(i.cLow=r/o),a*=n.persistence,U0(l,n.lacunarity);return r/Math.max(o,1e-5)}function F0(s,e,t,n){let i=0,r=.5,a=0,o=1;const l=[s,e,t],c=Math.max(1,Math.round(n.octaves));for(let u=0;u<c;u++){const h=xs(l[0],l[1],l[2]),d=1-(Math.sqrt(h*h+Ic*Ic)-Ic),f=(u<iM?d*d:sM+h*rM)*o;i+=r*f,a+=r;const g=Uh(f*2,0,1);o=g*(2-g),r*=n.persistence,U0(l,n.lacunarity)}return i/Math.max(a,1e-5)}const Cc=ze(17.1),Rc=ze(41.7);function Qw(s,e,t){const n=Math.floor(s),i=Math.floor(e),r=Math.floor(t),a=wc(s),o=wc(e),l=wc(t);let c=8;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){const f=n+u,g=i+h,v=r+d,p=Ec(f,g,v),m=Ec(f+Cc,g+Cc,v+Cc),x=Ec(f+Rc,g+Rc,v+Rc),_=u+p-a,y=h+m-o,A=d+x-l;c=Math.min(c,Math.sqrt(_*_+y*y+A*A))}return c}function zf(s,e,t){const n=Qw(s,e,t),i=1-js(0,.55,n);return js(.42,.55,n)*(1-js(.55,.75,n))*.35-i*i*.9}function Pc(s,e,t,n,i){return xs(s*.9+n[0],e*.9+n[1],t*.9+n[2])+.5*xs(s*1.9+i[0],e*1.9+i[1],t*1.9+i[2])}const eM=1,tM=.7,nM=4.4,Lc=.35,iM=3,Ic=.06,sM=.52,rM=.9;class B0{constructor(e,t,n=null){this.params=e,this.uniforms=t,this._tmp={cLow:0},this.program=n}height01(e,t,n){if(this.program)return this.program.evaluate({x:e,y:t,z:n}).height;const i=this.params,r=this.uniforms.uSeedOffset.value,a=e*i.noiseScale+r.x,o=t*i.noiseScale+r.y,l=n*i.noiseScale+r.z,c=Pc(a,o,l,[11.3,0,0],[21.7,3.1,0]),u=Pc(a,o,l,[0,47.9,0],[0,57.3,7.7]),h=Pc(a,o,l,[0,0,83.1],[5.9,0,91.3]),d=a+c*i.warp,f=o+u*i.warp,g=l+h*i.warp;let v=.465+Kw(d,f,g,i,this._tmp)*eM;const m=.28+js(.44,.54,v)*.18+(v-.5)*.35;v=v*(1-i.continents)+m*i.continents;const x=js(.4,.5,v),_=1-Math.abs(xs(d*.55+5.3,f*.55+1.7,g*.55+9.1))*4.5,y=.12+.88*js(.15,.9,_),A=i.mountainScale,b=a+(d-a)*Lc,E=o+(f-o)*Lc,L=l+(g-l)*Lc,S=F0(b*A+7.7,E*A+7.7,L*A+7.7,i),T=Math.max(S-tM,0)*nM;let P=v+T*T*x*y*i.ridge*.8;if(i.craters>.001){const F=e*i.craterScale+r.x,B=t*i.craterScale+r.y,D=n*i.craterScale+r.z,U=zf(F,B,D),k=zf(F*2.3+17,B*2.3+17,D*2.3+17);P+=(U+k*.45)*i.craters*.35}return Uh(P,0,1)}heightAtDirection(e){return this.height01(e.x,e.y,e.z)*this.params.heightScale}}const aM=6.5,oM=[{id:"ocean",label:"Ocean",color:[22,58,110]},{id:"seaIce",label:"Sea ice",color:[214,228,238]},{id:"iceSheet",label:"Ice sheet",color:[240,246,250]},{id:"tundra",label:"Tundra",color:[150,148,118]},{id:"taiga",label:"Taiga",color:[52,84,62]},{id:"steppe",label:"Steppe",color:[156,150,96]},{id:"temperateForest",label:"Temperate forest",color:[58,104,52]},{id:"temperateRainforest",label:"Temperate rainforest",color:[34,80,56]},{id:"shrubland",label:"Shrubland",color:[150,132,84]},{id:"desert",label:"Desert",color:[214,184,132]},{id:"savanna",label:"Savanna",color:[164,150,76]},{id:"tropicalForest",label:"Tropical forest",color:[44,110,44]},{id:"rainforest",label:"Rainforest",color:[18,82,34]},{id:"alpine",label:"Alpine",color:[128,122,116]}],Xt=Object.fromEntries(oM.map((s,e)=>[s.id,e]));function lM(s,e){return s/(s+300+34*Math.max(e,0))}function cM(s,e,t){if(s<=0)return e<-4?Xt.seaIce:Xt.ocean;const n=e-aM*s;if(n<-11)return Xt.iceSheet;if(s>3.4&&n<4)return Xt.alpine;if(n<-1)return Xt.tundra;const i=lM(t,n);return n<6?i<.3?Xt.steppe:Xt.taiga:n<19?i<.2?Xt.desert:i<.36?n>12?Xt.shrubland:Xt.steppe:i<.66?Xt.temperateForest:Xt.temperateRainforest:i<.2?Xt.desert:i<.42?Xt.savanna:i<.62?Xt.tropicalForest:Xt.rainforest}const Bn=Math.PI*2,Ur=8,Fh=2,Iu=8,Bh=.22,z0=1024/(Bn*2),uM=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)};function k0(s,e,t){return Math.min(e,Fh)*(t/1024)*(.19*s+.035*uM(0,.06,s))}function hM(s,e){return .08*(e/1024)+.5*s}function G0(s,e){return .25*(e/1024)+1.5*s}const Fr=s=>s-Bn*Math.round(s/Bn);function H0(s,e,t,n,i,r,a){const o=2*(t-s),l=2*(n-e),c=s-2*t+i,u=e-2*n+r;let h=1/0,d=0;for(let v=0;v<5;v++){const p=v*.25,m=s+(o+c*p)*p,x=e+(l+u*p)*p,_=m*m+x*x;_<h&&(h=_,d=p)}for(let v=0;v<3;v++){const p=s+(o+c*d)*d,m=e+(l+u*d)*d,x=o+2*c*d,_=l+2*u*d;d=Math.min(1,Math.max(0,d-(p*x+m*_)/Math.max(x*x+_*_,1e-9)))}const f=s+(o+c*d)*d,g=e+(l+u*d)*d;return a[0]=Math.hypot(f,g),a[1]=d,a[2]=f,a[3]=g,a[0]}function dM(s,e,t,n){const i=Math.floor((s?.length??0)/Ur);if(!i)return null;const r=Bn/e,a=e*t;let o=i*16,l=new Int32Array(o),c=new Int32Array(o),u=new Float32Array(o),h=0;const d=new Int32Array(a+1),f=[0,0,0,0];for(let y=0;y<i;y++){const A=y*Ur,b=s[A],E=s[A+1],L=b+Fr(s[A+2]-b),S=s[A+3],T=b+Fr(s[A+4]-b),P=s[A+5],F=k0(Math.max(s[A+6],s[A+7]),Fh,e),B=F+G0(F,e)+.05,D=Bh*e/1024,U=(B+D+.75)*r,k=Math.max(0,Math.floor(((Math.min(E,S,P)-U)/Math.PI+.5)*t)),H=Math.min(t-1,Math.floor(((Math.max(E,S,P)+U)/Math.PI+.5)*t));for(let q=k;q<=H;q++){const z=((q+.5)/t-.5)*Math.PI,Z=Math.cos(z);if(Z<.04)continue;const J=(E-z)/r,te=(S-z)/r,W=(P-z)/r,Q=Math.floor(((Math.min(b,L,T)-U/Z)/Bn+.5)*e),ie=Math.min(Q+e-1,Math.floor(((Math.max(b,L,T)+U/Z)/Bn+.5)*e)),pe=Math.hypot(.5*Z,.5);for(let de=Q;de<=ie;de++){const Ee=((de+.5)/e-.5)*Bn,Le=Z/r,xe=H0((b-Ee)*Le,J,(L-Ee)*Le,te,(T-Ee)*Le,W,f);if(xe-pe>B+D)continue;const Ae=q*e+(de%e+e)%e;if(xe-pe>B){n[Ae*4+3]||(n[Ae*4+3]=-1);continue}if(h===o){o*=2;const N=new Int32Array(o);N.set(l),l=N;const le=new Int32Array(o);le.set(c),c=le;const j=new Float32Array(o);j.set(u),u=j}l[h]=Ae,c[h]=y,u[h]=xe,d[Ae+1]++,h++}}}for(let y=0;y<a;y++)d[y+1]+=d[y];const g=new Int32Array(h),v=d.slice(0,a);for(let y=0;y<h;y++){const A=l[y];let b=v[A]++;for(;b>d[A]&&u[g[b-1]]>u[y];b--)g[b]=g[b-1];g[b]=y}let p=0;for(let y=0;y<a;y++)p+=Math.min(d[y+1]-d[y],Iu);const m=Math.max(1,Math.ceil(p*2/e)),x=new Float32Array(e*m*4);let _=0;for(let y=0;y<a;y++){const A=Math.min(d[y+1]-d[y],Iu);if(A){n[y*4+2]=_,n[y*4+3]=A;for(let b=0;b<A;b++,_+=2){const E=c[g[d[y]+b]]*Ur,L=_*4;for(let S=0;S<8;S++)x[L+S]=s[E+S]}}}return{data:x,width:e,height:m}}function fM(s,e,t,n,i,r,a,o){o[0]=1e3,o[1]=1e3,o[2]=0,o[3]=0;const l=Math.min(t-1,Math.max(0,Math.floor(i*t))),u=(Math.min(n-1,Math.max(0,Math.floor(r*n)))*t+l)*4,h=s[u+3];if(!(h>0))return o;const d=(i-.5)*Bn,f=(r-.5)*Math.PI,g=Math.cos(f)*t/Bn,v=t/Bn,p=s[u+2]*4;for(let m=0;m<h;m++){const x=p+m*8,_=H0(Fr(e[x]-d)*g,(e[x+1]-f)*v,Fr(e[x+2]-d)*g,(e[x+3]-f)*v,Fr(e[x+4]-d)*g,(e[x+5]-f)*v,kf),y=e[x+6]+(e[x+7]-e[x+6])*kf[1],A=k0(y,a,t);_-A<o[0]&&(o[0]=_-A,o[1]=_,o[2]=A,o[3]=y)}return o}const kf=[0,0,0,0],pM=2,Gf=Ur*4,V0=2e3,sr=.4,W0=15,xo=`PPSIM1
`,mM=s=>s/255*80-40,gM=s=>(s/4)**2,q0=.3,vM=.55,_M=9;function xM(s){if(s>0)return Math.min(1,sr+(s+q0*(1-Math.exp(-s/.05)))/W0);const e=-s+vM*(1-Math.exp(s/.06));return sr*(1-.98*Math.min(1,e/_M))}function xE(s){if(s.biomes)return s.biomes;const e=s.width*s.height,t=new Uint8Array(e);for(let n=0;n<e;n++)t[n]=cM(s.elevation[n]/V0,mM(s.climate[n*4]),gM(s.precip[n]));return s.biomes=t,t}function yo(s,e,t,n=1,i=0){let r=0;for(let a=0;a<s.length;a++)r=a%e===0?s[a]:r+s[a]&255,t[a*n+i]=r}function yM(s){s instanceof Uint8Array||(s=new Uint8Array(s));for(let _=0;_<xo.length;_++)if(s[_]!==xo.charCodeAt(_))throw new Error("Not a planet simulation bake.");const e=new DataView(s.buffer,s.byteOffset,s.byteLength).getUint32(xo.length,!0),t=xo.length+4;if(e>1<<20||t+e>s.length)throw new Error("Malformed planet simulation bake.");const n=JSON.parse(new TextDecoder().decode(s.subarray(t,t+e))),{width:i,height:r}=n;if(n.version!==1&&n.version!==pM)throw new Error(`Unsupported simulation bake version ${n.version}.`);const a=n.version>=2?n.rivers:0;if(!Number.isInteger(a)||a<0||a>1<<22)throw new Error("Malformed planet simulation bake.");if(!Number.isInteger(i)||!Number.isInteger(r)||i<8||r<4||i>8192||r>4096)throw new Error("Malformed planet simulation bake.");const o=i*r,l=o*10+a*Gf,c=N0(s.subarray(t+e),{out:new Uint8Array(l)});if(c.length!==l)throw new Error("Truncated planet simulation bake.");const u=new Int16Array(o);let h=0;for(let _=0;_<o;_++){const y=c[_]|c[o+_]<<8;h=_%i===0?y<<16>>16:h+y<<16>>16,u[_]=h}const d=new Uint8Array(o);yo(c.subarray(o*2,o*3),i,d);const f=new Uint8Array(o*4);for(let _=0;_<4;_++)yo(c.subarray(o*(3+_),o*(4+_)),i,f,4,_);const g=new Uint8Array(o);yo(c.subarray(o*7,o*8),i,g);const v=new Uint8Array(o);yo(c.subarray(o*8,o*9),i,v);const p=c.slice(o*9,o*10),m=new Float32Array(a*Ur),x=new DataView(c.buffer,c.byteOffset+o*10,a*Gf);for(let _=0;_<m.length;_++){const y=x.getFloat32(_*4,!0);m[_]=Number.isFinite(y)?y:0}return{width:i,height:r,key:n.key,settings:n.settings,stats:n.stats,events:n.events??[],t:n.t??0,elevation:u,ruggedness:d,climate:f,precip:g,plates:v,boundaries:p,rivers:m}}function SM(s){const e=s.width*s.height,t=new Float32Array(e*4),{elevation:n,ruggedness:i}=s;for(let a=0;a<e;a++)t[a*4]=xM(n[a]/V0),t[a*4+1]=i[a]/255;const r=s.rivers?.length?dM(s.rivers,s.width,s.height,t):null;return{width:s.width,height:s.height,heightData:t,climateData:s.climate,rivers:r}}const So=Math.PI*2,X0=.76,bM=1.5,wM=`
#define PP_SIM_TERRAIN
// height the shore is drawn above its true elevation (see simBake.js), as a height fraction
const float SIM_SHORE_RISE = ${(q0/W0).toFixed(5)};
uniform highp sampler2D uSimHeight;
uniform sampler2D uSimClimate;
uniform highp sampler2D uSimRivers;
uniform vec2 uSimSize;      // map size (texels)
uniform float uSimDetail;   // strength of the relief below the map's resolution
uniform float uSimFreq;     // its base frequency (noise units per unit of direction)
uniform float uRiverWidth;  // width of the rivers (1 = to the simulation's scale, 0 = none)
// the river at the last heightField() point: x distance to its centre line,
// y its half-width, both in cells (texels of latitude), z its strength,
// w 1 when there is one nearby
vec4 gSimRiver = vec4(1e3, 0.0, 0.0, 0.0);

vec2 simUV(vec3 dir) {
  return vec2(atan(dir.z, dir.x) / 6.28318531 + 0.5, asin(clamp(dir.y, -1.0, 1.0)) / 3.14159265 + 0.5);
}

/** The simulation's climate at dir: sea-level temperature, moisture, continentality, river. */
vec4 simClimate(vec3 dir) {
  return texture(uSimClimate, simUV(dir));
}

// a texel of the height map: wraps around in longitude, continues over the poles
vec2 simTexel(ivec2 p) {
  int W = int(uSimSize.x), H = int(uSimSize.y);
  if (p.y < 0) { p.y = -1 - p.y; p.x += W / 2; }
  else if (p.y >= H) { p.y = 2 * H - 1 - p.y; p.x += W / 2; }
  p.x = (p.x + W) % W;
  return texelFetch(uSimHeight, p, 0).rg;
}

// cubic B-spline weights (w) and their derivatives (d) at f in [0, 1)
void simSpline(float f, out vec4 w, out vec4 d) {
  float g = 1.0 - f, f2 = f * f, f3 = f2 * f;
  w = vec4(g * g * g, 3.0 * f3 - 6.0 * f2 + 4.0, -3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0, f3) / 6.0;
  d = vec4(-0.5 * g * g, 1.5 * f2 - 2.0 * f, -1.5 * f2 + f + 0.5, 0.5 * f2);
}

// the maps at st (texels): v = (height, ruggedness), du / dv = their slopes per texel
void simSample(vec2 st, out vec2 v, out vec2 du, out vec2 dv) {
  vec2 base = floor(st);
  ivec2 i = ivec2(base) - 1;
  vec4 wx, dx, wy, dy;
  simSpline(st.x - base.x, wx, dx);
  simSpline(st.y - base.y, wy, dy);
  v = vec2(0.0); du = vec2(0.0); dv = vec2(0.0);
  for (int y = 0; y < DYN(4); y++) {
    vec2 row = vec2(0.0), rowD = vec2(0.0);
    for (int x = 0; x < 4; x++) {
      vec2 t = simTexel(i + ivec2(x, y));
      row += t * wx[x];
      rowD += t * dx[x];
    }
    v += row * wy[y];
    du += rowD * wy[y];
    dv += row * dy[y];
  }
}

// half-width of a river of strength s, and how far its banks rise beyond
// the water's edge (cells; see riverHalfWidth / riverBank in Rivers.js)
float simRiverHalf(float s) {
  return min(uRiverWidth, ${Fh.toFixed(1)}) * (uSimSize.x / 1024.0) * (0.19 * s + 0.035 * smoothstep(0.0, 0.06, s));
}
float simRiverBank(float hw) { return 0.08 * (uSimSize.x / 1024.0) + 0.5 * hw; }
float simRiverValley(float hw) { return 0.25 * (uSimSize.x / 1024.0) + 1.5 * hw; }

// a point of the network (longitude, latitude) on the plane tangent at ll (cells)
vec2 simRiverPoint(vec2 q, vec2 ll, float cosLat) {
  float dx = (q.x - ll.x) / 6.28318531;
  dx -= floor(dx + 0.5);
  return vec2(dx * cosLat, (q.y - ll.y) / 6.28318531) * uSimSize.x;
}

// distance of the origin to the reach a -> c -> b (a quadratic Bezier); t:
// where along it, foot: the nearest point
float simReachDist(vec2 a, vec2 c, vec2 b, out float t, out vec2 foot) {
  vec2 u = 2.0 * (c - a), v = a - 2.0 * c + b;
  // the best of five samples, refined
  float best = 1e9;
  t = 0.0;
  for (int i = 0; i < 5; i++) {
    float s = float(i) * 0.25;
    vec2 q = a + (u + v * s) * s;
    float d = dot(q, q);
    if (d < best) { best = d; t = s; }
  }
  for (int i = 0; i < 3; i++) {
    vec2 q = a + (u + v * t) * t, dq = u + 2.0 * v * t;
    t = clamp(t - dot(q, dq) / max(dot(dq, dq), 1e-9), 0.0, 1.0);
  }
  foot = a + (u + v * t) * t;
  return length(foot);
}

// The nearest river at dir (uv: its map coordinates): the distance beyond
// its bank in cells (negative in the water). gE: the slope of that distance
// (per unit of direction); info: distance to the line, half-width, strength.
// Rivers wander: the network is drawn at the scale of the map's cells, so
// the point is looked up a little aside, by a slow noise (meanders).
float simRiver(vec3 dir, vec2 uv, vec3 east, vec3 north, out vec3 gE, out vec3 info) {
  ivec2 size = ivec2(uSimSize);
  float best = 1e3;
  gE = vec3(0.0);
  info = vec3(1e3, 0.0, 0.0);
  // (no reach within a meander of this texel: most of the land)
  if (texelFetch(uSimHeight, clamp(ivec2(floor(uv * uSimSize)), ivec2(0), size - 1), 0).a == 0.0) return best;
  const float F = ${z0.toFixed(3)};
  vec4 n1 = gnoised(dir * F + uSeedOffset * 0.31);
  vec4 n2 = gnoised(dir * F - uSeedOffset * 0.47 + 17.3);
  float wander = ${Bh.toFixed(3)} * uSimSize.x / 1024.0;
  float cosLat = max(cos((uv.y - 0.5) * 3.14159265), 0.04);
  uv += wander * vec2(n1.x / (uSimSize.x * cosLat), n2.x / uSimSize.y);
  uv = vec2(fract(uv.x), clamp(uv.y, 0.0, 1.0));
  vec2 head = texelFetch(uSimHeight, clamp(ivec2(floor(uv * uSimSize)), ivec2(0), size - 1), 0).ba;
  int count = int(max(head.y, 0.0) + 0.5);
  if (count == 0) return best;
  int start = int(head.x + 0.5);
  vec2 ll = vec2((uv.x - 0.5) * 6.28318531, (uv.y - 0.5) * 3.14159265);
  cosLat = cos(ll.y);
  vec2 away = vec2(0.0);
  for (int i = 0; i < DYN(${Iu}); i++) {
    if (i >= count) break;
    int o = start + 2 * i;
    vec4 p0 = texelFetch(uSimRivers, ivec2(o % size.x, o / size.x), 0);
    vec4 p1 = texelFetch(uSimRivers, ivec2((o + 1) % size.x, (o + 1) / size.x), 0);
    float t;
    vec2 foot;
    float d = simReachDist(simRiverPoint(p0.xy, ll, cosLat), simRiverPoint(p0.zw, ll, cosLat),
                           simRiverPoint(p1.xy, ll, cosLat), t, foot);
    float s = mix(p1.z, p1.w, t);
    float hw = simRiverHalf(s);
    if (d - hw < best) {
      best = d - hw;
      away = -foot / max(d, 1e-5);
      info = vec3(d, hw, s);
    }
  }
  gE = (east * away.x + north * away.y) * (uSimSize.x / 6.28318531)
     + (n1.yzw * away.x + n2.yzw * away.y) * (wander * F);
  return best;
}

// ridgedMF (noiseGLSL.js) for the sub-texel relief: the same fractal, with
// its octaves faded against this layer's own frequency in the vertex shader
vec4 simRidged(vec3 p) {
  float sum = 0.0;
  vec3 grad = vec3(0.0);
  float amp = 0.5, norm = 0.0;
  float w = 1.0;
  vec3 dw = vec3(0.0);
  float lac = 1.0;
  vec3 q = p;
  for (int i = 0; i < DYN(OCTAVES); i++) {
#ifdef OCT_LOD
    float f = octFade(uSimFreq * lac / uRadius);
    vec4 n = vec4(0.0);
    if (f > 0.0) n = gnoised(q);
    n.yzw *= f;
#else
    vec4 n = gnoised(q);
#endif
    vec3 gn = lac * n.yzw;
    float an = sqrt(n.x * n.x + RIDGE_ROUND * RIDGE_ROUND);
    float r = 1.0 - (an - RIDGE_ROUND);
    float kr = float(i < RIDGED_OCT);
    float s = mix(FBM_MEAN + n.x * FBM_SPREAD, r * r, kr);
    vec3 ds = gn * mix(FBM_SPREAD, -2.0 * r * (n.x / an), kr);
#ifdef OCT_LOD
    s = mix(i < RIDGED_OCT ? RIDGE_AVG : FBM_MEAN, s, f);
#endif
    float sw = s * w;
    vec3 dsw = ds * w + s * dw;
    sum += amp * sw;
    grad = OCT_ROT * grad + amp * dsw;
    norm += amp;
    float wr = clamp(sw * 2.0, 0.0, 1.0);
    w = wr * (2.0 - wr);
    dw = (wr > 0.0 && wr < 1.0) ? OCT_ROT * (dsw * (4.0 - 4.0 * wr)) : vec3(0.0);
    amp *= uPersistence;
    lac *= uLacunarity;
    q = OCT_ROT * q * uLacunarity;
  }
  return vec4(sum, octaveFrameToDomain() * grad) / max(norm, 1e-5);
}

float heightField(vec3 dir, out vec3 grad, out float cLow, out float mtn) {
  float cosLat = max(length(dir.xz), 0.01);
  vec2 uv = simUV(dir);
  vec2 v, du, dv;
  simSample(uv * uSimSize - 0.5, v, du, dv);
  // slopes per texel -> gradients on the sphere (per unit of direction)
  vec3 east = vec3(-dir.z, 0.0, dir.x) / cosLat;
  vec3 north = cross(east, dir);
  float ku = uSimSize.x / (6.28318531 * cosLat), kv = uSimSize.y / 3.14159265;
  vec3 gH = east * (du.x * ku) + north * (dv.x * kv);
  vec3 gR = east * (du.y * ku) + north * (dv.y * kv);

  float h = v.x;
  float rug = clamp(v.y, 0.0, 1.0);
  // relief below the map's resolution: rugged where the crust was folded,
  // faint on the plains and under the sea
  vec2 land = smoothstepD(${(sr-.012).toFixed(3)}, ${(sr+.004).toFixed(3)}, h);
  float wet = mix(0.25, 1.0, land.x);
  float rough = 0.008 + 0.3 * rug * rug;
  float amp = uSimDetail * rough * wet;
  vec3 dAmp = uSimDetail * (0.6 * rug * wet * gR + rough * 0.75 * land.y * gH);
  // rivers run in a bed: level water between two banks, cut a little below
  // the floor of a valley, where the small relief dies down
  gSimRiver = vec4(1e3, 0.0, 0.0, 0.0);
  float bed = 0.0;
  vec3 gBed = vec3(0.0);
  if (uRiverWidth > 0.0 && land.x > 0.0) {
    vec3 gE, info;
    float e = simRiver(dir, uv, east, north, gE, info);
    if (e < simRiverValley(info.y)) {
      vec2 kv = smoothstepD(0.0, simRiverValley(info.y), e);
      dAmp = dAmp * kv.x + amp * kv.y * gE;
      amp *= kv.x;
      float bank = simRiverBank(info.y);
      if (e < bank) {
        vec2 k = smoothstepD(0.0, bank, e);
        float depth = (0.0003 + 0.008 * info.y * 1024.0 / uSimSize.x) * land.x;
        bed = depth * (1.0 - k.x);
        gBed = -depth * k.y * gE;
      }
      gSimRiver = vec4(info, 1.0);
    }
  }
  vec4 R = simRidged(dir * uSimFreq + uSeedOffset);
  float d = R.x - ${X0.toFixed(3)};
  h += amp * d - bed;
  grad = gH + dAmp * d + amp * uSimFreq * R.yzw - gBed;

  cLow = simClimate(dir).b;
  mtn = land.x * smoothstep(0.3, 0.85, rug + 0.3 * d);
  if (h <= 0.0 || h >= 1.0) grad = vec3(0.0);
  return clamp(h, 0.0, 1.0);
}

float heightOnly(vec3 dir) { vec3 g; float cl, mt; return heightField(dir, g, cl, mt); }
`,MM=Yt.replace(/\bheightField\b/g,"ppClassicHeightField").replace("return ppClassicHeightField(dir, g, cl, mt);","return heightField(dir, g, cl, mt);"),TM=`float heightField(vec3 dir, out vec3 grad, out float cLow, out float mtn);
${MM}
${wM}`,Tn=(s,e,t)=>Math.min(Math.max(s,e),t),bo=(s,e,t)=>{const n=Tn((t-s)/(e-s),0,1);return n*n*(3-2*n)};function EM(){const n=new Uint8Array(128);for(let i=0;i<32;i++){const a=((Math.floor(i/8)+.5)/4-.5)*Math.PI;n[i*4]=Math.round((28-50*Math.abs(Math.sin(a))**3.6+40)/80*255),n[i*4+1]=128,n[i*4+2]=77}return{width:8,height:4,elevation:new Int16Array(32).fill(-7e3),ruggedness:new Uint8Array(32),climate:n,rivers:null}}class Hf{constructor(){this.uniforms={uSimHeight:{value:null},uSimClimate:{value:null},uSimRivers:{value:null},uSimSize:{value:new K(8,4)},uSimDetail:{value:1},uSimFreq:{value:1}},this.revision=0,this.source=null,this.width=0,this.height=0,this._height=null,this._climate=null,this._rivers=null,this.setFrame(null)}setFrame(e){const t=SM(e??EM()),{width:n,height:i}=t,r=this.uniforms;if(n!==this.width||i!==this.height){r.uSimHeight.value?.dispose(),r.uSimClimate.value?.dispose();const u=new zn(t.heightData,n,i,It,Qt);u.minFilter=u.magFilter=ut,u.generateMipmaps=!1;const h=new zn(new Uint8Array(t.climateData),n,i,It,Pn);h.minFilter=h.magFilter=pt,h.wrapS=fs,h.wrapT=kt,h.generateMipmaps=!1,r.uSimHeight.value=u,r.uSimClimate.value=h,this.width=n,this.height=i,r.uSimSize.value.set(n,i),r.uSimFreq.value=n/(So*bM)}else r.uSimHeight.value.image.data=t.heightData,r.uSimClimate.value.image.data.set(t.climateData);r.uSimHeight.value.needsUpdate=!0,r.uSimClimate.value.needsUpdate=!0,this._height=r.uSimHeight.value.image.data,this._climate=r.uSimClimate.value.image.data;const a=t.rivers,o=a?a.width:1,l=a?a.height:1;let c=r.uSimRivers.value;!c||c.image.width!==o||c.image.height!==l?(c?.dispose(),c=new zn(a?a.data:new Float32Array(4),o,l,It,Qt),c.minFilter=c.magFilter=ut,c.generateMipmaps=!1,r.uSimRivers.value=c):c.image.data=a?a.data:new Float32Array(4),c.needsUpdate=!0,this._rivers=a?a.data:null,this.source=e??null,this.revision++}_texel(e,t,n){const i=this.width,r=this.height;return t<0?(t=-1-t,e+=i>>1):t>=r&&(t=2*r-1-t,e+=i>>1),e=(e+i)%i,this._height[(t*i+e)*4+n]}sample(e,t,n,i=[0,0]){const r=this.width,a=this.height,o=(Math.atan2(n,e)/So+.5)*r-.5,l=(Math.asin(Tn(t,-1,1))/Math.PI+.5)*a-.5,c=Math.floor(o),u=Math.floor(l),h=Vf(o-c,AM),d=Vf(l-u,CM);let f=0,g=0;for(let v=0;v<4;v++){let p=0,m=0;for(let x=0;x<4;x++)p+=this._texel(c-1+x,u-1+v,0)*h[x],m+=this._texel(c-1+x,u-1+v,1)*h[x];f+=p*d[v],g+=m*d[v]}return i[0]=f,i[1]=g,i}riverAt(e,t,n,i=1,r=[0,0,0,0],a=null){if(r[0]=1e3,r[1]=1e3,r[2]=0,r[3]=0,!this._rivers)return r;const o=this.width,l=this.height;let c=Math.atan2(n,e)/So+.5,u=Math.asin(Tn(t,-1,1))/Math.PI+.5;if(a){if(!this._height[(Tn(Math.floor(u*l),0,l-1)*o+Tn(Math.floor(c*o),0,o-1))*4+3])return r;const h=z0,d=Bh*o/1024,f=xs(e*h+a.x*.31,t*h+a.y*.31,n*h+a.z*.31),g=xs(e*h-a.x*.47+17.3,t*h-a.y*.47+17.3,n*h-a.z*.47+17.3),v=Math.max(Math.cos((u-.5)*Math.PI),.04);c+=d*f/(o*v),c-=Math.floor(c),u=Tn(u+d*g/l,0,1)}return fM(this._height,this._rivers,o,l,c,u,i,r)}climateAt(e,t,n,i=[0,0,0,0]){const r=this.width,a=this.height,o=Tn(Math.floor((Math.atan2(n,e)/So+.5)*r),0,r-1),c=(Tn(Math.floor((Math.asin(Tn(t,-1,1))/Math.PI+.5)*a),0,a-1)*r+o)*4,u=this._climate;return i[0]=u[c]/255*80-40,i[1]=u[c+1]/255,i[2]=u[c+2]/255,i[3]=u[c+3]/255,i}dispose(){this.uniforms.uSimHeight.value?.dispose(),this.uniforms.uSimClimate.value?.dispose(),this.uniforms.uSimRivers.value?.dispose()}}const AM=[0,0,0,0],CM=[0,0,0,0],RM=[0,0],PM=[0,0,0,0];function Vf(s,e){const t=1-s,n=s*s,i=n*s;return e[0]=t*t*t/6,e[1]=(3*i-6*n+4)/6,e[2]=(-3*i+3*n+3*s+1)/6,e[3]=i/6,e}function LM(s,e,t){return{simulated:!0,glsl:TM,uniforms:s.uniforms,structureSignature:"sim1",get signature(){return`sim1|${s.revision}|${t.uRiverWidth?.value??0}`},evaluate(n){const{x:i,y:r,z:a}=n,o=s.sample(i,r,a,RM),l=Tn(o[1],0,1),c=bo(sr-.012,sr+.004,o[0]);let u=s.uniforms.uSimDetail.value*(.008+.3*l*l)*(.25+.75*c),h=0;const d=t.uRiverWidth?.value??0;if(d>0&&c>0){const p=s.riverAt(i,r,a,d,PM,t.uSeedOffset.value),m=G0(p[2],s.width);if(p[0]<m){u*=bo(0,m,p[0]);const x=hM(p[2],s.width);p[0]<x&&(h=(3e-4+.008*p[2]*1024/s.width)*c*(1-bo(0,x,p[0])))}}const f=s.uniforms.uSimFreq.value,g=t.uSeedOffset.value,v=F0(i*f+g.x,r*f+g.y,a*f+g.z,e)-X0;return{height:Tn(o[0]+u*v-h,0,1),gradient:[0,0,0],cLow:s.climateAt(i,r,a)[2],mtn:c*bo(.3,.85,l+.3*v)}}}}function IM(s){if(!s)return null;if(s instanceof Uint8Array||s instanceof ArrayBuffer)return yM(s);if(!s.elevation||!s.climate||!s.ruggedness)throw new Error("Not a planet simulation frame.");return s}const Y0=`
uniform highp sampler2DArray uPaintFaces;
uniform float uPaintResolution;
uniform float uPaintActive;
vec3 paintFaceUV(vec3 d) {
  vec3 a = abs(d); float f; vec2 uv;
  if (a.z >= a.x && a.z >= a.y) {
    f = d.z >= 0.0 ? 0.0 : 1.0; uv = vec2(f == 0.0 ? d.x : -d.x, d.y) / a.z;
  } else if (a.x >= a.y) {
    f = d.x >= 0.0 ? 2.0 : 3.0; uv = vec2(f == 2.0 ? -d.z : d.z, d.y) / a.x;
  } else {
    f = d.y >= 0.0 ? 4.0 : 5.0; uv = vec2(d.x, f == 4.0 ? -d.z : d.z) / a.y;
  }
  return vec3(clamp(uv * 0.5 + 0.5, 0.0, 1.0), f);
}
vec4 paintFetch(float f, vec2 uv) {
  return texture(uPaintFaces, vec3(uv, f));
}
vec4 paintSample(vec3 direction, float bank) {
  if (uPaintActive < 0.5) return vec4(0.0);
  vec3 fuv = paintFaceUV(direction);
  vec2 p = fuv.xy * uPaintResolution;
  vec2 lo = floor(p), hi = min(lo + 1.0, vec2(uPaintResolution)), t = p - lo;
  float side = uPaintResolution + 1.0;
  vec2 scale = vec2(side, side * 2.0);
  vec2 shift = vec2(0.5, 0.5 + bank * side);
  vec4 a = paintFetch(fuv.z, (lo + shift) / scale);
  vec4 b = paintFetch(fuv.z, (vec2(hi.x, lo.y) + shift) / scale);
  vec4 c = paintFetch(fuv.z, (vec2(lo.x, hi.y) + shift) / scale);
  vec4 d = paintFetch(fuv.z, (hi + shift) / scale);
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}
float paintHeight(vec3 d) { return paintSample(d, 0.0).r; }
vec3 paintGradient(vec3 d) {
  if (uPaintActive < 0.5) return vec3(0.0);
  float e = 0.5 / uPaintResolution;
  return vec3(
    paintHeight(normalize(d + vec3(e,0,0))) - paintHeight(normalize(d - vec3(e,0,0))),
    paintHeight(normalize(d + vec3(0,e,0))) - paintHeight(normalize(d - vec3(0,e,0))),
    paintHeight(normalize(d + vec3(0,0,e))) - paintHeight(normalize(d - vec3(0,0,e)))
  ) / (2.0 * e);
}
`,DM=`
vec3 paintedAlbedo(vec3 dir, vec3 base, inout float rock, inout float snow) {
  if (uPaintActive < 0.5) return base;
  vec4 a = paintSample(dir, 0.0), b = paintSample(dir, 1.0);
  float total = a.g + a.b + a.a + b.r + b.g;
  rock = rock * max(0.0, 1.0-total) + b.r;
  snow = snow * max(0.0, 1.0-total) + b.g;
  // Coast/seabed, desert sand, vegetation, rock and snow reuse planet colours.
  vec3 painted = mix(lin(uColSand), lin(uColRock) * vec3(0.55,0.52,0.5), 0.35) * a.g + lin(uColSand) * a.b + lin(uColGrass) * a.a
    + lin(uColRock) * b.r + lin(uColSnow) * b.g;
  return base * max(0.0, 1.0-total) + painted / max(1.0, total);
}
`;function NM(){return{uPaintFaces:{value:null},uPaintResolution:{value:256},uPaintActive:{value:0},uPaintExtent:{value:0}}}const hr=`
uniform float uToonEnabled;
uniform float uToonBands;
uniform float uToonSoftness;
uniform float uSunIntensity;
uniform float uAmbient;
uniform vec3  uSunDir;

// Quantize a diffuse term into hard cartoon bands.
float toonShade(float diff) {
  if (uToonEnabled < 0.5) return diff;
  float bands = max(uToonBands, 1.0);
  float x = diff * bands;
  float f = floor(x);
  float soft = max(uToonSoftness, 0.001) * bands;
  float edge = smoothstep(0.5 - soft, 0.5 + soft, x - f);
  return clamp((f + edge) / bands, 0.0, 1.0);
}
`,dr=`
#ifndef PI
#define PI 3.141592653589793
#endif
const float SUN_E = 6.0;           // sun irradiance at intensity 1 (HDR units)
const vec2 LUT_SIZE = vec2(256.0, 64.0);

uniform sampler2D uTransmittanceLUT;
uniform float uAtmoOn;             // 0 = vacuum (no scattering, planet shadow only)
uniform float uAtmoGround;         // scattering ground radius (sea level)
uniform float uAtmoTop;            // top of the atmosphere
uniform vec3  uAtmoRayleigh;       // scattering coefficients per world unit
uniform float uAtmoMie;
uniform vec3  uAtmoOzone;          // absorption per world unit (tent profile)
uniform float uAtmoHR;             // Rayleigh scale height (world units)
uniform float uAtmoHM;             // Mie scale height
uniform vec3  uSkyTint;            // normalised Rayleigh colour (sky light)

float sat(float x) { return clamp(x, 0.0, 1.0); }
vec3 srgbToLinear(vec3 c) { return pow(max(c, vec3(0.0)), vec3(2.2)); }

// ray / sphere at the origin: (tNear, tFar); tNear > tFar means miss
vec2 raySphere(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd);
  // Factor the radial difference and recover the smaller root by division.
  // Squared-radius subtraction loses metre-scale clearance on large planets;
  // subtracting the roots also loses nearby water hits at grazing angles.
  float eyeRadius = length(ro);
  float c = (eyeRadius - r) * (eyeRadius + r);
  float h = b * b - c;
  if (h < 0.0) return vec2(1e20, -1e20);
  h = sqrt(h);
  float q = -b - (b < 0.0 ? -h : h);
  float other = abs(q) > 1e-20 ? c / q : -b;
  return vec2(min(q, other), max(q, other));
}

float ozoneDensity(float h) {
  float top = uAtmoTop - uAtmoGround;
  return max(0.0, 1.0 - abs(h - top * 0.25) / (top * 0.15));
}

// transmittance from a point at radius r toward a direction with zenith
// cosine mu, out to space (0 when the planet blocks it, soft penumbra)
vec3 atmoTransmittance(float r, float mu) {
  float y = sat((r - uAtmoGround) / max(uAtmoTop - uAtmoGround, 1e-4));
  vec2 uv = vec2(mu * 0.5 + 0.5, y);
  uv = (uv * (LUT_SIZE - 1.0) + 0.5) / LUT_SIZE;
  return textureLod(uTransmittanceLUT, uv, 0.0).rgb;
}

// direct sun irradiance reaching world point p (planet shadow + reddening)
vec3 sunIrradiance(vec3 p) {
  float r = length(p);
  return atmoTransmittance(r, dot(p / r, uSunDir)) * (SUN_E * uSunIntensity);
}

// diffuse sky light on a surface with normal n at p: blue-tinted, fades out
// across the terminator; a faint floor keeps the night side readable
vec3 skyIrradiance(vec3 p, vec3 n) {
  vec3 up = normalize(p);
  float mu = dot(up, uSunDir);
  float day = smoothstep(-0.22, 0.35, mu);
  vec3 tint = mix(vec3(1.0), uSkyTint, 0.75 * uAtmoOn);
  float facing = 0.62 + 0.38 * dot(n, up);
  vec3 sky = tint * (SUN_E * uSunIntensity * uAmbient * 0.35) * day * facing;
  return sky + vec3(0.004, 0.005, 0.008) * SUN_E;
}

float phaseRayleigh(float mu) { return 3.0 / (16.0 * PI) * (1.0 + mu * mu); }
float phaseHG(float mu, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5));
}
`,OM=`
uniform samplerCube uWeatherMap;   // r: cloud field, g: cloud type
uniform samplerCube uWeatherMapNext; // the next evolution keyframe
uniform float uWeatherBlend;       // 0..1 between the two keyframes
uniform highp sampler3D uCloudNoise;   // tileable Worley fbm (r) + Perlin-Worley (g)
uniform highp sampler3D uCloudErosion; // the same Worley fbm alone (detail taps)
uniform float uCloudShapeFreq;     // world-space noise frequencies
uniform float uCloudDetailFreq;
uniform float uCloudCellFreq;      // column / storm-cell noise: cells as wide as the layer is thick
uniform vec3  uCloudWind;
uniform float uCloudCoverage;
uniform float uCloudSoftness;
uniform float uCloudDensity;
uniform float uCloudBottom;        // shell radii (world units)
uniform float uCloudTop;
uniform float uCloudRotation;      // drift angle around the pole axis
uniform vec2  uCloudRotCS;         // its cos / sin (per frame: no trig per lookup)
uniform float uCloudShadowStr;
uniform float uCloudTowering;      // vertical development of convective clouds
uniform float uCloudShear;         // wind shear: lookup offset at the shell top (direction units)

// Regional weather systems (weather.js packs them; uWxCount = 0 costs one
// branch). Each is a spherical cap around a planet-frame centre:
//   A  xyz centre, w cos(radius)
//   B  x 1 / sin(radius), y strength (fades applied), z kind, w spin angle
//   C  x coverage, y rain, z tower, w eye radius (fraction; sign = spin sense)
// kinds: 0 thunderstorm cluster, 1 hurricane, 2 stratiform rain, 3 clear sky
#define MAX_WX 8
uniform int   uWxCount;
uniform vec4  uWxA[MAX_WX];
uniform vec4  uWxB[MAX_WX];
uniform vec4  uWxC[MAX_WX];
uniform float uRainAmount;         // precipitation from dense convective cells
uniform float uRainOn;             // 1 when anything can rain
uniform vec3  uRainColor;
uniform float uRainCam;            // rain where the camera is (CPU, once per frame)

vec3 cloudRotate(vec3 d) {
  return vec3(d.x * uCloudRotCS.x - d.z * uCloudRotCS.y, d.y, d.x * uCloudRotCS.y + d.z * uCloudRotCS.x);
}

// weather at an already-rotated direction: the field evolves by crossfading
// two baked keyframes, so cloud systems grow and dissolve continuously
// instead of popping when a new state is swapped in
vec4 weatherRotated(vec3 dr) {
  return mix(textureLod(uWeatherMap, dr, 0.0), textureLod(uWeatherMapNext, dr, 0.0), uWeatherBlend);
}

vec4 weatherAt(vec3 dir) {
  return weatherRotated(cloudRotate(dir));
}

// 0..1 cloud cover from the weather field and the coverage slider
float cloudCover(vec4 w) {
  float cut = 1.0 - uCloudCoverage;
  float soft = max(uCloudSoftness, 0.01);
  return smoothstep(cut - soft * 0.15, cut + soft + 0.05, w.r);
}

// Zonal wind shear: the upper part of a cloud is carried downstream, so
// towers lean and their tops stream off instead of every column being
// the 2D field extruded straight up. Trade-wind easterlies in the tropics,
// westerlies at mid latitudes. Equivariant under the drift rotation.
vec3 shearOffset(vec3 d, float hf) {
  float lat = abs(d.y);
  float s = mix(-1.0, 1.0, smoothstep(0.42, 0.58, lat)) * (1.0 - smoothstep(0.85, 0.97, lat));
  return vec3(-d.z, 0.0, d.x) * (s * uCloudShear * hf);
}

vec3 rotateAxis(vec3 v, vec3 a, float ang) {
  float c = cos(ang), s = sin(ang);
  return v * c + cross(a, v) * s + a * (dot(a, v) * (1.0 - c));
}

// tangent frame of a system centre (same convention as weather.js)
void wxFrame(vec3 c, out vec3 e1, out vec3 e2) {
  e1 = normalize(cross(c, abs(c.y) > 0.999 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  e2 = cross(e1, c);
}

// Weather at a planet-frame unit direction and shell height fraction hf:
//   x cloud cover (coverage slider applied, 0..1)
//   y cloud type  (0 flat stratiform deck .. 1 deep convection)
//   z precipitation (0..1)
//   w column noise inside a system (the cloud pass reuses it for tower
//     heights), -1 elsewhere
// Hurricanes twist the lookup of the background field around their centre
// (rigid spin + a static spiral, so it never winds up over time), then every
// system blends its own structure over the cover.
vec4 cloudWeather(vec3 dir, float hf) {
  vec3 look = dir;
  float vk = 0.0;
  bool inAny = false;
  for (int i = 0; i < MAX_WX; i++) {
    if (i >= uWxCount) break;
    vec4 A = uWxA[i];
    if (dot(dir, A.xyz) <= A.w) continue;
    inAny = true;
    vec4 B = uWxB[i];
    if (abs(B.z - 1.0) > 0.5 || vk > 0.0) continue;
    vec3 e1, e2;
    wxFrame(A.xyz, e1, e2);
    float rr = length(vec2(dot(dir, e1), dot(dir, e2))) * B.x;
    float sense = sign(uWxC[i].w);
    look = rotateAxis(dir, A.xyz, -(B.w + sense * 2.4 * exp(-3.0 * rr)));
    vk = max(1.0 - smoothstep(0.7, 1.0, rr), 1e-4);
  }
  vec3 lk = cloudRotate(look + shearOffset(look, hf));
  vec4 w = weatherRotated(lk);
  if (vk > 0.0 && vk < 0.999) w = mix(weatherRotated(cloudRotate(dir + shearOffset(dir, hf))), w, vk);
  float cov = cloudCover(w);
  float type = w.g;
  float rain = 0.0;
  // system-scale cells (the baked field is far coarser than a storm): ONE
  // noise tap at the column-noise scale (cells about as wide as the clouds
  // are tall), turning with a hurricane's frame; only inside a system
  vec2 cn = vec2(-1.0);
  if (inAny) cn = textureLod(uCloudNoise, lk * uCloudBottom * uCloudCellFreq + uCloudWind * 0.2, 0.0).rg;
  for (int i = 0; i < MAX_WX && inAny; i++) {
    if (i >= uWxCount) break;
    vec4 A = uWxA[i];
    if (dot(dir, A.xyz) <= A.w) continue;
    vec4 B = uWxB[i];
    vec4 C = uWxC[i];
    vec3 e1, e2;
    wxFrame(A.xyz, e1, e2);
    vec2 q = vec2(dot(dir, e1), dot(dir, e2)) * B.x;   // |q| = 1 at the edge
    float rr = length(q);
    // ragged outline (fine cells + the broad background field), always
    // closed before the cap's edge
    float inCap = 1.0 - smoothstep(0.85, 1.0, rr);
    float k = B.y * (1.0 - smoothstep(0.45, 0.95, rr + (cn.r - 0.5) * 0.35 + (w.r - 0.5) * 0.6)) * inCap;
    if (B.z < 0.5) {
      // thunderstorm cluster: a dense mass whose cells set how high each
      // tower climbs (height, not density, varies cell to cell: varying the
      // cover per column would read as vertical stripes)
      float cells = smoothstep(0.45, 0.8, cn.r + 0.28 * (1.0 - rr) + 0.12 * cn.g);
      cov = mix(cov, max(cov, C.x * (0.72 + 0.28 * cells)), k);
      type = mix(type, mix(0.45, 1.0, cells), k * C.z);
      rain += k * C.y * (0.35 + 0.65 * cells);
    } else if (B.z < 1.5) {
      // hurricane: clear eye, towering eyewall, central dense overcast,
      // two log-spiral rain bands broken into cells (in the spinning frame)
      float sense = sign(C.w);
      float eye = abs(C.w);
      float ang = atan(q.y, q.x) - B.w;
      float arms = 0.5 + 0.5 * cos(2.0 * ang * sense + 5.5 * log(max(rr, 1e-3)) + (cn.r - 0.5) * 3.0 + w.r * 1.5);
      float we = (rr - eye * 1.9) / (eye * 1.15);
      float wall = exp(-we * we);
      float cdo = (1.0 - smoothstep(eye * 2.2, 0.42, rr)) * (0.8 + 0.3 * cn.g);
      float bands = smoothstep(0.45, 0.9, arms) * (1.0 - smoothstep(0.5, 1.0, rr)) * smoothstep(eye * 1.5, eye * 4.0, rr)
                  * smoothstep(0.25, 0.6, cn.g + 0.2);
      float s = max(wall, max(cdo, bands * (0.6 + 0.5 * w.r)));
      float eyeClear = 1.0 - smoothstep(eye * 0.8, eye * 1.45, rr);
      // subsiding moats between the bands thin the background clouds
      float kh = B.y * inCap * (1.0 - smoothstep(0.6, 1.0, rr));
      cov = mix(cov, max(cov * mix(1.0, 0.45, sat(rr * 2.0 - 0.4)), sat(s * C.x)), kh);
      cov *= 1.0 - eyeClear * kh;
      type = mix(type, 1.0, kh * C.z * max(wall, cdo * 0.8));
      rain += kh * C.y * s * (1.0 - eyeClear);
    } else if (B.z < 2.5) {
      // stratiform rain front: a long band of flat, thick grey deck
      vec2 qf = vec2(q.x * 0.82 + q.y * 0.57, q.y * 0.82 - q.x * 0.57);
      float re = length(vec2(qf.x, qf.y * 2.4)) + (cn.r - 0.5) * 0.5;
      float kf = B.y * (1.0 - smoothstep(0.45, 0.95, re)) * inCap;
      float deck = C.x * smoothstep(0.2, 0.5, cn.g * 0.7 + 0.32 + 0.2 * w.r);
      cov = mix(cov, max(cov, deck), kf);
      type = mix(type, 0.12 + 0.5 * C.z, kf);
      rain += kf * C.y * deck;
    } else {
      // clear sky: subsiding air dissolves the clouds
      cov *= 1.0 - k * C.x;
      rain *= 1.0 - k;
    }
  }
  if (uRainOn > 0.5) rain += uRainAmount * smoothstep(0.6, 0.95, cov) * smoothstep(0.55, 0.9, type);
  else rain = 0.0;
  return vec4(cov, type, sat(rain), cn.x);
}

// Precipitation alone, for the rain-shaft march: the same systems without
// the hurricane twist or the cell tap (the shafts' own noise breaks them up),
// so each step costs one weather lookup.
float cloudRainAt(vec3 dir) {
  vec4 w = weatherAt(dir);
  float cov = cloudCover(w);
  float rain = 0.0;
  for (int i = 0; i < MAX_WX; i++) {
    if (i >= uWxCount) break;
    vec4 A = uWxA[i];
    float c = dot(dir, A.xyz);
    if (c <= A.w) continue;
    vec4 B = uWxB[i];
    vec4 C = uWxC[i];
    // angular distance as a fraction of the radius (|q| of cloudWeather)
    float rr = sqrt(max(1.0 - c * c, 0.0)) * B.x;
    float k = B.y * (1.0 - smoothstep(0.45, 0.95, rr + (w.r - 0.5) * 0.6)) * (1.0 - smoothstep(0.85, 1.0, rr));
    if (B.z < 0.5) rain += k * C.y * 0.75;
    else if (B.z < 1.5) {
      float eye = abs(C.w);
      rain += k * C.y * (1.0 - smoothstep(0.42, 0.9, rr) * 0.6) * smoothstep(eye * 0.8, eye * 1.45, rr);
    } else if (B.z < 2.5) rain += k * C.y * 0.8 * (1.0 - smoothstep(0.3, 0.7, rr));
    else rain *= 1.0 - k;
  }
  rain += uRainAmount * smoothstep(0.6, 0.95, cov) * smoothstep(0.55, 0.9, w.g);
  return sat(rain);
}

// Vertical extent of the cloud types as fractions of the shell:
// x / y base ramp, z / w top ramp. Stratiform decks stay low and flat,
// cumulus are as tall as wide, cumulonimbus fill the shell. The cores of
// systems (high cover) build higher than their fringes, which shapes domes.
vec4 cloudGradient(float type, float cov) {
  float tt = sat(type * (0.4 + 1.2 * uCloudTowering));
  float top = mix(0.3, 1.0, sat(tt * 0.75 + cov * 0.45));
  // The density fades over most of the column's height. With the coverage
  // remap (density needs base x profile > 1 - cover) this shapes DOMES: a
  // system's thin fringe only holds cloud near the base, its dense core the
  // full height, so outlines round off upward instead of being the cover map
  // extruded into vertical walls. A short ramp would also give flat lids,
  // and lids at different heights read as stacked layers.
  return vec4(0.0, 0.07, top * mix(0.3, 0.15, tt), top);
}

// Per-cell tower heights, shared by the cloud volume and receivers inside it.
vec4 cloudColumnGradient(vec4 w) {
  vec4 g = cloudGradient(w.y, w.x);
  float tt = sat(w.y * (0.4 + 1.2 * uCloudTowering));
  g.w = min(g.w * mix(1.0, mix(0.62, 1.18, w.w), 0.3 + 0.7 * tt), 1.0);
  g.z = min(g.z, g.w * 0.8);
  return g;
}

float cloudProfile(float hf, vec4 g) {
  return smoothstep(g.x, g.y, hf) * (1.0 - smoothstep(g.z, g.w, hf));
}

// fraction of the shell a column of this type fills (shadows, rain)
float cloudColumn(vec4 g) {
  return max(0.5 * (g.z + g.w) - 0.5 * (g.x + g.y), 0.0);
}

// ---- Clouds V2 (cloudModel 'v2', see cloudsV2.js): billowy weather-map
// cumulus. The planet weather above (gw = cloudWeather) still sets where the
// sky is cloudy and with what; the V2 volumes shape the clouds themselves.
uniform float uCloudModel;              // 0 classic, 1 v2
uniform highp sampler3D uNoiseV2;       // r Perlin-Worley, gba Worley fbm
uniform highp sampler3D uWeatherV2;     // r Perlin, g Worley cells, b Perlin (3D tile)
uniform float uV2WeatherFreq;           // weather tiles per world unit
uniform float uV2NoiseFreq;             // shape-noise tiles per world unit
uniform float uV2Warp;
uniform float uV2Edge;
uniform float uV2Detail;
uniform float uV2TopMin;
uniform float uV2Contrast;
uniform float uV2Sigma;                 // extinction per world unit at density 1
uniform vec4  uV2Drift;                 // xyz wind drift (world), w evolution (noise tiles)
uniform vec3  uV2Seed;

float cv2Remap(float v, float a, float b, float c, float d) {
  return c + (v - a) / max(b - a, 1e-4) * (d - c);
}

// local coverage from the planet weather: clear between systems (a few fair
// weather cumulus), overcast inside them
float cloudV2Cover(vec4 gw) {
  return sat(gw.x * 1.08 + uCloudCoverage * 0.22 - 0.06);
}

// V2 density at p (radius r, shell height fraction hf). lod / wlod: mip
// levels of the noise / weather taps (from the march step and pixel
// footprint). detail: erosion taps.
float cloudV2Density(vec3 p, float r, float hf, vec4 gw, float lod, float wlod, bool detail) {
  if (hf <= 0.0 || hf >= 1.0) return 0.0;
  vec3 d = p / r;
  vec3 dr = cloudRotate(d + shearOffset(d, hf));
  // the weather is a 2D field: looked up at the base radius whatever the height
  vec3 wq = (dr * uCloudBottom + uV2Drift.xyz) * uV2WeatherFreq + uV2Seed;
  vec4 w = textureLod(uWeatherV2, wq, wlod);
  float th = mix(1.02, 0.40, cloudV2Cover(gw)) + (1.0 - smoothstep(0.0, 0.08, uCloudCoverage)) * 0.6;
  // empty sky: one fetch and out
  if (w.g * 0.58 + w.r * 0.70 < th - 0.10) return 0.0;

  vec3 nq = (dr * r + uV2Drift.xyz) * uV2NoiseFreq + uV2Seed * 1.37;
  vec4 n = textureLod(uNoiseV2, nq, lod);
  // billow the footprint: warp the weather lookup with the shape noise
  w = textureLod(uWeatherV2, wq + (n.gba - 0.55) * uV2Warp, wlod);
  float sig = w.g * 0.58 + w.r * 0.70 + (n.a - 0.5) * 0.10;
  float cov = smoothstep(th, th + uV2Edge, sig);
  if (cov <= 0.002) return 0.0;

  // dense cores build higher than their fringes: domed tops, flat bases;
  // stratiform weather keeps them low, convective lets them tower
  float typeT = sat(gw.y * (0.4 + 1.2 * uCloudTowering));
  float topH = mix(uV2TopMin, 1.0, sat(cov * 0.85 + (w.b - 0.5) * 0.9)) * mix(0.5, 1.0, typeT);
  float prof = smoothstep(0.0, 0.07, hf) * (1.0 - smoothstep(topH * 0.45, topH, hf));
  float lowF = n.g * 0.625 + n.b * 0.25 + n.a * 0.125;
  float base = sat(cv2Remap(n.r, (1.0 - lowF) * uV2Contrast, 1.0, 0.0, 1.0)) * prof;
  float dd = cv2Remap(base, 1.0 - cov * 0.86, 1.0, 0.0, 1.0) * cov;
  if (dd <= 0.0) return 0.0;

  if (detail) {
    // erosion: wispy bases, billowy tops
    vec3 hn = textureLod(uNoiseV2, nq * 5.658 + vec3(0.0, uV2Drift.w * 8.6, 0.0), lod).gba;
    float hfb = hn.r * 0.625 + hn.g * 0.25 + hn.b * 0.125;
    float m = mix(hfb, 1.0 - hfb, sat(hf * 5.0));
    dd = cv2Remap(dd, m * 0.50 * uV2Detail, 1.0, 0.0, 1.0);
    if (dd > 0.0 && dd < 0.35) {
      // finest wisps only where the body thins out
      vec3 hn2 = textureLod(uNoiseV2, nq * 15.93, lod).gba;
      dd = cv2Remap(dd, (1.0 - (hn2.r * 0.6 + hn2.g * 0.4)) * 0.16 * uV2Detail * (1.0 - dd / 0.35),
                    1.0, 0.0, 1.0);
    }
  }
  return sat(dd * 2.6);
}

// Fraction of sunlight blocked by the clouds above world point p: the sun
// ray meets the lookup shell (or starts at the receiver inside the layer),
// and the SAME cover + billow field as the volume
// is looked up there, so even small cumulus cast matching shadows. Their
// darkness follows the column's optical depth (type height x density, rain
// clouds are heavier) and the slant path through the layer: shadows are
// faint under thin fair-weather cumulus, deep under storms, long and dark at
// low sun. rain = precipitation at that point (wet ground).
float cloudShadowRain(vec3 p, out float rain) {
  rain = 0.0;
  if (uCloudShadowStr < 0.005 && uRainOn < 0.5) return 0.0;
  float r = length(p);
  if (r >= uCloudTop) return 0.0;
  if (uCloudModel > 0.5) {
    // V2: the same cumulus field as the volume, its body sampled at a
    // third of the shell height (coarse mips: a soft, matching shadow)
    float thick = uCloudTop - uCloudBottom;
    float hs = max((r - uCloudBottom) / thick, 0.3);
    if (hs >= 1.0) return 0.0;
    float rs = mix(uCloudBottom, uCloudTop, hs);
    vec3 qs = r < rs ? p + uSunDir * raySphere(p, uSunDir, rs).y : p;
    float rq = length(qs);
    vec4 ws = cloudWeather(qs / rq, hs);
    rain = ws.z * (1.0 - hs);
    if (uCloudShadowStr < 0.005) return 0.0;
    float dens = cloudV2Density(qs, rq, hs, ws, 2.0, 1.0, false);
    float mu = max(dot(qs / rq, uSunDir), 0.12);
    float od = dens * uV2Sigma * thick * 0.35 * (1.0 - hs) * (1.0 + ws.z) / sqrt(mu);
    return (1.0 - exp(-od)) * uCloudShadowStr;
  }
  float rm = mix(uCloudBottom, uCloudTop, 0.25);
  // Below the lookup shell the forward exit is overhead. Inside the layer,
  // start at the receiver instead of projecting back down into buried clouds.
  vec3 q = p;
  if (r < rm) {
    vec2 t = raySphere(p, uSunDir, rm);
    q = p + uSunDir * t.y;
  }
  vec3 d = normalize(q);
  vec4 w = cloudWeather(d, 0.0);
  vec4 g = cloudGradient(w.y, w.x);
  float hf = (r - uCloudBottom) / (uCloudTop - uCloudBottom);
  if (hf > 0.0) {
    if (w.w < 0.0) {
      vec3 dc = cloudRotate(d + shearOffset(d, hf));
      w.w = textureLod(uCloudNoise, dc * uCloudBottom * uCloudCellFreq + uCloudWind * 0.2, 0.0).r;
    }
    g = cloudColumnGradient(w);
  }
  // Clip the column's ramps to the terrain height: only the remaining cloud
  // above the surface can block sunlight or rain onto it.
  float column = cloudColumn(max(g, vec4(hf)));
  rain = w.z * sat(column / max(cloudColumn(g), 1e-3));
  if (w.x < 0.01 || uCloudShadowStr < 0.005 || column <= 0.0) return 0.0;
  vec3 dr = cloudRotate(d);
  vec2 n = textureLod(uCloudNoise, dr * length(q) * uCloudShapeFreq + uCloudWind * 0.35, 0.0).rg;
  float base = sat((n.y - (n.x - 1.0)) / (2.0 - n.x));
  float dens = sat((base - (1.0 - w.x)) / max(w.x, 1e-3)) * w.x;
  float mu = max(dot(d, uSunDir), 0.12);
  float od = dens * column * (1.0 + w.z) * uCloudDensity * 14.0 / sqrt(mu);
  return (1.0 - exp(-od)) * uCloudShadowStr;
}

float cloudShadow(vec3 p) {
  float rain;
  return cloudShadowRain(p, rain);
}
`,yE=`
#define MAX_FLASH 4
#define MAX_BOLT 2
#define BOLT_PTS 8
uniform int  uFlashCount;
uniform vec4 uFlashPos[MAX_FLASH];   // xyz planet-local, w glow radius
uniform vec4 uFlashCol[MAX_FLASH];   // rgb radiance, w 1 = reached the ground
uniform int  uBoltCount;
uniform vec4 uBoltPts[MAX_BOLT * BOLT_PTS];
uniform vec4 uBoltCol[MAX_BOLT];     // rgb radiance, w channel width (world)

// light a flash scatters at p (diffused through the cloud around it)
vec3 flashLight(vec3 p) {
  vec3 L = vec3(0.0);
  for (int i = 0; i < MAX_FLASH; i++) {
    if (i >= uFlashCount) break;
    vec3 d = p - uFlashPos[i].xyz;
    float r = uFlashPos[i].w;
    float x2 = dot(d, d) / (r * r);
    L += uFlashCol[i].rgb * exp(-sqrt(x2) * 1.8) / (1.0 + x2 * 3.0);
  }
  return L;
}
`,$0=`
uniform float uMoistScale;    // frequency of the moisture field

// Low-frequency climate noises (biome jitter, moisture field). The terrain
// can evaluate them per vertex and interpolate (see materials.js), so they
// also come with their gradient w.r.t. dir (x = value, yzw = gradient).
float jitterNoise(vec3 dir) { return gnoise(dir * 11.0 + uSeedOffset * 0.53); }
vec4 jitterNoiseD(vec3 dir) {
  vec4 n = gnoised(dir * 11.0 + uSeedOffset * 0.53);
  return vec4(n.x, n.yzw * 11.0);
}
float moistNoise(vec3 dir) {
  vec3 q = dir * uMoistScale + uSeedOffset * 1.31 + 31.7;
  return gnoise(q) + 0.5 * gnoise(q * 2.07 + 13.1) + 0.25 * gnoise(q * 4.3 + 5.7);
}
vec4 moistNoiseD(vec3 dir) {
  vec3 q = dir * uMoistScale + uSeedOffset * 1.31 + 31.7;
  vec4 a = gnoised(q), b = gnoised(q * 2.07 + 13.1), c = gnoised(q * 4.3 + 5.7);
  return vec4(a.x + 0.5 * b.x + 0.25 * c.x,
              (a.yzw + b.yzw * (0.5 * 2.07) + c.yzw * (0.25 * 4.3)) * uMoistScale);
}
`,UM=`
${$0}
uniform float uBandSoftness;  // width of biome transitions
uniform float uSnowLine;
uniform float uPolarCaps;
uniform float uBiomeAmount;   // 0 = plain altitude ramp, 1 = full biome map
uniform float uTempBias;      // -1 frozen .. +1 scorching
uniform vec3 uColDeep;
uniform vec3 uColShallow;
uniform vec3 uColSand;
uniform vec3 uColGrass;
uniform vec3 uColForest;
uniform vec3 uColRock;
uniform vec3 uColSnow;
uniform vec3 uColFoam;
uniform vec3 uBioTundra;      // cold  / dry
uniform vec3 uBioSteppe;      // cold  / mid
uniform vec3 uBioTaiga;       // cold  / wet
uniform vec3 uBioShrub;       // temperate / dry   (mid+wet reuse grass/forest)
uniform vec3 uBioDesert;      // hot   / dry
uniform vec3 uBioSavanna;     // hot   / mid
uniform vec3 uBioJungle;      // hot   / wet
// regional biomes (uBiomeVariety): the Whittaker grid's Earth extras
uniform float uBiomeVariety;  // 0 = the plain 3 x 3 grid
uniform vec3 uBioRainforest;  // temperate rainforest: cool, very wet
uniform vec3 uBioRockDesert;  // red rock / gravel desert on hot dry uplands
uniform vec3 uBioSaltFlat;    // salt pans in the driest interior lowlands
uniform vec3 uBioWetland;     // marshes on wet, flat lowlands by the sea
uniform vec3 uBioAlpine;      // alpine meadows above the tree line
uniform float uMetre;         // world units per metre (0 when unset: no metre-sized features)
uniform float uNatural;       // natural colours: graded biomes, thinning vegetation, quiet coasts
// open fresh water at the last surfaceAlbedoL() point (rivers of a simulated
// terrain): x cover 0..1, y depth 0 (bank) .. 1 (mid-stream)
vec2 gSurfWater;

// Height for the rock strata and the waterline (relief units, given the
// analytic height h). h carries float noise of ~1e-4 of the relief, which
// frays metre-thin beds: a shader can define a smoother source (the terrain:
// its interpolated vertex radius). Read only inside the branches that need it
// (a value kept live across the whole terrain shader costs occupancy).
#ifndef STRATA_H
#define STRATA_H(h) (h)
#endif

vec3 lin(vec3 c) { return pow(max(c, vec3(0.0)), vec3(2.2)); }

float soft01(float edge, float v, float w) {
  return smoothstep(edge - w, edge + w, v);
}

// World-space fractal detail. Octave periods run from ~14 world units down to
// ~0.03 (metres at the default scale); each fades out once it drops below ~2-4 pixels (fp = world units
// per pixel). slope is the self-similar bump gradient (per-octave unit slope).
// Octaves only get finer, so the first fully faded one ends the sum.
// slopeCrag: the same octaves as creases (1 - 2|n|), for bare rock: sharp
// crevices and crags instead of soft bumps, at no extra lookup.
float surfaceDetail(vec3 wp, float fp, out vec3 slope, out vec3 slopeCrag) {
  float v = 0.0;
  slope = vec3(0.0);
  slopeCrag = vec3(0.0);
  float f = 1.0 / 14.0;
  float a = 0.5;
  // (down to a few metres: the octaves under ~3 px are never evaluated)
  for (int i = 0; i < DYN(9); i++) {
    float fade = 1.0 - smoothstep(0.18, 0.45, f * fp);
    if (fade <= 0.0) break;
    vec4 n = gnoised(wp * f + float(i) * 17.31);
    v += n.x * a * fade;
    slope += n.yzw * fade * 0.55;
    slopeCrag -= n.yzw * (fade * 0.55 * (n.x >= 0.0 ? 1.0 : -1.0) * smoothstep(0.0, 0.08, abs(n.x) + 0.02));
    f *= 2.13;
    a *= 0.62;
  }
  return v;
}

float surfaceDetail(vec3 wp, float fp, out vec3 slope) {
  vec3 crag;
  return surfaceDetail(wp, fp, slope, crag);
}

// Drainage erosion (shading): an "erosion filter" after Rune Skovbo
// Johansen, in 3D. Each lattice cell draws stripes that run DOWN the local
// slope (they vary along the contour), as many as the slope is steep; the 8
// nearest cells are blended with smooth trilinear weights that sum to one
// (no cell ever pops in or out). Two octaves: the second follows the slope
// INCLUDING the first's channels, so small gullies branch off and feed the
// larger ones, like a drainage network. Sized from the relief, fading with
// the pixel footprint and on flat ground (level or distant surfaces skip it).
// slopeT = tangential height gradient (rise over run), n = surface normal.
// Returns the channel depth (x, world units: 0 on ribs, < 0 in channels)
// and its tangential gradient (yzw), for the normal and the albedo.
// Natural drainage is not a comb: each cell carves with its own depth (some
// barely at all), so channels fade in and out, merge and split; warp (in
// stripes, from the detail noise) makes them meander; the blended profile is
// sharpened (x^1.5) into narrow chutes between broad ribs.
// Returns the channel depth in [-1, 0] (cell units) and its gradient.
vec4 erosionCell(vec3 q, vec3 dir, float salt, float warp) {
  vec3 b = floor(q - 0.5);
  vec3 t = q - 0.5 - b;
  vec3 u = t * t * (3.0 - 2.0 * t);
  float v = 0.0;
  float A = 0.0;
  float dv = 0.0;
  float wph = warp * 6.2832;
  for (int x = 0; x <= 1; x++)
  for (int y = 0; y <= 1; y++)
  for (int z = 0; z <= 1; z++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 w3 = mix(1.0 - u, u, o);
    vec3 c = b + o;
    vec3 h = hash33(c + salt);
    float k = w3.x * w3.y * w3.z * clamp(h.y * 0.8 + 0.6, 0.0, 1.0);
    float ph = dot(q - (c + 0.5 + h * 0.3), dir) * 6.2832 + (h.z * 3.1416 + wph);
    v += cos(ph) * k;
    A += k;
    dv -= sin(ph) * k;
  }
  float x = clamp((A - v) * 0.5 / max(A, 1e-3), 0.0, 1.0);
  float sx = sqrt(x);
  return vec4(-A * x * sx, dir * (dv * 4.7124 * sx));
}

vec4 erosionGullies(vec3 wp, vec3 n, vec3 slopeT, float fp, float det) {
  float s = length(slopeT);
  float lam = max(uHeightScale * 0.1, 1e-3);
  if (uErosion <= 0.0 || s < 0.12 || fp > lam * 0.22) return vec4(0.0);
  vec4 acc = vec4(0.0);
  vec3 S = slopeT;
  // cliffs: shallower chutes relative to their spacing (the stripes crowd
  // with the slope; full depth would turn them into black slots)
  float amp = 0.11 * min(1.0, 1.0 / (0.2 + s));
  for (int o = 0; o < DYN(2); o++) {
    // stripes per cell ~ 3 x the slope (rise over run)
    vec3 dir = cross(n, S) * 3.0;
    float fade = 1.0 - smoothstep(0.08, 0.22, fp * max(length(dir), 1.0) / lam);
    if (fade <= 0.0) break;
    vec4 e = erosionCell(wp / lam, dir, float(o) * 19.7, det * (1.3 + float(o)));
    float a = amp * lam * fade;
    vec4 g = vec4(e.x * a, e.yzw * (a / lam));
    acc += g;
    // the next octave follows the slope carved so far
    S += g.yzw;
    lam *= 0.42;
    amp *= 0.55;
  }
  // channels only cut real slopes (hillsides and mountain flanks)
  return acc * (uErosion * 2.0 * smoothstep(0.12, 0.5, s));
}

vec4 erosionGullies(vec3 wp, vec3 n, vec3 slopeT, float fp) {
  return erosionGullies(wp, n, slopeT, fp, 0.0);
}

// albedo response: darker, moister channels (vegetation and wet soil collect
// there), lighter worn ribs; snow keeps its colour. On bare rock the chutes
// only stain in places (det breaks the streaks up).
vec3 gullyTone(vec3 albedo, float gully, float snow, float rock, float det) {
  float g = clamp(gully / max(uHeightScale * 0.012, 1e-4), -1.0, 0.0);
  float k = 0.3 * (1.0 - snow) * mix(1.0, sat(0.45 + det * 1.6), rock);
  return albedo * (1.0 + (g + 0.35) * k * step(gully, -1e-6));
}

vec3 gullyTone(vec3 albedo, float gully, float snow) {
  return gullyTone(albedo, gully, snow, 0.0, 0.0);
}

// Caustics on a shallow seabed: the surface ripples focus sunlight into a
// slowly drifting, morphing web (~1.6 m cells). Drawn with the seabed itself
// (exact positions: stable as the camera moves), fading with the depth of
// water and with the pixel footprint (no shimmer from afar). Returns the
// extra share of direct sunlight.
uniform float uCausticOn;       // 1 = water with a visible seabed
uniform vec3  uWaterAbsorb;
float seabedCaustics(vec3 wp, float fp, float depth) {
  if (uCausticOn < 0.5 || depth <= 0.0) return 0.0;
  float s = 1.6 * uMetre;
  float fade = 1.0 - smoothstep(0.06, 0.2, fp / max(s, 1e-9));
  float atten = exp(-depth * uWaterAbsorb.g * 1.5) * smoothstep(0.0, uMetre * 0.3, depth);
  if (fade * atten < 0.01) return 0.0;
  float t = uTime * 0.35;
  vec3 q = wp / s;
  // a slow warp makes the web morph instead of sliding
  vec3 w = vec3(gnoise(q * 0.35 + vec3(0.0, t * 0.5, 0.0)), gnoise(q * 0.35 + vec3(7.1, 0.0, t * 0.5)), 0.0);
  float a = 1.0 - abs(gnoise(q + w * 0.6 + vec3(t * 0.3, 0.0, t * 0.2)));
  float b = 1.0 - abs(gnoise(q * 1.73 - w * 0.5 + vec3(0.0, t * 0.25, -t * 0.3) + 5.3));
  return (pow(a, 6.0) + pow(b, 6.0) * 0.6) * 1.7 * fade * atten;
}

#ifdef PP_SIM_TERRAIN
// Simulated planets (sim/simTerrainProgram.js): the climate is read from the
// simulation's maps instead of being derived from the latitude.
// sea-level temperature (C)
float simSeaTemp(vec3 dir) { return simClimate(dir).r * 80.0 - 40.0 + uTempBias * 22.0; }
// cooling per unit of relief above the sea: 6.5 C / km, the relief spans 15 km
float simLapse() { return 97.5 * max(1.0 - uSeaLevel, 0.05); }
#endif

// temperature 0 (polar) .. 1 (equatorial); altitude lapse cools peaks
float climateTemp(vec3 dir, float rel, float jit) {
#ifdef PP_SIM_TERRAIN
  // the biome grid's bands sit at 0.34 / 0.68: about 4 C and 21 C
  return sat((simSeaTemp(dir) - max(rel - SIM_SHORE_RISE / max(1.0 - uSeaLevel, 0.05), 0.0) * simLapse() + 12.5) / 50.0 + jit * 0.05);
#endif
  float lat = abs(dir.y);
  float t = 1.0 - pow(lat, 1.35) * 1.02 - rel * 0.85 + uTempBias * 0.45 + jit * 0.07;
  t -= smoothstep(0.55, 0.98, lat) * uPolarCaps * 0.3;
  return sat(t);
}

// moisture: wet equator, dry subtropics (~30 deg), wet storm tracks (~60
// deg), dry poles — then continental interiors dry out, coasts stay humid.
// n = moistNoise(dir)
float climateMoist(vec3 dir, float cLow, float jit, float n) {
#ifdef PP_SIM_TERRAIN
  // rain against evaporation, from the simulated winds; onto the biome
  // grid's bands (arid below 0.2, seasonal below 0.42 in the simulation).
  // Rivers water their banks.
  vec4 sc = simClimate(dir);
  float m = sc.g;
  m = m < 0.2 ? m * 1.7 : m < 0.42 ? 0.34 + (m - 0.2) * 1.2727 : 0.62 + (m - 0.42) * 0.655;
  m += smoothstep(0.25, 0.8, sc.a) * 0.22;
  return sat(m + n * 0.1 + jit * 0.05);
#endif
  float latA = asin(clamp(dir.y, -1.0, 1.0));
  float cells = cos(latA * 6.0);
  float interior = smoothstep(0.50, 0.66, cLow);
  return sat(0.55 + cells * 0.2 + n * 0.62 - interior * 0.18 + jit * 0.06);
}

vec3 biomeAlbedo(float temp, float moist) {
  // (natural colours: one biome grades into the next over a whole climate band)
  float w = mix(max(uBandSoftness * 2.0, 0.04), 0.3, uNatural);
  float t1 = soft01(0.34, temp, w);
  float t2 = soft01(0.68, temp, w);
  vec3 dry = mix(lin(uBioTundra), lin(uBioShrub),  t1); dry = mix(dry, lin(uBioDesert),  t2);
  vec3 mid = mix(lin(uBioSteppe), lin(uColGrass),  t1); mid = mix(mid, lin(uBioSavanna), t2);
  vec3 wet = mix(lin(uBioTaiga),  lin(uColForest), t1); wet = mix(wet, lin(uBioJungle),  t2);
  float m1 = soft01(0.34, moist, w);
  float m2 = soft01(0.62, moist, w);
  return mix(mix(dry, mid, m1), wet, m2);
}

// polar ice mask (land ice sheets + sea ice), shared with the ocean pass
float polarIce(vec3 dir, float jit) {
#ifdef PP_SIM_TERRAIN
  // the sea freezes where the simulated climate is cold enough
  float freeze = -4.0 + (uPolarCaps - 0.55) * 18.0;
  return (1.0 - smoothstep(freeze - 1.2, freeze + 1.2, simSeaTemp(dir) + jit * 2.5)) * step(0.01, uPolarCaps);
#endif
  float lat = abs(dir.y) + jit * 0.035;
  float edge = 0.985 - uPolarCaps * 0.22 - max(-uTempBias, 0.0) * 0.2;
  return smoothstep(edge - 0.03, edge + 0.03, lat) * step(0.01, uPolarCaps);
}

// -- exposed rock: sedimentary strata ----------------------------------------
// Real cliffs show beds of uneven thickness and tone, folded, offset by faults
// and weathered into ledges, not a periodic band. Three nested scales: broad
// formations seen from afar (colour only), layers (colour, pinch-outs, ledges)
// and thin beds up close (tone and ledges). Each layer takes its tone, tint
// and hardness from a 1D hash of its index, and a smooth 1D noise stretches
// the index so thicknesses vary ~0.6-3x. Contacts soften to the pixel
// footprint and each scale fades to its mean before it can alias. Only 1D
// hashes: no lattice noise.
float strataHash(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

// Layers of one scale. x = layer coordinate, w = its screen-space rate
// (layers per pixel), lat = a slow lateral field: beds pinch out and thin
// into lenses along the face instead of running as uniform ribbons; brk =
// a faster one that breaks the ledges and their undercut shadows up. Returns
// x tone, y tint (both mean 0, -0.5..0.5), z ledge relief slope dH/dx (H in
// layer thicknesses: hard beds stand proud, soft ones recede), w overhang
// shade (undercut base of a hard bed, the recessed soft bed under it).
vec4 strataScale(float x, float w, float lat, float brk, float salt) {
  float fade = sat(1.5 - w * 3.3);
  if (fade <= 0.0) return vec4(0.0);
  float sx = x * 0.41 + salt;
  float xi = floor(sx), xf = sx - xi;
  float na = strataHash(xi), nb = strataHash(xi + 1.0);
  float xl = x + 1.1 * (mix(na, nb, xf * xf * (3.0 - 2.0 * xf)) - 0.5);
  float dxl = 1.0 + 2.706 * (nb - na) * xf * (1.0 - xf);
  float id = floor(xl), f = xl - id;
  // this bed (x) and the next one up (y)
  vec2 ab = vec2(strataHash(id * 1.37 + salt * 3.1), strataHash(id * 1.37 + 1.37 + salt * 3.1));
  // how much each bed shows here (a few always do, a few rarely)
  vec2 vis = clamp((lat + fract(ab * 7.31) * 1.5) * 2.0 - 0.4, 0.0, 1.0);
  // sharp contacts, softened over ~1.5 px
  float t = sat((f - 1.0) / max(w * dxl * 1.5, 0.03) + 1.0);
  vec2 tn = (ab - 0.5) * vis;
  vec2 tt = (fract(ab * 13.7) - 0.5) * vis;
  // lighter beds are the harder ones (sandstone / limestone over shale);
  // their ledges break off here and there
  float hd = sat(ab.x * 2.4 - 1.2) * vis.x * sat((brk + fract(ab.x * 3.71)) * 1.7 - 0.1);
  float hn = sat(ab.y * 2.4 - 1.2) * vis.y;
  // relief of this bed: steep undercut base, rounded weathered top
  float u1 = min(f * 5.0, 1.0), u2 = sat(f * 2.0 - 1.0);
  float ledge = hd * (30.0 * u1 * (1.0 - u1) * (1.0 - u2 * u2) - 4.0 * u2) * dxl;
  float shade = hd * (1.0 - u1) * (1.0 - u1) + hn * (1.0 - hd) * sat(f * 3.33 - 2.33);
  // the relief and shade sharpen only once a layer spans several pixels
  float fl = sat(1.5 - w * dxl * 5.0);
  return vec4(mix(tn.x, tn.y, t) * fade, mix(tt.x, tt.y, t) * fade, ledge * fl, shade * fl);
}

// Thin beds (the finest scale, seen within ~1 km): tone, undercut shade and
// relief only. Returns x tone, y relief slope, z shade.
vec3 strataBeds(float x, float w, float lat, float brk, float salt) {
  float fade = sat(1.5 - w * 3.3);
  if (fade <= 0.0) return vec3(0.0);
  float sx = x * 0.41 + salt;
  float xi = floor(sx), xf = sx - xi;
  float na = strataHash(xi), nb = strataHash(xi + 1.0);
  float xl = x + 1.1 * (mix(na, nb, xf * xf * (3.0 - 2.0 * xf)) - 0.5);
  float id = floor(xl), f = xl - id;
  float a = strataHash(id * 1.37 + salt * 3.1), b = strataHash(id * 1.37 + 1.37 + salt * 3.1);
  float t = sat((f - 1.0) / max(w * 1.5, 0.03) + 1.0);
  vec2 vis = clamp((lat + fract(vec2(a, b) * 7.31) * 1.5) * 2.0 - 0.4, 0.0, 1.0);
  float hd = sat(a * 2.4 - 1.2) * vis.x * sat((brk + fract(a * 3.71)) * 1.7 - 0.1);
  float u1 = min(f * 5.0, 1.0);
  float fl = sat(1.5 - w * 5.0);
  return vec3(mix((a - 0.5) * vis.x, (b - 0.5) * vis.y, t) * fade, hd * 30.0 * u1 * (1.0 - u1) * fl, hd * (1.0 - u1) * (1.0 - u1) * fl);
}

// Broad formations (seen from a few km): tone and tint with sharp contacts.
vec2 strataBands(float x, float w, float salt) {
  float fade = sat(1.5 - w * 3.3);
  if (fade <= 0.0) return vec2(0.0);
  float sx = x * 0.41 + salt;
  float xi = floor(sx), xf = sx - xi;
  float xl = x + 1.1 * (mix(strataHash(xi), strataHash(xi + 1.0), xf * xf * (3.0 - 2.0 * xf)) - 0.5);
  float id = floor(xl), f = xl - id;
  vec2 ab = vec2(strataHash(id * 1.37 + salt * 3.1), strataHash(id * 1.37 + 1.37 + salt * 3.1));
  float t = sat((f - 1.0) / max(w * 1.5, 0.03) + 1.0);
  vec2 v = vec2(mix(ab.x, ab.y, t), mix(fract(ab.x * 13.7), fract(ab.y * 13.7), t)) - 0.5;
  return v * fade;
}

// Exposed rock colour multiplier. zs: folded / faulted stratigraphic height
// (relief units), zw: its fwidth, wv: the detail noise, which warps each
// scale in proportion to its thickness (thin beds would dissolve into noise
// under the same warp as the thick ones), lat / brk: lateral fields (see
// strataScale), steep: 0 gentle .. 1 cliff, relief: 0 .. 1 where faces are
// steep enough for ledges and overhangs. ledge: relief slope (shading
// normal tilt along the up direction, world units per world unit).
vec3 rockStrata(float zs, float zw, float wv, float lat, float brk, float steep, float relief, out float ledge) {
  // formations (~170 m), layers (~35 m) and beds (~7 m)
  vec2 s0 = strataBands((zs + wv * 0.014) / 0.021, zw / 0.021, 3.1);
  vec4 s1 = strataScale((zs + wv * 0.009) / 0.0043, zw / 0.0043, lat, brk, 11.7);
  vec3 s2 = strataBeds((zs + wv * 0.0035) / 0.00085, zw / 0.00085, lat * 1.3, brk * 1.3, 23.9);
  float k = mix(0.4, 1.0, steep);
  float tone = (s0.x * 0.5 + s1.x * 0.8 + s2.x * 0.45) * k;
  float tint = (s0.y * 1.1 + s1.y * 0.7) * k;
  ledge = (s1.z * 0.09 + s2.y * 0.05) * relief;
  float shade = (s1.w * 0.4 + s2.z * 0.22) * relief;
  // warm iron-stained beds vs grey ones (a cool tint stays near grey)
  vec3 m = vec3(1.0 + tone) * (1.0 + max(tint, 0.0) * vec3(0.42, 0.04, -0.36) + min(tint, 0.0) * vec3(0.16, 0.04, -0.06));
  return m * (1.0 - shade);
}

// linear albedo. det = surfaceDetail value, returns rock/snow cover for
// shading. noiseGiven: jitN / moistN are jitterNoise / moistNoise(dir)
// supplied by the caller (else evaluated here, moisture on land only).
// zw: the screen-space rate of the height (relief units per pixel), for the
// strata anti-aliasing. ledgeOut: strata relief on exposed rock (see
// rockStrata), for the normal.
vec3 surfaceAlbedoL(vec3 dir, float h, float slope, float cLow, float mtn, float det,
                    bool noiseGiven, float jitN, float moistN, float zw,
                    out float rockOut, out float snowOut, out float ledgeOut) {
  float sea = uSeaLevel;
  float jn = noiseGiven ? jitN : jitterNoise(dir);
  float jit = jn * 0.7 + det * 0.6;
  rockOut = 0.0;
  snowOut = 0.0;
  ledgeOut = 0.0;
  gSurfWater = vec2(0.0);

  if (h < sea) {
    // seabed: pale sand on the shelves, darker silt on the abyssal plain
    float depth = (sea - h) / max(sea, 1e-4);
    vec3 sand = lin(uColSand);
    vec3 silt = lin(uColRock) * vec3(0.55, 0.52, 0.5);
    return mix(sand, silt, smoothstep(0.02, 0.3, depth + jit * 0.04)) * (1.0 + det * 0.15);
  }
  float rel = (h - sea) / max(1.0 - sea, 1e-4);
#ifdef PP_SIM_TERRAIN
  vec4 river = gSimRiver;
  // pixel size in cells of the simulation's maps
  float riverPx = max(length(fwidth(dir)) * uSimSize.x / 6.28318531, 1e-4);
#endif

  float temp = climateTemp(dir, rel, jit);
  float moist = climateMoist(dir, cLow, jit, noiseGiven ? moistN : moistNoise(dir));
  // natural colours: the climate wanders at every scale, so no biome border
  // follows a contour line
  float natA = 0.0, natB = 0.0;
  float natC = gnoise(dir * 38.0 + uSeedOffset);
  if (uNatural > 0.0) {
    natA = gnoise(dir * 3.7 + uSeedOffset * 0.71);
    natB = gnoise(dir * 11.0 - uSeedOffset * 0.37);
    moist = sat(moist + uNatural * (natA * 0.15 + natB * 0.1 + natC * 0.06));
    temp = sat(temp + uNatural * (natB * 0.05 - natA * 0.04));
  }
  vec3 plain = mix(lin(uColGrass), lin(uColForest), smoothstep(0.02, 0.25, rel + jit * 0.03));
  vec3 bio = biomeAlbedo(temp, moist);
  float marsh = 0.0;
  float lat = abs(dir.y);
  float line = uSnowLine * (1.0 - lat * lat * 0.85) - uTempBias * 0.25;   // snow line (below)
#ifdef PP_SIM_TERRAIN
  // where the simulated climate reaches -9 C: high on tropical ranges, at
  // the sea toward the poles (the ice sheets)
  line = (simSeaTemp(dir) + 9.0) / simLapse() * (uSnowLine / 0.62);
#endif
  if (uBiomeVariety > 0.0) {
    float v = uBiomeVariety;
    float bw = max(uBandSoftness * 2.0, 0.04);
    // temperate rainforest: cool, very wet (windward coasts and ranges)
    float rf = soft01(0.78, moist, bw) * soft01(0.22, temp, bw) * (1.0 - soft01(0.62, temp, bw));
    bio = mix(bio, lin(uBioRainforest), rf * v);
    // hot deserts: red rock and gravel on the uplands, sand in the basins
    float hotDry = soft01(0.60, temp, bw) * (1.0 - soft01(0.32, moist, bw));
    float upland = smoothstep(0.10, 0.32, rel + jit * 0.08 + det * 0.05) * smoothstep(-0.25, 0.3, jit);
    bio = mix(bio, lin(uBioRockDesert), hotDry * upland * 0.85 * v);
    // salt pans: the driest, flattest interior lowlands
    float salt = (1.0 - soft01(0.15, moist, bw * 0.6)) * soft01(0.45, temp, bw)
               * (1.0 - smoothstep(0.015, 0.05, slope)) * (1.0 - smoothstep(0.03, 0.09, rel + det * 0.02))
               * smoothstep(0.52, 0.6, cLow);
    bio = mix(bio, lin(uBioSaltFlat), salt * v);
    // wetlands: wet, flat ground just above the sea
    marsh = soft01(0.58, moist, bw) * soft01(0.25, temp, bw)
          * (1.0 - smoothstep(0.004, 0.04, rel + det * 0.01)) * (1.0 - smoothstep(0.02, 0.07, slope)) * v;
    bio = mix(bio, lin(uBioWetland), marsh);
    // alpine meadows: above the tree line, under the rock and snow
    float alp = smoothstep(line - 0.42, line - 0.26, rel + jit * 0.03) * soft01(0.30, moist, bw)
              * soft01(0.12, temp, bw) * (1.0 - smoothstep(0.25, 0.45, slope));
    bio = mix(bio, lin(uBioAlpine), alp * v);
  }
  vec3 col = mix(plain, bio, sat(uBiomeAmount));
  if (uNatural > 0.0) {
    float hot = smoothstep(0.4, 0.72, temp);
    float arid = 1.0 - smoothstep(0.16, 0.46, moist);
    float lush = smoothstep(0.5, 0.86, moist);
    // deserts are never one colour: pale sand seas in the basins, darker
    // stony plains and red rock on the higher ground
    vec3 sandC = lin(uBioDesert);
    vec3 stony = mix(sandC * vec3(0.6, 0.53, 0.47), lin(uBioRockDesert) * 0.85, smoothstep(-0.1, 0.45, natA - natC * 0.3));
    vec3 waste = mix(sandC * 1.06, stony, smoothstep(-0.2, 0.35, natB + natC * 0.4 + rel * 2.0 + jit * 0.3));
    col = mix(col, waste, arid * hot * 0.85 * uNatural);
    // bare ground of this climate: pale earth in the heat, brown in the
    // cold. It shows through where plants thin out: toward the tree line,
    // on slopes, in patches of every size where rain is short.
    vec3 soil = mix(lin(uBioTundra), sandC, smoothstep(0.3, 0.75, temp)) * vec3(0.8, 0.74, 0.68);
    float thin = smoothstep(0.1, 0.45, rel + natB * 0.05 + jit * 0.04) * 0.55
               + smoothstep(0.06, 0.22, slope) * 0.3
               + sat(0.45 - natB * 0.9 - natC * 0.6 - jn * 0.4) * 0.45 * (1.0 - smoothstep(0.5, 0.8, moist));
    col = mix(col, soil, sat(thin) * (1.0 - arid * hot) * uNatural * 0.85);
    // seen from above, plants are darker and greyer than a paint swatch,
    // and a closed canopy darker still
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float green = sat((col.g - max(col.r, col.b)) * 10.0);
    vec3 nat = mix(vec3(lum), col, 0.8) * (1.0 - green * (0.14 + lush * 0.2));
    col = mix(col, nat * (0.96 + natA * 0.1 + natB * 0.08 + jn * 0.07), uNatural);
  }

  // vegetation density / soil variation at every scale
  col *= 1.0 + det * 0.22;
  col = mix(col, col * vec3(1.12, 1.0, 0.82), sat(natC * 0.8 + 0.2) * 0.35);

  // beaches: only on low, flat coasts
  float beach = (1.0 - smoothstep(0.004, mix(0.03, 0.014, uNatural), rel + det * 0.012)) * (1.0 - smoothstep(0.05, 0.16, slope)) * (1.0 - marsh);
  // (natural colours: sand only on the driest half of the coasts, and
  // narrower: not a pale line around every continent)
  beach *= 1.0 - uNatural * (0.45 + 0.5 * smoothstep(0.3, 0.6, moist + natB * 0.2));
  col = mix(col, lin(uColSand), beach);

  // thresholds widen with the screen-space rate of change: no sub-pixel
  // sparkle on distant ridgelines
  float fwRel = fwidth(rel);
  float aaR = min(fwRel * 1.5, 0.2);

  // snow: altitude snow line that drops toward the poles and in cold
  // climates; steep faces (over ~35-40 degrees) shed it: rock shows through
  float snow = smoothstep(line - 0.04 - aaR, line + 0.04 + aaR, rel + det * 0.035);
  snow *= 1.0 - smoothstep(0.17, 0.36 + aaR, slope + det * 0.04);
  snow *= 1.0 - smoothstep(1.0, 1.1, uSnowLine);   // >1.1 = no altitude snow
#ifndef PP_SIM_TERRAIN
  snow = max(snow, polarIce(dir, jit));
#endif

  // bare rock: steep slopes and high ranges above the tree line; the sea
  // undercuts steep shores into bare cliffs
  // (uCausticOn: a real water sea, not a dry or lava world)
  float coast = (1.0 - smoothstep(0.035, 0.11, rel + det * 0.03)) * uCausticOn;
  float sl = slope + det * 0.08;
  float rock = max(max(smoothstep(0.16, 0.38, sl), smoothstep(0.1, 0.26, sl) * coast),
                   smoothstep(0.30 - aaR, 0.55 + aaR, rel + mtn * 0.12 + det * 0.04) * 0.9);
  // cliff: bedrock faces; the gentler rock around them (feet and shoulders
  // of the faces, high plateaus) is a mantle of paler talus and scree
  float cliff = max(smoothstep(0.2, 0.36, sl), smoothstep(0.13, 0.26, sl) * coast);
  // (both estimates of the height's screen rate run high: the given one at
  // oblique views, fwidth(h) up close where the float noise dominates)
  zw = min(zw, fwRel * (1.0 - sea));
  vec3 rockCol = lin(uColRock) * (1.0 + det * 0.25);
  if (rock > 0.002) {
    vec3 scree = vec3(1.16, 1.15, 1.13) * (1.0 + det * 0.3);
    vec3 strata = vec3(1.0);
    // bedrock only where it shows: faces, not under the snow, within a few
    // km (fades out by ~12 m of height per pixel: farther, the branch would
    // cost more than the faint formation colours it adds)
    float sk = 1.0 - smoothstep(0.06, 0.12, zw * uHeightScale);
    if (cliff * (1.0 - snow) * sk > 0.01) {
      float ledge;
      float steep = max(smoothstep(0.12, 0.36, sl), smoothstep(0.08, 0.24, sl) * coast);
      // stratigraphic height: layers folded over tens of km (jn), offset
      // across faults (near-vertical, slightly wavy planes ~600 m apart, each
      // block shifted at random); rockStrata adds the detail warp
      float fb = floor(dot(dir, vec3(0.62, 0.21, -0.75)) * uRadius / max(uHeightScale * 0.07, 1e-4) + det * 0.8);
      float zs = STRATA_H(h) + jn * 0.04 + (strataHash(fb + 5.3) - 0.5) * 0.008;
      // lateral fields: which beds show, where their ledges break off;
      // ledges and overhangs only on real faces (on gentler ground the bed
      // contacts would ring every bump like contour lines)
      strata = mix(strata, rockStrata(zs, zw, det, det * 2.4 + jn * 0.8, det * 6.0,
                                      steep, smoothstep(0.2, 0.4, sl), ledge), sk);
      ledgeOut = ledge * sk * cliff * rock * (1.0 - snow);
    }
    rockCol *= mix(scree, strata, cliff);
  }
  col = mix(col, rockCol, rock);
  rockOut = rock;

  // steep coasts: the waves scour and bleach the rock at the waterline: a
  // dark wet strip at the sea, pale salt-washed rock in the splash zone
  // (metres: uMetre; skipped when it is unset)
  float splash = 5.0 + 11.0 * sat(0.5 + jit * 0.8 + det * 1.5);
  if ((h - sea) * uHeightScale < (splash + 1.0) * uMetre && uCausticOn > 0.5) {
    float mAbove = (STRATA_H(h) - sea) * uHeightScale / uMetre;
    float mw = zw * uHeightScale / uMetre;
    float face = smoothstep(0.05, 0.16, sl) * (1.0 - smoothstep(0.25, 1.0, mw / splash));
    float wet = 1.0 - smoothstep(0.4, 1.6, mAbove);
    float pale = smoothstep(0.8, 2.2, mAbove) * (1.0 - smoothstep(splash * 0.55, splash, mAbove));
    vec3 rc = lin(uColRock);
    vec3 bleach = mix(rc, vec3(dot(rc, vec3(0.3, 0.55, 0.15))) * vec3(1.03, 1.0, 0.95), 0.6) * 1.8 * (1.0 + det * 0.3);
    col = mix(col, bleach, pale * face * 0.85);
    col *= 1.0 - wet * face * vec3(0.45, 0.38, 0.42);
  }

  col = mix(col, lin(uColSnow) * (1.0 + det * 0.05), snow);
  snowOut = snow;
#ifdef PP_SIM_TERRAIN
  if (river.w > 0.5) {
    // the share of the pixel the river covers: a ribbon of water up close, a
    // fine line from orbit
    float cover = sat((min(river.x + 0.5 * riverPx, river.y) - max(river.x - 0.5 * riverPx, -river.y)) / riverPx);
    float depth = sat(1.0 - river.x / max(river.y, 1e-4));
    // damp earth along the banks
    col *= 1.0 - 0.14 * (1.0 - smoothstep(0.0, 0.04 + riverPx, river.x - river.y)) * (1.0 - snow);
    // (a river finer than a pixel: its mean depth, not the bank's)
    depth = mix(0.85, depth, smoothstep(0.5, 2.0, river.y / riverPx));
    // the bed seen through the water, as in the sea's shallows: tinted over
    // the banks' shoals, the water's own colour midstream
    vec3 through = pow(lin(uColShallow), vec3(0.4 + depth * 3.0));
    vec3 body = lin(uColDeep) * 2.5 + lin(uColShallow) * 0.05;
    vec3 water = mix(col, lin(uColSand), 0.4) * through + body * (1.0 - through);
    // (frozen over in the cold)
    water = mix(water, lin(uColSnow) * 0.9, snow * 0.92);
    col = mix(col, water, cover);
    rockOut *= 1.0 - cover;
    gSurfWater = vec2(cover * (1.0 - snow), depth);
  }
#endif
  return col;
}

vec3 surfaceAlbedoN(vec3 dir, float h, float slope, float cLow, float mtn, float det,
                    bool noiseGiven, float jitN, float moistN,
                    out float rockOut, out float snowOut) {
  float ledge;
  return surfaceAlbedoL(dir, h, slope, cLow, mtn, det, noiseGiven, jitN, moistN, fwidth(h), rockOut, snowOut, ledge);
}

vec3 surfaceAlbedo(vec3 dir, float h, float slope, float cLow, float mtn, float det,
                   out float rockOut, out float snowOut) {
  return surfaceAlbedoN(dir, h, slope, cLow, mtn, det, false, 0.0, 0.0, rockOut, snowOut);
}
`,cs=8,Ho=4,Du=2,is=8,J0=Object.freeze(["storm","hurricane","rain","clear"]),FM={storm:0,hurricane:1,rain:2,clear:3},BM={storm:{radius:6,coverage:.95,rain:.9,lightning:1,tower:1,eye:0,spin:0},hurricane:{radius:10,coverage:1,rain:1,lightning:.5,tower:.85,eye:.075,spin:.12},rain:{radius:12,coverage:.9,rain:.75,lightning:0,tower:.1,eye:0,spin:0},clear:{radius:10,coverage:1,rain:0,lightning:0,tower:0,eye:0,spin:0}},zM=["lat","lon","radius","intensity","coverage","rain","lightning","tower","eye","spin","heading","speed","start","duration","fadeIn","fadeOut","period"],kM=1.4,En=(s,e,t)=>Math.min(Math.max(s,e),t),Br=s=>{const e=En(s,0,1);return e*e*(3-2*e)},ui=Math.PI/180;function Dc(...s){let e=2654435769;for(const t of s)e=Math.imul(e^(t|0),2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16;return(e>>>0)/4294967296}function Wf(s){let e=s>>>0||1;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function GM(s,e,t=new M){const n=s*ui,i=e*ui;return t.set(Math.cos(n)*Math.cos(i),Math.sin(n),Math.cos(n)*Math.sin(i))}function Z0(s){const e=Mi.copy(s).normalize();return{lat:Math.asin(En(e.y,-1,1))/ui,lon:Math.atan2(e.z,e.x)/ui}}function Cr(s){if(!s||typeof s!="object")return null;const e=J0.includes(s.type)?s.type:null;if(!e)return null;const t=BM[e];let n=s.lat,i=s.lon;s.direction&&Number.isFinite(s.direction.x)&&({lat:n,lon:i}=Z0(s.direction));const r=(o,l)=>typeof o=="number"&&Number.isFinite(o)?o:l,a={type:e,lat:En(r(n,0),-90,90),lon:r(i,0),radius:En(r(s.radius,t.radius),.5,60),intensity:En(r(s.intensity,1),0,1),coverage:En(r(s.coverage,t.coverage),0,1),rain:En(r(s.rain,t.rain),0,1),lightning:En(r(s.lightning,t.lightning),0,2),tower:En(r(s.tower,t.tower),0,1),eye:En(r(s.eye,t.eye),0,.3),spin:r(s.spin,t.spin*(r(n,0)<0?-1:1)),heading:r(s.heading,0),speed:r(s.speed,0),start:r(s.start,0),duration:Math.max(0,r(s.duration,0)===1/0?0:r(s.duration,0)),fadeIn:Math.max(0,r(s.fadeIn,0)),fadeOut:Math.max(0,r(s.fadeOut,0)),period:Math.max(0,r(s.period,0))};return(typeof s.id=="string"||typeof s.id=="number")&&(a.id=s.id),typeof s.name=="string"&&(a.name=s.name),a}function HM(s){if(!Array.isArray(s))return null;const e=[];for(const t of s){const n=Cr(t);n&&e.push(n)}return e}function j0(s,e){let t=e-s.start;return t<0||(s.period>0&&(t%=s.period),s.duration>0&&t>s.duration)?-1:t}function K0(s,e){const t=s.fadeIn>0?Br(e/s.fadeIn):1,n=s.duration>0&&s.fadeOut>0?Br((s.duration-e)/s.fadeOut):1;return Math.min(t,n)}const Mi=new M,zr=new M,Rr=new M,VM=new M(0,1,0),WM=new M(1,0,0);function Nu(s,e,t){e.crossVectors(s,Math.abs(s.y)>.999?WM:VM).normalize(),t.crossVectors(e,s).normalize()}function qM(s,e,t){const n=j0(s,e);if(n<0)return!1;const i=K0(s,n),r=s.intensity*i;if(r<=.002)return!1;const a=GM(s.lat,s.lon,t.center);if(s.speed){Nu(a,Mi,zr);const o=s.heading*ui,l=Rr.copy(zr).multiplyScalar(Math.cos(o)).addScaledVector(Mi,Math.sin(o)),c=s.speed*n*ui;a.multiplyScalar(Math.cos(c)).addScaledVector(l,Math.sin(c)).normalize()}return t.def=s,t.kind=FM[s.type],t.strength=r,t.radius=s.radius*(.55+.45*i)*ui,t.spinAngle=s.spin*n,t.localTime=n,!0}function XM(){return{center:new M,def:null,kind:0,strength:0,radius:0,spinAngle:0,localTime:0,id:null}}class YM{constructor(e){this.planet=e,this.time=0,this._runtime=[],this._declared=[],this._nextId=1,this._slots=Array.from({length:cs},XM),this._active=0,this._evalTime=NaN,this._flashes=[],this._random=Wf(24301),this._procCache=new Map}get params(){return this.planet.params}get enabled(){const e=this.params;return e.mode==="planet"&&!!e.weatherEnabled&&!!e.cloudsEnabled}add(e={}){const t={fadeIn:4,fadeOut:6,...e};t.start===void 0&&(t.start=this.time+(Number(t.delay)||0));const n=Cr(t);if(!n)throw new Error(`[procedural-planets] invalid weather system (type: ${J0.join(" | ")})`);const i=n.id??`wx${this._nextId++}`;return n.id=i,this._runtime=this._runtime.filter(r=>r.id!==i),this._runtime.push({id:i,def:n,tweens:[]}),this._evalTime=NaN,i}update(e,t={},{duration:n=0}={}){const i=this._runtime.find(a=>a.id===e);if(!i)return!1;const r=Cr({...i.def,...t});if(!r)return!1;if(r.id=e,n>0)for(const a of zM)!(a in t)||["start","duration","fadeIn","fadeOut","period"].includes(a)||(i.tweens=i.tweens.filter(o=>o.key!==a),i.tweens.push({key:a,from:i.def[a],to:r[a],t0:this.time,dur:n}),r[a]=i.def[a]);return i.def=r,this._evalTime=NaN,!0}remove(e,{fadeOut:t}={}){const n=this._runtime.find(o=>o.id===e);if(!n)return!1;const i=n.def,r=Math.max(0,t??i.fadeOut),a=j0(i,this.time);if(r<=0||a<0)this._runtime=this._runtime.filter(o=>o!==n);else{const o=K0(i,a);i.intensity*=o,i.start=this.time,i.fadeIn=0,i.period=0,i.duration=r,i.fadeOut=r}return this._evalTime=NaN,!0}clear({fadeOut:e=4}={}){for(const t of[...this._runtime])this.remove(t.id,{fadeOut:e})}get(e){const t=this._runtime.find(n=>n.id===e);return t?{...t.def}:null}list(){this._evaluate();const e=[];for(let t=0;t<this._active;t++){const n=this._slots[t],{lat:i,lon:r}=Z0(n.center);e.push({id:n.id,source:n.source,type:n.def.type,lat:i,lon:r,strength:n.strength,radius:n.radius/ui,definition:{...n.def}})}return e}sample(e){this._evaluate();const t=Mi.copy(e).normalize(),n={rain:0,storm:0,hurricane:0,clear:0,lightning:0};for(let i=0;i<this._active;i++){const r=this._slots[i],a=Math.acos(En(t.dot(r.center),-1,1));if(a>=r.radius)continue;const o=a/r.radius,l=r.strength*(1-Br((o-.6)/.4)),c=r.def;if(c.type==="hurricane"){const u=o<c.eye*1.1?0:1;n.hurricane=Math.max(n.hurricane,l),n.rain=Math.max(n.rain,l*c.rain*u*(1-Br((o-.3)/.6)*.5))}else c.type==="clear"?n.clear=Math.max(n.clear,l*c.coverage):(c.type==="storm"&&(n.storm=Math.max(n.storm,l)),n.rain=Math.max(n.rain,l*c.rain));n.lightning=Math.max(n.lightning,l*c.lightning*(this.params.lightningAmount??0))}return n.rain*=(1-n.clear)*(this.enabled?1:0),n}strike(e={}){if(!this.enabled)return!1;let t=e.direction?zr.copy(e.direction).normalize():null;if(!t){this._evaluate();const n=this._slots.slice(0,this._active).find(i=>e.system==null||i.id===e.system);if(!n)return!1;t=this._strikePoint(n,zr)}return this._spawnFlash(t,e.intensity??1,e.ground??!0,e.system??null),!0}_advance(e){const t=this.params,n=e*Math.max(t.weatherSpeed??1,0);if(this.time+=n,this._runtime.length){let i=!1;for(const a of this._runtime)a.tweens.length&&(a.tweens=a.tweens.filter(o=>{const l=o.dur>0?Br((this.time-o.t0)/o.dur):1;return a.def[o.key]=o.from+(o.to-o.from)*l,l<1}),i=!0);const r=this._runtime.filter(a=>{const o=a.def;return o.duration<=0||o.period>0||this.time-o.start<=o.duration});r.length!==this._runtime.length&&(this._runtime=r,i=!0),i&&(this._evalTime=NaN)}for(const i of this._flashes)i.age+=e;if(this._flashes=this._flashes.filter(i=>i.age<i.life),n>0&&this.enabled&&t.lightningAmount>0){this._evaluate();for(let i=0;i<this._active;i++){const r=this._slots[i],a=r.def.lightning;if(a<=0||r.strength<.15)continue;const o=kM*t.lightningAmount*a*r.strength*Math.sqrt(r.radius/(6*ui));if(this._random()<1-Math.exp(-o*n)){const l=this._strikePoint(r,zr);this._spawnFlash(l,.6+.6*this._random(),this._random()<.4,r.id)}}}}_strikePoint(e,t){const n=this._random,i=n()*Math.PI*2;let r;e.def.type==="hurricane"?r=e.def.eye*1.9+(n()<.6?(n()-.5)*.08:n()*.45):r=Math.sqrt(n())*.65,Nu(e.center,Mi,Rr);const a=r*e.radius,o=Mi.multiplyScalar(Math.cos(i)).addScaledVector(Rr,Math.sin(i));return t.copy(e.center).multiplyScalar(Math.cos(a)).addScaledVector(o,Math.sin(a)).normalize()}_spawnFlash(e,t,n,i){const r=this.planet.uniforms,a=r.uCloudBottom.value,o=r.uCloudTop.value-a,l=this._random,c=e.clone().multiplyScalar(a+o*(.25+.35*l())),u={pos:c,dir:e.clone(),age:0,life:.25+.35*l(),intensity:t,systemId:i,radius:o*(.55+.6*l()),pulses:[0,.05+.08*l(),.13+.12*l()].slice(0,1+Math.floor(l()*3)),bolt:null};n&&(u.bolt=this._boltPath(e,a)),this._flashes.length>=Ho&&this._flashes.shift(),this._flashes.push(u);const h=this.planet.localToWorld(u.bolt?u.bolt[is-1].clone():c.clone());this.planet.dispatchEvent({type:"lightning",position:h,direction:e.clone(),intensity:t,ground:!!u.bolt,system:i})}_boltPath(e,t){const n=this.params,i=this._random;let r=n.radius;try{r=this.planet.getSurfaceRadius(e)}catch{}n.waterEnabled&&(r=Math.max(r,this.planet.uniforms.uSeaRadius.value));const a=Math.max(t,r+.5),o=a-r;Nu(e,Mi,Rr);const l=[];let c=0,u=0;for(let h=0;h<is;h++){const d=h/(is-1);h>0&&(c+=(i()-.5)*o*.22,u+=(i()-.5)*o*.22),l.push(e.clone().multiplyScalar(a-o*d).addScaledVector(Mi,c).addScaledVector(Rr,u))}return l}_flashLevel(e){let t=0;for(const n of e.pulses){const i=e.age-n;i>=0&&(t+=Math.exp(-i/.035))}return t+=.25*(1-e.age/e.life),t*e.intensity}_procedural(e,t){const n=this.params,i=Math.max(n.stormLifetime??120,5),r=Math.max(n.stormSize??1,.1),a=n.seed>>>0,o=(l,c)=>{const u=Dc(a,l,c),h=i*(.85+.4*u),d=Dc(a,l,c,7)*h,f=e+d,g=Math.floor(f/h),v=Wf(Math.floor(Dc(a,l,c,g)*4294967296)),p=this._procDef(l,c,g,v,r);p.start=g*h-d,p.duration=h*.82,p.fadeIn=p.duration*.22,p.fadeOut=p.duration*.28,t(p,`auto-${l===1?"hurricane":"storm"}-${c}`)};for(let l=0;l<Math.min(n.hurricaneCount??0,cs);l++)o(1,l);for(let l=0;l<Math.min(n.stormCount??0,cs);l++)o(0,l)}_procDef(e,t,n,i,r){const a=`${e}:${t}:${n}:${r}:${this.params.seed}`,o=this._procCache.get(a);if(o)return{...o};let l;const c=i()<.5?-1:1;if(e===1){const u=c*(8+14*i());l=Cr({type:"hurricane",lat:u,lon:i()*360-180,radius:(8+5*i())*r,intensity:.85+.15*i(),heading:c>0?285+25*i():230+25*i(),speed:0}),l.speed=.025+.02*i()}else{const u=i()<.35,h=u?c*(32+26*i()):c*(i()*i()*45);l=Cr({type:u?"rain":"storm",lat:h,lon:i()*360-180,radius:(u?10+8*i():4.5+4*i())*r,intensity:.75+.25*i(),heading:Math.abs(h)>30?60+60*i():240+60*i(),speed:.01+.025*i(),lightning:u?.08:1})}return this._procCache.size>64&&this._procCache.clear(),this._procCache.set(a,l),{...l}}_evaluate(){if(this._evalTime===this.time&&this._evalVersion===this.planet._version)return;this._evalTime=this.time,this._evalVersion=this.planet._version;let e=0;if(!this.enabled){this._active=0;return}const t=this.time,n=(i,r,a)=>{if(e>=cs)return;const o=this._slots[e];qM(i,t,o)&&(o.id=r,o.source=a,e++)};for(const i of this._runtime)n(i.def,i.id,"runtime");this._declared.forEach((i,r)=>n(i,i.id??`system-${r}`,"declared")),this._procedural(t,(i,r)=>n(i,r,"procedural")),this._active=e}_writeUniforms(e,{lightning:t=!0}={}){const n=this.params;this._evaluate();const i=this.enabled,r=this._active;e.uWxCount.value=r;for(let c=0;c<r;c++){const u=this._slots[c],h=u.def,d=u.center;e.uWxA.value[c].set(d.x,d.y,d.z,Math.cos(u.radius));const f=h.spin<0||h.spin===0&&h.lat<0?-1:1;e.uWxB.value[c].set(1/Math.sin(u.radius),u.strength,u.kind,u.spinAngle),e.uWxC.value[c].set(h.coverage,h.rain,h.tower,Math.max(h.eye,.02)*f)}e.uRainAmount.value=i?n.rainAmount:0;let a=i&&n.rainAmount>0;for(let c=0;c<r&&!a;c++)a=this._slots[c].def.rain>0;e.uRainOn.value=a?1:0;let o=0,l=0;if(t&&i){const c=n.lightningColor??[.75,.82,1],u=(n.lightningBrightness??1)*7;for(const h of this._flashes){if(o>=Ho)break;const d=this._flashLevel(h)*u;if(e.uFlashPos.value[o].set(h.pos.x,h.pos.y,h.pos.z,h.radius),e.uFlashCol.value[o].set(c[0]*d,c[1]*d,c[2]*d,h.bolt?1:0),o++,h.bolt&&l<Du){for(let v=0;v<is;v++){const p=h.bolt[v];e.uBoltPts.value[l*is+v].set(p.x,p.y,p.z,0)}const f=h.bolt[0].distanceTo(h.bolt[is-1]),g=Math.max(0,this._flashLevel(h)-.25*h.intensity)*u*6;e.uBoltCol.value[l].set(c[0]*g,c[1]*g,c[2]*g,f*.004),l++}}}e.uFlashCount.value=o,e.uBoltCount.value=l}_setCamera(e,t){const n=t.length()<e.uCloudBottom.value;e.uRainCam.value=n&&this.enabled&&e.uRainOn.value>0?this.sample(t).rain:0}_fxActive(e){return e.uFlashCount.value>0||e.uBoltCount.value>0||e.uRainCam.value>.01}_setDeclared(e){this._declared=(e??[]).map((t,n)=>({...t,id:t.id??`system-${n}`})),this._evalTime=NaN}}function $M(s){const e=t=>Array.from({length:t},()=>new tt);return{uWxCount:{value:0},uWxA:{value:e(cs)},uWxB:{value:e(cs)},uWxC:{value:e(cs)},uRainAmount:{value:s.rainAmount??0},uRainOn:{value:0},uRainColor:{value:new M(...s.rainColor??[.6,.64,.7])},uRainCam:{value:0},uFlashCount:{value:0},uFlashPos:{value:e(Ho)},uFlashCol:{value:e(Ho)},uBoltCount:{value:0},uBoltPts:{value:e(Du*is)},uBoltCol:{value:e(Du)}}}const SE=128,bE=128,Q0=`
precision highp float;
uniform int uLoopGuard;
uniform float uLayer;
uniform float uSize;

float nv2Sat(float x) { return clamp(x, 0.0, 1.0); }
float nv2Remap(float v, float a, float b, float c, float d) {
  return c + (v - a) / (b - a) * (d - c);
}

uvec3 nv2Pcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}

vec3 nv2Hash33(vec3 p) {
  return vec3(nv2Pcg3(uvec3(ivec3(p)))) * (1.0 / 4294967296.0);
}

float nv2Grad(vec3 i, vec3 f, vec3 o, float per) {
  return dot(nv2Hash33(mod(i + o, per) + per * 3.0) * 2.0 - 1.0, f - o);
}

float nv2Perlin(vec3 x, float per) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = mix(
    mix(nv2Grad(i, f, vec3(0.0, 0.0, 0.0), per), nv2Grad(i, f, vec3(1.0, 0.0, 0.0), per), u.x),
    mix(nv2Grad(i, f, vec3(0.0, 1.0, 0.0), per), nv2Grad(i, f, vec3(1.0, 1.0, 0.0), per), u.x),
    u.y);
  float b = mix(
    mix(nv2Grad(i, f, vec3(0.0, 0.0, 1.0), per), nv2Grad(i, f, vec3(1.0, 0.0, 1.0), per), u.x),
    mix(nv2Grad(i, f, vec3(0.0, 1.0, 1.0), per), nv2Grad(i, f, vec3(1.0, 1.0, 1.0), per), u.x),
    u.y);
  return mix(a, b, u.z);
}

float nv2Worley(vec3 x, float per) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  float md = 1e9;
  for (int a = -1; a <= 1 + uLoopGuard; a++)
  for (int b = -1; b <= 1 + uLoopGuard; b++)
  for (int c = -1; c <= 1 + uLoopGuard; c++) {
    vec3 o = vec3(float(a), float(b), float(c));
    vec3 h = nv2Hash33(mod(i + o + per, per) + per * 5.0);
    vec3 r = o + h - f;
    md = min(md, dot(r, r));
  }
  return nv2Sat(1.0 - sqrt(md));
}

float nv2PerlinFbm(vec3 p, float per, int octaves) {
  float amp = 1.0;
  float sum = 0.0;
  for (int i = 0; i < 6 + uLoopGuard; i++) {
    if (i >= octaves) break;
    sum += amp * nv2Perlin(p * per, per);
    per *= 2.0;
    amp *= 0.55;
  }
  return sum;
}

float nv2WorleyFbm(vec3 p, float per) {
  return nv2Worley(p * per, per) * 0.625
    + nv2Worley(p * per * 2.0, per * 2.0) * 0.25
    + nv2Worley(p * per * 4.0, per * 4.0) * 0.125;
}
`,wE=`
${Q0}
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = nv2Sat(0.5 + 0.62 * nv2PerlinFbm(p, 4.0, 6));
  float w0 = nv2WorleyFbm(p, 4.0);
  float w1 = nv2WorleyFbm(p, 8.0);
  float w2 = nv2WorleyFbm(p, 16.0);
  // Perlin dilated by Worley: connected billowy bodies
  gl_FragColor = vec4(nv2Remap(perlin, 0.0, 1.0, w0, 1.0), w0, w1, w2);
}
`,ME=`
${Q0}
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = nv2Sat(0.5 + 0.75 * nv2PerlinFbm(p, 3.0, 5));
  float cells = nv2Worley(p * 6.0, 6.0) * 0.50
    + nv2Worley(p * 13.0, 13.0) * 0.32
    + nv2Worley(p * 29.0, 29.0) * 0.18;
  float perlinB = nv2Sat(0.5 + 0.75 * nv2PerlinFbm(p + vec3(0.31, 0.57, 0.5), 5.0, 4));
  gl_FragColor = vec4(perlin, cells, perlinB, 1.0);
}
`;function TE(s){const e=new fm(s,s,s,{depthBuffer:!1}),t=e.texture;return t.format=It,t.type=Pn,t.minFilter=di,t.magFilter=pt,t.wrapS=t.wrapT=t.wrapR=fs,t.generateMipmaps=!1,e}function EE(s,e){const t=s.getContext(),n=s.properties.get(e.texture).__webglTexture;!n||!t.TEXTURE_3D||(s.state.bindTexture(t.TEXTURE_3D,n),t.generateMipmap(t.TEXTURE_3D),s.state.unbindTexture())}const eg=1350,JM=4300,Nc=26e3,ZM=1500,jM=.036*eg,KM=.8,QM=.18,eT=.7,tT=.55;function nT(){return{uCloudModel:{value:0},uNoiseV2:{value:null},uWeatherV2:{value:null},uV2WeatherFreq:{value:.001},uV2NoiseFreq:{value:.01},uV2Warp:{value:.05},uV2Edge:{value:.22},uV2Detail:{value:1},uV2TopMin:{value:.42},uV2Contrast:{value:.78},uV2Sigma:{value:1},uV2Drift:{value:new tt},uV2Seed:{value:new M}}}function iT(s){let e=Number(s)>>>0||1;const t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return[t(),t(),t()]}function sT(s,e,t,n){if(s.uCloudModel.value=e.cloudModel==="v2"?1:0,e.cloudModel!=="v2")return;const i=t/eg,r=Math.max(.1,e.cloudCellSize??1),a=Math.max(.1,e.cloudDetailScale??1);s.uV2WeatherFreq.value=1/(Nc*i*r),s.uV2NoiseFreq.value=1/(JM*i*a),s.uV2Warp.value=ZM/Nc*a/r,s.uV2Edge.value=Ti.clamp(.22*e.cloudSoftness/QM,.04,.6),s.uV2Detail.value=Math.min(1.9,e.cloudDetail/eT),s.uV2TopMin.value=Ti.clamp(.42+(e.cloudTowering-tT)*.8,.15,.98),s.uV2Contrast.value=.78,s.uV2Sigma.value=jM/Math.max(t,1e-4)*(e.cloudDensity/KM);const o=iT(e.seed);s.uV2Seed.value.set(o[0],o[1],o[2]);const l=Nc*i*r,c=n*l*.0019;s.uV2Drift.value.set(c,c*.21,-c*.55,n*.0045)}const rT=2048,qf=s=>Math.pow(Math.max(s,0),2.2);function aT(){return{uTreeDensity:{value:0},uTreeH:{value:.2},uTreeRanges:{value:new tt(2,8,40,.4)},uTreeWind:{value:1},uMetre:{value:.01},uViewPos:{value:new M},uTreeShadowOn:{value:0},uShadowMat0:{value:new Ne},uShadowMat1:{value:new Ne},uShadowMap0:{value:null},uShadowMap1:{value:null},uShadowInfo:{value:new tt(1/rT,0,0,1)},uLeafCol:{value:[0,1,2,3].map(()=>new M(.05,.12,.03))},uBarkCol:{value:new M(.1,.07,.05)},uSpecies:{value:[0,1,2,3].map(()=>new tt(.5,.6,0,0))}}}function oT(s){return{enabled:!!s.treesEnabled&&s.treeDensity>0,density:s.treeDensity,height:s.treeHeight,distance:s.treeDistance,unitScale:Math.max(s.unitScale,1e-6),wind:s.treeWind??1,leaf:[s.colTreeLeaf,s.colTreeTropical,s.colTreeConifer,s.colTreePalm],bark:s.colTreeBark}}function lT(s,e){const t=e.height/e.unitScale;s.uTreeDensity.value=e.enabled?e.density:0,s.uTreeH.value=t,s.uTreeWind.value=e.wind,s.uMetre.value=1/e.unitScale;const n=Math.max(e.distance/e.unitScale,t*10);s.uTreeRanges.value.set(t*8,Math.min(t*36,n),n,t*1.5),e.leaf.forEach((i,r)=>s.uLeafCol.value[r].set(...i.map(qf))),s.uBarkCol.value.set(...e.bark.map(qf))}function AE(s,e,t=1){const n=s.uRadius.value+s.uHeightScale.value+(s.uPaintExtent?.value??0);return e.length()-n<=s.uTreeRanges.value.z*t}const cT=`
uniform float uTreeDensity;     // 0 = no trees
uniform float uTreeH;           // tree height (world units)
uniform vec4  uTreeRanges;      // mesh range, full-density range, max range, mesh fade band
uniform vec3  uLeafCol[4];      // linear foliage colour per species
uniform float uTreeShadowOn;    // tree shadow maps drawn this frame (TREE_SHADOW_GLSL)
uniform vec4  uShadowInfo;      // texel (uv), cascade 0 / 1 texel size (world), far cascade radius
`,uT=`
uniform mat4  uShadowMat0;      // planet-local -> shadow map uv + depth
uniform mat4  uShadowMat1;
uniform sampler2D uShadowMap0;
uniform sampler2D uShadowMap1;

float shadowPCF(sampler2D m, vec3 c) {
  float texel = uShadowInfo.x;
  vec2 p = c.xy / texel - 0.5;
  vec2 f = fract(p);
  vec2 b = (floor(p) + 0.5) * texel;
  float s00 = step(c.z, texture2D(m, b).r);
  float s10 = step(c.z, texture2D(m, b + vec2(texel, 0.0)).r);
  float s01 = step(c.z, texture2D(m, b + vec2(0.0, texel)).r);
  float s11 = step(c.z, texture2D(m, b + vec2(texel)).r);
  return mix(mix(s00, s10, f.x), mix(s01, s11, f.x), f.y);
}

// sunlight reaching wp past the trees (1 = lit); bias (world units) lifts
// the receiver toward the sun: a few texels for the ground, more for leaves
// (their own crown is not their shadow). Leaves pass and scatter some of
// the light on: a canopy's shade is never black.
float treeShadowRaw(vec3 wp, float bias);
float treeShadow(vec3 wp, float bias) {
  return mix(0.22, 1.0, treeShadowRaw(wp, bias));
}

float treeShadowRaw(vec3 wp, float bias) {
  if (uTreeShadowOn < 0.5) return 1.0;
  vec3 c0 = (uShadowMat0 * vec4(wp + uSunDir * (bias + uShadowInfo.y * 2.0), 1.0)).xyz;
  vec2 e0 = min(c0.xy, 1.0 - c0.xy);
  if (min(e0.x, e0.y) > 0.02 && c0.z < 1.0) {
    float s = shadowPCF(uShadowMap0, c0);
    // hand over to the far cascade at the edge
    float k = smoothstep(0.02, 0.1, min(e0.x, e0.y));
    if (k > 0.999) return s;
    vec3 c1 = (uShadowMat1 * vec4(wp + uSunDir * (bias + uShadowInfo.z * 2.0), 1.0)).xyz;
    return mix(shadowPCF(uShadowMap1, c1), s, k);
  }
  vec3 c1 = (uShadowMat1 * vec4(wp + uSunDir * (bias + uShadowInfo.z * 2.0), 1.0)).xyz;
  vec2 e1 = min(c1.xy, 1.0 - c1.xy);
  if (min(e1.x, e1.y) <= 0.0 || c1.z >= 1.0) return 1.0;
  return mix(1.0, shadowPCF(uShadowMap1, c1), smoothstep(0.0, 0.12, min(e1.x, e1.y)));
}
`,hT=`

// smooth 3D value-ish noise from gnoise, in world units of the tree height
float treeClump(vec3 wp) {
  float a = gnoise(wp / (uTreeH * 70.0) + uSeedOffset * 0.31);
  float b = gnoise(wp / (uTreeH * 16.0) + uSeedOffset * 0.77);
  return a * 0.75 + b * 0.45;
}

// tree cover 0..1 at a land point (h = height01 with paint, slope = 1 - n.up)
// species: weights (broadleaf, tropical, conifer, palm), summing to 1
// dry: 0 lush .. 1 parched (foliage tint), cold: 0 .. 1
// noiseGiven: jitN / moistN are jitterNoise / moistNoise(dir) from the caller
float treeCoverN(vec3 dir, float h, float slope, float cLow, float mtn,
                 bool noiseGiven, float jitN, float moistN,
                 out vec4 species, out float dry, out float cold) {
  species = vec4(1.0, 0.0, 0.0, 0.0);
  dry = 0.0;
  cold = 0.0;
  float sea = uSeaLevel;
  if (h <= sea || uTreeDensity <= 0.0) return 0.0;
  float rel = (h - sea) / max(1.0 - sea, 1e-4);
  float jit = (noiseGiven ? jitN : jitterNoise(dir)) * 0.7;
  float temp = climateTemp(dir, rel, jit);
  float moist = climateMoist(dir, cLow, jit, noiseGiven ? moistN : moistNoise(dir));
  float lat = abs(dir.y);
  float line = uSnowLine * (1.0 - lat * lat * 0.85) - uTempBias * 0.25;
#ifdef PP_SIM_TERRAIN
  line = (simSeaTemp(dir) + 9.0) / simLapse() * (uSnowLine / 0.62);   // (see surfaceAlbedoL)
#endif

  // biome map: forests need water and warmth; savannas keep scattered trees
  float forest = smoothstep(0.26, 0.5, moist);
  float savanna = 0.14 * smoothstep(0.16, 0.32, moist);
  float biome = max(forest, savanna) * smoothstep(0.05, 0.2, temp);
  // the plain altitude ramp (biomeAmount 0): wooded from the coast up
  float plain = smoothstep(0.0, 0.08, rel);
  float cover = mix(plain, biome, sat(uBiomeAmount));
  // tree line: forests thin out into the alpine meadows below the snow
  cover *= 1.0 - smoothstep(line - 0.36, line - 0.2, rel + jit * 0.03);
  // bare rock: steep faces and the high ranges
  // (the sea undercuts steep shores into bare cliffs: the terrain's
  // coastal rock, surfaceAlbedoL)
  float coastal = (1.0 - smoothstep(0.035, 0.11, rel)) * uCausticOn;
  float rock = max(max(smoothstep(0.2, 0.42, slope), smoothstep(0.12, 0.28, slope) * coastal),
                   smoothstep(0.3, 0.55, rel + mtn * 0.12) * 0.9);
  cover *= (1.0 - rock) * (1.0 - rock);
  cover *= 1.0 - polarIce(dir, jit);
  // not on the beach itself (palms excepted, below)
  float shore = smoothstep(0.0015, 0.009, rel);

  // forests come in stands with clearings; sparse cover clumps into groves
  float clump = treeClump(dir * uRadius);
  cover *= smoothstep(-0.55, 0.15, clump + (cover - 0.5) * 1.2);

  // species by climate
  float conifer = max(1.0 - smoothstep(0.26, 0.42, temp), smoothstep(line - 0.5, line - 0.3, rel));
  float tropical = smoothstep(0.56, 0.72, temp) * smoothstep(0.45, 0.68, moist);
  float coast = 1.0 - smoothstep(0.004, 0.035, rel);
  float palm = smoothstep(0.6, 0.76, temp) * (coast * 0.85 + 0.3 * (1.0 - smoothstep(0.3, 0.55, moist)));
  conifer = sat(conifer);
  tropical *= 1.0 - conifer;
  palm *= 1.0 - conifer;
  float broad = max(1.0 - conifer - tropical - palm, 0.0);
  species = vec4(broad, tropical, conifer, palm) / max(broad + tropical + conifer + palm, 1e-4);
  dry = 1.0 - smoothstep(0.25, 0.62, moist);
  cold = 1.0 - smoothstep(0.15, 0.5, temp);
  // palms reach down onto the sand
  float beachPalm = species.w * (1.0 - shore) * smoothstep(0.0003, 0.002, rel) * 0.5;
  float ground = 1.0;
#ifdef PP_SIM_TERRAIN
  // no tree stands in a river (the river at the last heightField() point)
  ground = smoothstep(0.0, 0.05, gSimRiver.x - gSimRiver.y);
#endif
  return sat(max(cover * shore, beachPalm) * uTreeDensity) * ground;
}

float treeCover(vec3 dir, float h, float slope, float cLow, float mtn,
                out vec4 species, out float dry, out float cold) {
  return treeCoverN(dir, h, slope, cLow, mtn, false, 0.0, 0.0, species, dry, cold);
}

// the ground under the trees: shaded forest floor up close; from afar,
// where the drawn trees thin out and end, the canopy's own colour (the
// species mix, darkened by the shade inside the crowns) so the forest goes
// on past the last impostor
vec3 forestFloor(vec3 albedo, float cover, vec4 species, float dist) {
  // (where tree shadows are drawn they do the shading: a lighter litter tint)
  float shaded = uTreeShadowOn * (1.0 - smoothstep(uShadowInfo.w * 0.7, uShadowInfo.w, dist));
  // leaf litter, moss and soil under the trees (the biome's forest colour
  // is the canopy seen from afar: far too dark for the ground itself)
  vec3 litter = mix(vec3(0.11, 0.09, 0.055), albedo * 2.2, 0.35);
  vec3 floorCol = mix(albedo * vec3(0.42, 0.5, 0.38), litter, shaded);
  vec3 canopy = (uLeafCol[0] * species.x + uLeafCol[1] * species.y + uLeafCol[2] * species.z + uLeafCol[3] * species.w) * 0.42;
  vec3 ground = mix(floorCol, canopy, smoothstep(uTreeRanges.y * 0.6, uTreeRanges.z * 0.9, dist));
  return mix(albedo, ground, sat(cover * 1.3));
}
`;function dT(s){const e=n=>new M(n[0],n[1],n[2]),t=Oh(s.seed);return{...NM(),uTime:{value:0},uLoopBias:{value:0},uSeedOffset:{value:new M(t[0],t[1],t[2])},uRadius:{value:s.radius},uHeightScale:{value:s.heightScale},uSeaLevel:{value:s.seaLevel},uNoiseScale:{value:s.noiseScale},uPersistence:{value:s.persistence},uLacunarity:{value:s.lacunarity},uWarp:{value:s.warp},uRidge:{value:s.ridge},uMountainScale:{value:s.mountainScale},uCraters:{value:s.craters},uCraterScale:{value:s.craterScale},uContinents:{value:s.continents},uErosion:{value:s.erosion??0},uLodBand:{value:s.heightScale},uLodSpacing:{value:new M(0,0,0)},uSunDir:{value:new M(.5,.5,.5).normalize()},uSunIntensity:{value:s.sunIntensity},uAmbient:{value:s.ambient},uExposure:{value:s.exposure},uToonEnabled:{value:s.toonEnabled?1:0},uToonBands:{value:s.toonBands},uToonSoftness:{value:s.toonSoftness},uBandSoftness:{value:s.bandSoftness},uSnowLine:{value:s.snowLine},uPolarCaps:{value:s.polarCaps},uBiomeAmount:{value:s.biomeAmount},uTempBias:{value:s.tempBias},uMoistScale:{value:s.moistureScale},uBioTundra:{value:e(s.bioTundra)},uBioSteppe:{value:e(s.bioSteppe)},uBioTaiga:{value:e(s.bioTaiga)},uBioShrub:{value:e(s.bioShrub)},uBioDesert:{value:e(s.bioDesert)},uBioSavanna:{value:e(s.bioSavanna)},uBioJungle:{value:e(s.bioJungle)},uBiomeVariety:{value:s.biomeVariety??0},uNatural:{value:s.biomeNatural??0},uRiverWidth:{value:s.riverWidth??1},uBioRainforest:{value:e(s.bioRainforest??s.colForest)},uBioRockDesert:{value:e(s.bioRockDesert??s.bioDesert)},uBioSaltFlat:{value:e(s.bioSaltFlat??s.bioDesert)},uBioWetland:{value:e(s.bioWetland??s.colForest)},uBioAlpine:{value:e(s.bioAlpine??s.colGrass)},uColDeep:{value:e(s.colDeep)},uColShallow:{value:e(s.colShallow)},uColSand:{value:e(s.colSand)},uColGrass:{value:e(s.colGrass)},uColForest:{value:e(s.colForest)},uColRock:{value:e(s.colRock)},uColSnow:{value:e(s.colSnow)},uColFoam:{value:e(s.colFoam)},uSeaRadius:{value:s.radius+s.seaLevel*s.heightScale},uWaterAbsorb:{value:new M(.1,.02,.02)},uWaveSize:{value:s.waveSize},uWaveHeight:{value:s.waveHeight},uWaveSpeed:{value:s.waveSpeed},uWaterSpec:{value:s.waterSpec},uFoamWidth:{value:s.foamWidth},uFoamAmount:{value:s.foamAmount},uWhitecaps:{value:s.whitecaps},uWaterEmissive:{value:s.waterEmissive},uCausticOn:{value:s.waterEnabled&&s.waterEmissive<.5?1:0},uWeatherMap:{value:null},uWeatherMapNext:{value:null},uWeatherBlend:{value:0},uCloudNoise:{value:null},uCloudErosion:{value:null},uCloudCoverage:{value:s.cloudCoverage},uCloudSoftness:{value:s.cloudSoftness},uCloudDensity:{value:s.cloudDensity},uCloudScale:{value:s.cloudScale},uCloudDetail:{value:s.cloudDetail},uCloudSpeed:{value:s.cloudSpeed},uCloudColor:{value:e(s.cloudColor)},uCloudShadow:{value:e(s.cloudShadow)},uCloudBottom:{value:s.radius*1.01},uCloudTop:{value:s.radius*1.02},uCloudRotation:{value:0},uCloudRotCS:{value:new K(1,0)},uCloudShadowStr:{value:s.cloudsEnabled?s.cloudShadowStrength:0},uCloudShapeFreq:{value:.02},uCloudDetailFreq:{value:.1},uCloudCellFreq:{value:.01},uCloudWind:{value:new M},uCloudTowering:{value:s.cloudTowering},uCloudShear:{value:0},uCloudSilver:{value:s.cloudSilverLining},...nT(),...$M(s),...aT(),uTransmittanceLUT:{value:null},uAtmoOn:{value:1},uAtmoGround:{value:s.radius},uAtmoTop:{value:s.radius*1.05},uAtmoRayleigh:{value:new M},uAtmoMie:{value:0},uAtmoOzone:{value:new M},uAtmoHR:{value:1},uAtmoHM:{value:1},uSkyTint:{value:new M(.4,.6,1)},uAtmoColor:{value:e(s.atmoColor)},uAtmoStrength:{value:s.atmoStrength},uGasBandCount:{value:s.gasBandCount},uGasContrast:{value:s.gasContrast},uGasBandWarp:{value:s.gasBandWarp},uGasTurb:{value:s.gasWarp},uGasScale:{value:s.gasScale},uGasFlow:{value:s.gasFlowSpeed},uGasPolarHaze:{value:s.gasPolarHaze},uGasStorms:{value:s.gasStormsEnabled?s.gasStorms:0},uGasStormScale:{value:s.gasStormScale},uGasGreatSpot:{value:s.gasStormsEnabled?s.gasGreatSpot:0},uGasLimb:{value:s.gasLimb},uGasZone:{value:e(s.gasColorZone)},uGasBelt:{value:e(s.gasColorBelt)},uGasAccent:{value:e(s.gasColorAccent)},uGasStorm:{value:e(s.gasColorStorm)},uGasPolar:{value:e(s.gasColorPolar)},uGasRingOn:{value:s.gasRingsEnabled?1:0},uGasRingInner:{value:s.gasRingInner},uGasRingOuter:{value:s.gasRingOuter},uGasRingOpacity:{value:s.gasRingOpacity},uGasRingColor:{value:e(s.gasRingColor)},uGasAxis:{value:new M(0,1,0)},uGasJets:{value:null},uStarTemp:{value:s.starTemperature},uStarTint:{value:e(s.starTint)},uStarBright:{value:s.starBrightness},uStarScale:{value:s.starNoiseScale},uStarWarp:{value:s.starTurbulence},uStarGranules:{value:s.starGranules},uStarFlow:{value:s.starFlowSpeed},uStarFaculae:{value:s.starFaculae},uStarSpots:{value:s.starSpotsEnabled?s.starSpots:0},uStarSpotScale:{value:s.starSpotScale},uStarLimb:{value:s.starLimbDarken},uStarPulseAmt:{value:s.starPulseAmount},uStarPulseSpeed:{value:s.starPulseSpeed},uStarCoronaOn:{value:s.starCoronaEnabled?1:0},uStarCoronaCol:{value:e(s.starCoronaColor)},uStarCoronaSize:{value:s.starCoronaSize},uStarCoronaStr:{value:s.starCoronaStrength},uStarFlares:{value:s.starFlares},uStarProm:{value:s.starProminences},uStarChromo:{value:e(s.starChromoColor)}}}const Ou={radius:"uRadius",heightScale:"uHeightScale",seaLevel:"uSeaLevel",noiseScale:"uNoiseScale",persistence:"uPersistence",lacunarity:"uLacunarity",warp:"uWarp",ridge:"uRidge",mountainScale:"uMountainScale",craters:"uCraters",craterScale:"uCraterScale",continents:"uContinents",erosion:"uErosion",sunIntensity:"uSunIntensity",ambient:"uAmbient",exposure:"uExposure",toonBands:"uToonBands",toonSoftness:"uToonSoftness",bandSoftness:"uBandSoftness",snowLine:"uSnowLine",polarCaps:"uPolarCaps",biomeAmount:"uBiomeAmount",tempBias:"uTempBias",moistureScale:"uMoistScale",bioTundra:"uBioTundra",bioSteppe:"uBioSteppe",bioTaiga:"uBioTaiga",bioShrub:"uBioShrub",bioDesert:"uBioDesert",bioSavanna:"uBioSavanna",bioJungle:"uBioJungle",biomeVariety:"uBiomeVariety",biomeNatural:"uNatural",riverWidth:"uRiverWidth",bioRainforest:"uBioRainforest",bioRockDesert:"uBioRockDesert",bioSaltFlat:"uBioSaltFlat",bioWetland:"uBioWetland",bioAlpine:"uBioAlpine",colDeep:"uColDeep",colShallow:"uColShallow",colSand:"uColSand",colGrass:"uColGrass",colForest:"uColForest",colRock:"uColRock",colSnow:"uColSnow",colFoam:"uColFoam",waveSize:"uWaveSize",waveHeight:"uWaveHeight",waveSpeed:"uWaveSpeed",waterSpec:"uWaterSpec",foamWidth:"uFoamWidth",foamAmount:"uFoamAmount",whitecaps:"uWhitecaps",waterEmissive:"uWaterEmissive",cloudCoverage:"uCloudCoverage",cloudSoftness:"uCloudSoftness",cloudDensity:"uCloudDensity",cloudScale:"uCloudScale",cloudDetail:"uCloudDetail",cloudSpeed:"uCloudSpeed",cloudColor:"uCloudColor",cloudShadow:"uCloudShadow",cloudTowering:"uCloudTowering",cloudSilverLining:"uCloudSilver",rainColor:"uRainColor",atmoColor:"uAtmoColor",atmoStrength:"uAtmoStrength",gasBandCount:"uGasBandCount",gasContrast:"uGasContrast",gasBandWarp:"uGasBandWarp",gasWarp:"uGasTurb",gasScale:"uGasScale",gasFlowSpeed:"uGasFlow",gasPolarHaze:"uGasPolarHaze",gasStormScale:"uGasStormScale",gasLimb:"uGasLimb",gasColorZone:"uGasZone",gasColorBelt:"uGasBelt",gasColorAccent:"uGasAccent",gasColorStorm:"uGasStorm",gasColorPolar:"uGasPolar",gasRingInner:"uGasRingInner",gasRingOuter:"uGasRingOuter",gasRingOpacity:"uGasRingOpacity",gasRingColor:"uGasRingColor",starTemperature:"uStarTemp",starTint:"uStarTint",starBrightness:"uStarBright",starNoiseScale:"uStarScale",starTurbulence:"uStarWarp",starGranules:"uStarGranules",starFlowSpeed:"uStarFlow",starFaculae:"uStarFaculae",starSpotScale:"uStarSpotScale",starLimbDarken:"uStarLimb",starPulseAmount:"uStarPulseAmt",starPulseSpeed:"uStarPulseSpeed",starCoronaColor:"uStarCoronaCol",starCoronaSize:"uStarCoronaSize",starCoronaStrength:"uStarCoronaStr",starFlares:"uStarFlares",starProminences:"uStarProm",starChromoColor:"uStarChromo"},Xf=`
#define OCT_LOD
${qn}
${Yt}
${$0}
${Y0}

uniform float uGridRes;   // quads per chunk side
uniform float uLodBand;   // relief band above uRadius the LOD distances measure to
uniform vec3  uLodSpacing; // expected vertex spacing: x per unit of distance, y min, z max

attribute float aSkirt;
// per chunk (instanced, see PlanetWorld)
attribute vec4 iNode;     // face-UV origin (xy), size (z), cube face (w)
attribute vec3 iMorph;    // geomorph start / end distance, skirt depth

const vec3 FACE_O[6] = vec3[6](vec3(-1.0, -1.0, 1.0), vec3(1.0, -1.0, -1.0), vec3(1.0, -1.0, 1.0),
                               vec3(-1.0, -1.0, -1.0), vec3(-1.0, 1.0, 1.0), vec3(-1.0, -1.0, -1.0));
const vec3 FACE_U[6] = vec3[6](vec3(2.0, 0.0, 0.0), vec3(-2.0, 0.0, 0.0), vec3(0.0, 0.0, -2.0),
                               vec3(0.0, 0.0, 2.0), vec3(2.0, 0.0, 0.0), vec3(2.0, 0.0, 0.0));
const vec3 FACE_V[6] = vec3[6](vec3(0.0, 2.0, 0.0), vec3(0.0, 2.0, 0.0), vec3(0.0, 2.0, 0.0),
                               vec3(0.0, 2.0, 0.0), vec3(0.0, 0.0, -2.0), vec3(0.0, 0.0, 2.0));

vec3 faceDir(int f, vec2 uv) {
  return normalize(FACE_O[f] + uv.x * FACE_U[f] + uv.y * FACE_V[f]);
}

// camera distance to the relief band [R, R + uLodBand] along direction d
// (PlanetWorld._capDistance bounds it from below for a whole node)
float lodDistance(vec3 d) {
  float rr = clamp(dot(cameraPosition, d), uRadius, uRadius + uLodBand);
  return distance(cameraPosition, d * rr);
}

varying vec3 vDir;
varying vec3 vWorldPos;
#ifdef ANALYTIC_TERRAIN_DEPTH
varying float vSkirt;
#endif
#ifdef WARP_VARYING
varying vec3 vWarp;               // warp displacement pw - p
varying vec3 vJw0, vJw1, vJw2;    // its Jacobian (JwT columns)
varying vec3 vQJ;                 // q * JwT, q = dir * uNoiseScale
#endif
#ifdef LOW_VARYING
varying vec4 vCont;               // HeightLow.cont
varying vec4 vBelt;               // HeightLow.belt
varying vec3 vLowGp;              // x: cont grad . (pw - seed), y: belt grad . (pw - seed), z: cLow2
varying vec4 vClim;               // jitterNoise, moistNoise, their grad . dir
varying vec3 vJitG, vMoistG;      // their gradients
#endif

void main() {
  int face = int(iNode.w + 0.5);
  // geomorph: over the last part of this chunk's range the odd grid vertices
  // slide onto the parent grid (toward the lower even neighbour, along the
  // same diagonal as the parent's quads), so the chunk has become its parent
  // by the time they swap. k from the vertex's own distance: continuous
  // across chunks.
  vec2 grid = floor(position.xy * uGridRes + 0.5);
  float dv = lodDistance(faceDir(face, iNode.xy + grid / uGridRes * iNode.z));
  float morph = clamp((dv - iMorph.x) / max(iMorph.y - iMorph.x, 1e-3), 0.0, 1.0);
  grid -= fract(grid * 0.5) * 2.0 * morph;
  vec3 dir = faceDir(face, iNode.xy + grid / uGridRes * iNode.z);
  gOctSpacing = clamp(lodDistance(dir) * uLodSpacing.x, uLodSpacing.y, uLodSpacing.z);
#ifdef WARP_VARYING
  mat3 JwT;
  vec3 pw = warpDomain(dir, JwT);
  vec3 g;
  float cl, mt;
  vec3 q = dir * uNoiseScale;
  vWarp = pw - (q + uSeedOffset);
  vJw0 = JwT[0]; vJw1 = JwT[1]; vJw2 = JwT[2];
  vQJ = q * JwT;
#ifdef LOW_VARYING
  // the height continues from the same low octaves (identical sums: the
  // vertex position is bit-for-bit heightField's)
  HeightLow L = heightLow(pw);
  vec3 pws = q + vWarp;           // pw - seed (seed-free for precision)
  vCont = L.cont;
  vBelt = L.belt;
  vLowGp = vec3(dot(L.cont.yzw, pws), dot(L.belt.yzw, pws) * 0.55, L.cLow2);
  vec4 jn = jitterNoiseD(dir), mn = moistNoiseD(dir);
  vClim = vec4(jn.x, mn.x, dot(jn.yzw, dir), dot(mn.yzw, dir));
  vJitG = jn.yzw;
  vMoistG = mn.yzw;
  float clr;
  vec4 C = continentFbmFrom(pw, L, clr);
  float h = heightFromContinents(dir, pw, JwT, C, clr, true, L.belt, g, cl, mt) * uHeightScale;
#else
  float h = heightFieldWarped(dir, pw, JwT, g, cl, mt) * uHeightScale;
#endif
#else
  float h = terrainHeight(dir);
#endif
  vec3 wp = dir * (uRadius + h + paintHeight(dir) - aSkirt * iMorph.z);
  vDir = dir;
  vWorldPos = wp;
#ifdef ANALYTIC_TERRAIN_DEPTH
  vSkirt = aSkirt * iMorph.z;
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Yf=`
precision highp float;

${qn}
${Yt}
${hr}
${dr}
${OM}
varying vec3 vDir;
varying vec3 vWorldPos;
// rock strata / waterline height: the interpolated vertex radius (smooth at
// the pixel scale, unlike the analytic height's float noise)
#define STRATA_H(h) ((length(vWorldPos) - uRadius) / uHeightScale)
${UM}
${Y0}
${DM}
${cT}
${hT}
${uT}

#ifdef ANALYTIC_TERRAIN_DEPTH
uniform mat4 projectionMatrix;
varying float vSkirt;
#endif
#ifdef WARP_VARYING
varying vec3 vWarp;               // warp displacement pw - p
varying vec3 vJw0, vJw1, vJw2;    // its Jacobian (JwT columns)
varying vec3 vQJ;                 // q * JwT, q = dir * uNoiseScale
#endif
#ifdef LOW_VARYING
varying vec4 vCont;               // HeightLow.cont
varying vec4 vBelt;               // HeightLow.belt
varying vec3 vLowGp;              // x: cont grad . (pw - seed), y: belt grad . (pw - seed), z: cLow2
varying vec4 vClim;               // jitterNoise, moistNoise, their grad . dir
varying vec3 vJitG, vMoistG;      // their gradients
#endif
uniform float uWaterSpec;

// Fresh water lying on the ground (rivers): what shows through it, the sky
// it mirrors and the sun's glint, like the sea's. bed: the water's own
// colour, lit; n: the ground's normal (level across a river bed).
vec3 freshWater(vec3 bed, vec3 n, vec3 up, vec3 wp, float fp, float depth, vec3 sun, vec3 sky) {
  vec3 V = normalize(cameraPosition - wp);
  // ripples a few metres long, drifting; they fold into roughness from afar
  float s = max(uMetre * 9.0, 1e-6);
  float near = 1.0 - smoothstep(0.15, 0.6, fp / s);
  vec3 q = wp / s;
  float t = uTime * 0.6;
  vec3 rp = vec3(gnoise(q + vec3(t, 0.0, t * 0.7)), gnoise(q * 1.7 + vec3(3.1, t * 0.8, 0.0)), gnoise(q * 0.6 - vec3(0.0, t * 0.5, 7.3)));
  vec3 nw = normalize(mix(up, n, 0.6) + (rp - up * dot(rp, up)) * 0.05 * near);
  float rough = mix(0.34, 0.12, near);
  float NoV = max(dot(nw, V), 1e-3);
  vec3 L = uSunDir;
  vec3 H = normalize(L + V);
  float NoL = max(dot(nw, L), 0.0), NoH = max(dot(nw, H), 0.0), VoH = max(dot(V, H), 0.0);
  float a2 = rough * rough;
  float dd = NoH * NoH * (a2 - 1.0) + 1.0;
  float D = a2 / (PI * dd * dd);
  float k = rough * 0.5;
  float G = NoL / (NoL * (1.0 - k) + k) * NoV / (NoV * (1.0 - k) + k);
  float Fh = 0.02 + 0.98 * pow(1.0 - VoH, 5.0);
  vec3 spec = sun * (D * G * Fh / (4.0 * NoV)) * uWaterSpec * step(0.0, dot(up, L));
  float Fv = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  float upR = max(dot(reflect(-V, nw), up), 0.0);
  vec3 skyRefl = sky / PI * (1.0 + 2.5 * pow(1.0 - upR, 4.0));
  return bed * (1.0 - Fv) + skyRefl * Fv + spec;
}

void main() {
  vec3 dir = normalize(vDir);

  // exact normal from the analytic height gradient (one evaluation)
  vec3 grad;
  float cLow, mtn;
#ifdef WARP_VARYING
  // The domain warp is smooth at the vertex spacing: interpolated from the
  // vertices instead of 6 noise evaluations per pixel. Linear interpolation
  // and the average of the vertices' first-order Taylor expansions err by
  // the same second-order term with opposite signs, so their mean is exact
  // to third order. Interpolated in seed-free coordinates (the seed offset
  // is up to 256) to keep float precision.
  mat3 JwT = mat3(vJw0, vJw1, vJw2);
  vec3 q = dir * uNoiseScale;
  vec3 warp = vWarp + 0.5 * ((q * JwT - q) - (vQJ - vDir * uNoiseScale));
  vec3 pw = q + uSeedOffset + warp;
#ifdef LOW_VARYING
  // same second-order-corrected interpolation for the smooth low octaves
  vec3 pws = q + warp;
  HeightLow L;
  L.cont = vec4(vCont.x + 0.5 * (dot(vCont.yzw, pws) - vLowGp.x), vCont.yzw);
  L.belt = vec4(vBelt.x + 0.5 * (dot(vBelt.yzw, pws) * 0.55 - vLowGp.y), vBelt.yzw);
  L.cLow2 = vLowGp.z;
  float cl;
  vec4 C = continentFbmFrom(pw, L, cl);
  float h = heightFromContinents(dir, pw, JwT, C, cl, true, L.belt, grad, cLow, mtn);
#else
  float h = heightFieldWarped(dir, pw, JwT, grad, cLow, mtn);
#endif
#else
  float h = heightField(dir, grad, cLow, mtn);
#endif
  float r = uRadius + h * uHeightScale + paintHeight(dir);
#ifdef ANALYTIC_TERRAIN_DEPTH
  // The ocean is an analytic sphere while a triangle lies below its vertex
  // radii. At shallow physical relief, this chord error exposes triangular
  // ocean patches through land. Reuse the height already evaluated here to
  // fit depth along this pixel's ray; retain skirts and raster coverage.
  // Stable near root: avoid subtracting nearly equal distance and radius.
  gl_FragDepthEXT = gl_FragCoord.z;
  vec3 depthRay = normalize(vWorldPos - cameraPosition);
  float depthRadius = max(r - vSkirt, 1e-3);
  float depthB = dot(cameraPosition, depthRay);
  vec3 perpendicular = cameraPosition - depthB * depthRay;
  float discriminant = depthRadius * depthRadius - dot(perpendicular, perpendicular);
  float eyeRadius = length(cameraPosition);
  float rootDenominator = -depthB + sqrt(max(discriminant, 0.0));
  if (discriminant > 0.0 && rootDenominator > 1e-5) {
    float depthT = (eyeRadius - depthRadius) * (eyeRadius + depthRadius) / rootDenominator;
    if (depthT > 0.0) {
      vec4 depthClip = projectionMatrix * viewMatrix * vec4(cameraPosition + depthRay * depthT, 1.0);
      gl_FragDepthEXT = clamp(0.5 * depthClip.z / depthClip.w + 0.5, 0.0, 1.0);
    }
  }
#endif
  vec3 finalGrad = grad * uHeightScale + paintGradient(dir);
  h += paintHeight(dir) / max(uHeightScale, 1e-6);
  vec3 gt = finalGrad - dir * dot(finalGrad, dir);
  vec3 n = normalize(dir - gt / r);
  float slope = 1.0 - clamp(dot(n, dir), 0.0, 1.0);
  float fp = max(length(dFdx(vWorldPos)), length(dFdy(vWorldPos)));

  // to-scale procedural detail: octaves fade with the pixel footprint
  vec3 dSlope, dCrag;
  float det = surfaceDetail(vWorldPos, fp, dSlope, dCrag);

  float rock, snow, ledge;
  // height change per pixel (relief units), at most the footprint along the
  // slope (surfaceAlbedoL refines it)
  float zw = fp * sqrt(slope * (2.0 - slope)) / uHeightScale;
  vec4 treeSp = vec4(1.0, 0.0, 0.0, 0.0);
  float treeDry, treeCold;
  float cover = 0.0;
#ifdef LOW_VARYING
  // climate noises: same corrected interpolation, in dir space
  float jitN = vClim.x + 0.5 * (dot(vJitG, dir) - vClim.z);
  float moistN = vClim.y + 0.5 * (dot(vMoistG, dir) - vClim.w);
  vec3 albedo = surfaceAlbedoL(dir, h, slope, cLow, mtn, det, true, jitN, moistN, zw, rock, snow, ledge);
  // (an if: the cover costs noise lookups only where trees can grow)
  if (uTreeDensity > 0.0 && h > uSeaLevel) cover = treeCoverN(dir, h, slope, cLow, mtn, true, jitN, moistN, treeSp, treeDry, treeCold);
#else
  vec3 albedo = surfaceAlbedoL(dir, h, slope, cLow, mtn, det, false, 0.0, 0.0, zw, rock, snow, ledge);
  if (uTreeDensity > 0.0 && h > uSeaLevel) cover = treeCover(dir, h, slope, cLow, mtn, treeSp, treeDry, treeCold);
#endif
  // open water on the ground (rivers): no trees, gullies or bumps in it
  vec2 fresh = gSurfWater;
  cover *= 1.0 - fresh.x;
  albedo = forestFloor(albedo, cover, treeSp, distance(vWorldPos, cameraPosition));

  // drainage gullies: shading normal + albedo (above the sea, not under
  // deep snow)
  // (an if, not ?: — HLSL evaluates both sides of a select)
  vec4 gully = vec4(0.0);
  if (h > uSeaLevel && snow < 0.95) gully = erosionGullies(vWorldPos, n, gt / r, fp, det) * (1.0 - snow) * (1.0 - fresh.x);
  n = normalize(n - gully.yzw);
  albedo = gullyTone(albedo, gully.x, snow, rock, det);
  albedo = paintedAlbedo(dir, albedo, rock, snow);
  // strata ledges on rock faces: hard beds stand proud (lit tops, shadowed
  // undercuts), soft ones recede; tilts the normal along the up direction
  n = normalize(n - (dir - n * dot(dir, n)) * ledge);

  // detail bump: creased crags on bare rock, soft rolling ground under
  // vegetation, smooth snow
  // (cliff faces: subdued, so the bedding ledges read through the crags)
  float bump = h < uSeaLevel ? 0.12 : mix(0.16, mix(0.42, 0.2, smoothstep(0.18, 0.4, slope)), rock) * (1.0 - snow * 0.7);
  vec3 dsl = mix(dSlope, dCrag, rock);
  vec3 ds = dsl - n * dot(dsl, n);
  vec3 nd = normalize(n - ds * bump);

  // sun: atmospheric transmittance (reddens at the terminator, planet
  // shadow on the night side), cloud shadows; sky light from above
  float rainHere;
  vec3 sun = sunIrradiance(vWorldPos) * (1.0 - cloudShadowRain(vWorldPos, rainHere));
  // the trees' shadows (above the sea)
  if (h > uSeaLevel) sun *= treeShadow(vWorldPos, 0.0);
  // ground soaked under rain: darker (water fills the pores); snow and
  // the seabed stay as they are
  albedo *= 1.0 - smoothstep(0.03, 0.45, rainHere) * 0.42 * (1.0 - snow) * step(uSeaLevel, h);
  float ndl = max(dot(nd, uSunDir), 0.0) * smoothstep(-0.05, 0.12, dot(n, uSunDir) + 0.1);
  float diff = toonShade(ndl);
  // shallow seabed: caustics add to the direct sunlight
  if (h < uSeaLevel) diff *= 1.0 + seabedCaustics(vWorldPos, fp, (uSeaLevel - h) * uHeightScale);
  vec3 sky = skyIrradiance(vWorldPos, nd);
  vec3 col = albedo * (sun * diff + sky) / PI;
  if (fresh.x > 0.0) col = mix(col, freshWater(col, n, dir, vWorldPos, fp, fresh.y, sun, sky), fresh.x);

  gl_FragColor = vec4(col, 1.0);
}
`;function wo(s,e){const t={...s,...e?.uniforms};if(e?.identityParams)for(const n of["noiseScale","persistence","lacunarity","warp","ridge","mountainScale","craters","craterScale","continents"]){const i=Ou[n];i&&n in e.identityParams&&(t[i]={value:e.identityParams[n]})}return t}function tg(s,e,t=!1,n=32,i=null,r=!1){const a={OCTAVES:e};return r&&(a.ANALYTIC_TERRAIN_DEPTH=1),i||(a.WARP_VARYING=1),t&&!i&&(a.LOW_VARYING=1),new nn({name:t?"pp.terrain.lowVarying":"pp.terrain",uniforms:{...s,...i?.uniforms,uGridRes:{value:n}},defines:a,extensions:{fragDepth:r},vertexShader:i?Xf.replace(Yt,i.glsl):Xf,fragmentShader:i?Yf.replace(Yt,i.glsl):Yf,side:yn})}const Mt=(s,e,t,n,i=.01,r=!1)=>({key:s,label:e,type:"number",min:t,max:n,step:i,structural:r}),zh=["noiseScale","octaves","persistence","lacunarity","warp","ridge","mountainScale","craters","craterScale","continents"],fT=[Mt("noiseScale","Frequency",.01,20),Mt("octaves","Octaves",1,12,1,!0),Mt("persistence","Persistence",0,1),Mt("lacunarity","Lacunarity",1,4),Mt("warp","Domain warp",0,3),Mt("ridge","Mountains",0,1.5),Mt("mountainScale","Mountain frequency",.01,20),Mt("craters","Craters",0,1),Mt("craterScale","Crater frequency",.01,40),Mt("continents","Continents",0,1)],ei=(s,e="Height")=>({id:s,label:e,type:"height"}),ii={currentTerrain:{label:"Current Terrain",category:"Sources",color:"#4bb5dc",inputs:[],outputs:[ei("height")],fields:fT,defaults:Object.fromEntries(zh.map(s=>[s,dn[s]]))},noise3d:{label:"Noise 3D",category:"Sources",color:"#4bb5dc",inputs:[],outputs:[ei("height")],fields:[Mt("frequency","Frequency",.01,20),Mt("octaves","Octaves",1,12,1,!0),Mt("lacunarity","Lacunarity",1,4),Mt("persistence","Persistence",0,1),Mt("seedOffset","Seed offset",-65536,65536,1)],defaults:{frequency:2.6,octaves:6,lacunarity:2.05,persistence:.52,seedOffset:0}},constant:{label:"Constant",category:"Sources",color:"#4bb5dc",inputs:[],outputs:[ei("height")],fields:[Mt("value","Height",-10,10)],defaults:{value:.5}},mix:{label:"Mix",category:"Operators",color:"#b79cea",inputs:[ei("a","A"),ei("b","B")],outputs:[ei("height")],fields:[Mt("factor","Factor",0,1)],defaults:{factor:.5}},remap:{label:"Remap",category:"Operators",color:"#b79cea",inputs:[ei("height")],outputs:[ei("height")],fields:[Mt("inMin","Input minimum",-10,10),Mt("inMax","Input maximum",-10,10),Mt("outMin","Output minimum",-10,10),Mt("outMax","Output maximum",-10,10),{key:"clamp",label:"Clamp",type:"boolean"}],defaults:{inMin:0,inMax:1,outMin:0,outMax:1,clamp:!0}},heightOutput:{label:"Height Output",category:"Output",color:"#5ed6ad",protected:!0,inputs:[ei("height")],outputs:[],fields:[],defaults:{}}},Vo="procedural-planets-height-graph",Wo=1,wi=Object.freeze({nodes:64,edges:128,sourceCost:128,shaderBytes:25e4});function ng(s){return structuredClone(s)}function ti(s,e,t={}){if(!Object.hasOwn(ii,s))throw new Error(`Unknown height node type: ${s}`);return{id:e,type:s,params:{...ii[s].defaults,...structuredClone(t)}}}const qs=(s,e,t="height")=>({id:`${s}-${e}-${t}`,source:s,sourcePort:"height",target:e,targetPort:t});function pT(s={}){return{format:Vo,version:Wo,nodes:[ti("currentTerrain","terrain",Object.fromEntries(zh.filter(e=>s[e]!==void 0).map(e=>[e,s[e]]))),ti("heightOutput","output")],edges:[qs("terrain","output")],outputId:"output"}}function CE(s,e={}){if(s==="current"||s==="currentTerrain"||s==="terrain")return pT(e);if(s==="noise"||s==="noise-remap")return{format:Vo,version:Wo,nodes:[ti("noise3d","noise"),ti("remap","remap",{outMin:.1,outMax:.9}),ti("heightOutput","output")],edges:[qs("noise","remap"),qs("remap","output")],outputId:"output"};if(s==="mix"||s==="two-noises")return{format:Vo,version:Wo,nodes:[ti("noise3d","noiseA"),ti("noise3d","noiseB",{frequency:8,seedOffset:17}),ti("mix","mix"),ti("heightOutput","output")],edges:[qs("noiseA","mix","a"),qs("noiseB","mix","b"),qs("mix","output")],outputId:"output"};throw new Error(`Unknown height graph recipe: ${s}`)}function ig(s){const e=[],t=[],n=[],i=(p,m,x)=>e.push({code:p,message:m,...x?{nodeId:x}:{}});if(!s||typeof s!="object"||Array.isArray(s))return i("graph","Height graph must be an object."),{valid:!1,diagnostics:e,order:t,activeNodes:n};if(s.format!==Vo&&i("format",`Unsupported height graph format: ${s.format}.`),s.version!==Wo&&i("version",`Unsupported height graph version: ${s.version}.`),!Array.isArray(s.nodes)||!Array.isArray(s.edges))return i("schema","Height graph requires nodes and edges arrays."),{valid:!1,diagnostics:e,order:t,activeNodes:n};if(s.nodes.length>wi.nodes||s.edges.length>wi.edges)return i("budget",`Height graph exceeds the ${wi.nodes} node / ${wi.edges} connection budget.`),{valid:!1,diagnostics:e,order:t,activeNodes:n};const r=new Map,a=new Map,o=new Map;for(const p of s.nodes){if(!p||typeof p.id!="string"||!p.id.trim()||p.id.length>128){i("node-id","Each node needs a nonempty ID of at most 128 characters.");continue}r.has(p.id)&&i("duplicate-node",`Duplicate node ID: ${p.id}.`,p.id),r.set(p.id,p),o.set(p.id,[]);const m=Object.hasOwn(ii,p.type)?ii[p.type]:null;if(!m){i("unknown-node",`Unsupported node type: ${p.type}.`,p.id);continue}if(p.params!==void 0&&(!p.params||typeof p.params!="object"||Array.isArray(p.params))){i("params","Node parameters must be an object.",p.id);continue}for(const[_,y]of Object.entries(p.params||{}))Object.hasOwn(m.defaults,_)||i("unknown-parameter",`Unsupported parameter ${_} on ${m.label}; its imported value has been preserved.`,p.id),typeof y=="number"&&!Number.isFinite(y)&&i("nonfinite-parameter",`Parameter ${_} must be finite.`,p.id);for(const _ of m.fields){const y=p.params&&Object.hasOwn(p.params,_.key)?p.params[_.key]:m.defaults[_.key];(_.type==="boolean"?typeof y!="boolean":typeof y!="number"||!Number.isFinite(y)||y<_.min||y>_.max||_.step===1&&!Number.isInteger(y))&&i("parameter",`${_.label} is invalid; expected ${_.type==="boolean"?"a boolean":`a finite ${_.step===1?"integer":"number"} in [${_.min}, ${_.max}]`}.`,p.id)}const x={...m.defaults,...p.params};p.type==="remap"&&x.inMin===x.inMax&&i("remap-range","Remap input interval cannot have zero width.",p.id)}const l=s.nodes.filter(p=>p?.type==="heightOutput");(l.length!==1||l[0]?.id!==s.outputId)&&i("output","Exactly one Height Output is required and outputId must identify it.");const c=new Set;for(const p of s.edges){if((!p||typeof p.id!="string"||!p.id||c.has(p.id))&&(i("edge-id","Connections require unique nonempty IDs."),!p))continue;c.add(p.id);const m=r.get(p.source),x=r.get(p.target);if(!m||!x){i("dangling-edge","Connection refers to a missing node.",p.target);continue}const _=ii[m.type]?.outputs?.find(b=>b.id===p.sourcePort),y=ii[x.type]?.inputs?.find(b=>b.id===p.targetPort);if(!_||!y||_.type!==y.type){i("port","Connection refers to an unknown or incompatible port.",x.id);continue}const A=`${x.id}\0${p.targetPort}`;a.has(A)&&i("multiple-inputs",`Input ${p.targetPort} has more than one connection.`,x.id),a.set(A,m.id),o.get(m.id).push(x.id)}const u=new Set,h=new Set,d=p=>{if(h.has(p)){i("cycle","Height graph contains a cycle.",p);return}if(!u.has(p)){h.add(p);for(const m of o.get(p)||[])d(m);h.delete(p),u.add(p)}};[...r.keys()].sort().forEach(d);const f=new Set,g=p=>{if(f.has(p)||!r.has(p))return;f.add(p);const m=r.get(p);for(const x of ii[m.type]?.inputs||[]){const _=a.get(`${p}\0${x.id}`);_?g(_):i("missing-input",`Connect the ${x.label} input.`,p)}t.push(p)};g(s.outputId),n.push(...t);let v=0;for(const p of f){const m=r.get(p),x={...ii[m.type]?.defaults,...m.params};m.type==="noise3d"&&(v+=x.octaves),m.type==="currentTerrain"&&(v+=x.octaves*2+7+(x.craters>.001?54:0))}return v>wi.sourceCost&&i("budget",`Height graph cost ${v} exceeds the ${wi.sourceCost} shader work-unit budget.`),{valid:e.length===0,diagnostics:e,order:t,activeNodes:n}}function RE(s,e){const t=ng(s),n={...e,id:e.id||`${e.source}-${e.target}-${e.targetPort}`};t.edges=t.edges.filter(a=>a.target!==n.target||a.targetPort!==n.targetPort),t.edges.push(n);const r=ig(t).diagnostics.filter(a=>a.code!=="missing-input"&&a.code!=="parameter"&&a.code!=="remap-range");if(r.length){const a=new Error(r[0].message);throw a.diagnostics=r,a}return t}const Be=Math.fround,Un=s=>Be(s-Math.floor(s)),vn=(s,e=[0,0,0])=>({v:s,g:e}),qo=s=>typeof s=="number"?vn(s):s,at=(s,e)=>(s=qo(s),e=qo(e),vn(s.v+e.v,s.g.map((t,n)=>t+e.g[n]))),Rt=(s,e)=>(s=qo(s),e=qo(e),vn(s.v*e.v,s.g.map((t,n)=>t*e.v+e.g[n]*s.v))),Lt=(s,e)=>at(s,Rt(e,-1)),He=(s,e)=>Rt(s,e),sg=(s,e,t)=>at(He(s,1-t),He(e,t)),rr=(s,e=0,t=1)=>s.v<=e?vn(e):s.v>=t?vn(t):s,mT=s=>s.v<0?He(s,-1):s,gT=s=>{const e=Math.sqrt(Math.max(s.v,0));return vn(e,s.g.map(t=>t*.5/Math.max(e,1e-9)))},vT=s=>s.v>0?s:vn(0),Ks=(s,e,t)=>{const n=rr(He(Lt(t,s),1/(e-s)));return Rt(Rt(n,n),Lt(3,He(n,2)))},Zi=(s,e)=>s.map((t,n)=>at(t,Array.isArray(e)?e[n]:e)),ji=(s,e)=>s.map(t=>He(t,e)),rg=(s,e)=>[He(at(He(s[1],-.8),He(s[2],-.6)),e),He(at(at(He(s[0],.8),He(s[1],.36)),He(s[2],-.48)),e),He(at(at(He(s[0],.6),He(s[1],-.48)),He(s[2],.64)),e)];function _T(s,e,t){let n=Un(Be(Be(s)*Be(.1031))),i=Un(Be(Be(e)*Be(.103))),r=Un(Be(Be(t)*Be(.0973)));const a=Be(33.33),o=Be(Be(Be(n*Be(i+a))+i*Be(n+a))+r*Be(r+a));return n=Be(n+o),i=Be(i+o),r=Be(r+o),[Un(Be(Be(n+i)*r))*2-1,Un(Be(Be(n+n)*i))*2-1,Un(Be(Be(i+n)*n))*2-1]}function xT(s,e,t){const n=Be(.1031),i=Be(31.32);let r=Un(Be(Be(s)*n)),a=Un(Be(Be(e)*n)),o=Un(Be(Be(t)*n));const l=Be(Be(Be(r*Be(o+i))+a*Be(a+i))+o*Be(r+i));return r=Be(r+l),a=Be(a+l),o=Be(o+l),Un(Be(Be(r+a)*o))}function kr(s){const e=s.map(a=>Math.floor(a.v)),t=s.map((a,o)=>Lt(a,e[o])),n=t.map(a=>Rt(Rt(Rt(a,a),a),at(Rt(a,Lt(He(a,6),15)),10))),i=[];for(let a=0;a<=1;a++)for(let o=0;o<=1;o++)for(let l=0;l<=1;l++){const c=_T(e[0]+l,e[1]+o,e[2]+a);i.push(at(at(He(Lt(t[0],l),c[0]),He(Lt(t[1],o),c[1])),He(Lt(t[2],a),c[2])))}const r=(a,o,l)=>at(a,Rt(Lt(o,a),l));return r(r(r(i[0],i[1],n[0]),r(i[2],i[3],n[0]),n[1]),r(r(i[4],i[5],n[0]),r(i[6],i[7],n[0]),n[1]),n[2])}function ag(s,e){let t=s,n=vn(0),i=.5,r=0,a=0;for(let o=0;o<e.octaves;o++)n=at(n,He(kr(t),i)),r+=i,o===1&&(a=n.v/r),i*=e.persistence,t=rg(t,e.lacunarity);return{field:He(n,1/Math.max(r,1e-5)),low:a}}function yT(s,e){let t=s,n=vn(0),i=.5,r=0,a=vn(1);for(let o=0;o<e.octaves;o++){const l=kr(t),c=gT(at(Rt(l,l),.0036)),u=Lt(1,at(c,-.06)),h=Rt(o<3?Rt(u,u):at(.52,He(l,.9)),a);n=at(n,He(h,i)),r+=i;const d=rr(He(h,2));a=Rt(d,Lt(2,d)),i*=e.persistence,t=rg(t,e.lacunarity)}return He(n,1/Math.max(r,1e-5))}function $f(s){const e=s.map(c=>Math.floor(c.v)),t=s.map((c,u)=>Lt(c,e[u]));let n=8,i;for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){const d=[e[0]+c,e[1]+u,e[2]+h],f=[0,Be(17.1),Be(41.7)].map(p=>xT(d[0]+p,d[1]+p,d[2]+p)),g=[c,u,h].map((p,m)=>Lt(p+f[m],t[m])),v=Math.hypot(...g.map(p=>p.v));v<n&&(n=v,i=g)}const r=[0,1,2].map(c=>i.reduce((u,h)=>u+h.v*h.g[c],0)/Math.max(n,1e-5)),a=vn(n,r),o=Lt(1,Ks(0,.55,a)),l=Rt(Ks(.42,.55,a),Lt(1,Ks(.55,.75,a)));return Lt(He(l,.35),He(Rt(o,o),.9))}function og(s){return s.map((e,t)=>vn(e,[0,1,2].map(n=>n===t?1:0)))}function ST(s,e,t){const n=og(s),i=Zi(ji(n,e.noiseScale),t),r=(v,p)=>at(kr(Zi(ji(i,.9),v)),He(kr(Zi(ji(i,1.9),p)),.5)),a=[r([11.3,0,0],[21.7,3.1,0]),r([0,47.9,0],[0,57.3,7.7]),r([0,0,83.1],[5.9,0,91.3])],o=i.map((v,p)=>at(v,He(a[p],e.warp))),l=ag(o,e),c=at(.465,l.field),u=at(at(.28,He(Ks(.44,.54,c),.18)),He(Lt(c,.5),.35)),h=sg(c,u,e.continents),d=Ks(.4,.5,h);let f=h,g=0;if(d.v>0&&e.ridge>0){const v=Lt(1,He(mT(kr(Zi(ji(o,.55),[5.3,1.7,9.1]))),4.5)),p=at(.12,He(Ks(.15,.9,v),.88)),m=i.map((_,y)=>at(_,He(Lt(o[y],_),.35))),x=He(vT(Lt(yT(Zi(ji(m,e.mountainScale),7.7),e),.7)),4.4);f=at(f,He(Rt(Rt(Rt(x,x),d),p),e.ridge*.8)),g=rr(Rt(Rt(x,d),p)).v}if(e.craters>.001){const v=Zi(ji(n,e.craterScale),t);f=at(f,He(at($f(v),He($f(Zi(ji(v,2.3),17)),.45)),e.craters*.35))}return{field:rr(f),cLow:.465+l.low,mtn:g}}const Mo=s=>JSON.stringify(s,(e,t)=>t&&typeof t=="object"&&!Array.isArray(t)?Object.fromEntries(Object.keys(t).sort().map(n=>[n,t[n]])):t),bT=Object.fromEntries(zh.filter(s=>s!=="octaves").map(s=>[s,`u${s[0].toUpperCase()}${s.slice(1)}`])),wT=[...new Set([...Yt.matchAll(/(?:float|vec[234]|mat[234]|HeightLow)\s+(\w+)\s*\(/g)].map(s=>s[1]))],MT=[...wT,"OCT_ROT","CONT_GAIN","RIDGE_BIAS","RIDGE_GAIN","RIDGE_WARP","RIDGE_AVG","RIDGED_OCT","RIDGE_ROUND","FBM_MEAN","FBM_SPREAD","CONT_LOW","HeightLow"],TT=s=>new RegExp(`\\b(${s.join("|")})\\b`,"g");function ET(s,e={}){const t=ig(s);if(!t.valid){const P=new Error(t.diagnostics.map(F=>F.message).join(" "));throw P.diagnostics=t.diagnostics,P}const n=ng(s),i={...dn,...e};if(!Number.isFinite(i.seed)||!Number.isInteger(i.seed))throw new Error("Height graph requires a finite integer project seed.");const r=new Map(n.nodes.map(P=>[P.id,P])),a=t.order,o=new Set(a),l=new Map(n.edges.filter(P=>o.has(P.target)).map(P=>[`${P.target}\0${P.targetPort}`,P.source])),c=a.map(P=>r.get(P)).sort((P,F)=>P.id.localeCompare(F.id)),u=n.edges.filter(P=>o.has(P.target)).map(({source:P,sourcePort:F,target:B,targetPort:D})=>({source:P,sourcePort:F,target:B,targetPort:D})).sort((P,F)=>Mo(P).localeCompare(Mo(F))),h=new Map(c.map(P=>[P.id,Object.fromEntries(Object.entries(ii[P.type].defaults).map(([F,B])=>[F,P.params?.[F]??B]))])),d=r.get(l.get(`${n.outputId}\0height`)),f=d.type==="currentTerrain"?{...i,...h.get(d.id),seed:i.seed}:void 0,g=Mo({seed:i.seed,nodes:c.map(P=>({id:P.id,type:P.type,params:h.get(P.id)})),edges:u,outputId:n.outputId}),v=Mo({identity:!!f,nodes:c.map(P=>({id:P.id,type:P.type,...["noise3d","currentTerrain"].includes(P.type)?{octaves:h.get(P.id).octaves}:{}})),edges:u,outputId:n.outputId}),p={},m=[],x=[],_=[],y=new Map,A=new Map(c.map((P,F)=>[P.id,`pp_g${F}`])),b=(P,F,B="float")=>(p[P]={value:F},m.push(`uniform ${B} ${P};`),P),E=P=>Oh(i.seed+(P.seedOffset||0)>>>0);for(const P of c){const F=h.get(P.id),B=A.get(P.id);if(P.type==="currentTerrain"){const D=E(F),U={...i,...F,seed:i.seed},k=new B0(U,{uSeedOffset:{value:new M(...D)}});y.set(P.id,z=>{const Z=ST(z,U,D);return Z.field.v=k.height01(...z),Z});const H=new Map(MT.map(z=>[z,`${B}_${z}`]));H.set("OCTAVES",String(F.octaves)),H.set("uSeedOffset",b(`${B}_seed`,new M(...D),"vec3"));for(const[z,Z]of Object.entries(bT))H.set(Z,b(`${B}_${z}`,F[z]));const q=Yt.replace(TT([...H.keys()]),z=>H.get(z));x.push(q)}else if(P.type==="noise3d"){const D=E(F),U=b(`${B}_frequency`,F.frequency),k=b(`${B}_lacunarity`,F.lacunarity),H=b(`${B}_persistence`,F.persistence),q=b(`${B}_seed`,new M(...D),"vec3");x.push(`vec4 ${B}_noise(vec3 dir, out float low) {
        vec3 q = dir * ${U} + ${q}; mat3 J = mat3(${U});
        float sum = 0.0, amp = 0.5, norm = 0.0; vec3 grad = vec3(0.0); low = 0.0;
        for (int i = 0; i < DYN(${F.octaves}); i++) {
          vec4 n = gnoised(q); sum += amp * n.x; grad += amp * (transpose(J) * n.yzw); norm += amp;
          if (i == 1) low = sum / norm;
          amp *= ${H}; q = OCT_ROT * q * ${k}; J = OCT_ROT * J * ${k};
        }
        low = 0.465 + low; return vec4(0.5 + 0.5 * sum / max(norm, 1e-5), 0.5 * grad / max(norm, 1e-5));
      }`),y.set(P.id,z=>{const Z=og(z).map((te,W)=>at(He(te,F.frequency),D[W])),J=ag(Z,F);return{field:at(.5,He(J.field,.5)),cLow:.465+J.low,mtn:0}})}else if(P.type==="constant")b(`${B}_value`,F.value);else if(P.type==="mix")b(`${B}_factor`,F.factor);else if(P.type==="remap"){for(const D of["inMin","inMax","outMin","outMax"])b(`${B}_${D}`,F[D]);b(`${B}_clamp`,F.clamp?1:0)}}for(const P of a){const F=r.get(P),B=A.get(P),D=U=>A.get(l.get(`${P}\0${U}`));if(_.push(`vec3 ${B}_g = vec3(0.0); float ${B}_h = 0.0, ${B}_cl = 0.0, ${B}_mt = 0.0;`),F.type==="currentTerrain")_.push(`${B}_h = ${B}_heightField(dir, ${B}_g, ${B}_cl, ${B}_mt);`);else if(F.type==="noise3d")_.push(`vec4 ${B}_n = ${B}_noise(dir, ${B}_cl); ${B}_h = ${B}_n.x; ${B}_g = ${B}_n.yzw;`);else if(F.type==="constant")_.push(`${B}_h = ${B}_value; ${B}_cl = ${B}_value;`);else if(F.type==="mix"){const U=D("a"),k=D("b");for(const H of["h","g","cl","mt"])_.push(`${B}_${H} = mix(${U}_${H}, ${k}_${H}, ${B}_factor);`)}else if(F.type==="remap"){const U=D("height");_.push(`float ${B}_t = (${U}_h - ${B}_inMin) / (${B}_inMax - ${B}_inMin);
        ${B}_g = ${U}_g * ((${B}_outMax - ${B}_outMin) / (${B}_inMax - ${B}_inMin));
        if (${B}_clamp > 0.5) { if (${B}_t <= 0.0 || ${B}_t >= 1.0) ${B}_g = vec3(0.0); ${B}_t = clamp(${B}_t, 0.0, 1.0); }
        ${B}_h = mix(${B}_outMin, ${B}_outMax, ${B}_t); ${B}_cl = ${U}_cl; ${B}_mt = ${U}_mt;`)}else if(F.type==="heightOutput"){const U=D("height");_.push(`grad = (${U}_h <= 0.0 || ${U}_h >= 1.0) ? vec3(0.0) : ${U}_g; cLow = ${U}_cl; mtn = ${U}_mt; return clamp(${U}_h, 0.0, 1.0);`)}}const L=Yt.replace(/\bheightField\b/g,"ppClassicHeightField").replace("return ppClassicHeightField(dir, g, cl, mt);","return heightField(dir, g, cl, mt);"),S=`${m.join(`
`)}
float heightField(vec3 dir, out vec3 grad, out float cLow, out float mtn);
${L}
${x.join(`
`)}
float heightField(vec3 dir, out vec3 grad, out float cLow, out float mtn) {
${_.join(`
`)}
}
float heightOnly(vec3 dir) { vec3 g; float cl, mt; return heightField(dir, g, cl, mt); }`;if(S.length>wi.shaderBytes)throw new Error(`Height graph exceeds the ${wi.shaderBytes} byte shader budget.`);function T(P){const F=Array.isArray(P)||ArrayBuffer.isView(P)?Array.from(P).slice(0,3):[P?.x,P?.y,P?.z],B=Math.hypot(...F);if(F.length!==3||!F.every(Number.isFinite)||!Number.isFinite(B)||B===0)throw new Error("Height graph direction must be a finite nonzero vector.");const D=F.map(H=>H/B),U=new Map;for(const H of a){const q=r.get(H),z=h.get(H),Z=te=>U.get(l.get(`${H}\0${te}`));let J;if(y.has(H))J=y.get(H)(D);else if(q.type==="constant")J={field:vn(z.value),cLow:z.value,mtn:0};else if(q.type==="mix"){const te=Z("a"),W=Z("b");J={field:sg(te.field,W.field,z.factor),cLow:te.cLow*(1-z.factor)+W.cLow*z.factor,mtn:te.mtn*(1-z.factor)+W.mtn*z.factor}}else if(q.type==="remap"){const te=Z("height"),W=He(at(te.field,-z.inMin),1/(z.inMax-z.inMin));J={...te,field:at(z.outMin,He(z.clamp?rr(W):W,z.outMax-z.outMin))}}else if(q.type==="heightOutput"){const te=Z("height");J={...te,field:rr(te.field)}}U.set(H,J)}const k=U.get(n.outputId);return{height:k.field.v,gradient:[...k.field.g],cLow:k.cLow,mtn:k.mtn}}return{graph:n,signature:g,structureSignature:v,uniforms:p,glsl:S,evaluate:T,...f?{identityParams:f}:{}}}class AT{constructor(e){this.renderer=e,this.parallel=e.extensions.has("KHR_parallel_shader_compile"),this.requested=0,this._records=new WeakMap,this._scene=new ga,this._camera=new Bt,this._geometry=new Ss(2,2),this._mesh=new dt(this._geometry),this._mesh.frustumCulled=!1,this._scene.add(this._mesh),this._rt=null,this._linkedThisCall=!1,this.budgetMs=6}_kind(e){if(e)return"rt";const t=this.renderer;return`screen:${t.outputColorSpace}:${t.toneMapping}`}_target(e){return e?(this._rt??=new gn(1,1,{depthBuffer:!1}),this._rt):null}_record(e,t){let n=this._records.get(e);return n||(n=new Map,this._records.set(e,n)),{rec:n,r:n.get(t)}}_programs(e){return this.renderer.properties.get(e).programs}_request(e,t){const n=this.renderer,i=n.getRenderTarget(),r=n.getActiveCubeFace(),a=n.getActiveMipmapLevel();this._mesh.material=e,n.setRenderTarget(this._target(t)),n.compile(this._scene,this._camera),n.setRenderTarget(i,r,a),this._mesh.material=null,this.requested++}_ready(e){const t=this._programs(e);if(!t||t.size===0)return!1;for(const i of t.values())if(!i.isReady())return!1;const n=this.renderer.getContext();for(const i of t.values())if(!i.__ppVerified){if(!n.getProgramParameter(i.program,n.LINK_STATUS))throw new Error(n.getProgramInfoLog(i.program)||"Terrain shader failed to link.");i.__ppVerified=!0}if(!this.parallel){for(const i of t.values())if(!i.__ppLinked){if(this._linkedThisCall)return!1;i.getUniforms(),i.__ppLinked=!0,this._linkedThisCall=!0}}return!0}ensure(e){this._linkedThisCall=!1;const t=performance.now();let n=0;for(const i of e){const r=this._kind(i.offscreen),{rec:a,r:o}=this._record(i.material,r);let l=o;if(!l||l.version!==i.material.version){if(performance.now()-t>this.budgetMs)continue;this._request(i.material,i.offscreen),l={version:i.material.version,done:!1,primed:!1},a.set(r,l)}l.done||(l.done=this._ready(i.material),l.done&&performance.mark?.(`pp:program:${i.material.name||i.material.type}`)),l.done&&n++}return{ready:n===e.length,done:n,total:e.length}}prime(e){const t=this.renderer,n=t.getRenderTarget(),i=t.getActiveCubeFace(),r=t.getActiveMipmapLevel(),a=t.autoClear,o=t.getScissorTest(),l=new tt;t.getScissor(l),t.autoClear=!1;let c=0;for(const u of e){const{r:h}=this._record(u.material,this._kind(u.offscreen));!h?.done||h.primed||(u.offscreen?this._draw(u.material,this._target(!0)):(t.setScissor(0,0,1,1),t.setScissorTest(!0),this._draw(u.material,null),t.setScissorTest(o),t.setScissor(l)),h.primed=!0,c++)}return t.autoClear=a,t.setRenderTarget(n,i,r),c}_draw(e,t){const n=this.renderer;this._mesh.material=e,n.setRenderTarget(t),n.render(this._scene,this._camera),this._mesh.material=null}dispose(){this._geometry.dispose(),this._rt?.dispose()}}const lg=5,cg=`
uniform float uStarTemp;       // effective temperature (K)
uniform vec3  uStarTint;       // artistic tint on the blackbody colour (sRGB)
uniform float uStarBright;     // emission scale
uniform float uStarScale;      // granulation frequency
uniform float uStarWarp;       // supergranulation / network strength
uniform float uStarGranules;   // granulation contrast
uniform float uStarFlow;       // convection speed
uniform float uStarSpots;      // sunspot coverage 0..1
uniform float uStarSpotScale;  // active-region size
uniform float uStarLimb;       // limb darkening strength (1 = solar)
uniform float uStarFaculae;    // facular brightening

// Planckian locus (Krystek 1985, 1000..15000 K) -> linear sRGB at luminance 1
vec3 blackbody(float t) {
  t = clamp(t, 1000.0, 15000.0);
  float u = (0.860117757 + 1.54118254e-4 * t + 1.28641212e-7 * t * t)
          / (1.0 + 8.42420235e-4 * t + 7.08145163e-7 * t * t);
  float v = (0.317398726 + 4.22806245e-5 * t + 4.20481691e-8 * t * t)
          / (1.0 - 2.89741816e-5 * t + 1.61456053e-7 * t * t);
  float x = 3.0 * u / (2.0 * u - 8.0 * v + 4.0);
  float y = 2.0 * v / (2.0 * u - 8.0 * v + 4.0);
  vec3 XYZ = vec3(x / y, 1.0, (1.0 - x - y) / y);
  vec3 rgb = vec3( 3.2404542 * XYZ.x - 1.5371385 * XYZ.y - 0.4985314 * XYZ.z,
                  -0.9692660 * XYZ.x + 1.8760108 * XYZ.y + 0.0415560 * XYZ.z,
                   0.0556434 * XYZ.x - 0.2040259 * XYZ.y + 1.0572252 * XYZ.z);
  return max(rgb, vec3(0.0));
}

// photosphere colour at a fraction of the effective temperature, with the
// Stefan-Boltzmann T^4 intensity ratio (spots are dark because they are cool).
// True blackbody chroma is very pale on a D65 display; it is boosted a little
// toward how stars are perceived (G stars yellow-white, M stars orange).
vec3 starColorAt(float frac) {
  vec3 tint = pow(max(uStarTint, vec3(0.0)), vec3(2.2));
  vec3 bb = blackbody(uStarTemp * frac);
  float l = dot(bb, vec3(0.2126, 0.7152, 0.0722));
  bb = max(l + (bb - l) * 1.7, vec3(0.0));
  return bb * tint * pow(frac, 4.0);
}
`,Jf=`// starSurface(dir, viewDir, t) -> emitted radiance (linear HDR RGB).
//   dir      unit sphere direction of this fragment
//   viewDir  surface -> camera direction
//   t        seconds
// Toolbox: hash13/hash33, gnoise/gnoised, fbm, blackbody(K), starColorAt(f),
// every uStar* uniform (bound live to the Star panels) and uSeedOffset.
// Edit anything below and hit Apply.

vec3 starRotY(vec3 v, float a) {
  float c = cos(a), s = sin(a);
  return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}

// animated cellular noise: x = F1, y = F2, z = random value of the nearest
// cell (convection cells)
vec3 starCells(vec3 p, float t) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float f1 = 8.0, f2 = 8.0, id = 0.0;
  for (int x = -1; x <= 1; x++)
  for (int y = -1; y <= 1; y++)
  for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 h = hash33(i + g);
    vec3 o = 0.5 + 0.38 * sin(t + 6.2831 * h);
    vec3 r = g + o - f;
    float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; id = h.x; } else if (d < f2) { f2 = d; }
  }
  return vec3(sqrt(vec2(f1, f2)), id * 0.5 + 0.5);
}

// granulation brightness in [~-1, 1]: bright rounded upwellings, narrow
// dark downflow lanes; the domain is warped so cells are irregular
float granules(vec3 p, float t, float fp) {
  p += vec3(gnoise(p * 0.45), gnoise(p * 0.45 + 7.1), gnoise(p * 0.45 + 3.3)) * 0.7;
  vec3 c = starCells(p, t);
  float lane = smoothstep(0.0, 0.24, c.y - c.x);
  float dome = 1.0 - c.x * c.x * 0.7;
  // each granule has its own brightness (young / fading / exploding)
  float g = lane * dome * (1.5 + c.z * 1.0) - 1.1 + gnoise(p * 3.1 + t * 0.2) * 0.4;
  // cells smaller than ~2 px fade to their mean
  return g * (1.0 - smoothstep(0.25, 0.6, fp));
}

float spotFbm(vec3 p, out vec3 grad) {
  float s = 0.0, a = 0.5;
  grad = vec3(0.0);
  mat3 J = mat3(1.0);
  for (int i = 0; i < 4; i++) {
    vec4 n = gnoised(p);
    s += a * n.x;
    grad += a * (transpose(J) * n.yzw);
    a *= 0.5;
    p = OCT_ROT * p * 2.1;
    J = OCT_ROT * J * 2.1;
  }
  return s;
}

vec3 starSurface(vec3 dir, vec3 viewDir, float t) {
  // differential rotation: the equator laps the poles
  float lat = dir.y;
  vec3 d = starRotY(dir, t * 0.004 * uStarFlow * (1.0 - 0.3 * lat * lat));
  float boil = t * 0.35 * uStarFlow;
  float fpx = length(fwidth(dir));

  // granulation (two scales) over a slowly breathing supergranular network
  float gf = uStarScale * 22.0;
  vec3 gp = d * gf + uSeedOffset;
  float g = granules(gp, boil, fpx * gf) * 0.7
          + granules(gp * 2.3 + 17.0, boil * 1.4, fpx * gf * 2.3) * 0.3;
  vec3 sc = starCells(d * uStarScale * 3.2 + uSeedOffset * 0.3, boil * 0.05);
  float network = 1.0 - smoothstep(0.0, 0.12, sc.y - sc.x);
  float meso = gnoise(d * uStarScale * 7.0 + uSeedOffset * 0.7 + boil * 0.02);

  float I = 1.0 + g * 0.3 * uStarGranules + meso * 0.16 * uStarWarp;

  // active regions: sunspot belts at mid latitudes, drifting with the spin
  vec3 sg;
  float sf = spotFbm(d * uStarSpotScale * 2.2 + uSeedOffset * 1.7, sg);
  float belt = exp(-pow((abs(lat) - 0.33) / 0.16, 2.0));
  float act = sf + belt * 0.35 - 0.2;
  float cut = 0.42 - uStarSpots * 0.3;
  float on = step(0.01, uStarSpots);
  float pen = smoothstep(cut, cut + 0.025, act) * on;
  float umb = smoothstep(cut + 0.07, cut + 0.1, act) * on;
  float plage = smoothstep(cut - 0.16, cut - 0.02, act) * (1.0 - pen) * on;

  // penumbral filaments run radially out of the spot: noise squashed along
  // the spot field's gradient
  vec3 gh = sg - dir * dot(sg, dir);
  gh /= max(length(gh), 1e-4);
  vec3 fq = d * uStarSpotScale * 90.0;
  fq -= gh * dot(fq, gh) * 0.93;
  float fil = gnoise(fq + uSeedOffset) * 0.5 + gnoise(fq * 2.3) * 0.25;

  // faculae: network + plage light up toward the limb
  float mu = clamp(dot(viewDir, dir), 0.0, 1.0);
  float limbFac = pow(1.0 - mu, 1.5);
  I *= 1.0 + (network * 0.5 * uStarWarp + plage) * limbFac * 0.9 * uStarFaculae;

  vec3 photo = starColorAt(1.0) * I;
  vec3 penC = starColorAt(0.9) * (1.0 + fil * 0.45);
  vec3 umbC = starColorAt(0.68) * (1.0 + g * 0.1);
  vec3 col = mix(photo, penC, pen);
  col = mix(col, umbC, umb);

  // limb darkening, stronger at short wavelengths: the limb reddens
  float x = 1.0 - mu;
  vec3 a = vec3(0.36, 0.47, 0.62) * uStarLimb;
  vec3 b = vec3(0.24, 0.24, 0.20) * uStarLimb;
  col *= max(1.0 - a * x - b * x * x, vec3(0.0));

  return col * uStarBright;
}`,CT=`
${qn}
${Yt}

uniform float uStarPulseAmt;
uniform float uStarPulseSpeed;

varying vec3 vDir;
varying vec3 vWorldPos;

void main() {
  vec3 dir = normalize(position);
  // optional slow breathing (pulsating variables); 0 = a quiet star
  float pulse = sin(uTime * uStarPulseSpeed) * 0.5 + 0.5;
  float wob = gnoise(dir * 3.0 + uSeedOffset + uTime * 0.12 * uStarPulseSpeed);
  vec4 wp = modelMatrix * vec4(position * (1.0 + (pulse + wob) * uStarPulseAmt), 1.0);
  vDir = dir;
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;function ug(s){return`
precision highp float;

${qn}
${Yt}
${cg}

varying vec3 vDir;
varying vec3 vWorldPos;

${s}

void main() {
  vec3 dir = normalize(vDir);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 col = starSurface(dir, viewDir, uTime);
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`}function PE(s){return`
precision highp float;

${qn}
${Yt}
${cg}

uniform float uExposure;

varying vec2 vUv;

${s}

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  float phi = vUv.x * 6.28318530718;
  float theta = (1.0 - vUv.y) * 3.14159265359;
  vec3 dir = vec3(-cos(phi) * sin(theta), cos(theta), sin(phi) * sin(theta));
  vec3 col = aces(max(starSurface(dir, dir, uTime), vec3(0.0)) * uExposure * 0.85);
  gl_FragColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}
`}function Zf(s,e){return new nn({uniforms:{...s},defines:{OCTAVES:lg},vertexShader:CT,fragmentShader:ug(e),side:yn})}function RT(s,e){const t=ug(e),i=`#version 300 es
#define varying in
out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
#define texture2D texture
#define OCTAVES ${lg}
precision highp float;
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
`+t,r=i.slice(0,i.indexOf(e)).split(`
`).length-1,a=s.createShader(s.FRAGMENT_SHADER);s.shaderSource(a,i),s.compileShader(a);const l=s.getShaderParameter(a,s.COMPILE_STATUS)?null:s.getShaderInfoLog(a)||"Unknown shader compile error";return s.deleteShader(a),l?l.replace(/\u0000/g,"").replace(/ERROR:\s*0:(\d+)/g,(c,u)=>{const h=parseInt(u,10)-r;return h>=1?`Line ${h}`:c}).trim():null}const LE=`
uniform float uStarCoronaOn;
uniform vec3  uStarCoronaCol;  // sRGB
uniform float uStarCoronaSize; // extent, x radius
uniform float uStarCoronaStr;
uniform float uStarFlares;     // streamer contrast
uniform float uStarProm;       // prominence amount
uniform vec3  uStarChromo;     // chromosphere / prominence colour (sRGB)
uniform float uStarBright;     // surface emission scale (the halo follows it)

vec3 starHalo(vec3 pc, float b) {
  vec3 col = vec3(0.0);
  float h = max(b - 1.0, 0.0);
  vec3 d = pc / max(length(pc), 1e-6);
  float t = uTime;
  vec3 chromo = pow(max(uStarChromo, vec3(0.0)), vec3(2.2));

  // chromosphere: a thin rim, a few thousandths of R
  col += chromo * exp(-h / 0.004) * 1.2 * step(1.0, b);

  // prominences: ridged loops seeded on active longitudes
  if (uStarProm > 0.001 && h < 0.2) {
    float act = smoothstep(0.05, 0.35, gnoise(d * 2.3 + uSeedOffset * 0.21));
    vec3 q = d * 16.0 + uSeedOffset * 0.5 + vec3(0.0, t * 0.01, 0.0);
    float ridge = 1.0 - abs(gnoise(q + vec3(h * 22.0, 0.0, h * 9.0)) * 2.0);
    ridge = pow(sat(ridge), 7.0);
    float lace = 0.6 + 0.8 * gnoise(d * 55.0 + vec3(h * 60.0, t * 0.05, 0.0));
    float fall = exp(-h / (0.025 + 0.03 * uStarProm)) * smoothstep(0.0, 0.004, h);
    col += chromo * ridge * lace * act * fall * uStarProm * 2.2;
  }

  if (uStarCoronaOn > 0.5) {
    float size = 0.15 + uStarCoronaSize;
    // streamers: angular structure only (radial streaks), slowly evolving;
    // helmet streamers widen at the base and taper outward
    vec3 sd = d;
    float ang = gnoise(sd * 2.2 + uSeedOffset * 0.13 + vec3(0.0, t * 0.004, 0.0)) * 0.7
              + gnoise(sd * 6.5 + uSeedOffset * 0.31) * 0.35
              + gnoise(sd * 19.0 - uSeedOffset * 0.17 + vec3(log(b) * 0.8, 0.0, 0.0)) * 0.18;
    float streak = max(0.0, 0.45 + ang * 2.2 * uStarFlares);
    // polar plumes are fainter than the equatorial streamer belt
    float eq = mix(0.55, 1.0, 1.0 - abs(d.y));
    float inner = exp(-h / (0.035 + 0.05 * size));
    float outer = pow(1.0 / max(b, 1.0), 2.0 + 2.2 / size);
    float k = (inner * 0.5 + outer * 0.35) * mix(1.0, streak, 0.85) * eq;
    col += pow(max(uStarCoronaCol, vec3(0.0)), vec3(2.2)) * k * uStarCoronaStr * step(1.0, b);
  }
  return col * uStarBright;
}
`,kh=5,Uu=12,hg=512,dg=Uu+hg,fg={GAS_STORM_COUNT:Uu,GAS_ROW0:Uu+hg/2,GAS_JETS_W:dg},Sa=`
uniform vec3  uGasZone;        // bright zones (sRGB albedo)
uniform vec3  uGasBelt;        // dark belts
uniform vec3  uGasAccent;      // chromophore tint (reddish belts)
uniform vec3  uGasStorm;       // great storm colour
uniform vec3  uGasPolar;       // polar haze colour
uniform float uGasBandCount;   // belt + zone count, pole to pole
uniform float uGasContrast;    // belt / zone contrast
uniform float uGasBandWarp;    // waviness of the band edges
uniform float uGasTurb;        // eddy strength
uniform float uGasScale;       // eddy frequency
uniform float uGasFlow;        // jet / churn speed
uniform float uGasPolarHaze;   // polar region extent + haze
uniform float uGasStorms;      // small oval count 0..1
uniform float uGasStormScale;  // small oval size
uniform float uGasGreatSpot;   // great storm size (0 = none)
uniform float uGasLimb;        // Minnaert limb darkening
uniform float uGasRingOn;
uniform float uGasRingInner;   // ring radii, x planet radius
uniform float uGasRingOuter;
uniform float uGasRingOpacity; // optical depth scale
uniform vec3  uGasRingColor;   // particle albedo (sRGB)
uniform vec3  uGasAxis;        // world-space spin axis (tilt)
`,Gh=`
float ringGap(float u, float c, float w) {
  return 1.0 - smoothstep(0.0, w, abs(u - c)) ;
}

float ringDepth(float rr, float fw) {
  float span = max(uGasRingOuter - uGasRingInner, 1e-3);
  float u = (rr - uGasRingInner) / span;
  if (u <= 0.0 || u >= 1.0) return 0.0;
  float s = uSeedOffset.y * 0.037;
  float j1 = gnoise(vec3(s, 1.3, 0.0)) * 0.08;
  float j2 = gnoise(vec3(s, 4.7, 0.0)) * 0.05;
  float cEdge = 0.24 + j1;          // C ring -> B ring
  float cassini = 0.64 + j2;        // Cassini division
  // broad structure: faint C ring, dense B ring (brightest outward), A ring
  float tau = mix(0.08, 0.28, smoothstep(0.0, cEdge, u));
  tau = mix(tau, mix(0.9, 1.9, smoothstep(cEdge, cassini, u)), smoothstep(cEdge - 0.01, cEdge + 0.015, u));
  tau = mix(tau, 0.65, smoothstep(cassini + 0.02, cassini + 0.035, u));
  tau *= 1.0 - 0.94 * ringGap(u, cassini + 0.012, 0.024);
  tau *= 1.0 - 0.9 * ringGap(u, 0.915 + j1 * 0.2, 0.006);
  tau *= smoothstep(0.0, 0.02, u) * (1.0 - smoothstep(0.975, 1.0, u));
  // ringlets: 1D gradient noise at rising frequency, footprint-filtered
  float rl = 0.0;
  float f = 38.0, a = 0.55;
  for (int i = 0; i < DYN(5); i++) {
    float fade = 1.0 - smoothstep(0.2, 0.5, f * fw);
    rl += a * gnoise(vec3(u * f, s + float(i) * 3.1, 0.5)) * fade;
    f *= 2.6;
    a *= 0.72;
  }
  tau *= clamp(1.0 + rl * 2.2, 0.08, 3.0);
  return tau * uGasRingOpacity;
}

// fraction of sunlight reaching world point p through the ring plane
float ringShadow(vec3 p) {
  if (uGasRingOn < 0.5) return 1.0;
  float d = dot(uSunDir, uGasAxis);
  if (abs(d) < 1e-4) return 1.0;
  float t = -dot(p, uGasAxis) / d;
  if (t <= 0.0) return 1.0;
  vec3 h = p + uSunDir * t;
  float tau = ringDepth(length(h) / uRadius, 0.004);
  return exp(-tau / abs(d));
}
`,Hh=`
vec3 gasRotY(vec3 v, float a) {
  float c = cos(a), s = sin(a);
  return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}

float gfbm(vec3 p, int oct) {
  float s = 0.0, a = 0.5, n = 0.0;
  for (int i = 0; i < DYN(6); i++) {
    if (i >= oct) break;
    s += a * gnoise(p);
    n += a;
    a *= 0.52;
    p = OCT_ROT * p * 2.03;
  }
  return s / n;
}

float gasLat(vec3 d) { return asin(clamp(d.y, -1.0, 1.0)) / 1.5707963; }

// latitude profile: x = zone-ness (-1 belt .. 1 zone), y = zonal jet (signed),
// z = chromophore accent, w = fine sub-banding
vec4 gasBands(float y) {
  float x = y * uGasBandCount * 0.5;
  float s = uSeedOffset.x * 0.173;
  float ph = x * 3.14159 + gnoise(vec3(x * 0.42, s, 1.7)) * 2.4
                         + gnoise(vec3(x * 1.07, s, 5.3)) * 0.9;
  float jet = cos(ph) + 1.4 * exp(-y * y * 90.0);     // equatorial super-rotation
  float fine = gnoise(vec3(x * 3.1, s, 9.1)) * 0.5 + gnoise(vec3(x * 7.7, s, 3.9)) * 0.3
             + gnoise(vec3(x * 17.3, s, 7.4)) * 0.2;
  float acc = gnoise(vec3(x * 0.33, s + 4.0, 2.2)) + gnoise(vec3(x * 1.3, s + 8.0, 6.2)) * 0.4;
  return vec4(sin(ph), jet, acc, fine);
}

// ---- storms: elliptical vortices ------------------------------------------
vec3 gasStormHash(int i) {
  return hash33(vec3(float(i) * 7.13, 3.1, 1.7) + uSeedOffset * 0.01) * 0.5 + 0.5;
}

float gasStormLat(int i, vec3 h) {
  if (i == 0) return -0.2 - h.x * 0.12;
  float lat = (h.x * 2.0 - 1.0) * 0.72;
  return lat + sign(lat) * 0.06;
}

// vortex lattice: columns around a latitude circle (rows are twice as dense)
float gasVortexN() { return floor(10.0 + uGasBandCount * 1.6 * uGasScale / 3.0); }
float gasRowLat(float row, float N) { return (row + 0.5) / (N * 2.2) * 6.2831853; }

// zonal jet at storm i (latitude lat) and at vortex row "row" (latitude rowLat)
#ifdef GAS_JET_TABLE
uniform highp sampler2D uGasJets;
float gasStormJet(int i, float lat) { return texelFetch(uGasJets, ivec2(i, 0), 0).r; }
float gasRowJet(float row, float rowLat) {
  int x = clamp(int(row) + GAS_ROW0, GAS_STORM_COUNT, GAS_JETS_W - 1);
  return texelFetch(uGasJets, ivec2(x, 0), 0).r;
}
#else
float gasStormJet(int i, float lat) { return gasBands(lat).y; }
float gasRowJet(float row, float rowLat) { return gasBands(rowLat / 1.5707963).y; }
#endif

// Each vortex rotates the sampling direction inside its ellipse, so whatever
// flows past (bands, eddies) is wound into it. mask = storm body, ring = its
// bright collar, kind: 0 great spot, 1 white oval, 2 dark barge.
vec3 gasStorms(vec3 d, float T, out float mask, out float ring, out float kind) {
  mask = 0.0; ring = 0.0; kind = 1.0;
  for (int i = 0; i < DYN(12); i++) {
    float fi = float(i);
    vec3 h = gasStormHash(i);
    float size;
    if (i == 0) {
      if (uGasGreatSpot < 0.01) continue;
      size = 0.07 + 0.12 * uGasGreatSpot;
    } else {
      if (fi > uGasStorms * 11.0) break;
      size = (0.018 + 0.032 * h.z) * uGasStormScale;
    }
    float lat = gasStormLat(i, h);
    // drift with the local jet
    float jet = gasStormJet(i, lat);
    float lon = h.y * 6.2831853 - T * jet * 0.5;
    float cl = cos(lat * 1.5707963);
    vec3 c = vec3(cl * cos(lon), sin(lat * 1.5707963), cl * sin(lon));
    if (dot(d, c) < 0.8) continue;
    vec3 e = normalize(vec3(-c.z, 0.0, c.x));          // east
    vec3 n = cross(c, e);                                // north
    float aspect = i == 0 ? 1.8 : 1.35 + h.z * 0.5;
    vec3 v = d - c;
    vec2 q = vec2(dot(v, e) / (size * aspect), dot(v, n) / size);
    float r2 = dot(q, q);
    if (r2 > 4.0) continue;
    // anticyclones: clockwise in the north, counter-clockwise in the south
    float spin = (i == 0 ? 2.6 : 2.0) * sign(lat) * exp(-r2 * 1.1);
    float cs = cos(spin), sn = sin(spin);
    vec2 qr = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y);
    d = normalize(c * (1.0 + dot(v, c)) + e * qr.x * size * aspect + n * qr.y * size);
    float body = 1.0 - smoothstep(0.45, 1.0, r2);
    float collar = smoothstep(0.55, 0.95, r2) * (1.0 - smoothstep(0.95, 1.6, r2));
    if (body > mask) {
      mask = body;
      kind = i == 0 ? 0.0 : (h.z > 0.72 ? 2.0 : 1.0);
    }
    ring = max(ring, collar * (i == 0 ? 1.0 : 0.5));
  }
  return d;
}

// ---- vortex street: a lattice of small eddies (lon x lat cells, wider than
// tall) that curl whatever flows through them. Each row of cells drifts with
// its own jet, each eddy fades in and out over its lifetime, and they die out
// toward the poles where the lon grid converges.
vec3 gasVortices(vec3 d, float T) {
  float lat = asin(clamp(d.y, -1.0, 1.0));
  float lon = atan(d.z, d.x);
  float N = gasVortexN();
  vec2 uv = vec2(lon / 6.2831853 * N, lat / 6.2831853 * N * 2.2);
  float fy = fract(uv.y);
  float iy = floor(uv.y);
  vec2 acc = vec2(0.0);
  for (int gy = -1; gy <= DYN(1); gy++) {
    float row = iy + float(gy);
    float rowLat = gasRowLat(row, N);
    float drift = T * gasRowJet(row, rowLat) * 0.5 / 6.2831853 * N;
    float ux = uv.x + drift;
    float ix = floor(ux);
    float fx = fract(ux);
    for (int gx = -1; gx <= DYN(1); gx++) {
      vec2 cell = vec2(mod(ix + float(gx), N), row);
      vec3 h = hash33(vec3(cell, 5.7) + uSeedOffset * 0.013) * 0.5 + 0.5;
      if (h.z > 0.35 + 0.5 * min(uGasTurb, 1.0)) continue;
      vec2 c = vec2(float(gx) + 0.2 + 0.6 * h.x - fx, float(gy) + 0.2 + 0.6 * h.y - fy);
      float life = sin(3.14159 * fract(T * 0.35 + h.x * 7.0));
      float rr = 0.25 + 0.17 * h.y;
      // hard window: an eddy never reaches past the 3x3 search, so rows
      // with different drifts stay seamless
      float fall = exp(-dot(c, c) / (rr * rr)) * (1.0 - smoothstep(0.55, 0.95, length(c)));
      // spin sense from the eddy's own hemisphere (not the pixel's), so the
      // equator never shows a seam
      float ang = (h.z < 0.2 ? -1.0 : 1.0) * (rowLat < 0.0 ? -1.0 : 1.0) * 3.0 * fall * life;
      float cs = cos(ang), sn = sin(ang);
      vec2 rel = -c;
      acc += vec2(cs * rel.x - sn * rel.y, sn * rel.x + cs * rel.y) - rel;
    }
  }
  float pole = 1.0 - smoothstep(0.55, 0.95, abs(lat) / 1.5707963);
  acc *= pole * min(uGasTurb * 1.3, 1.0);
  float lon2 = lon + acc.x / N * 6.2831853;
  float lat2 = clamp(lat + acc.y / (N * 2.2) * 6.2831853, -1.5707, 1.5707);
  return vec3(cos(lat2) * cos(lon2), sin(lat2), cos(lat2) * sin(lon2));
}

// eddies in the frame advected by the jets for flow phase ph; cycle reseeds
// the field each time the phase wraps (the flow keeps evolving)
vec2 gasEddies(vec3 d, float jet, float ph, float cycle) {
  vec3 q = gasRotY(d, jet * (ph - 0.5) * 0.5);
  vec3 p = q * uGasScale * vec3(1.0, 4.5, 1.0) + uSeedOffset * 0.29
         + vec3(cycle * 7.31, cycle * 1.73, cycle * 3.97);
  vec2 w = vec2(gfbm(p, 4), gfbm(p * 1.31 + vec3(5.2, 1.3, 8.4), 4));
  vec3 pw = p + vec3(w.x, w.y * 0.45, -w.x) * (0.6 + 3.2 * uGasTurb);
  float f = gfbm(pw * 1.7 + vec3(1.7, 9.2, 5.5), 4);
  return vec2(f, w.y);
}

vec3 gasAlbedo(vec3 dir, out float h) {
  float T = uTime * 0.012 * uGasFlow;
  // slow planetary spin
  vec3 d = gasRotY(dir, uTime * 0.003 * uGasFlow);

  float sMask, sRing, sKind;
  d = gasStorms(d, T, sMask, sRing, sKind);
  d = gasVortices(d, T);

  float y = gasLat(d);
  vec4 b0 = gasBands(y);

  // two-phase flow map: each phase shears along the jets, then resets
  float pa = fract(T);
  float pb = fract(T + 0.5);
  float wb = abs(pa * 2.0 - 1.0);
  vec2 ea = gasEddies(d, b0.y, pa, floor(T));
  vec2 eb = gasEddies(d, b0.y, pb, floor(T + 0.5) + 0.5);
  // blend without the flow-map contrast dip
  vec2 e = (ea * (1.0 - wb) + eb * wb) / sqrt((1.0 - wb) * (1.0 - wb) + wb * wb);
  h = e.x;

  // shear zones (belt/zone boundaries) carry the strongest turbulence
  float shear = 1.0 - abs(b0.x);
  float bw = 2.0 / max(uGasBandCount, 1.0);
  float large = gfbm(d * vec3(2.2, 5.0, 2.2) + uSeedOffset * 0.11, 3);
  float yb = y + bw * (large * 1.2 * uGasBandWarp
                     + e.y * 0.8 * uGasBandWarp
                     + e.x * 1.6 * uGasTurb * (0.3 + shear));
  vec4 b = gasBands(yb);

  vec3 zoneC = srgbToLinear(uGasZone);
  vec3 beltC = srgbToLinear(uGasBelt);
  float zone = smoothstep(-1.0, 1.0, b.x * (0.6 + uGasContrast * 3.0));
  zone = mix(0.5, zone, 0.35 + 0.65 * uGasContrast);
  vec3 col = mix(beltC, zoneC, zone);
  // every band gets its own brightness / warmth
  float tone = gnoise(vec3(yb * uGasBandCount * 0.9, uSeedOffset.z * 0.1, 3.3));
  col *= 1.0 + tone * 0.35 * (0.4 + uGasContrast);
  // chromophores collect in the belts
  float acc = sat(b.z * 1.4 + 0.15) * (1.0 - zone);
  col = mix(col, srgbToLinear(uGasAccent), acc * 0.85);
  // sub-bands and cloud texture: bright puffs in zones, dark rifts in belts
  col *= 1.0 + b.w * 0.45 * (0.3 + uGasContrast);
  col *= 1.0 + e.x * 0.35 * uGasTurb;
  // thin bright streaks where the eddies stretch along the jets
  float streak = smoothstep(0.1, 0.3, e.x) * shear;
  col = mix(col, zoneC * 1.05, streak * 0.35 * uGasTurb);

  // storms
  vec3 storm = sKind < 0.5 ? srgbToLinear(uGasStorm)
             : sKind < 1.5 ? zoneC * 1.08 : beltC * 0.72;
  float inner = mix(0.85, 1.12, sat(0.5 + e.x * 2.0));
  col = mix(col, storm * inner, sMask * (sKind < 0.5 ? 0.92 : 0.85));
  col = mix(col, zoneC * 1.04, sRing * 0.55 * (1.0 - sMask));

  // poles: banding dissolves into cyclones under a bluish-grey haze
  float ay = abs(y);
  float pol = smoothstep(0.72 - 0.3 * uGasPolarHaze, 0.97, ay + e.x * 0.06) * uGasPolarHaze;
  vec3 polC = srgbToLinear(uGasPolar) * (1.0 + e.x * 0.7);
  col = mix(col, polC, pol);

  return max(col, vec3(0.0));
}
`,PT=`
varying vec3 vDir;
varying vec3 vWorldPos;
void main() {
  vDir = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,LT=`
precision highp float;

${qn}
${Yt}
${hr}
${dr}
${Sa}
${Gh}

varying vec3 vDir;
varying vec3 vWorldPos;

${Hh}

void main() {
  vec3 dir = normalize(vDir);
  vec3 P = vWorldPos;
  vec3 N = normalize(P);
  vec3 V = normalize(cameraPosition - P);

  float h;
  vec3 albedo = gasAlbedo(dir, h);

  // cloud-top relief from the eddy field (screen-space bump): only reads near
  // the terminator, like the storm towers in low-sun probe images
  vec3 dpx = dFdx(P), dpy = dFdy(P);
  float dhx = dFdx(h), dhy = dFdy(h);
  vec3 r1 = cross(dpy, N), r2 = cross(N, dpx);
  float det = dot(dpx, r1);
  vec3 grad = (dhx * r1 + dhy * r2) / (abs(det) > 1e-12 ? det : 1e-12);
  float bump = uRadius * 0.0015;
  vec3 Nb = normalize(N - grad * bump * (1.0 - smoothstep(0.02, 0.2, length(dpx) / uRadius)));

  // Minnaert: k > 1 darkens the limb (hazy cloud tops)
  float k = 1.0 + 0.55 * uGasLimb;
  float mu0 = max(dot(Nb, uSunDir), 0.0);
  float mu = max(dot(N, V), 1e-3);
  float diff = toonShade(pow(mu0, k) * pow(mu, k - 1.0));
  vec3 sun = sunIrradiance(P) * ringShadow(P);
  vec3 col = albedo * (sun * diff + skyIrradiance(P, N)) / PI;
  gl_FragColor = vec4(col, 1.0);
}
`;function IT(s){return new nn({uniforms:{...s},defines:{OCTAVES:kh,GAS_JET_TABLE:1,...fg},vertexShader:PT,fragmentShader:LT,side:yn})}const DT=`
precision highp float;

${qn}
${Yt}
${hr}
${dr}
${Sa}
${Hh}

void main() {
  int x = int(gl_FragCoord.x);
  float jet;
  if (x < GAS_STORM_COUNT) {
    jet = gasStormJet(x, gasStormLat(x, gasStormHash(x)));
  } else {
    float row = float(x - GAS_ROW0);
    jet = gasRowJet(row, gasRowLat(row, gasVortexN()));
  }
  gl_FragColor = vec4(jet, 0.0, 0.0, 1.0);
}
`;class NT{constructor(e){this.target=new gn(dg,1,{type:Qt,format:ju,minFilter:ut,magFilter:ut,depthBuffer:!1,generateMipmaps:!1}),this.material=new nn({uniforms:{...e},defines:{OCTAVES:kh,...fg},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:DT,depthTest:!1,depthWrite:!1}),this.quad=new dt(new Ss(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new ga,this.scene.add(this.quad),this.camera=new ma(-1,1,1,-1,0,1),e.uGasJets.value=this.target.texture}update(e){const t=e.getRenderTarget();e.setRenderTarget(this.target),e.render(this.scene,this.camera),e.setRenderTarget(t)}dispose(){this.target.dispose(),this.material.dispose(),this.quad.geometry.dispose()}}const OT=`
uniform float uRadius;
uniform float uGasRingInner;
uniform float uGasRingOuter;
varying vec3 vWorldPos;
varying float vRR;
void main() {
  float u = length(position.xy) - 1.0;
  float rr = mix(uGasRingInner, uGasRingOuter, u);
  vec2 xy = normalize(position.xy) * rr * uRadius;
  vRR = rr;
  vec4 wp = modelMatrix * vec4(xy.x, 0.0, xy.y, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,UT=`
precision highp float;

${qn}
${Yt}
${hr}
${dr}
${Sa}
${Gh}

varying vec3 vWorldPos;
varying float vRR;

void main() {
  vec3 P = vWorldPos;
  vec3 V = normalize(cameraPosition - P);
  vec3 A = uGasAxis;
  float span = max(uGasRingOuter - uGasRingInner, 1e-3);
  float fw = fwidth(vRR) / span;
  float tau = ringDepth(vRR, fw);
  if (tau < 1e-4) discard;

  float mu = max(abs(dot(V, A)), 0.03);
  float mu0 = max(abs(dot(uSunDir, A)), 0.03);
  float alpha = 1.0 - exp(-tau / mu);

  // planet shadow (soft edge ~ the sun's disc)
  float along = dot(P, uSunDir);
  float bperp = length(P - uSunDir * along);
  float lit = along > 0.0 ? 1.0 : smoothstep(uRadius * 0.985, uRadius * 1.01, bperp);

  // slab single scattering: lit face reflects, the far face glows by
  // diffuse transmission (bright where the ring is thin)
  bool sameSide = dot(V, A) * dot(uSunDir, A) > 0.0;
  float slab;
  if (sameSide) {
    slab = mu0 / (mu0 + mu) * (1.0 - exp(-tau * (1.0 / mu0 + 1.0 / mu)));
  } else {
    float dm = mu - mu0;
    slab = abs(dm) < 1e-3
      ? tau / mu * exp(-tau / mu) * mu0 / mu
      : mu0 / dm * (exp(-tau / mu) - exp(-tau / mu0));
    slab = max(slab, 0.0);
  }
  // icy particles: strong backscatter (opposition) + a dusty forward lobe
  float cosS = dot(-uSunDir, V);
  float phase = 4.0 * PI * (0.75 * phaseHG(cosS, -0.4) + 0.25 * phaseHG(cosS, 0.65));
  // radial colour: darker grey C ring, warmer dense B ring
  float u = (vRR - uGasRingInner) / span;
  vec3 alb = srgbToLinear(uGasRingColor) * mix(0.55, 1.0, smoothstep(0.1, 0.35, u))
           * (1.0 + gnoise(vec3(u * 9.0, uSeedOffset.z * 0.03, 2.0)) * 0.25);
  vec3 E = vec3(SUN_E * uSunIntensity) * lit;
  vec3 col = alb * E * phase * slab * 0.18;
  // faint skylight / planetshine so the unlit face is never pitch black
  col += alb * alpha * SUN_E * uSunIntensity * uAmbient * 0.01;
  gl_FragColor = vec4(col, alpha);
}
`;function FT(s){return new nn({uniforms:{...s},defines:{OCTAVES:kh},vertexShader:OT,fragmentShader:UT,side:Cn,transparent:!0,depthWrite:!1,blending:Wu,blendEquation:Fn,blendSrc:Xu,blendDst:Qs,blendEquationAlpha:Fn,blendSrcAlpha:qu,blendDstAlpha:Qs})}function BT(){return new xa(1,2,256,8)}function IE(){return`
precision highp float;

${qn}
${Yt}
${hr}
${dr}
${Sa}

uniform bool uBakeLighting;

varying vec2 vUv;

${Hh}

void main() {
  float phi = vUv.x * 6.28318530718;
  float theta = (1.0 - vUv.y) * 3.14159265359;
  vec3 dir = vec3(-cos(phi) * sin(theta), cos(theta), sin(phi) * sin(theta));
  float h;
  vec3 col = gasAlbedo(dir, h);
  if (uBakeLighting) {
    float diff = toonShade(max(dot(dir, uSunDir), 0.0));
    col *= uAmbient + diff * uSunIntensity;
  }
  gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}
`}function DE(s){return`
precision highp float;

${qn}
${Yt}
${hr}
${dr}
${Sa}
${Gh}

varying vec2 vUv;

void main() {
  float u = vUv.x;
  float rr = mix(uGasRingInner, uGasRingOuter, u);
  float tau = ringDepth(rr, 1.0 / ${s.toFixed(1)});
  vec3 alb = uGasRingColor * mix(0.55, 1.0, smoothstep(0.1, 0.35, u))
           * (1.0 + gnoise(vec3(u * 9.0, uSeedOffset.z * 0.03, 2.0)) * 0.25);
  float alpha = 1.0 - exp(-tau / 0.5);
  gl_FragColor = vec4(clamp(alb, 0.0, 1.0), clamp(alpha, 0.0, 1.0));
}
`}const To=16384,zT=5,kT=48,GT=[{origin:[-1,-1,1],u:[2,0,0],v:[0,2,0]},{origin:[1,-1,-1],u:[-2,0,0],v:[0,2,0]},{origin:[1,-1,1],u:[0,0,-2],v:[0,2,0]},{origin:[-1,-1,-1],u:[0,0,2],v:[0,2,0]},{origin:[-1,1,1],u:[2,0,0],v:[0,0,-2]},{origin:[-1,-1,-1],u:[2,0,0],v:[0,0,2]}],HT=3,jf=.97,VT=1.15,Xo=1,Kf=1e20,Qf={iNode:4,iMorph:3},Eo=[];function WT(s){const e=s+1,t=[],n=[],i=[];for(let u=0;u<e;u++)for(let h=0;h<e;h++)t.push(h/s,u/s,0),n.push(0);const r=(u,h)=>h*e+u,a=8;for(let u=0;u<s;u+=a)for(let h=0;h<s;h++)for(let d=u;d<Math.min(u+a,s);d++){const f=r(d,h),g=r(d+1,h),v=r(d,h+1),p=r(d+1,h+1);i.push(f,g,p,f,p,v)}const o=[];for(let u=0;u<e;u++)o.push(r(u,0));for(let u=1;u<e;u++)o.push(r(e-1,u));for(let u=e-2;u>=0;u--)o.push(r(u,e-1));for(let u=e-2;u>=1;u--)o.push(r(0,u));const l=t.length/3;for(const u of o)t.push(t[u*3],t[u*3+1],0),n.push(1);const c=o.length;for(let u=0;u<c;u++){const h=o[u],d=o[(u+1)%c],f=l+u,g=l+(u+1)%c;i.push(h,f,d,d,f,g)}return{position:new Me(t,3),aSkirt:new Me(n,1),index:new Qo(i,1),triangles:i.length/3}}function Fu(s,e,t,n=[0,0,0]){const i=GT[s],r=i.origin[0]+e*i.u[0]+t*i.v[0],a=i.origin[1]+e*i.u[1]+t*i.v[1],o=i.origin[2]+e*i.u[2]+t*i.v[2],l=Math.sqrt(r*r+a*a+o*o)||1;return n[0]=r/l,n[1]=a/l,n[2]=o/l,n}const Pr=[0,0,0],qT=[[0,0],[1,0],[0,1],[1,1],[.5,0],[.5,1],[0,.5],[1,.5]];function pg(s,e,t,n){const i=Fu(s,e+n/2,t+n/2,[0,0,0]);let r=1;for(const[a,o]of qT)Fu(s,e+a*n,t+o*n,Pr),r=Math.min(r,Pr[0]*i[0]+Pr[1]*i[1]+Pr[2]*i[2]);return{c:i,alpha:Math.acos(Math.max(-1,Math.min(1,r)))}}function XT(s,e,t){const n=[];for(let o=0;o<=e;o++){if(Eo[o]!==void 0){n.push(s*Eo[o]);continue}const l=1<<o,c=Math.max(1,l>>1);let u=0;for(let h=0;h<c;h++)for(let d=0;d<c;d++)u=Math.max(u,pg(0,d/l,h/l,1/l).alpha);Eo[o]=2*Math.sin(Math.min(u,Math.PI/2)),n.push(s*Eo[o])}const i=n.map(o=>o*t);for(let o=e-1;o>=0;o--)i[o]=Math.max(i[o],(i[o+1]+n[o+1]*VT)/jf);const r=[],a=[];for(let o=0;o<=Math.min(Xo,e);o++)r.push(Kf),a.push(Kf);for(let o=Xo+1;o<=e;o++){const l=i[o-1]*jf,c=i[o]+n[o]*1.02;r.push(c),a.push(l)}return{range:i,morphStart:r,morphEnd:a,diam:n}}const ep=s=>1.3+(Math.max(s,.2)-1.2)*.1875;class YT{constructor(e,t,n){this.scene=e,this.shared=t,this.opts={chunkRes:32,maxDepth:5,splitFactor:2.4,octaves:6,...n},this.group=new ai,this.scene.add(this.group),this.wireframe=!1,this.lowVaryingLevel=HT,this.useLowVarying=!0,this.templateMaterials=this._createMaterials(),this._buildMeshes(),this.chunks=new Map,this.chunkCount=0,this.pendingCount=0,this._caps=new Map,this._bands=null,this._bandsKey="",this._leaves=[],this._camPos=new M,this._camN=[0,1,0],this._camDist=0,this._thetaMax=Math.PI,this._frustum=new or,this._projView=new Ne,this._lastProjView=new Ne,this._lastUpdateKey=null,this._planes=null,this._sphere=new zt,this.sampleRadius=null,this.boundsKey="",this._bounds=new Map,this._boundsKey=null,this._boundsBudget=0}get radius(){return this.shared.uRadius.value}get heightScale(){return this.shared.uHeightScale.value}_createMaterials(){return[0,1].map(e=>{const t=tg(this.terrainUniforms??this.shared,this.terrainOctaves??this.opts.octaves,e===1,this.opts.chunkRes,this.terrainProgram,this.opts.analyticTerrainDepth);return t.wireframe=this.wireframe,t})}_buildMeshes(){const e=WT(this.opts.chunkRes);this._grid=e,this.meshes=[0,1].map(t=>{const n=new Ch;n.setAttribute("position",e.position.clone()),n.setAttribute("aSkirt",e.aSkirt.clone()),n.setIndex(e.index.clone()),n.instanceCount=0,this._allocInstances(n,256);const i=new dt(n,this.templateMaterials[t]);return i.frustumCulled=!1,i.renderOrder=t?0:1,i.visible=!1,this.group.add(i),i})}_allocInstances(e,t){e.userData.capacity!==void 0&&e.dispose(),delete e._maxInstanceCount;for(const[n,i]of Object.entries(Qf)){const r=new gs(new Float32Array(t*i),i);r.setUsage(cm),e.setAttribute(n,r)}e.userData.capacity=t}_disposeMeshes(){for(const e of this.meshes??[])e.removeFromParent(),e.geometry.dispose();this.meshes=[]}setWireframe(e){this.wireframe=e;for(const t of this.templateMaterials)t.wireframe=e}installTerrainMaterials(e,{program:t=null,uniforms:n=null,octaves:i=null}={}){const r=this.templateMaterials;this.terrainProgram=t,this.terrainUniforms=n,this.terrainOctaves=i,this.templateMaterials=e,this.meshes.forEach((a,o)=>{a.material=e[o]});for(const a of r)a.dispose()}rebuild(e={}){const t={...this.opts};if(Object.assign(this.opts,e),this.opts.octaves!==t.octaves||this.opts.analyticTerrainDepth!==t.analyticTerrainDepth){const n=this.templateMaterials;this.templateMaterials=this._createMaterials();for(const i of n)i.dispose()}for(const n of this.templateMaterials)n.uniforms.uGridRes.value=this.opts.chunkRes;this._disposeMeshes(),this._buildMeshes(),this._bandsKey="",this._lastUpdateKey=null,this.chunks.clear(),this.chunkCount=0}_cap(e,t,n,i){const r=((e*16+t)*65536+i)*65536+n;let a=this._caps.get(r);if(!a){if(this._caps.size>=To){const l=this._caps.keys();for(let c=0;c<To/2;c++)this._caps.delete(l.next().value)}const o=1/(1<<t);a=pg(e,n*o,i*o,o),this._caps.set(r,a)}return a}_updateBands(){const e=`${this.radius}|${this.opts.maxDepth}|${this.opts.splitFactor}`;e!==this._bandsKey&&(this._bandsKey=e,this._bands=XT(this.radius,this.opts.maxDepth,ep(this.opts.splitFactor)))}update(e,t=null){this._updateBands();const n=this.radius,i=this.shared.uPaintExtent?.value??0,r=this.heightScale+i,a=this.useLowVarying?this.lowVaryingLevel:1/0;t&&(t.updateMatrixWorld(),this._projView.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));const o=`${this._bandsKey}|${r}|${i}|${this.opts.chunkRes}|${a}|${!!t}`;if(o===this._lastUpdateKey&&this._camPos.equals(e)&&!this._boundsPending&&this.boundsKey===this._boundsKey&&(!t||this._lastProjView.equals(this._projView)))return;this._planes=t?this._frustum.setFromProjectionMatrix(this._projView).planes:null;const l=this._camPos.copy(e),c=l.length();if(this._camDist=c,this._camN=c>0?[l.x/c,l.y/c,l.z/c]:[0,1,0],this._lodBand=this.heightScale+i,this.shared.uLodBand&&(this.shared.uLodBand.value=this._lodBand),this.shared.uLodSpacing){const x=ep(this.opts.splitFactor),{diam:_}=this._bands;this.shared.uLodSpacing.value.set(1.5/(x*this.opts.chunkRes),_[this.opts.maxDepth]*.75/this.opts.chunkRes,_[Math.min(Xo,this.opts.maxDepth)]*.75/this.opts.chunkRes)}const u=Math.max(n*.01,n-i);this._thetaMax=c>u?Math.acos(u/c)+Math.acos(u/(n+r)):Math.PI,this.boundsKey!==this._boundsKey&&(this._bounds.clear(),this._boundsKey=this.boundsKey),this._boundsBudget=kT;const h=this._leaves;h.length=0;for(let x=0;x<6;x++)this._visit(x,0,0,0);h.sort((x,_)=>x.d-_.d);const d=[0,0];for(const x of h)d[x.level>=a?1:0]++;for(let x=0;x<2;x++){const _=this.meshes[x].geometry;if(_.userData.capacity<d[x]){let y=_.userData.capacity;for(;y<d[x];)y*=2;this._allocInstances(_,y)}}const f=this.meshes.map(x=>x.geometry.attributes.iNode.array),g=this.meshes.map(x=>x.geometry.attributes.iMorph.array),v=[0,0],{morphStart:p,morphEnd:m}=this._bands;this.chunks.clear();for(const x of h){const _=x.level>=a?1:0,y=v[_]++,A=f[_],b=g[_];A[y*4]=x.u0,A[y*4+1]=x.v0,A[y*4+2]=x.size,A[y*4+3]=x.f,b[y*3]=p[x.level],b[y*3+1]=m[x.level],b[y*3+2]=x.skirt,this.chunks.set(x.key,x)}for(let x=0;x<2;x++){const _=this.meshes[x],y=_.geometry;y.instanceCount=d[x],_.visible=d[x]>0;for(const A of Object.keys(Qf)){const b=y.attributes[A];b.clearUpdateRanges(),b.addUpdateRange(0,Math.max(1,d[x])*b.itemSize),b.needsUpdate=!0}}this.chunkCount=h.length,this._boundsPending=this._boundsBudget<=0,this._lastUpdateKey=o,this._lastProjView.copy(this._projView)}_nodeBounds(e,t,n,i){if(!this.sampleRadius||t<zT)return null;const r=((e*16+t)*65536+i)*65536+n;let a=this._bounds.get(r);if(a)return a;if(this._boundsBudget<=0)return null;if(this._boundsBudget--,this._bounds.size>=To){const h=this._bounds.keys();for(let d=0;d<To/2;d++)this._bounds.delete(h.next().value)}const o=1/(1<<t);let l=1/0,c=-1/0;for(let h=0;h<=2;h++)for(let d=0;d<=2;d++){const f=this.sampleRadius(Fu(e,(n+d*.5)*o,(i+h*.5)*o,Pr));l=Math.min(l,f),c=Math.max(c,f)}const u=(c-l)*.6+o*this.radius*.25+this.heightScale*.005;return a=[l-u,c+u],this._bounds.set(r,a),a}_inFrustum(e,t,n,i=null){if(!this._planes)return!0;const r=this.radius,a=this.shared.uPaintExtent?.value??0;let o=r-n-a,l=r+this.heightScale+a;i&&(o=Math.max(o,i[0]-n),l=Math.min(l,i[1]));const c=.5*(o+l),u=Math.cos(t),h=o*o+c*c-2*o*c*u,d=l*l+c*c-2*l*c*u,f=this._sphere;f.center.set(e[0]*c,e[1]*c,e[2]*c),f.radius=Math.sqrt(Math.max(h,d))*1.01+1;for(let g=0;g<4;g++)if(this._planes[g].distanceToPoint(f.center)<-f.radius)return!1;return!0}_capDistance(e,t){const n=this.radius,i=this._camDist,r=this._camN,a=Math.min(1,Math.max(-1,e[0]*r[0]+e[1]*r[1]+e[2]*r[2])),o=Math.cos(Math.max(0,Math.acos(a)-t)),l=Math.min(Math.max(i*o,n),n+(this._lodBand??0));return Math.sqrt(Math.max(0,i*i+l*l-2*i*l*o))}_visit(e,t,n,i){const{c:r,alpha:a}=this._cap(e,t,n,i),o=this._camN;if(Math.acos(Math.min(1,Math.max(-1,r[0]*o[0]+r[1]*o[1]+r[2]*o[2])))-a>this._thetaMax+.001)return;const c=1/(1<<t),u=Math.max(this.heightScale*.6*Math.min(1,c*16),c*this.radius*.05);if(!this._inFrustum(r,a,u,this._nodeBounds(e,t,n,i)))return;const h=this._capDistance(r,a);if(t<this.opts.maxDepth&&(t<Xo||h<this._bands.range[t])){this._visit(e,t+1,n*2,i*2),this._visit(e,t+1,n*2+1,i*2),this._visit(e,t+1,n*2,i*2+1),this._visit(e,t+1,n*2+1,i*2+1);return}this._leaves.push({key:`${e}:${t}:${n}:${i}`,f:e,level:t,u0:n*c,v0:i*c,size:c,c:r,alpha:a,d:h,skirt:u})}dispose(){this._disposeMeshes();for(const e of this.templateMaterials)e.dispose();this.scene.remove(this.group),this._caps.clear(),this.chunks.clear(),this._leaves.length=0,this.chunkCount=0}}const $T="modulepreload",JT=function(s){return"/ProceduralPlanets/"+s},tp={},ZT=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=a?.nonce||a?.getAttribute("nonce");i=Promise.allSettled(t.map(l=>{if(l=JT(l),l in tp)return;tp[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${u}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":$T,c||(h.as="script"),h.crossOrigin="",h.href=l,o&&h.setAttribute("nonce",o),document.head.appendChild(h),c)return new Promise((d,f)=>{h.addEventListener("load",d),h.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},mg={trees:()=>ZT(()=>import("./treesAddon-CNqBpBee.js"),[]).then(s=>s.TreesAddon)},jT=Object.freeze(Object.keys(mg)),Rl=new Map,Gr=new Map,Bu=new Map,zu=new Set,ku=new Set;function Hr(s){return!ku.has(s)}function NE(s,e){e!==Hr(s)&&(e?ku.delete(s):ku.add(s),Uo(s))}function Uo(s){for(const e of zu)try{e(s,KT(s))}catch(t){console.error(t)}}function KT(s){return Rl.has(s)?"ready":Gr.has(s)?"loading":Bu.has(s)?"error":"idle"}function QT(s){return Rl.get(s)??null}function np(s){const e=Rl.get(s);if(e)return Promise.resolve(e);const t=Gr.get(s);if(t)return t;const n=mg[s];return n?Hr(s)?eE(s,n):Promise.reject(new Error(`The "${s}" addon is disabled (setAddonEnabled)`)):Promise.reject(new Error(`Unknown addon "${s}" (built-in: ${jT.join(", ")})`))}function eE(s,e){Bu.delete(s);const t=(async()=>{const n=await e();return await n.prepare?.(),n})().then(n=>(Gr.delete(s),Rl.set(s,n),Uo(s),n),n=>{throw Gr.delete(s),Bu.set(s,n),Uo(s),n});return Gr.set(s,t),Uo(s),t}function tE(s){return zu.add(s),()=>zu.delete(s)}const nE=new Set(["radius","heightScale","seaLevel","atmoEnabled","atmoStrength","atmoColor","atmoHeight","atmoHaze","cloudAltitude","cloudThickness","mode","gasAtmoColor","gasAtmoStrength","gasAtmoHaze"]),ip=.025,iE=new Set(["radius","heightScale","seaLevel","colShallow","waterClarity","waterEnabled","waterEmissive"]),gg=new Set(["seed","cloudScale"]),sE=new Set(["treesEnabled","treeDensity","treeHeight","treeDistance","treeWind","unitScale","colTreeLeaf","colTreeTropical","colTreeConifer","colTreePalm","colTreeBark"]),rE=new Set([...Oo,...gg,"stormCount","hurricaneCount","cloudQuality","renderVersion","cloudModel"]),aE=s=>Math.pow(Math.max(s,0),2.2),vg=Object.freeze({terrestrial:"planet",planet:"planet",gas:"gas",star:"star"}),Gu=Object.freeze({planet:"terrestrial",gas:"gas",star:"star"}),oE=[["planet",El],["gas",Al],["star",Cl]];function _g(s){for(const[e,t]of oE)if(Object.prototype.hasOwnProperty.call(t,s))return{mode:e,preset:t[s]};return null}function OE(){return{terrestrial:Object.keys(El),gas:Object.keys(Al),star:Object.keys(Cl)}}const sp=new Set;function rp(s){sp.has(s)||(sp.add(s),console.warn(`[procedural-planets] ${s}`))}const ap=new _e,bi={r:0,g:0,b:0};function xg(s){if(Array.isArray(s)&&s.length===3&&s.every(Number.isFinite))return[s[0],s[1],s[2]];if(s&&s.isColor)return s.getRGB(bi,xt),[bi.r,bi.g,bi.b];if(typeof s=="number"&&Number.isFinite(s))return[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255];if(typeof s=="string"){const e=s.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);if(e){const t=e[1].length===3?e[1].replace(/./g,"$&$&"):e[1];return xg(parseInt(t,16))}return ap.setStyle(s,xt),ap.getRGB(bi,xt),[bi.r,bi.g,bi.b]}return null}function Vh(s,e){if(!Object.prototype.hasOwnProperty.call(dn,s))return{ok:!1,reason:"unknown"};const t=dn[s];if(s==="mode"){const n=vg[e]??(["planet","gas","star"].includes(e)?e:null);return n?{ok:!0,value:n}:{ok:!1,reason:"invalid"}}if(s==="seed"){const n=Number(e);return Number.isFinite(n)?{ok:!0,value:n>>>0}:{ok:!1,reason:"invalid"}}if(s==="renderResolution")return typeof e=="number"&&Number.isFinite(e)&&e>=.25&&e<=1?{ok:!0,value:e}:{ok:!1,reason:"invalid"};if(s==="upscaler")return["bilinear","spatial"].includes(e)?{ok:!0,value:e}:{ok:!1,reason:"invalid"};if(s==="cloudModel")return["classic","v2"].includes(e)?{ok:!0,value:e}:{ok:!1,reason:"invalid"};if(s==="weatherSystems"){const n=HM(e);return n?{ok:!0,value:n}:{ok:!1,reason:"invalid"}}if(Array.isArray(t)){const n=xg(e);return n?{ok:!0,value:n}:{ok:!1,reason:"invalid"}}if(typeof t=="boolean")return{ok:!0,value:!!e};if(typeof t=="number"){const n=typeof e=="boolean"?Number(e):e;return typeof n=="number"&&Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,reason:"invalid"}}return{ok:!0,value:e}}function lE(s={}){const e={},t=[],n=[];for(const[i,r]of Object.entries(s)){const a=Vh(i,r);a.ok?e[i]=a.value:a.reason==="unknown"?t.push(i):n.push(i)}return{params:e,unknown:t,invalid:n}}function Hu(s,e){const{params:t,unknown:n,invalid:i}=lE(s);return n.length&&rp(`${e}: unknown parameter(s) ignored: ${n.join(", ")}`),i.length&&rp(`${e}: invalid value(s) ignored for: ${i.join(", ")}`),t}const cE=new Set(["type","preset","params","lightSource","starShader","name","terrain","paint","simulation"]);function uE(s={}){const e={};for(const[a,o]of Object.entries(s))cE.has(a)||(e[a]=o);const t={...s.params??{},...e};let n=s.type!=null?vg[s.type]:null;if(s.type!=null&&!n)throw new Error(`[procedural-planets] unknown planet type "${s.type}" (terrestrial | gas | star)`);let i={};if(s.preset!=null){const a=_g(s.preset);if(!a)throw new Error(`[procedural-planets] unknown preset "${s.preset}"`);if(n&&a.mode!==n)throw new Error(`[procedural-planets] preset "${s.preset}" is a ${Gu[a.mode]} preset, not ${Gu[n]}`);n=a.mode,i=a.preset.patch??{}}n||(n=t.mode!=null?Vh("mode",t.mode).value??"planet":"planet");const r=Hu(t,"Planet");return{...dn,...i,...r,mode:n}}class yg extends st{constructor(e={}){super(),this.type="Planet",this.isPlanet=!0,e.name&&(this.name=e.name),this.params=uE(e),this.lightSource=e.lightSource??null,this.cloudTime=0,this.weather=new YM(this),this.weather._setDeclared(this.params.weatherSystems),this._tweens=new Map,this.uniforms=dT(this.params),this._scene=new ga,this._scene.matrixWorldAutoUpdate=!0,this._passes=null,this._passesOwner=null,this._lutDirty=!0,this._weatherDirty=!0,this._version=0,this.paintLayers=new Gw({uniforms:this.uniforms,onChange:()=>{this._version++,this.uniforms.uPaintExtent.value=this.paintLayers?.maxHeight??0}}),e.paint&&this.paintLayers.load(e.paint),this.world=new YT(this._scene,this.uniforms,{chunkRes:this.params.chunkRes,maxDepth:this.params.maxDepth,splitFactor:this.params.splitFactor,octaves:this.params.octaves,analyticTerrainDepth:this.params.analyticTerrainDepth}),this.params.wireframe&&this.world.setWireframe(!0);const t=new M;this.world.sampleRadius=i=>this.getSurfaceRadius(t.set(i[0],i[1],i[2])),this.forest=null,this._forestConfig=null,this._syncForest(),this._offAddons=tE(i=>{i==="trees"&&this._syncForest()}),this._terrainRevision=0,this._terrainProgram=null,this._terrain={mode:"procedural",graph:null},this._disposed=!1,this._simMaps=null,this._simProgram=null,e.simulation&&this.setSimulation(e.simulation);const n=e.terrain;if(n){const i=this._compileTerrain(n);this._installTerrain(n,i,this._terrainMaterials(i))}this._buildStar(e.starShader),this._buildGas(),this._applySunDir(),this._syncAtmosphere(),this._syncWater(),this._syncShellVisibility(),this._syncMode(),this.uniforms.uStarCoronaOn.value=this.params.starCoronaEnabled?1:0}get planetType(){return Gu[this.params.mode]}get terrain(){return JSON.parse(JSON.stringify(this._terrain))}_compileTerrain(e){if(!e||!["procedural","nodes","simulated"].includes(e.mode))throw new Error("Unsupported terrain mode.");if(e.mode==="nodes"&&!e.graph)throw new Error("Nodes terrain requires a valid height graph.");return e.mode==="simulated"?this._simulationProgram():e.mode==="nodes"?ET(e.graph,this.params):null}_simulationProgram(){return this._simMaps??=new Hf,this._simProgram??=LM(this._simMaps,this.params,this.uniforms)}setSimulation(e){const t=IM(e);return this._simMaps??=new Hf,this._simMaps.setFrame(t),this._version++,this}get simulation(){return this._simMaps?.source??null}_terrainMaterials(e){const t=wo(this.uniforms,e),n=e?.identityParams?.octaves??this.params.octaves,i=e?.identityParams?null:e;return[!1,!0].map(r=>{const a=tg(t,n,r,this.params.chunkRes,i,this.params.analyticTerrainDepth);return a.wireframe=this.params.wireframe,a})}_createHeightSampler(e=this.params,t=this.uniforms){return new B0(e,t,this._terrainProgram)}_installTerrain(e,t,n){this._terrain=JSON.parse(JSON.stringify(e)),this._terrainProgram=t,this.world.installTerrainMaterials(n,{program:t?.identityParams?null:t,uniforms:t?wo(this.uniforms,t):null,octaves:t?.identityParams?.octaves??null}),this._sampler=this._createHeightSampler(),this._version++}async setTerrain(e,{renderer:t}={}){const n=++this._terrainRevision;let i,r;try{const a=this._compileTerrain(e);if(this._terrain.mode===e.mode&&this._terrainProgram?.signature===a?.signature)return this._terrain=JSON.parse(JSON.stringify(e)),{ok:!0,revision:n,compiled:!1};if(this._terrain.mode===e.mode&&this._terrainProgram?.structureSignature===a?.structureSignature&&!!this._terrainProgram==!!a){const o=wo(this.uniforms,a);return this.world.templateMaterials.forEach(l=>{Object.entries(o).forEach(([c,u])=>{c in l.uniforms&&(l.uniforms[c]=u)})}),this._terrain=JSON.parse(JSON.stringify(e)),this._terrainProgram=a,this.world.terrainProgram=a?.identityParams?null:a,this.world.terrainUniforms=a?o:null,this._sampler=this._createHeightSampler(),this._version++,{ok:!0,revision:n,compiled:!1}}if(i=this._terrainMaterials(a),t){r=new AT(t);const o=i.map(l=>({material:l,offscreen:!0}));for(;!r.ensure(o).ready;){if(n!==this._terrainRevision||this._disposed)return{ok:!1,obsolete:!0,revision:n};await new Promise(l=>setTimeout(l,16))}}return n!==this._terrainRevision||this._disposed?{ok:!1,obsolete:!0,revision:n}:(this._installTerrain(e,a,i),i=null,{ok:!0,revision:n,compiled:!0})}catch(a){return{ok:!1,revision:n,error:a.message,diagnostics:a.diagnostics??[{code:"shader",message:a.message}]}}finally{i?.forEach(a=>a.dispose()),r?.dispose()}}setTerrainGraph(e,t){return this.setTerrain({mode:"nodes",graph:e},t)}cancelTerrainCompilation(){this._terrainRevision++}get time(){return this.uniforms.uTime.value}set time(e){this.uniforms.uTime.value=e}_syncAtmosphere(){const e=this.params,t=this.uniforms,n=e.radius,i=e.mode==="gas",r=i?n:n+e.seaLevel*e.heightScale,a=r+n*(i?ip:e.atmoHeight),o=a-r,l=o*.11,c=l/2,u=i?e.gasAtmoStrength:e.atmoEnabled?e.atmoStrength:0,h=i?e.gasAtmoHaze:e.atmoHaze,d=(i?e.gasAtmoColor:e.atmoColor).map(p=>Math.max(p,.001)**2),f=Math.max(...d),g=d.map(p=>p/f);t.uAtmoGround.value=r,t.uAtmoTop.value=a,t.uAtmoHR.value=l,t.uAtmoHM.value=c,t.uAtmoRayleigh.value.set(...g.map(p=>p*.2*u/l)),t.uAtmoMie.value=(.004+.14*h)*u/c;const v=.03*u/(.15*o);t.uAtmoOzone.value.set(.35*v,1*v,.045*v),t.uSkyTint.value.set(...g),t.uAtmoOn.value=u>.001?1:0,t.uCloudBottom.value=r+n*e.cloudAltitude,t.uCloudTop.value=t.uCloudBottom.value+n*Math.max(e.cloudThickness,5e-4),this._lutDirty=!0}_syncWater(){const e=this.params,t=this.uniforms;t.uSeaRadius.value=e.radius+e.seaLevel*e.heightScale,t.uCausticOn.value=e.waterEnabled&&e.waterEmissive<.5?1:0;const n=Math.max(e.waterClarity*e.heightScale,.001);t.uWaterAbsorb.value.set(...e.colShallow.map(i=>{const r=Math.min(Math.max(aE(i),.004),.999);return-Math.log(r)/n}))}_buildGas(){this.gasGroup=new ai,this.gasJets=new NT(this.uniforms),this.gasMat=IT(this.uniforms),this.gasMesh=new dt(new _s(1,192,128),this.gasMat),this.gasMesh.frustumCulled=!1,this.gasMesh.scale.setScalar(this.params.radius),this.gasGroup.add(this.gasMesh),this.ringMat=FT(this.uniforms),this.ringMesh=new dt(BT(),this.ringMat),this.ringMesh.frustumCulled=!1,this.ringMesh.renderOrder=10,this.gasGroup.add(this.ringMesh),this._scene.add(this.gasGroup),this._syncGasTilt()}_syncGasTilt(){this.gasGroup.rotation.set(0,0,0),this.gasGroup.rotateY(Ti.degToRad(45)),this.gasGroup.rotateX(Ti.degToRad(this.params.gasTilt)),this.gasGroup.updateMatrixWorld(!0),this.uniforms.uGasAxis.value.set(0,1,0).applyQuaternion(this.gasGroup.quaternion).normalize()}_syncGasVisibility(){const e=!!this.params.gasRingsEnabled;this.uniforms.uGasRingOn.value=e?1:0,this.ringMesh.visible=e}_buildStar(e){this.starShaderBody=e??Jf,this.starGroup=new ai,this.starSurfaceMat=Zf(this.uniforms,this.starShaderBody),this.starMesh=new dt(new _s(1,128,96),this.starSurfaceMat),this.starMesh.frustumCulled=!1,this.starGroup.add(this.starMesh),this._scene.add(this.starGroup),this._syncShellScales()}_syncShellScales(){this.gasMesh?.scale.setScalar(this.params.radius),this.starMesh?.scale.setScalar(this.params.radius)}_syncForest(){const e=oT(this.params);Hr("trees")||(e.enabled=!1,this.forest?.dispose(),this.forest=null),this._forestConfig=e,lT(this.uniforms,e),this.forest?.configure(this.params)}_ensureForest(){if(this.forest||this._disposed||!Hr("trees"))return this.forest;const e=QT("trees");return e?(this.forest=e.createForest(this._scene,this.uniforms,t=>this.getSurfaceRadius(t)),this.forest.configure(this.params),this.forest):(np("trees").catch(t=>console.warn("procedural-planets: the trees addon failed to load",t)),null)}async loadAddons(){return this.params.mode==="planet"&&this._forestConfig.enabled&&Hr("trees")&&(await np("trees"),this._ensureForest()),this}_syncMode(){const e=this.params.mode;this.world.group.visible=e==="planet",this.gasGroup.visible=e==="gas",this.starGroup.visible=e==="star",this._syncShellVisibility(),this._syncGasVisibility()}setStarShader(e,t=this._passesOwner?.renderer){if(t){const i=RT(t.getContext(),e);if(i)return{ok:!1,error:i}}this.starShaderBody=e;const n=this.starMesh.material;return this.starSurfaceMat=Zf(this.uniforms,e),this.starMesh.material=this.starSurfaceMat,n.dispose(),{ok:!0}}_syncShellVisibility(){this.uniforms.uCloudShadowStr.value=this.params.cloudsEnabled?this.params.cloudShadowStrength:0}_applySunDir(){const e=Ti.degToRad(this.params.sunAzimuth),t=Ti.degToRad(this.params.sunElevation);this.uniforms.uSunDir.value.set(Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e)).normalize()}get(e){const t=this.params[e];return e==="weatherSystems"?JSON.parse(JSON.stringify(t)):Array.isArray(t)?[...t]:t}set(e,t){const n=typeof e=="string"?{[e]:t}:e??{},i=Hu(n,"Planet.set");let r=!1;for(const[a,o]of Object.entries(i))this._tweens.delete(a),Oo.has(a)?(this.params[a]!==o&&(r=!0),this.params[a]=o):this.setParam(a,o);return r&&this._rebuildStructural(),this}setParam(e,t){if(this._version++,Oo.has(e)){if(this.params[e]===t)return;this.params[e]=t,this._rebuildStructural();return}switch(this.params[e]=t,nE.has(e)&&this._syncAtmosphere(),iE.has(e)&&this._syncWater(),gg.has(e)&&(this._weatherDirty=!0),sE.has(e)&&this._syncForest(),e){case"seed":{this.cancelTerrainCompilation();const n=Oh(t);if(this.uniforms.uSeedOffset.value.set(n[0],n[1],n[2]),this._terrain?.mode==="nodes"){const i=this._compileTerrain(this._terrain),r=wo(this.uniforms,i);this.world.templateMaterials.forEach(a=>{Object.entries(r).forEach(([o,l])=>{o in a.uniforms&&(a.uniforms[o]=l)})}),this._terrainProgram=i,this.world.terrainProgram=i.identityParams?null:i,this.world.terrainUniforms=r,this._sampler=this._createHeightSampler()}return}case"cloudResolution":return;case"weatherSystems":this.weather._setDeclared(t);return;case"radius":case"heightScale":case"seaLevel":{const n=Ou[e];n&&this._setUniform(n,t),this._syncShellScales();return}case"mode":this.cancelTerrainCompilation(),this._syncMode();return;case"starCoronaEnabled":this.uniforms.uStarCoronaOn.value=t?1:0;return;case"starSpots":case"starSpotsEnabled":this.uniforms.uStarSpots.value=this.params.starSpotsEnabled?this.params.starSpots:0;return;case"gasStorms":case"gasGreatSpot":case"gasStormsEnabled":{const n=!!this.params.gasStormsEnabled;this.uniforms.uGasStorms.value=n?this.params.gasStorms:0,this.uniforms.uGasGreatSpot.value=n?this.params.gasGreatSpot:0;return}case"gasTilt":this._syncGasTilt();return;case"gasRingsEnabled":this._syncGasVisibility();return;case"sunAzimuth":case"sunElevation":this._applySunDir();return;case"toonEnabled":this.uniforms.uToonEnabled.value=t?1:0;return;case"waterEnabled":case"cloudsEnabled":case"cloudShadowStrength":this._syncShellVisibility();return;case"wireframe":this.world.setWireframe(!!t);return;case"splitFactor":this.world.opts.splitFactor=t;return;default:{const n=Ou[e];n&&this._setUniform(n,t)}}}_setUniform(e,t){const n=this.uniforms[e];n&&(Array.isArray(t)?n.value.set(t[0],t[1],t[2]):n.value=t)}_rebuildStructural(){this._version++;const e=this.params;this.world.rebuild({chunkRes:e.chunkRes,maxDepth:e.maxDepth,octaves:e.octaves,analyticTerrainDepth:e.analyticTerrainDepth})}applyPreset(e,{setType:t=!0}={}){const n=_g(e);if(!n)throw new Error(`[procedural-planets] unknown preset "${e}"`);return n.mode==="planet"?this._applyPlanetPreset(e):n.mode==="gas"?this._applyDomainPreset(Al,Tl,e):this._applyDomainPreset(Cl,Ml,e),t&&this.params.mode!==n.mode&&this.setParam("mode",n.mode),this}_applyPlanetPreset(e){const t=El[e];if(!t)return;const n={...t.patch},i={...dn,seed:this.params.seed};for(const[a,o]of Object.entries(i))Hw.has(a)||Vw.has(a)||a==="mode"||a==="renderResolution"||a==="upscaler"||a==="cloudModel"||a in n||(n[a]=o);let r=!1;for(const[a,o]of Object.entries(n))Oo.has(a)?(this.params[a]!==o&&(r=!0),this.params[a]=o):this.setParam(a,o);r&&this._rebuildStructural()}_applyDomainPreset(e,t,n){const i=e[n];if(!i)return;const r={...t,...i.patch};for(const[a,o]of Object.entries(r))this.setParam(a,o)}randomizeSeed(){const e=Math.random()*4294967295>>>0;return this.setParam("seed",e),e}get boundingRadius(){const e=this.params,t=e.radius;if(e.mode==="gas")return Math.max(t*(1+ip),e.gasRingsEnabled?t*e.gasRingOuter:0)*1.01;if(e.mode==="star"){const i=t*(1.02+e.starPulseAmount*3);return Math.max(i,t*(e.starCoronaEnabled?2+2*e.starCoronaSize:1.3))}const n=this.uniforms;return Math.max(t+e.heightScale+this.paintLayers.maxHeight,n.uCloudTop.value,n.uAtmoTop.value)*1.001}get surfaceRadius(){const e=this.params;return e.mode!=="planet"?e.radius:e.radius+(e.waterEnabled?Math.max(e.seaLevel,0):0)*e.heightScale}getSurfaceRadius(e){const t=this.params;if(t.mode!=="planet")return t.radius;this._sampler??=this._createHeightSampler();const n=Ki.copy(e).normalize();return t.radius+this._sampler.heightAtDirection(n)+this.paintLayers.sampleHeightOffset(n)}getBaseElevation(e){return this._sampler??=this._createHeightSampler(),this._sampler.heightAtDirection(Ki.copy(e).normalize())}setPaint(e){return this.paintLayers.load(e),this}get paint(){return this.paintLayers.serialize()}getSurfacePoint(e,t=new M){const n=this.params;let i=this.getSurfaceRadius(e);return n.mode==="planet"&&n.waterEnabled&&(i=Math.max(i,this.uniforms.uSeaRadius.value)),t.copy(e).normalize().multiplyScalar(i),this.localToWorld(t)}raycast(e,t){if(this.params.mode==="planet"&&!this.paintLayers.isEmpty()){const r=M0(this,e.ray);r&&r.distance>=e.near&&r.distance<=e.far&&t.push({distance:r.distance,point:r.worldPosition,normal:r.normal.clone().transformDirection(this.matrixWorld),object:this});return}if(op.copy(this.matrixWorld).invert(),cp.copy(e.ray).applyMatrix4(op),up.set(Ki.set(0,0,0),this.surfaceRadius),!cp.intersectSphere(up,Ao))return;const n=Ao.applyMatrix4(this.matrixWorld),i=e.ray.origin.distanceTo(n);i<e.near||i>e.far||t.push({distance:i,point:n.clone(),normal:Ki.copy(n).sub(hE.setFromMatrixPosition(this.matrixWorld)).normalize().clone(),object:this})}update(e){this.uniforms.uTime.value+=e,this.cloudTime+=e*this.params.cloudSpeed,this.weather._advance(e),this._tweens.size&&this._advanceTransitions()}transition(e,{duration:t=1}={}){const n=Hu(e,"Planet.transition"),i=this.uniforms.uTime.value;for(const[r,a]of Object.entries(n)){const o=this.params[r],l=t>0&&!rE.has(r)&&(typeof o=="number"||Array.isArray(o)&&o.length===3&&typeof o[0]=="number");if(this._tweens.delete(r),!l){this.set(r,a);continue}this._tweens.set(r,{from:Array.isArray(o)?[...o]:o,to:a,t0:i,dur:t})}return this}get transitioning(){return[...this._tweens.keys()]}_advanceTransitions(){const e=this.uniforms.uTime.value;for(const[t,n]of this._tweens){const i=Math.min(1,Math.max(0,(e-n.t0)/n.dur)),r=i*i*(3-2*i),a=Array.isArray(n.from)?n.from.map((o,l)=>o+(n.to[l]-o)*r):n.from+(n.to-n.from)*r;this.setParam(t,a),i>=1&&this._tweens.delete(t)}}_getPasses(e){this._passesOwner!==e&&(this._passes?.dispose(),this._passes=e.createPasses(this.uniforms),this._passesOwner=e,this._lutDirty=this._weatherDirty=!0);const t=this._passes;return t.setTerrain(this.world.templateMaterials[0],this._terrainProgram),this._lutDirty&&(t.lutDirty=!0,this._lutDirty=!1),this._weatherDirty&&(t.weatherDirty=!0,t._initFace=0,this._weatherDirty=!1),t.setCloudResolution(this.params.cloudResolution),t}_sceneMaterials(e=this.params.mode,t=!1){if(e==="planet"){const[n,i]=this.world.templateMaterials;return t||this.world.useLowVarying?[n,i]:[n]}return e==="gas"?t||this.params.gasRingsEnabled?[this.gasMat,this.ringMat]:[this.gasMat]:[this.starSurfaceMat]}_clipPlanes(e){const t=this.params,n=t.radius;if(t.mode==="planet"){const r=t.heightScale+this.paintLayers.maxHeight,a=e-(n+r);return[Math.max(.05,a*.8),e+n+r+10]}const i=t.mode==="star"?n*(1.02+t.starPulseAmount*3):n*(t.gasRingsEnabled?Math.max(t.gasRingOuter,1.05):1.05);return[Math.max(.5,(e-i)*.5),e+i*1.2+10]}_updateSunDirection(){const e=this.lightSource;if(!e)return;const t=this.uniforms.uSunDir.value;if(e.isVector3)t.copy(e);else if(e.isObject3D)e.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(e.matrixWorld),e.isDirectionalLight||e.isSpotLight?(e.target.updateWorldMatrix(!0,!1),t.copy(Ki).sub(Ao.setFromMatrixPosition(e.target.matrixWorld))):t.copy(Ki).sub(Ao.setFromMatrixPosition(this.matrixWorld));else return;t.lengthSq()<1e-12&&t.set(0,1,0),lp.setFromRotationMatrix(dE.extractRotation(this.matrixWorld)).invert(),t.applyQuaternion(lp).normalize()}_prepareFrame({impostor:e=!1}={}){const t=this.params,n=this.uniforms,i=this.cloudTime,r=t.radius;n.uCloudRotation.value=i*.004%(Math.PI*2),n.uCloudRotCS.value.set(Math.cos(n.uCloudRotation.value),Math.sin(n.uCloudRotation.value));const a=Math.max(r*t.cloudThickness,.001),l=1/(Math.sqrt(a*r*.009)*1.6*t.cloudDetailScale);n.uCloudCellFreq.value=.33/(a*1.6*t.cloudDetailScale);const c=i*.004;return n.uCloudShapeFreq.value=l,n.uCloudDetailFreq.value=l*4.1,n.uCloudWind.value.set(c,c*.3,-c*.6),n.uCloudShear.value=t.cloudShear*Math.max(t.cloudThickness,5e-4)*2.2,sT(n,t,a,i),this.weather._writeUniforms(n,{lightning:!e}),{mode:t.mode,bloom:t.mode==="star"?t.starBloom:0,water:!!t.waterEnabled,clouds:!!t.cloudsEnabled,cloudSteps:t.cloudQuality,cloudModel:t.cloudModel==="v2"?"v2":"classic",terrainKey:this._terrainKey(),weatherTime:i*.0035}}_terrainKey(){const e=this.params;let t=`${e.seed}|${e.noiseScale}|${e.octaves}|${e.persistence}|${e.lacunarity}|${e.warp}|${e.ridge}|${e.mountainScale}|${e.craters}|${e.craterScale}|${e.continents}`;return this._terrainProgram&&(t+=`|${this._terrainProgram.signature}`),t}_bakeFrame(e){this.paintLayers.flushUploads(e),this.params.mode==="gas"&&this.gasJets.update(e)}serialize(){return{app:"procedural-planets",version:2,mode:this.params.mode,params:JSON.parse(JSON.stringify(this.params)),terrain:this.terrain,paint:this.paint,...this.starShaderBody!==Jf?{starShader:this.starShaderBody}:{}}}static fromJSON(e,t={}){const n=typeof e=="string"?JSON.parse(e):e??{},i=n.params??n,r=Vh("mode",i.mode??n.mode??"planet").value??"planet",a=Xw({...i},"terran",{}),o={};for(const[c,u]of Object.entries(a))c in dn&&(o[c]=u);const l=t.starShader??(typeof n.starShader=="string"?n.starShader:void 0);return new yg({...t,terrain:t.terrain??n.terrain,paint:Object.hasOwn(t,"paint")?t.paint:n.paint,starShader:l,params:{...o,mode:r,...t.params??{}}})}copy(e,t){if(super.copy(e,t),e.isPlanet){this.set(JSON.parse(JSON.stringify(e.params))),this.cancelTerrainCompilation();const n=e.terrain;(e.simulation||this._simMaps)&&this.setSimulation(e.simulation);const i=this._compileTerrain(n);this._installTerrain(n,i,this._terrainMaterials(i)),this.setPaint(e.paint),this.lightSource=e.lightSource,e.starShaderBody!==this.starShaderBody&&this.setStarShader(e.starShaderBody,null)}return this}dispose(){this._disposed=!0,this.cancelTerrainCompilation(),this.world.dispose(),this._offAddons?.(),this.forest?.dispose(),this.forest=null,this.paintLayers.dispose(),this._simMaps?.dispose(),this.ringMesh.geometry.dispose(),this.gasMesh.geometry.dispose(),this.starMesh.geometry.dispose();for(const e of[this.gasMat,this.ringMat,this.starSurfaceMat])e?.dispose();this.gasJets.dispose(),this._passes?.dispose(),this._passes=null,this._passesOwner=null}}const Ki=new M,Ao=new M,hE=new M,dE=new Ne,op=new Ne,lp=new Gt,cp=new Ni,up=new zt;export{xt as $,d0 as A,Je as B,_e as C,h0 as D,vw as E,Me as F,ai as G,er as H,pl as I,gE as J,Ri as K,Up as L,dt as M,li as N,pE as O,Bt as P,Gt as Q,$m as R,ga as S,fE as T,gm as U,K as V,Am as W,Qi as X,mE as Y,Ss as Z,Ih as _,v0 as a,hr as a$,FS as a0,Ne as a1,al as a2,os as a3,fn as a4,Ti as a5,It as a6,Cn as a7,it as a8,Yr as a9,KT as aA,xE as aB,V0 as aC,mM as aD,gM as aE,oM as aF,Cr as aG,ig as aH,yM as aI,Xw as aJ,ET as aK,sr as aL,pT as aM,Z0 as aN,ZT as aO,uE as aP,lg as aQ,PE as aR,kh as aS,IE as aT,DE as aU,xa as aV,Gw as aW,B0 as aX,wo as aY,qn as aZ,Yt as a_,ut as aa,Bo as ab,Lr as ac,pt as ad,Yu as ae,di as af,kt as ag,fs as ah,Xr as ai,$r as aj,$e as ak,Jf as al,_E as am,Ni as an,M0 as ao,zt as ap,Al as aq,Cl as ar,El as as,dn as at,Vw as au,Hw as av,NE as aw,tE as ax,np as ay,Hr as az,ma as b,dr as b0,UM as b1,Y0 as b2,DM as b3,Qs as b4,Xu as b5,Wu as b6,el as b7,uh as b8,Qt as b9,rT as bA,ri as bB,cT as bC,hT as bD,uT as bE,gs as bF,cm as bG,W0 as bH,fa as bI,cr as bJ,vl as bK,S0 as bL,ii as bM,ti as bN,RE as bO,Yo as bP,Ow as bQ,Nf as bR,vE as bS,N0 as bT,TE as ba,EE as bb,tt as bc,us as bd,Fn as be,fm as bf,Pn as bg,$p as bh,ju as bi,OM as bj,yE as bk,bE as bl,_m as bm,LE as bn,SE as bo,wE as bp,ME as bq,AT as br,or as bs,AE as bt,zn as bu,Qo as bv,lh as bw,Ch as bx,oT as by,lT as bz,nn as c,gn as d,M as e,Uc as f,Oi as g,ot as h,ct as i,Fp as j,Bp as k,zp as l,Gp as m,yg as n,_s as o,bh as p,ys as q,CE as r,OE as s,lt as t,sn as u,Li as v,Tu as w,_w as x,w0 as y,gw as z};
