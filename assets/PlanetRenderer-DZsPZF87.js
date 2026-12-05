import{V as C,d as G,b8 as et,aa as Z,ad as k,a6 as Ne,H as he,b9 as tt,ba as we,b as ot,M as Ie,Z as Ve,S as Be,N as xe,e as S,a1 as F,ak as He,f as at,ag as re,bb as st,a5 as A,bc as K,b6 as qe,bd as rt,be as ie,b5 as ne,b4 as le,bf as it,bg as Ge,ah as nt,bh as Ue,bi as je,c as ue,a$ as Q,b0 as Y,aZ as U,a_ as O,bj as de,bk as fe,bl as $e,bm as ye,b1 as lt,bn as ut,b2 as ct,bo as ht,bp as dt,bq as ft,br as pt,a as mt,P as be,bs as vt,ap as gt,C as Xe,bt as wt,Q as Ze,$ as xt}from"./Planet-Cn8gRbBf.js";const yt=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,pe=`
vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

vec3 linearToSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
`,J=`
uniform mat4  uViewMat;       // planet-local -> host view space
uniform mat4  uHostProj;      // host camera projection
uniform float uLogDepthFC;    // > 0: host uses a logarithmic depth buffer
uniform float uBoundRadius;   // everything the planet draws lies inside this sphere
uniform vec3  uRingAxis;      // gas giant ring plane normal (planet-local)
uniform vec2  uRingRange;     // ring inner / outer radius (0 = no rings)

float hostDepth(vec3 p) {
  vec4 clip = uHostProj * (uViewMat * vec4(p, 1.0));
  float d = uLogDepthFC > 0.0
    ? log2(1.0 + max(clip.w, 0.0)) * uLogDepthFC * 0.5
    : clip.z / clip.w * 0.5 + 0.5;
  return clamp(d, 0.0, 1.0);
}

// depth of what this pixel shows: the solid surface when it hits one; for
// translucent pixels (air, rings, corona) the entry into the planet's
// bounding volume, so host objects in front of it keep covering it. From
// inside the bounding sphere the sky only fills the host's background.
float embedDepth(vec3 ro, vec3 rd, float surfT) {
  if (surfT < 1e19) return hostDepth(ro + rd * surfT);
  if (uRingRange.y > 0.0) {
    float dn = dot(rd, uRingAxis);
    if (abs(dn) > 1e-6) {
      float tp = -dot(ro, uRingAxis) / dn;
      float rr = length(ro + rd * tp);
      if (tp > 0.0 && rr >= uRingRange.x && rr <= uRingRange.y) return hostDepth(ro + rd * tp);
    }
  }
  if (dot(ro, ro) <= uBoundRadius * uBoundRadius) return 1.0;
  float b = dot(ro, rd);
  float c = dot(ro, ro) - uBoundRadius * uBoundRadius;
  float h = b * b - c;
  if (h < 0.0 || -b + sqrt(h) < 0.0) return 1.0;
  return hostDepth(ro + rd * max(-b - sqrt(h), 0.0));
}
`,bt=64,Tt={type:Ge,format:Ue,minFilter:k,magFilter:k,depthBuffer:!1,generateMipmaps:!1},St=64,I=512,Te=.004,Ke=128,_t=`
precision highp float;
${Q}
${Y}

void main() {
  float mu = floor(gl_FragCoord.x) / (LUT_SIZE.x - 1.0) * 2.0 - 1.0;
  float y = floor(gl_FragCoord.y) / (LUT_SIZE.y - 1.0);
  float H = max(uAtmoTop - uAtmoGround, 1e-3);
  float r = uAtmoGround + max(y, 0.002) * H;
  float muH = -sqrt(max(1.0 - (uAtmoGround * uAtmoGround) / (r * r), 0.0));
  float m = max(mu, muH + 0.004);

  vec3 ro = vec3(0.0, r, 0.0);
  vec3 rd = vec3(sqrt(max(1.0 - m * m, 0.0)), m, 0.0);
  float tTop = max(raySphere(ro, rd, uAtmoTop).y, 0.0);
  vec3 od = vec3(0.0);
  const int N = 48;
  for (int i = 0; i < N; i++) {
    float a = float(i) / float(N);
    float b = float(i + 1) / float(N);
    float t0 = tTop * a * a;
    float t1 = tTop * b * b;
    vec3 p = ro + rd * (0.5 * (t0 + t1));
    float h = max(length(p) - uAtmoGround, 0.0);
    od += (uAtmoRayleigh * exp(-h / uAtmoHR) + vec3(uAtmoMie * 1.11 * exp(-h / uAtmoHM))
         + uAtmoOzone * ozoneDensity(h)) * (t1 - t0);
  }
  // planet shadow with a soft penumbra (sun disc + refraction smear)
  float lit = smoothstep(muH - 0.035, muH + 0.012, mu);
  gl_FragColor = vec4(exp(-od) * lit, 1.0);
}
`,Mt=`
precision highp float;
#define OCTAVES 6
${U}
${O}

uniform float uFace;
uniform float uFaceSize;
uniform float uCloudScale;
uniform float uWeatherTime;

vec3 faceDir(float face, vec2 st) {
  if (face < 0.5) return vec3(1.0, -st.y, -st.x);
  if (face < 1.5) return vec3(-1.0, -st.y, st.x);
  if (face < 2.5) return vec3(st.x, 1.0, st.y);
  if (face < 3.5) return vec3(st.x, -1.0, -st.y);
  if (face < 4.5) return vec3(st.x, -st.y, 1.0);
  return vec3(-st.x, -st.y, -1.0);
}

float fbmN(vec3 p, int oct) {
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

void main() {
  vec2 st = gl_FragCoord.xy / uFaceSize * 2.0 - 1.0;
  vec3 d = normalize(faceDir(uFace, st));
  float t = uWeatherTime;

  // systems are stretched east-west (zonal flow)
  vec3 p = d * uCloudScale * vec3(1.0, 1.7, 1.0) + uSeedOffset * 0.37;

  // two-level evolving swirl warp: fronts curl, cyclones wind up
  vec3 q = vec3(fbmN(p * 0.55 + vec3(0.0, 0.0, t), 3),
                fbmN(p * 0.55 + vec3(5.2, 1.3, -t), 3),
                fbmN(p * 0.55 + vec3(2.8, 7.7, t * 0.7), 3));
  vec3 pw = p + q * 3.2;
  float f = fbmN(pw + vec3(t * 0.3, 0.0, -t * 0.2), 6);
  // frontal bands: long narrow ridges of a second warped field
  float fb = 1.0 - abs(fbmN(pw * 0.7 + vec3(19.1, 7.3, 3.9) - vec3(0.0, t * 0.2, 0.0), 5)) * 5.5;

  // Hadley / Ferrel circulation: cloudy ITCZ and storm tracks, clear
  // subtropical highs
  float lat = asin(clamp(d.y, -1.0, 1.0));
  float cells = cos(lat * 6.0);
  float v = 0.47 + f * 1.6 + max(fb, 0.0) * 0.2 + cells * 0.05;

  // cloud type: tall convective cells (tropics) vs flat stratiform decks
  float type = clamp(0.45 + gnoise(p * 1.6 + 31.0) * 1.3 + (1.0 - abs(d.y)) * 0.25 - 0.12, 0.0, 1.0);

  gl_FragColor = vec4(clamp(v, 0.0, 1.0), type, 0.0, 1.0);
}
`,ce=256,q=9,Ct=.6,Se=Array.from({length:q},(v,e)=>{const t=new S(Math.sin(e*2.4+.3),Math.cos(e*1.7+1.1),Math.sin(e*.9+2)).normalize();return new He().setFromMatrix4(new F().makeRotationAxis(t,.7+e*2.39996))}),Rt=new S,_e=`
precision highp float;
#define OCTAVES 4
${U}
${O}

uniform float uFace;
uniform float uFaceSize;

vec3 shoreFaceDir(float face, vec2 st) {
  if (face < 0.5) return vec3(1.0, -st.y, -st.x);
  if (face < 1.5) return vec3(-1.0, -st.y, st.x);
  if (face < 2.5) return vec3(st.x, 1.0, st.y);
  if (face < 3.5) return vec3(st.x, -1.0, -st.y);
  if (face < 4.5) return vec3(st.x, -st.y, 1.0);
  return vec3(-st.x, -st.y, -1.0);
}

void main() {
  vec2 st = gl_FragCoord.xy / uFaceSize * 2.0 - 1.0;
  float half_ = 1.0 / uFaceSize;
  float hm = 0.0;
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    hm = max(hm, height01(normalize(shoreFaceDir(uFace, st + vec2(float(x), float(y)) * half_))));
  }
  gl_FragColor = vec4(hm, 0.0, 0.0, 1.0);
}
`,Pt=`
precision highp float;
uniform float uLayer;
uniform float uSize;

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

float worleyTile(vec3 p, float F) {
  vec3 q = p * F;
  vec3 i = floor(q);
  vec3 f = fract(q);
  float d = 1.0;
  for (int x = -1; x <= 1; x++)
  for (int y = -1; y <= 1; y++)
  for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 o = hash33(mod(i + g, F) + 13.7);
    vec3 r = g + o - f;
    d = min(d, dot(r, r));
  }
  return 1.0 - clamp(sqrt(d), 0.0, 1.0);
}

float gradTile(vec3 p, float F) {
  vec3 q = p * F;
  vec3 i = floor(q);
  vec3 f = fract(q);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define G(c) dot(hash33(mod(i + c, F)) * 2.0 - 1.0, f - c)
  float v000 = G(vec3(0.0, 0.0, 0.0)), v100 = G(vec3(1.0, 0.0, 0.0));
  float v010 = G(vec3(0.0, 1.0, 0.0)), v110 = G(vec3(1.0, 1.0, 0.0));
  float v001 = G(vec3(0.0, 0.0, 1.0)), v101 = G(vec3(1.0, 0.0, 1.0));
  float v011 = G(vec3(0.0, 1.0, 1.0)), v111 = G(vec3(1.0, 1.0, 1.0));
  #undef G
  return mix(mix(mix(v000, v100, u.x), mix(v010, v110, u.x), u.y),
             mix(mix(v001, v101, u.x), mix(v011, v111, u.x), u.y), u.z);
}

float worleyFbm(vec3 p, float F) {
  return worleyTile(p, F) * 0.625 + worleyTile(p, F * 2.0) * 0.25 + worleyTile(p, F * 4.0) * 0.125;
}

void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = gradTile(p, 4.0) + 0.5 * gradTile(p, 8.0) + 0.25 * gradTile(p, 16.0);
  perlin = clamp(0.5 + perlin * 0.75, 0.0, 1.0);
  float w1 = worleyFbm(p, 4.0);
  // Perlin dilated by Worley: billowy cells with connected bodies
  float pw = clamp((perlin - (w1 - 1.0)) / (2.0 - w1), 0.0, 1.0);
  float low = w1 * 0.625 + worleyFbm(p, 8.0) * 0.25 + worleyFbm(p, 16.0) * 0.125;
  gl_FragColor = vec4(low, pw, 0.0, 1.0);
}
`,Qe=`
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

// 1 when a segment (in the rain layer) crosses the cap of a raining system:
// its endpoints and midpoint against each cap, widened by the segment's span
float rainCapsOnSegment(vec3 a, vec3 b) {
  vec3 da = normalize(a), db = normalize(b), dm = normalize(a + b);
  float span = 1.0 - dot(da, db);
  for (int i = 0; i < MAX_WX; i++) {
    if (i >= uWxCount) break;
    if (uWxC[i].y <= 0.0 || uWxB[i].z > 2.5) continue;
    vec3 c = uWxA[i].xyz;
    float lim = uWxA[i].w - span;
    if (max(dot(da, c), max(dot(db, c), dot(dm, c))) > lim) return 1.0;
  }
  return 0.0;
}

// ---- precipitation shafts between the cloud base and the ground: grey
// curtains under raining clouds. Only marched where the clouds above (or the
// air around a low camera) actually rain. Composited into (L, T).
void cloudRainShafts(vec3 ro, vec3 rd, vec2 px, float sceneT, float camR, float thick, vec2 tIn,
                     float rainSeen, inout vec3 L, inout float T) {
  if (uRainOn > 0.5 && T > 0.02) {
    if (camR < uCloudBottom) rainSeen = max(rainSeen, uRainCam);
    vec2 tb = tIn;
    float a0 = max(tb.x, 0.0), a1 = min(tb.y, sceneT);
    vec2 tg = raySphere(ro, rd, uAtmoGround);
    if (tg.x < tg.y && tg.x > 0.0) a1 = min(a1, tg.x);
    // a ray that passes UNDER raining clouds never met them above: test the
    // segment against the raining systems' caps (analytic, no lookups)
    if (rainSeen <= 0.01 && a1 > a0) rainSeen = rainCapsOnSegment(ro + rd * a0, ro + rd * a1);
    float layer = max(uCloudBottom - uAtmoGround, thick * 0.1);
    if (rainSeen > 0.01 && tb.x < tb.y && a1 > a0) {
      const int RN = 6;
      float rs = (a1 - a0) / float(RN);
      float s = a0 + rs * ign(px + 37.0);
      float Tr = 1.0;
      vec3 Lr = vec3(0.0);
      float sigR = 2.4 / layer;
      vec3 rainTint = uRainColor;
      for (int k = 0; k < RN; k++) {
        vec3 q = ro + rd * s;
        float rq = length(q);
        vec3 dq = q / rq;
        float hr = sat((rq - uAtmoGround) / layer);   // 0 ground .. 1 cloud base
        float pr = cloudRainAt(dq);
        if (pr > 0.01) {
          // shafts: billow noise at the cloud base above, so it runs down
          // the column, slanted by the wind toward the ground
          vec3 dq2 = cloudRotate(dq + shearOffset(dq, (1.0 - hr) * 0.6));
          float n = textureLod(uCloudNoise, dq2 * uCloudBottom * uCloudShapeFreq * 1.6 + uCloudWind * 0.35, 0.0).g;
          float shaft = smoothstep(0.25, 0.65, n + pr * 0.35);
          // light rain evaporates before it lands (virga)
          float reach = smoothstep(0.0, 0.25 + (1.0 - pr) * 0.6, hr);
          float dens = pr * shaft * reach;
          vec3 Sr = (sunIrradiance(q) * (0.06 + 0.2 * (1.0 - pr)) * phaseHG(dot(rd, uSunDir), 0.5) * 4.0
                   + skyIrradiance(q, dq) / PI * 0.55) * rainTint;
          if (uFlashCount > 0) Sr += flashLight(q) * 0.5;
          float st = exp(-dens * sigR * rs);
          Lr += Tr * Sr * (1.0 - st);
          Tr *= st;
        }
        s += rs;
      }
      // composite: the rain is in front of the clouds when the camera is
      // below them, behind them otherwise
      if (camR < uCloudBottom) L = Lr + Tr * L;
      else L += T * Lr;
      T *= Tr;
    }
  }
}
`,Ft=`
precision highp float;
precision highp sampler3D;
${U}
${Q}
${Y}
${de}
${fe}

uniform sampler2D tDepth;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uViewScale;        // rendered view / allocated scene target
uniform float uCloudSilver;     // forward-scattering glow toward the sun
uniform vec2 uCloudRes;         // cloud pass grid over the whole view
uniform float uWaterOn;
uniform float uSeaRadius;
uniform vec2 uCloudOffset;      // this pass covers the cloud shell's screen rect only: its origin
uniform float uCloudSteps;
uniform float uCloudDetail;
uniform vec3 uCloudColor;
uniform vec3 uCloudShadow;

${Qe}

float remap(float v, float a, float b, float c, float d) {
  return c + (v - a) / max(b - a, 1e-5) * (d - c);
}

// The vertical shape of one column, from its weather sample w (cloudWeather:
// cover, type, rain; w.w = column noise). Computed once per raymarch sample
// and reused by its light march.
struct CloudCol { vec4 g; float cov; };

CloudCol cloudColumnOf(vec4 w) {
  CloudCol c;
  c.cov = w.x;
  // vertical profile by cloud type: low stratiform decks, cumulus domes,
  // cumulonimbus filling the shell. (No flat anvil shelf: a thin plateau over
  // the deck reads as a second cloud layer with a shadowed rim.)
  // convective columns top out cell by cell (w.w), so a field reads as
  // separate towers instead of the cover map extruded upward; stratiform
  // decks stay level. Only the top moves: a column's body stays as dense as
  // its neighbours, so no vertical striping shows through translucent sides
  c.g = cloudColumnGradient(w);
  return c;
}

// Density at radius r (0..1) of column c; dr = drifted, sheared direction for
// the billow noise. hf = height fraction in the shell.
float cloudShape(float r, vec3 dr, CloudCol c, bool detail, out float hf) {
  hf = (r - uCloudBottom) / (uCloudTop - uCloudBottom);
  if (hf <= 0.0 || hf >= 1.0) return 0.0;
  float prof = cloudProfile(hf, c.g);
  if (prof <= 0.0) return 0.0;
  float cov = c.cov;

  vec3 pr = dr * r;   // move the detail with the weather
  vec2 n = textureLod(uCloudNoise, pr * uCloudShapeFreq + uCloudWind * 0.35, 0.0).rg;
  float base = sat(remap(n.y, n.x - 1.0, 1.0, 0.0, 1.0));
  // profile BEFORE the coverage remap: each column gets its own top height
  // (cauliflower tops); coverage thresholds the billows so system fringes
  // break into cumulus fields, and scales density so they turn translucent
  float dens = sat(remap(base * prof, 1.0 - cov, 1.0, 0.0, 1.0)) * cov;
  if (!detail || dens <= 0.0) return dens;

  // erosion: wispy bottoms, billowy tops
  float hfb = textureLod(uCloudErosion, pr * uCloudDetailFreq + uCloudWind, 0.0).r;
  float m = mix(hfb, 1.0 - hfb, sat(hf * 4.0));
  return sat(remap(dens, m * 0.8 * uCloudDetail, 1.0, 0.0, 1.0));
}

void main() {
  vec2 px = gl_FragCoord.xy + uCloudOffset;   // pixel on the view's cloud grid
  vec2 uv = px / uCloudRes;
  float depth = textureLod(tDepth, uv * uViewScale, 0.0).x;
  vec4 vp = uInvProj * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  vp /= vp.w;
  vec3 wp = (uCamWorld * vec4(vp.xyz, 1.0)).xyz;
  vec3 ro = uCamPos;
  vec3 rd = normalize(wp - ro);
  float sceneT = depth >= 1.0 ? 1e20 : length(wp - ro);
  float camR = length(ro);
  float thick = uCloudTop - uCloudBottom;

  // The ocean is analytic and absent from tDepth. It still occludes clouds.
  if (uWaterOn > 0.5) {
    vec2 water = raySphere(ro, rd, uSeaRadius);
    if (water.x < water.y && water.y > 0.0) sceneT = min(sceneT, max(water.x, 0.0));
  }

  // cloud shell segment [t0, t1] (empty: t1 <= t0)
  vec2 tOut = raySphere(ro, rd, uCloudTop);
  vec2 tIn = raySphere(ro, rd, uCloudBottom);
  bool hitsIn = tIn.x < tIn.y && tIn.x > 0.0;
  float t0 = 0.0, t1 = -1.0;
  if (tOut.x < tOut.y && tOut.y > 0.0) {
    if (camR > uCloudTop)          { t0 = tOut.x; t1 = hitsIn ? tIn.x : tOut.y; }
    else if (camR > uCloudBottom)  { t0 = 0.0;    t1 = hitsIn ? tIn.x : tOut.y; }
    else                           { t0 = tIn.y;  t1 = tOut.y; }
    t1 = min(t1, sceneT);
  }

  float T = 1.0;
  vec3 L = vec3(0.0);
  float rainSeen = 0.0;   // heaviest precipitation met in the clouds (rain shafts below)
  if (t1 > t0) {
    float len = t1 - t0;
    // step length from the field's finest structure: the erosion detail spans
    // ~0.4 x the shell thickness, a few jittered samples across it resolve it
    // (bench: 3x fewer steps than thick * 0.035 at SSIM > 0.998 vs 64 steps)
    // (the billows' size, not the shell thickness: a thick shell stacks more
    // of them; identical to thick * 0.1 at the default thickness)
    float steps = clamp(len / (0.0625 / uCloudShapeFreq), 12.0, uCloudSteps);
    float ds = len / steps;
    float t = t0 + ds * ign(px);

    // extinction per world unit: a full-thickness dense column is ~OD 14
    float sigma = 14.0 / thick * uCloudDensity;
    float cosT = dot(rd, uSunDir);
    vec3 tint = srgbToLinear(uCloudColor);
    vec3 ambTint = srgbToLinear(uCloudShadow);
    // multiple-scattering octaves (Wrenninge): light survives deep inside,
    // forward lobe gives silver linings, back lobe keeps sides lit. The phase
    // of each octave only depends on the view / sun angle: evaluated once.
    vec3 msPh = vec3(mix(phaseHG(cosT, 0.7), phaseHG(cosT, -0.25), 0.4) + phaseHG(cosT, 0.88) * 0.3 * uCloudSilver,
                     mix(phaseHG(cosT, 0.35), phaseHG(cosT, -0.125), 0.4) * 0.5,
                     mix(phaseHG(cosT, 0.175), phaseHG(cosT, -0.0625), 0.4) * 0.25);
    // powder darkening (crevices the light has not diffused into) eases off
    // looking toward the sun, where thin edges glow instead
    float powderView = 1.0 - 0.7 * sat(cosT);
    float lightning = float(uFlashCount > 0);

    for (int i = 0; i < ${Ke}; i++) {
      if (float(i) >= steps || T < 0.01) break;
      vec3 p = ro + rd * t;
      float r = length(p);
      float hf = (r - uCloudBottom) / thick;
      if (hf > 0.0 && hf < 1.0) {
        // one weather lookup per sample, reused by the light march (the sun
        // ray crosses the thin shell within a texel or two of the field)
        vec3 d = p / r;
        vec4 w = cloudWeather(d, hf);
        float dens = 0.0;
        CloudCol col = CloudCol(vec4(0.0), 0.0);
        // the billows ride a little of the shear (the cover outline leans
        // fully); its direction barely changes along the light march
        vec3 sh = shearOffset(d, 0.3);
        if (w.x > 0.01) {
          vec3 drs = cloudRotate(d + sh * hf);
          // per-column tower height: Worley cells about as wide as the shell
          // is thick, sampled at the base radius so it is constant up a
          // column (inside a system cloudWeather already fetched it). It only
          // moves the top ramp, which never starts below half the column's
          // top: lower samples skip the tap (any value gives the same density)
          if (w.w < 0.0) {
            vec4 g0 = cloudGradient(w.y, w.x);
            w.w = hf > min(g0.z, g0.w * 0.49) - 0.02
              ? textureLod(uCloudNoise, cloudRotate(d + sh * (hf / 0.3)) * uCloudBottom * uCloudCellFreq + uCloudWind * 0.2, 0.0).r : 0.5;
          }
          col = cloudColumnOf(w);
          dens = cloudShape(r, drs, col, true, hf);
        }
        if (dens > 0.003) {
          rainSeen = max(rainSeen, w.z);
          // rain clouds are heavier and darker (big drops absorb and scatter
          // forward): denser, greyer
          float heavy = 1.0 + w.z * 0.9;
          // light march toward the sun (cone-ish growing steps); none on
          // the night side, where there is no sunlight to attenuate
          vec3 sunC = sunIrradiance(p);
          float odL = 0.0;
          if (max(sunC.r, max(sunC.g, sunC.b)) > 1e-4) {
            float ls = thick * 0.06;
            vec3 lp = p;
            for (int j = 0; j < 5; j++) {
              lp += uSunDir * ls;
              float rl = length(lp);
              float hj = (rl - uCloudBottom) / thick;
              vec3 dl = cloudRotate(lp / rl + sh * sat(hj));
              odL += cloudShape(rl, dl, col, j < 2, hj) * ls;
              ls *= 1.6;
            }
          }
          odL *= sigma * heavy;

          float ms = dot(msPh, exp(-odL * vec3(1.0, 0.55, 0.3025)));
          // powder: dark crevices where light has not diffused in yet
          float powder = 1.0 - exp(-dens * sigma * thick * 0.15);
          // sky light: less of the dome reaches deep under a tall top
          float skyVis = mix(0.4, 1.0, sat(hf / max(col.g.w, 0.05)));
          vec3 amb = skyIrradiance(p, d) / PI * skyVis * ambTint * mix(1.0, 0.45, w.z);
          // light bounced off the sunlit ground below the bases
          vec3 bounce = sunC * (max(dot(d, uSunDir), 0.0) * 0.05 * (1.0 - hf));
          vec3 S = (sunC * ms * mix(1.0, mix(0.45, 1.0, powder), powderView) * 2.8 + amb * 1.1 + bounce)
                 * tint * mix(vec3(1.0), uRainColor * 0.55, w.z * 0.85 * (1.0 - hf * 0.75));
          if (lightning > 0.5) S += flashLight(p) * tint;

          float Tr = exp(-dens * sigma * heavy * ds);
          L += T * S * (1.0 - Tr);
          T *= Tr;
        }
      }
      t += ds;
    }
  }

  cloudRainShafts(ro, rd, px, sceneT, camR, thick, tIn, rainSeen, L, T);
  gl_FragColor = vec4(L, T);
}
`,Lt=`
precision highp float;
precision highp sampler3D;
${U}
${Q}
${Y}
${de}
${fe}

uniform sampler2D tDepth;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uViewScale;
uniform float uCloudSilver;
uniform vec2 uCloudRes;
uniform float uWaterOn;
uniform float uSeaRadius;
uniform vec2 uCloudOffset;
uniform float uCloudSteps;
uniform float uCloudPixelAngle;   // radians per pixel of the cloud grid
uniform vec3 uCloudColor;
uniform vec3 uCloudShadow;

${Qe}

// Henyey-Greenstein normalised to 1 for isotropic scattering
float cv2Phase(float mu, float g) {
  float g2 = g * g;
  return (1.0 - g2) / pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5);
}

void main() {
  vec2 px = gl_FragCoord.xy + uCloudOffset;
  vec2 uv = px / uCloudRes;
  float depth = textureLod(tDepth, uv * uViewScale, 0.0).x;
  vec4 vp = uInvProj * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  vp /= vp.w;
  vec3 wp = (uCamWorld * vec4(vp.xyz, 1.0)).xyz;
  vec3 ro = uCamPos;
  vec3 rd = normalize(wp - ro);
  float sceneT = depth >= 1.0 ? 1e20 : length(wp - ro);
  float camR = length(ro);
  float thick = uCloudTop - uCloudBottom;

  if (uWaterOn > 0.5) {
    vec2 water = raySphere(ro, rd, uSeaRadius);
    if (water.x < water.y && water.y > 0.0) sceneT = min(sceneT, max(water.x, 0.0));
  }

  vec2 tOut = raySphere(ro, rd, uCloudTop);
  vec2 tIn = raySphere(ro, rd, uCloudBottom);
  bool hitsIn = tIn.x < tIn.y && tIn.x > 0.0;
  float t0 = 0.0, t1 = -1.0;
  if (tOut.x < tOut.y && tOut.y > 0.0) {
    if (camR > uCloudTop)          { t0 = tOut.x; t1 = hitsIn ? tIn.x : tOut.y; }
    else if (camR > uCloudBottom)  { t0 = 0.0;    t1 = hitsIn ? tIn.x : tOut.y; }
    else                           { t0 = tIn.y;  t1 = tOut.y; }
  }

  float T = 1.0;
  vec3 L = vec3(0.0);
  float rainSeen = 0.0;
  // the unclipped crossing sets the sample spacing; the opaque scene only
  // shortens the march (respacing per pixel would make the field jump at
  // terrain silhouettes)
  float tEnd = min(t1, sceneT);
  if (t1 > t0 && tEnd > t0) {
    float len = t1 - t0;
    // equal slices of the crossing, at least ~24 across the layer's depth;
    // a camera inside the layer starts fine and grows its steps with distance
    // LOD: no slice finer than ~0.8 pixel footprints at the layer (an
    // orbital view needs far fewer than a camera in the clouds)
    float foot0 = max(t0, 0.0) * uCloudPixelAngle;
    float steps = clamp(len / max(thick / 24.0, foot0 * 0.8), 12.0, uCloudSteps);
    float dtSlice = len / steps;
    float dtMin = thick / (steps * 0.383);
    float lodScale = uV2NoiseFreq * 86.0;
    float wlodScale = uV2WeatherFreq * float(${$e});

    float mu = dot(rd, uSunDir);
    float ph = mix(cv2Phase(mu, 0.72), cv2Phase(mu, -0.22), 0.38);
    // Silver Lining scales only the forward peak (1 = physical lobe)
    ph = min(ph, 1.2) + max(ph - 1.2, 0.0) * clamp(uCloudSilver, 0.0, 2.0);
    float phSoft = mix(ph, 1.0, 0.65);
    vec3 tint = srgbToLinear(uCloudColor);
    vec3 ambTint = srgbToLinear(uCloudShadow) * 1.35;
    float lightStep = thick * 0.0281;
    float sigma = uV2Sigma;
    float lightning = float(uFlashCount > 0);

    // camera inside the layer: fine near the eye, coarse toward the horizon
    bool inLayer = camR <= uCloudTop && camR >= uCloudBottom;
    float t = t0 + (inLayer ? min(dtSlice, max(dtMin, t0 * 0.032)) : dtSlice) * ign(px);
    vec3 lit = vec3(0.0);
    for (int i = 0; i < ${Ke}; i++) {
      if (float(i) >= steps || t >= tEnd || T < 0.012) break;
      float stride = inLayer ? min(dtSlice, max(dtMin, t * 0.032)) : dtSlice;
      float dt = min(stride, tEnd - t);
      vec3 p = ro + rd * (t + dt * 0.5);
      float r = length(p);
      float hf = (r - uCloudBottom) / thick;
      if (hf > 0.0 && hf < 1.0) {
        vec3 d = p / r;
        // the planet weather, once per sample (reused by the light march)
        vec4 gw = cloudWeather(d, hf);
        float foot = t * uCloudPixelAngle;
        float lod = clamp(log2(max(stride, foot) * lodScale), 0.0, 5.0);
        float wlod = clamp(log2(foot * wlodScale * 0.7), 0.0, 5.0);
        // erosion taps only where they are larger than the sample footprint
        float dn = cloudV2Density(p, r, hf, gw, lod, wlod, lod < 3.5);
        if (dn > 0.0) {
          rainSeen = max(rainSeen, gw.z);
          // rain clouds are heavier and greyer
          float heavy = 1.0 + gw.z * 0.9;
          // The sun march is the expensive part. Once most of the pixel is
          // resolved the remaining samples weigh little: they reuse the last
          // lighting, dimmed as they sit deeper in the cloud.
          if (T > 0.22 || lit == vec3(0.0)) {
            vec3 sunC = sunIrradiance(p);
            float od = 0.0;
            // night side: no sunlight to march toward
            if (max(sunC.r, max(sunC.g, sunC.b)) > 1e-4) {
              // LOD: seen from far (the footprint spans much of the layer),
              // three longer steps cover the same distance as six
              bool farL = foot > thick * 0.08;
              float ls = farL ? lightStep * 2.2 : lightStep;
              float grow = farL ? 2.4 : 1.6;
              vec3 lp = p;
              for (int j = 0; j < 6; j++) {
                if (farL && j >= 3) break;
                lp += uSunDir * ls;
                float rl = length(lp);
                float hj = (rl - uCloudBottom) / thick;
                od += cloudV2Density(lp, rl, hj, gw, max(lod, 1.0 + float(j) * 0.5), wlod, j < 2 && !farL) * ls;
                ls *= grow;
              }
            }
            od *= sigma * heavy;
            // direct + two wider, deeper-reaching scattering orders
            float lum = exp(-od) * ph + 0.34 * exp(-od * 0.26) * phSoft + 0.11 * exp(-od * 0.06);
            vec3 amb = skyIrradiance(p, d) / PI * mix(0.55, 1.35, hf) * ambTint * exp(-dn * 0.6)
                     * mix(1.0, 0.45, gw.z);
            // light bounced off the sunlit ground below the bases
            vec3 bounce = sunC * (max(dot(d, uSunDir), 0.0) * 0.05 * (1.0 - hf));
            lit = (sunC * lum * 0.3 + amb + bounce) * tint
                * mix(vec3(1.0), uRainColor * 0.55, gw.z * 0.85 * (1.0 - hf * 0.75));
            if (lightning > 0.5) lit += flashLight(p) * tint;
          } else {
            lit *= 0.86;
          }
          float Tr = exp(-dn * sigma * heavy * dt);
          L += T * (1.0 - Tr) * lit;
          T *= Tr;
        }
      }
      t += stride;
    }
  }

  cloudRainShafts(ro, rd, px, sceneT, camR, thick, tIn, rainSeen, L, T);
  gl_FragColor = vec4(L, T);
}
`,j=`
precision highp float;
#define OCTAVES 4
${U}
${O}
${Q}
${Y}
${de}
${fe}
${lt}
${ut}
${ct}

uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform sampler2D tClouds;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uViewScale;        // rendered view / allocated scene target
uniform float uPixelAngle;
uniform float uMode;            // 0 planet, 1 gas, 2 star
uniform float uHDROut;          // 1 = write linear HDR (bloom follows)
uniform float uWaterOn;
uniform float uCloudsOn;
uniform float uExposure;
uniform vec2 uCloudTexel;
uniform vec2 uCloudUV;          // view -> cloud target UV scale
uniform vec2 uCloudOffset;      // the cloud rect's origin in the cloud target (UV)
uniform vec2 uCloudMax;         // last texel centre of the rect (UV)
uniform float uLinearOut;       // embed: 0 tone map + sRGB, 1 linear HDR, 2 tone map (sRGB target encodes)

uniform float uSeaRadius;
uniform samplerCube uShoreMap;   // conservative coarse height (shore map)
uniform float uWaveSize;
uniform float uWaveHeight;
uniform float uWaveSpeed;
uniform float uWaterSpec;
uniform float uFoamWidth;
uniform float uFoamAmount;
uniform float uWhitecaps;
uniform float uWaterEmissive;

varying vec2 vUv;

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

// ---- stars: point sources with sub-pixel gaussian footprints ---------------
vec3 starField(vec3 rd) {
  vec3 col = vec3(0.0);
  for (int l = 0; l < DYN(3); l++) {
    float N = 70.0 * pow(1.9, float(l));
    vec3 q = rd * N + float(l) * 31.7;
    vec3 cell = floor(q);
    if (hash13(cell + 7.0) > 0.045) continue;
    vec3 sp = cell + 0.3 + 0.4 * vec3(hash13(cell + 1.3), hash13(cell + 2.7), hash13(cell + 5.1));
    vec3 sd = normalize(sp - float(l) * 31.7);
    float px = length(cross(sd, rd)) / uPixelAngle;
    float mag = pow(hash13(cell + 9.1), 10.0) * 5.0 + 0.06;
    mag /= 1.0 + float(l) * 0.8;
    float temp = hash13(cell + 3.3);
    vec3 tint = mix(vec3(1.0, 0.72, 0.5), vec3(0.62, 0.78, 1.0), temp);
    tint = mix(tint, vec3(1.0), 0.45);
    col += tint * mag * exp(-px * px * 1.4);
  }
  // faint galactic band
  vec3 gp = normalize(vec3(0.35, 0.82, -0.45));
  float band = exp(-pow(dot(rd, gp) / 0.22, 2.0));
  // off the band its dust is far below one display level: skip the noise
  if (band > 0.01) {
    float dust = 0.5 + 0.5 * gnoise(rd * 9.0) + 0.25 * gnoise(rd * 23.0);
    col += vec3(0.55, 0.6, 0.75) * band * dust * 0.012;
  }
  return col * 0.25;
}

vec3 sunDisc(vec3 rd) {
  float c = dot(rd, uSunDir);
  float disc = smoothstep(0.999965, 0.999985, c) * 300.0;
  float th2 = max(2.0 * (1.0 - c), 0.0);           // ~angle^2
  float glow = exp(-th2 / 1.2e-4) * 2.5 + exp(-th2 / 4e-3) * 0.05;
  return vec3(1.0, 0.97, 0.92) * (disc + glow) * uSunIntensity;
}

// ---- single-scattering atmosphere along the view ray -----------------------
vec3 atmosphere(vec3 ro, vec3 rd, float tMax, out vec3 transmittance) {
  transmittance = vec3(1.0);
  if (uAtmoOn < 0.5) return vec3(0.0);
  vec2 ta = raySphere(ro, rd, uAtmoTop);
  if (ta.x > ta.y || ta.y < 0.0) return vec3(0.0);
  float t0 = max(ta.x, 0.0);
  float t1 = min(ta.y, tMax);
  if (t1 <= t0) return vec3(0.0);

  const int N = 24;
  float ds = (t1 - t0) / float(N);
  float jit = ign(gl_FragCoord.xy + 17.0);
  // optical depths and sums in units of ds (scaled once at the end)
  vec3 od = vec3(0.0);
  vec3 sumR = vec3(0.0), sumM = vec3(0.0);
  vec3 sumMS = vec3(0.0);
  for (int i = 0; i < DYN(N); i++) {
    float t = t0 + (float(i) + jit) * ds;
    vec3 p = ro + rd * t;
    float r = length(p);
    float h = max(r - uAtmoGround, 0.0);
    float dR = exp(-h / uAtmoHR);
    float dR2 = dR * dR;
    float dM = dR2;                       // exp(-h / uAtmoHM): HM = HR / 2 (Planet)
    vec3 stepOD = uAtmoRayleigh * dR + vec3(uAtmoMie * 1.11 * dM) + uAtmoOzone * ozoneDensity(h);
    vec3 view = exp(-(od + stepOD * 0.5) * ds);
    vec3 sunT = atmoTransmittance(r, dot(p, uSunDir) / r);
    vec3 w = view * sunT;
    sumR += dR * w;
    sumM += dM * w;
    // light scattered more than once: isotropic, lit by the softened
    // sunlight around the sample (it still reaches into the twilight)
    float dayS = smoothstep(-0.25, 0.3, dot(p, uSunDir) / r);
    sumMS += (uAtmoRayleigh * dR + vec3(uAtmoMie * dM)) * view * sqrt(sunT) * dayS;
    od += stepOD;
  }
  sumR *= ds;
  sumM *= ds;
  sumMS *= ds;
  transmittance = exp(-od * ds);
  float mu = dot(rd, uSunDir);
  vec3 E = vec3(SUN_E * uSunIntensity);
  // multiple scattering (~the second and later orders): brightens and
  // whitens the sky seen from the ground, most toward the horizon
  vec3 ms = sumMS * mix(vec3(1.0), uSkyTint, 0.45) * (0.42 / (4.0 * PI));
  return E * (uAtmoRayleigh * sumR * phaseRayleigh(mu) + uAtmoMie * sumM * phaseHG(mu, 0.76) + ms);
}

// transmittance of the air between the camera and a point P on its view ray,
// from the transmittance LUT (to-space ratios, taken along whichever way of
// the ray leaves the planet)
vec3 airBetween(vec3 ro, vec3 P, vec3 rd) {
  float rC = length(ro), rP = length(P);
  vec3 a, b;
  if (dot(P, rd) >= 0.0) { a = atmoTransmittance(rC, dot(ro, rd) / rC); b = atmoTransmittance(rP, dot(P, rd) / rP); }
  else { a = atmoTransmittance(rP, -dot(P, rd) / rP); b = atmoTransmittance(rC, -dot(ro, rd) / rC); }
  return clamp(a / max(b, vec3(1e-4)), 0.0, 1.0);
}

// ---- ocean -----------------------------------------------------------------
// Waves: 6 octaves of gradient noise in WORLD units (wavelengths are to
// scale). Deep-water dispersion: long waves travel faster. Octaves smaller
// than ~2 px fold their slope variance into the GGX roughness, so from orbit
// the ocean shows a broad, correct sun glint; up close, individual waves.
// The finer octaves (ripples, seen only up close) are gradient noise too,
// evaluated relative to the camera: planet-scale coordinates times ripple
// frequencies (~1e6) are float noise. Per octave the CPU gives, in double
// precision, the noise-space point under the camera (skewed for the simplex
// lattice) split into its lattice cell (mod 4096) and fraction, and the
// linear map from a camera-relative offset into noise space (frequency and
// a per-octave rotation that keeps the lattices from lining up).
#define RIPPLE_OCTAVES 9
#define RIPPLE_GAIN 2.2
#define SHORE_SIZE ${ce}
uniform vec3 uRippleCell[RIPPLE_OCTAVES];
uniform vec3 uRippleFrac[RIPPLE_OCTAVES];
uniform mat3 uRippleMap[RIPPLE_OCTAVES];
uniform vec3 uRippleWind;       // the wind direction at the camera
uniform vec3 uRippleUp;         // the vertical at the camera

// Simplex gradient noise (4 corners: about half the cost of the lattice
// noise, and no axis-aligned grid) at the SKEWED lattice point cell + u
// (cell integer-valued, u small). The lattice repeats every 4096 cells
// (the CPU wraps the camera's cell: the hash wraps with it). Returns the
// value (~gnoise's range) and its gradient w.r.t. the unskewed coordinates.
vec4 rippleNoise(vec3 cell, vec3 u) {
  vec3 iu = floor(u);
  vec3 g = u - iu;
  vec3 x0 = g - (g.x + g.y + g.z) * (1.0 / 6.0);
  // which simplex of the skewed cube: the rank order of x0's components
  vec3 s = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - s;
  vec3 i1 = min(s, l.zxy);
  vec3 i2 = max(s, l.zxy);
  vec3 x1 = x0 - i1 + 1.0 / 6.0;
  vec3 x2 = x0 - i2 + 2.0 / 6.0;
  vec3 x3 = x0 - 0.5;
  // corner gradients: the hash of the wrapped lattice index
  vec3 c0 = mod(cell + iu, 4096.0);
  vec3 c1 = mod(cell + iu + 1.0, 4096.0);
  vec3 g0 = hash33(c0);
  vec3 g1 = hash33(mix(c0, c1, i1));
  vec3 g2 = hash33(mix(c0, c1, i2));
  vec3 g3 = hash33(c1);
  vec4 t = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  vec4 t2 = t * t;
  vec4 t4 = t2 * t2;
  vec4 gx = vec4(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));
  float v = dot(t4, gx);
  vec4 w = -8.0 * t2 * t * gx;
  vec3 d = t4.x * g0 + t4.y * g1 + t4.z * g2 + t4.w * g3
         + w.x * x0 + w.y * x1 + w.z * x2 + w.w * x3;
  return vec4(v, d) * 52.0;
}

// Pr = P - camera (exact: the caller's rd * t, not a difference of
// planet-scale positions)
// lace: a fine ridged web from the ripple octaves (metres to decimetres)
// for the surf's foam up close: x = the web (~0.42 on average), y = how
// much of it is resolved (0 from afar).
vec3 oceanNormal(vec3 P, vec3 Pr, vec3 N, float fp, float wind, out float rough, out float crest, out vec2 lace) {
  float t = uTime * uWaveSpeed;
  vec3 windDir = normalize(cross(vec3(0.0, 1.0, 0.0), N) + vec3(1e-4, 0.0, 0.0));
  vec3 slope = vec3(0.0);
  float lost = 0.0;
  crest = 0.0;
  float wl = max(uWaveSize, 0.01);
  float amp = 1.0;
  // the fine ripples come in patches (gusts ruffle the surface in places)
  float patches = 0.0;
  vec3 dW = vec3(0.0), dN = vec3(0.0);
  float laceSum = 0.0, laceW = 0.0;
  for (int i = 0; i < DYN(RIPPLE_OCTAVES + 6); i++) {
    float f = 1.0 / wl;
    // LOD: octaves under ~3 px fold into the roughness (the glint keeps
    // their slope variance; evaluating them only adds shimmer)
    float fade = 1.0 - smoothstep(0.12, 0.32, f * fp);
    if (fade <= 0.0) {
      // sub-pixel octave (and all finer ones): only its slope variance
      // survives, folded into the roughness
      lost += amp * amp;
      wl *= 0.53;
      amp *= 0.9;
      continue;
    }
    float travel = sqrt(wl) * t * 0.9;
    vec3 g;
    float nx = 0.0;
    if (i < 6) {
      vec3 q = (P - windDir * travel) * f + float(i) * vec3(7.13, 3.31, 5.97)
             + N * (t * 0.22 * sqrt(uWaveSize * f));
      vec4 n = gnoised(q);
      nx = n.x;
      // squash along the wind so crests run across it
      g = n.yzw - windDir * dot(n.yzw, windDir) * 0.35;
    } else {
      // ripples: irregular gradient noise (no regular wave trains: those
      // read as a grid), crests squashed across the wind, in gusty patches
      if (patches == 0.0) {
        patches = 0.45 + 0.55 * sat(0.5 + gnoise(P * (0.35 * f) + vec3(t * 0.02, 0.0, 0.0)) * 1.2);
        // how far the wind and the vertical have turned from the camera's
        dW = windDir - uRippleWind;
        dN = N - uRippleUp;
      }
      int k = i - 6;
      mat3 A = uRippleMap[k];
      // the same domain as the octaves above: (P - wind * travel + N * lift)
      // through f * R_k, the camera's share added on the CPU
      float lift = t * 0.22 * sqrt(uWaveSize * wl);
      vec3 q = A * (Pr - dW * travel + dN * lift);
      vec4 n = rippleNoise(uRippleCell[k], uRippleFrac[k] + q + (q.x + q.y + q.z) * (1.0 / 3.0));
      // d/dP = A^T grad, per unit of this octave's frequency
      vec3 gw = (n.yzw * A) * wl;
      g = (gw - windDir * dot(gw, windDir) * 0.35) * (RIPPLE_GAIN * patches);
      if (k < 6) {
        float r = sat(1.0 - abs(n.x) * 2.4);
        laceSum += r * r * fade;
        laceW += fade;
      }
    }
    // the long swell is gentle: most of the surface's slope is in the
    // short waves and ripples (no broad dark smears up close)
    float shape = mix(0.35, 1.0, smoothstep(0.0, 4.0, float(i)));
    slope += g * (amp * fade * shape);
    lost += amp * amp * shape * shape * (1.0 - fade);
    if (i < 2) crest += nx * fade * (i == 0 ? 0.7 : 0.45);
    wl *= 0.53;
    amp *= 0.9;
  }
  lace = vec2(laceW > 0.0 ? laceSum / laceW : 0.42, laceW / 6.0);
  float steep = uWaveHeight * 0.16 * mix(0.3, 1.0, wind);
  slope -= N * dot(slope, N);
  rough = sqrt(0.0016 + lost * steep * steep * 0.9);
  return normalize(N - slope * steep);
}

// lacy foam texture (ridged noise webs), footprint-filtered to its mean
float foamPattern(vec3 P, float fp, float t) {
  float s = 0.0, wsum = 0.0;
  float f = 1.0 / max(uWaveSize * 0.28, 0.005);
  float a = 1.0;
  for (int i = 0; i < DYN(5); i++) {
    float fade = 1.0 - smoothstep(0.18, 0.45, f * fp);
    float n = 0.0;
    if (fade > 0.0) {
      n = 1.0 - abs(gnoise(P * f + vec3(t * 0.05, t * 0.03, 0.0) + float(i) * 11.7) * 2.2);
      n = clamp(n, 0.0, 1.0);
      n *= n;
    }
    s += a * mix(0.42, n, fade);
    wsum += a;
    f *= 2.4;
    a *= 0.6;
  }
  return s / wsum;
}

// paintHeight with explicit LOD fetches: an implicit-derivative texture()
// inside a branch makes the compiler flatten the branch (D3D), and every
// pixel would pay the height field behind it
float paintHeightLod(vec3 d) {
  if (uPaintActive < 0.5) return 0.0;
  vec3 fuv = paintFaceUV(d);
  vec2 p = fuv.xy * uPaintResolution;
  vec2 lo = floor(p), hi = min(lo + 1.0, vec2(uPaintResolution)), t = p - lo;
  float side = uPaintResolution + 1.0;
  vec2 scale = vec2(side, side * 2.0);
  vec2 shift = vec2(0.5);
  float a = textureLod(uPaintFaces, vec3((lo + shift) / scale, fuv.z), 0.0).r;
  float b = textureLod(uPaintFaces, vec3((vec2(hi.x, lo.y) + shift) / scale, fuv.z), 0.0).r;
  float c = textureLod(uPaintFaces, vec3((vec2(lo.x, hi.y) + shift) / scale, fuv.z), 0.0).r;
  float e = textureLod(uPaintFaces, vec3((hi + shift) / scale, fuv.z), 0.0).r;
  return mix(mix(a, b, t.x), mix(c, e, t.x), t.y);
}

// The ground's slope (tangential gradient of its radius): one difference
// of the height a few metres uphill, the uphill way from the coarse shore
// map. Cheaper than the analytic gradient (or a second difference), and
// smoother than the height's float noise (steps between ~2 m blocks).
// r0: the radius at dir; fp: the pixel footprint there.
vec3 groundSlope(vec3 dir, float r0, float fp) {
  vec3 t1 = normalize(cross(dir, abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 t2 = cross(dir, t1);
  float e = 2.0 / float(SHORE_SIZE);
  vec2 g = vec2(textureLod(uShoreMap, dir + t1 * e, 0.0).r - textureLod(uShoreMap, dir - t1 * e, 0.0).r,
                textureLod(uShoreMap, dir + t2 * e, 0.0).r - textureLod(uShoreMap, dir - t2 * e, 0.0).r);
  vec3 up = dot(g, g) > 1e-12 ? normalize(t1 * g.x + t2 * g.y) : t1;
  float d = max(uMetre * 16.0, fp * 2.0);
  vec3 dk = normalize(dir + up * (d / r0));
  return up * ((uRadius + terrainHeight(dk) + paintHeightLod(dk) - r0) / d);
}

// the shore map's (conservative) highest ground around a direction
float shoreMapRadius(vec3 dir) {
  return uRadius + textureLod(uShoreMap, dir, 0.0).r * uHeightScale + paintHeightLod(dir);
}

// Foam widths, across the shore (horizontal world units): the swash line
// at the water's edge, the surf zone below it. At least a pixel or two:
// from afar the coast keeps a thin highlight.
float foamScale() { return 0.5 + uFoamWidth * 2.0; }   // 1 at the default width
float swashWidth(float fp) { return max(uMetre * 4.0 * foamScale(), fp * 1.2); }
float surfWidth(float fp) { return max(uMetre * 60.0 * foamScale(), fp * 2.0); }
// the deepest water the surf reaches: waves break in a few metres
float surfMaxDepth() { return uMetre * 3.5 * foamScale(); }

// Shore foam needs the exact ground under the water point; open water (the
// shore map's highest nearby ground is well under the deepest foam) skips it.
// fp: the footprint at the water point.
bool shoreNear(vec3 N, float fp) {
  // (the foam widths are across the shore: as a depth, at most a steep
  // shore's worth of them)
  return uSeaRadius - shoreMapRadius(N) < max(surfMaxDepth(), swashWidth(fp) * 0.3) + uHeightScale * 0.02;
}

// Irregularity along the water's edge, metres across (~[-1, 1]). It also
// hides the exact height's float noise: the height field at planet scale is
// constant over blocks of ~2 m and steps between them.
float shoreFray(vec3 P) {
  return gnoise(P * (1.0 / (uMetre * 1.7))) * 0.6 + gnoise(P * (1.0 / (uMetre * 7.0)) + 3.7) * 0.5;
}

// Ground just above the waterline: wet sand, darker than dry (water fills
// the pores) under a thin film that mirrors the sky at grazing angles.
// dry: the dry ground's radiance; hAbove / slope: its height above the sea
// and slope; skyI: sky irradiance on the flat ground.
vec3 wetGround(vec3 P, vec3 N, vec3 V, vec3 dry, float hAbove, float slope, float fp, vec3 skyI) {
  float wW = uMetre * 8.0 * foamScale();
  float x = hAbove / max(slope, 0.004) + shoreFray(P) * uMetre * 2.0;
  // (the swash runs up a metre at most, however flat the beach)
  float wet = (1.0 - smoothstep(wW * 0.3, wW, x)) * (1.0 - smoothstep(uMetre * 0.6, uMetre * 1.2, hAbove));
  // (from afar, a band thinner than a pixel only tints it)
  wet *= min(wW / max(fp, 1e-6), 1.0);
  if (wet <= 0.0) return dry;
  float NoV = max(dot(N, V), 0.02);
  float F = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 sky = skyI / PI * (1.0 + 2.5 * pow(1.0 - NoV, 4.0));
  return dry * mix(1.0, 0.62, wet) + sky * (F * 0.25 * wet * wet);
}

// Ground at the water's edge, at P. dH: how far (across) the mesh point
// shaded in scene lies from P. Where the mesh dips under the sea, the ray
// meets the true ground just short of the water point: seen steeply, the
// mesh point behind is right below and its shading stands; at a grazing
// angle it is far beyond (seabed, or nothing): sand instead. Within a few
// decimetres of the sea level the terrain's own sea / land switch is no
// better than the height's float noise (seabed-shaded patches on dry
// ground): sand there too.
vec3 waterlineLand(vec3 P, vec3 N, vec3 rd, float dH, float fp, vec3 scene, vec4 ground, vec3 sunI, vec3 skyI) {
  float hA = max(ground.x - uSeaRadius, 0.0);
  float keep = (1.0 - smoothstep(uMetre * 2.0 + fp, uMetre * 8.0 + fp * 3.0, dH))
             * smoothstep(uMetre * 0.1, uMetre * 0.3, hA);
  // (lit like the terrain: by the exact ground's normal)
  vec3 ng = normalize(N - ground.yzw);
  vec3 sand = lin(uColSand) * (sunI * toonShade(max(dot(ng, uSunDir), 0.0)) + skyI * (0.62 + 0.38 * dot(ng, N))) / PI;
  return wetGround(P, N, -rd, mix(sand, scene, keep), hA, length(ground.yzw), fp, skyI);
}

// ground: the exact ground under the water point, radius and slope (x < 0:
// open water, not evaluated). sunI / skyI: the light at the water point.
vec3 shadeOcean(vec3 ro, vec3 rd, float tW, float tExit, float sceneT, bool noFloor, vec3 seabed, vec4 ground,
                vec3 sunI, vec3 skyI) {
  // A distant island or the far side of the planet can be beyond the ray's
  // water interval. It is not this water column's seabed: using its radius
  // produces zero depth and paints shoreline foam across open ocean.
  noFloor = noFloor || sceneT >= tExit;
  vec3 Pr = rd * tW;
  vec3 P = ro + Pr;
  vec3 N = normalize(P);
  vec3 V = -rd;
  float NoVm = max(dot(N, V), 0.02);
  // footprint: stretched along the view at grazing angles, but only
  // partly (the across-view axis still resolves the ripples)
  float fp = max(tW * uPixelAngle, 1e-5) / sqrt(sqrt(NoVm));
  float t = uTime * uWaveSpeed;
  vec3 L = uSunDir;
  float muS = max(dot(N, L), 0.0);

  // calm / rough regions — visible from orbit as texture in the sun glint
  float wind = sat(0.55 + (gnoise(P * (5.0 / uRadius) + uSeedOffset * 0.2)
                         + 0.5 * gnoise(P * (13.0 / uRadius) + 3.1)) * 1.1);

  float rough, crest;
  vec2 lace;
  vec3 n = oceanNormal(P, Pr, N, fp, wind, rough, crest, lace);
  float NoV = max(dot(n, V), 1e-3);

  // water column: Beer-Lambert along the view path through the real depth,
  // sunlight attenuated on its way down to the seabed; single scattering
  // gives the deep-water body colour
  float pathLen = max((noFloor ? tExit : sceneT) - tW, 0.0);
  float vDepth = noFloor ? 1e4 : max(uSeaRadius - length(ro + rd * sceneT), 0.0);
  vec3 Tv = exp(-uWaterAbsorb * pathLen);
  vec3 Td = exp(-uWaterAbsorb * vDepth / max(muS, 0.12));
  vec3 bodyAlb = srgbToLinear(uColDeep);
  vec3 lightIn = (sunI * muS + skyI) / PI;
  vec3 refr = (noFloor ? vec3(0.0) : seabed * Tv * Td) + bodyAlb * lightIn * (1.0 - Tv);
  float depth = max(uSeaRadius - ground.x, 0.0);
  // Shallow water seen at a grazing angle: the mesh point behind (its error
  // is metres) can lie far beyond the true seabed, the ray passing over the
  // mesh's dips: near sand here, far silt there, triangle by triangle. There
  // the seabed is the exact depth under P instead: sand, with its caustics.
  // Seen steeply, the mesh point is right below and its own shading stands.
  float sink = max(-dot(rd, N), 0.0);
  float exact = ground.x < 0.0 ? 0.0
              : (1.0 - smoothstep(uMetre * 4.0, uMetre * 20.0, depth)) * (noFloor ? 1.0 : 1.0 - smoothstep(0.25, 0.7, sink));
  if (exact > 0.0) {
    // (a level seabed, and a floor on the descent: at a grazing angle the
    // path would hinge on centimetres of depth, and the exact height is
    // only that good in ~2 m blocks)
    float l = min(depth / max(sink, 0.08), max(tExit - tW, 0.0));
    float caus = seabedCaustics(P + rd * l, fp, depth);
    vec3 bed = lin(uColSand) * (sunI * muS * (1.0 + caus) + skyI) / PI;
    vec3 Tv2 = exp(-uWaterAbsorb * l);
    vec3 Td2 = exp(-uWaterAbsorb * depth / max(muS, 0.12));
    refr = mix(refr, bed * Tv2 * Td2 + bodyAlb * lightIn * (1.0 - Tv2), exact);
  }

  // reflection: sky dome (brighter toward the horizon) + GGX sun glint
  vec3 R = reflect(-V, n);
  float up = max(dot(R, N), 0.0);
  float Fv = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 skyRefl = skyI / PI * (1.0 + 2.5 * pow(1.0 - up, 4.0));

  vec3 H = normalize(L + V);
  float NoL = max(dot(n, L), 0.0);
  float NoH = max(dot(n, H), 0.0);
  float VoH = max(dot(V, H), 0.0);
  float a2 = rough * rough;
  float dd = NoH * NoH * (a2 - 1.0) + 1.0;
  float D = a2 / (PI * dd * dd);
  float k = rough * 0.5;
  float G = NoL / (NoL * (1.0 - k) + k) * NoV / (NoV * (1.0 - k) + k);
  float Fh = 0.02 + 0.98 * pow(1.0 - VoH, 5.0);
  vec3 spec = sunI * (D * G * Fh / (4.0 * NoV)) * uWaterSpec * step(0.0, dot(N, L));

  vec3 col = refr * (1.0 - Fv) + skyRefl * Fv + spec;

  // Foam, laid out ACROSS the shore (horizontal distance to the water's
  // edge; a band in water depth spreads hundreds of metres wide over a
  // gentle seabed): a thin swash line at the edge, broken foam and
  // breakers over a narrow surf zone, whitecaps on big crests where the
  // wind is strong
  float foam = 0.0;
  float swashW = swashWidth(fp);
  float surfW = surfWidth(fp);
  float surfDepth = surfMaxDepth();
  // (the caller evaluates the ground only near a shore: see shoreNear)
  bool nearShore = ground.x >= 0.0;
  // the lacy foam texture only where something uses it (shore foam, molten
  // crust, sea ice toward the poles): open water skips its noise octaves
  float tex = 0.45;
  if (nearShore || uWaterEmissive > 0.001 || abs(N.y) > 0.55) tex = foamPattern(P, fp, t);
  if (uFoamAmount > 0.001 && nearShore) {
    // (the ground under the water point P, not the terrain hit farther
    // along the ray: at grazing angles that can be a distant shore)
    // horizontal distance to the water's edge (first order: depth over
    // the seabed slope)
    float x = depth / max(length(ground.yzw), 0.004);
    // the foam's texture: the coarse lace from afar, the ripples' fine web
    // up close
    float ft = mix(tex, lace.x, 0.6 * min(lace.y * 2.0, 1.0));
    // swash line: the edge of the last wave's run-up, a solid line at the
    // very edge and lace behind it, frayed by more than the exact height's
    // float noise (steps ~a metre across)
    float fray = x < swashW * 1.5 + uMetre * 2.0 ? shoreFray(P) : 0.0;
    float xs = (x + (ft - 0.42) * swashW * 1.6 + fray * uMetre * 1.5) / swashW;
    float swash = max(1.0 - smoothstep(0.05, 0.3, xs), (1.0 - smoothstep(0.2, 1.0, xs)) * smoothstep(0.3, 0.55, ft));
    // surf zone: foam left by broken waves, densest by the shore and
    // thinning out across the zone, and a few breakers rolling in (lines
    // along the shore, broken up)
    float zone = (1.0 - smoothstep(0.0, surfW, x)) * (1.0 - smoothstep(surfDepth * 0.4, surfDepth, depth));
    float patches = smoothstep(0.56 - zone * 0.14, 0.7 - zone * 0.1, ft) * smoothstep(0.0, 0.3, zone);
    float spacing = surfW * 0.38;
    float phase = x / spacing + t * 0.12 + gnoise(P * (0.6 / max(uWaveSize, 0.01))) * 0.8;
    float fr = fract(phase);
    float brk = smoothstep(0.72, 0.9, fr) * (1.0 - smoothstep(0.9, 1.0, fr)) * smoothstep(0.38, 0.62, ft);
    // lines under ~2 px fold into their mean
    brk = mix(brk, 0.08, smoothstep(0.15, 0.45, fp / (spacing * sqrt(NoVm))));
    foam = max(swash, max(patches * 0.75, brk * zone * 0.9));
    // natural colours: a surf zone narrower than a pixel covers that share
    // of it (no white line around every continent seen from orbit)
    foam *= mix(1.0, min(uMetre * 60.0 * foamScale() / max(fp * 2.0, 1e-9), 1.0), uNatural);
  }
  // whitecaps: small blotches streaked along the wind on the big crests
  float capFade = 1.0 - smoothstep(0.18, 0.45, fp * 2.2 / max(uWaveSize, 0.01));
  float capN = capFade > 0.0
    ? gnoise(P * (2.2 / max(uWaveSize, 0.01)) + vec3(t * 0.1, 0.0, 0.0)) * 0.5 + 0.5 : 0.0;
  capN = mix(0.35, capN, capFade);
  float caps = smoothstep(0.25, 0.55, crest) * smoothstep(0.55, 0.95, wind) * uWhitecaps
             * smoothstep(0.62, 0.8, capN + crest * 0.2);
  foam = sat((foam + caps) * uFoamAmount);
  vec3 foamCol = srgbToLinear(uColFoam) * (sunI * muS + skyI) / PI;
  col = mix(col, foamCol, foam);

  // molten seas: drifting plates of cooled crust (foam colour) with
  // glowing cracks between them; the shore and whitecap foam stay crust too
  if (uWaterEmissive > 0.001) {
    float plates = gnoise(P * (0.35 / max(uWaveSize, 0.01)) + vec3(0.0, t * 0.02, 0.0)) * 0.5
                 + gnoise(P * (1.1 / max(uWaveSize, 0.01)) - vec3(t * 0.03, 0.0, 0.0)) * 0.25;
    float crust = sat(smoothstep(-0.3, 0.0, plates) * (1.0 - smoothstep(0.55, 0.85, tex)) + foam);
    float hot = sat(0.4 + crest * 0.8 + (tex - 0.45) * 1.5);
    vec3 e = mix(srgbToLinear(uColDeep), srgbToLinear(uColShallow), hot) * 3.0;
    vec3 crustCol = srgbToLinear(uColFoam) * (sunI * muS + skyI) / PI + e * 0.04;
    col = mix(col, mix(e, crustCol, crust), uWaterEmissive);
  }

  // sea ice toward the poles
  float ice = polarIce(N, tex - 0.45 + gnoise(P * (40.0 / uRadius)) * 0.8);
  vec3 iceCol = srgbToLinear(uColSnow) * 0.85 * (1.0 + (tex - 0.45) * 0.3) * (sunI * muS + skyI) / PI;
  col = mix(col, iceCol, ice);
  return col;
}

// ---- weather seen from the composite -------------------------------------
// Only in the WEATHER_FX variant, drawn on the frames that need it (a flash,
// rain around the camera): this code would cost every frame register space
// in the big composite program even with its branches never taken.
#ifdef WEATHER_FX
// ground lit around lightning strikes (radiance added on the surface)
vec3 flashGround(vec3 P) {
  vec3 L = vec3(0.0);
  float rP = length(P);
  for (int i = 0; i < MAX_FLASH; i++) {
    if (i >= uFlashCount) break;
    vec4 fp = uFlashPos[i];
    vec4 fc = uFlashCol[i];
    vec3 g = normalize(fp.xyz) * rP;   // under the flash, at this pixel's radius
    float r = fp.w * (fc.w > 0.5 ? 1.6 : 1.1);
    float x2 = dot(P - g, P - g) / (r * r);
    L += fc.rgb * (fc.w > 0.5 ? 0.004 : 0.0012) / (1.0 + x2 * 4.0);
  }
  return L;
}

// cloud-to-ground channels: distance from the view ray to each segment,
// a sharp core (at least ~a pixel wide, energy-scaled) and a soft halo
vec3 boltGlow(vec3 ro, vec3 rd, float tMax) {
  vec3 L = vec3(0.0);
  for (int b = 0; b < MAX_BOLT; b++) {
    if (b >= uBoltCount) break;
    vec4 bc = uBoltCol[b];
    vec3 p0 = uBoltPts[b * BOLT_PTS].xyz;
    vec3 p1 = uBoltPts[b * BOLT_PTS + BOLT_PTS - 1].xyz;
    vec3 oc = 0.5 * (p0 + p1) - ro;
    float tc = max(dot(oc, rd), 0.0);
    float reach = length(p1 - p0) * 0.75 + bc.w * 60.0 + tc * uPixelAngle * 40.0;
    if (dot(oc, oc) - tc * tc > reach * reach) continue;
    float best = 1e20, tb = 0.0;
    for (int k = 0; k < BOLT_PTS - 1; k++) {
      vec3 a = uBoltPts[b * BOLT_PTS + k].xyz;
      vec3 e = uBoltPts[b * BOLT_PTS + k + 1].xyz - a;
      vec3 w0 = ro - a;
      float B = dot(rd, e), C = dot(e, e), D = dot(rd, w0), E = dot(e, w0);
      float sc = clamp((E - B * D) / max(C - B * B, 1e-9), 0.0, 1.0);
      float tr = max(B * sc - D, 0.0);
      float dd = length(w0 + rd * tr - e * sc);
      if (dd < best) { best = dd; tb = tr; }
    }
    if (tb > tMax) continue;
    float wpx = max(bc.w, tb * uPixelAngle * 0.7);
    float x = best / wpx;
    L += bc.rgb * max(bc.w / wpx, 0.2) * (exp(-x * x) + 0.04 * exp(-x * 0.3));
  }
  return L;
}

// a camera under raining clouds: visibility drops into grey rain, and
// streaks fall past in three depth layers fixed to the local vertical
vec3 rainNearCamera(vec3 col, vec3 ro, vec3 rd, float surfT, float camR) {
  vec3 up = ro / camR;
  float pr = uRainCam;
  vec3 fogC = uRainColor * skyIrradiance(ro, up) / PI * 0.55;
  float layer = max(uCloudBottom - uAtmoGround, 1e-3);
  float dist = min(surfT, layer * 60.0);
  float vis = layer * mix(12.0, 1.0, pr);
  col = mix(col, fogC, (1.0 - exp(-dist / vis)) * pr * 0.92);
  vec3 east = normalize(cross(up, abs(up.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  vec3 north = cross(east, up);
  float az = atan(dot(rd, north), dot(rd, east)) / (2.0 * PI);
  float el = dot(rd, up);
  float streak = 0.0;
  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    float cols = 140.0 * pow(1.7, fl);
    float u = az * cols;
    float v = el * cols * 0.09 + uTime * (3.2 - 0.7 * fl);
    vec2 cell = floor(vec2(u, v));
    if (hash13(vec3(cell, fl + 3.0)) > pr * 0.65) continue;
    float fx = fract(u) - (0.15 + 0.7 * hash13(vec3(cell, fl + 11.0)));
    float fy = fract(v);
    float wdt = min(fwidth(u), 0.3) * 1.2 + 0.03;
    streak += (1.0 - smoothstep(0.0, wdt, abs(fx))) * smoothstep(0.0, 0.3, fy) * (1.0 - smoothstep(0.5, 1.0, fy))
            * (0.55 - 0.13 * fl);
  }
  streak *= 1.0 - smoothstep(0.7, 0.97, abs(el));
  return col + fogC * streak * 2.2 * pr;
}

#endif

${pe}

#ifdef PLANET_EMBED
${J}

// premultiplied output over the host frame: alpha = 1 - background transmittance
void embedOut(vec3 col, float alpha, float surfT, vec3 ro, vec3 rd) {
  gl_FragDepth = embedDepth(ro, rd, surfT);
  if (uHDROut > 0.5) { gl_FragColor = vec4(col, alpha); return; }
  if (alpha < 0.002 && max(col.r, max(col.g, col.b)) < 1e-4) discard;
  if (uLinearOut > 0.5 && uLinearOut < 1.5) {
    gl_FragColor = vec4(col * uExposure * 0.85, alpha);
    return;
  }
  vec3 c = aces(col * uExposure * 0.85);
  // an sRGB render target encodes on write (and blends in linear)
  if (uLinearOut > 1.5) { gl_FragColor = vec4(c, alpha); return; }
  gl_FragColor = vec4(linearToSrgb(c) + (ign(gl_FragCoord.xy) - 0.5) / 255.0 * alpha, alpha);
}
#endif

void main() {
  vec4 sceneS = texture2D(tScene, vUv * uViewScale);
  vec3 scene = sceneS.rgb;
  float depth = texture2D(tDepth, vUv * uViewScale).x;
  bool bg = depth >= 1.0;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, bg ? 1.0 : depth * 2.0 - 1.0, 1.0);
  vp /= vp.w;
  // the view ray from camera-space values only (the difference of two
  // planet-scale positions loses ~a centimetre, varying with the depth
  // behind; at grazing angles that slides the water hit along the ray)
  vec3 ro = uCamPos;
  vec3 rd = normalize(mat3(uCamWorld) * vp.xyz);
  float sceneT = bg ? 1e20 : length(vp.xyz);

#ifdef STAR_MODE
  {
    // star: emissive disc; around it the chromosphere, prominences, corona
    vec3 c = scene;
    if (bg) {
      float tc = max(-dot(ro, rd), 0.0);
      vec3 pc = ro + rd * tc;
      float b = length(pc) / uRadius;
#ifdef PLANET_EMBED
      c += starHalo(pc, b);
#else
      c += starHalo(pc, b) + starField(rd) * 0.6;
#endif
    }
#ifdef PLANET_EMBED
    embedOut(c, bg ? 0.0 : 1.0, sceneT, ro, rd);
    return;
#endif
    if (uHDROut > 0.5) { gl_FragColor = vec4(c, 1.0); return; }
    c = aces(c * uExposure * 0.85);
    gl_FragColor = vec4(linearToSrgb(c) + (ign(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
    return;
  }
#else
  vec3 col = scene;
  float surfT = sceneT;
  float bgT = 1.0;   // how much of the background shows through (embed alpha)

  if (uWaterOn > 0.5) {
    vec2 to = raySphere(ro, rd, uSeaRadius);
    bool sea = to.x < to.y && to.y > 0.0;
    float tW = max(to.x, 0.0);
    // The ground is a mesh (vertices ~77 m apart at the finest LOD): by the
    // waterline its triangles dip under the sea where the true ground
    // stands above it, and stand above the sea where the true ground is
    // under it (a sawtooth shore). Near the camera the exact height decides
    // between land and water, on both sides of the mesh's shoreline.
    float nearT = uHeightScale * 0.25;
    bool front = sea && tW < sceneT;          // the water in front of the mesh
    vec3 Ps = ro + rd * sceneT;
    float rS = length(Ps);
    vec3 Nw = normalize(ro + rd * tW);
    // which ground to evaluate (one point: the height field is costly):
    // under the water point near a shore (foam; land where the mesh dips
    // under the sea), or under the mesh point just above the sea (water
    // where the mesh stands above it; wet sand by the water's edge)
    float fpW = tW * uPixelAngle / sqrt(sqrt(max(-dot(Nw, rd), 0.02)));
    bool atW = front && ((uFoamAmount > 0.001 && shoreNear(Nw, fpW))
                         || (tW < nearT && shoreMapRadius(Nw) > uSeaRadius));
    bool atS = !front && !bg && sceneT < nearT && rS < uSeaRadius + uMetre * 4.0;
    vec4 ground = vec4(-1.0, 0.0, 0.0, 0.0);
    if (atW || atS) {
      // the height, and its slope (two more heights) only by the water's
      // edge, the one place that uses it (swash, surf, wet sand)
      vec3 Ng = atW ? Nw : Ps / rS;
      ground.x = uRadius + terrainHeight(Ng) + paintHeightLod(Ng);
      float fpG = atW ? fpW : sceneT * uPixelAngle;
      float band = max(surfMaxDepth(), swashWidth(fpG) * 0.3);
      if (ground.x > uSeaRadius - band && ground.x < uSeaRadius + uMetre * 1.5) {
        // (pixels wider than the surf zone: the foam is a line a pixel or
        // two wide whatever the slope; a nominal one spares two heights)
        if (fpG < surfWidth(0.0)) ground.yzw = groundSlope(Ng, ground.x, fpG);
        else ground.yzw = normalize(cross(Ng, abs(Ng.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))) * 0.03;
      }
    }
    // The water's edge: where the exact ground under the water point rises
    // above the sea, land (the mesh dips under the sea there). Softened
    // over a metre or two across the shore: the height field is float
    // noise below that (blocks of ~2 m at planet scale), and the swash
    // films the sand there anyway.
    float edgeH = max(length(ground.yzw), 0.004) * max(uMetre * 1.5, atW ? fpW : sceneT * uPixelAngle);
    float dry = ground.x - uSeaRadius;
    if (ground.x >= 0.0 && abs(dry) < edgeH * 3.0) dry += shoreFray(atW ? Nw * uSeaRadius : Ps) * edgeH * 1.5;
    dry = ground.x < 0.0 ? 0.0 : smoothstep(-edgeH, edgeH, dry);
    // (from afar the mesh's error is sub-pixel: the water stays water)
    if (front && tW >= nearT) dry = 0.0;
    if (front || atS) {
      // the light at the water point, or the mesh point (land only)
      bool wet = front || (sea && dry < 1.0);
      if (!wet) dry = 1.0;
      vec3 Pl = wet ? ro + rd * tW : Ps;
      vec3 Nl = normalize(Pl);
      float muL = dot(Nl, uSunDir);
      // (night side: no direct sun for clouds to shadow)
      vec3 sunI = sunIrradiance(Pl) * (1.0 - (muL > -0.1 ? cloudShadow(Pl) : 0.0));
      vec3 skyI = skyIrradiance(Pl, Nl);
      vec3 c = vec3(0.0);
      // water. (Mesh in front, true ground under water: the sea surface
      // farther along the ray, over this seabed-shaded ground, the ground
      // carried there along its slope.)
      vec4 gw = front ? ground : vec4(ground.x + dot(ground.yzw, rd) * (tW - sceneT), ground.yzw);
      if (wet && dry < 1.0) c = shadeOcean(ro, rd, tW, to.y, front ? sceneT : tW, front && bg, scene, gw, sunI, skyI);
      if (dry > 0.0) {
        // land: how far the mesh point lies across from this one
        float cA = dot(rd, Nl);
        float dH = !front ? 0.0 : bg || sceneT >= to.y ? 1e6 : (sceneT - tW) * sqrt(max(1.0 - cA * cA, 0.0));
        float tL = wet ? tW : sceneT;
        c = mix(c, waterlineLand(Pl, Nl, rd, dH, max(tL * uPixelAngle, 1e-5), scene, ground, sunI, skyI), dry);
      }
      col = c;
      // (land only: no sea along the ray, tW is a placeholder)
      surfT = front ? tW : dry >= 1.0 ? sceneT : mix(tW, sceneT, dry);
    }
  }

  // background shows through whatever the scene left uncovered (ring gaps)
#ifdef PLANET_EMBED
  if (surfT > 1e19) bgT = sceneS.a;
  else bgT = 0.0;
#else
  vec3 stars = vec3(0.0);
  if (surfT > 1e19) {
    col = scene + sunDisc(rd) * sceneS.a;
    stars = starField(rd) * sceneS.a;
  }
#endif

  float clT = 1.0;
  vec3 behind = col;            // what the clouds sit in front of
  if (uCloudsOn > 0.5) {
    // tent-filtered upsample of the reduced-res cloud pass: hides the
    // per-pixel raymarch jitter
    // outside the rect the edge texels (no cloud: T = 1) are clamped in
    vec2 o = uCloudTexel * 0.75;
    vec2 cuv = vUv * uCloudUV - uCloudOffset;
    vec2 cmin = uCloudTexel * 0.5;
    vec4 cl = texture2D(tClouds, clamp(cuv, cmin, uCloudMax)) * 0.36
            + (texture2D(tClouds, clamp(cuv + vec2(o.x, o.y), cmin, uCloudMax)) + texture2D(tClouds, clamp(cuv + vec2(-o.x, o.y), cmin, uCloudMax))
             + texture2D(tClouds, clamp(cuv + vec2(o.x, -o.y), cmin, uCloudMax)) + texture2D(tClouds, clamp(cuv + vec2(-o.x, -o.y), cmin, uCloudMax))) * 0.16;
    // Reject sky samples that the reduced-resolution filter spreads over
    // foreground water/terrain at the horizon, using this pixel's own ray.
    vec2 cloudOuter = raySphere(ro, rd, uCloudTop);
    vec2 cloudInner = raySphere(ro, rd, uCloudBottom);
    float cloudStart = length(ro) < uCloudBottom ? cloudInner.y : max(cloudOuter.x, 0.0);
    if (surfT <= cloudStart || cloudOuter.y < 0.0 || cloudOuter.x > cloudOuter.y) cl = vec4(0.0, 0.0, 0.0, 1.0);
    col = col * cl.a + cl.rgb;
    bgT *= cl.a;
    clT = cl.a;
#ifndef PLANET_EMBED
    stars *= cl.a;
#endif

#ifdef WEATHER_FX
    // weather: lightning on the ground and its channels (behind the clouds
    // when seen from above), rain around a camera under the clouds
    float camR = length(ro);
    if (uFlashCount > 0 && surfT < 1e19) col += flashGround(ro + rd * surfT) * (camR > uCloudBottom ? clT : 1.0);
    if (uBoltCount > 0) col += boltGlow(ro, rd, surfT) * (camR > uCloudBottom ? clT : 1.0);
    if (uRainCam > 0.01 && camR < uCloudBottom) col = rainNearCamera(col, ro, rd, surfT, camR);
#endif
  }

  vec3 T;
  // the clouds sit at about the middle of their shell: only the air in front
  // of them veils them; the air behind shows through their gaps. (Hazing a
  // cloud with the whole path to the ground painted a coloured band across
  // distant clouds.)
  vec3 ins = atmosphere(ro, rd, surfT, T);
  if (clT < 0.999 && uAtmoOn > 0.5) {
    vec2 tm = raySphere(ro, rd, 0.5 * (uCloudBottom + uCloudTop));
    float tS = tm.x > 0.0 ? tm.x : tm.y;
    if (tS > 0.0 && tS < surfT) {
      // the front air's share of the in-scatter, in proportion to its
      // share of the extinction (cheap; no second march)
      vec3 TF = max(airBetween(ro, ro + rd * tS, rd), T);
      vec3 insF = ins * (1.0 - TF) / max(1.0 - T, vec3(1e-4));
      // col = behind * clT + cloud light (+ effects): the cloud part gets
      // the front air only, the background the whole path
      col = insF + TF * (col - behind * clT) + clT * (ins - insF + T * behind);
    } else col = col * T + ins;
  } else col = col * T + ins;

#ifdef PLANET_EMBED
  embedOut(col, 1.0 - bgT * dot(T, vec3(1.0 / 3.0)), surfT, ro, rd);
  return;
#else
  // stars: drowned out by a daylight sky (the in-scattered light in front)
  col += stars * T * exp(-dot(ins, vec3(0.2126, 0.7152, 0.0722)) * 300.0);
#endif
  if (uHDROut > 0.5) { gl_FragColor = vec4(col, 1.0); return; }
  col = aces(col * uExposure * 0.85);
  col = linearToSrgb(col) + (ign(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
#endif
}
`,Wt=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;       // source texel
uniform vec2 uSrcScale;    // the source view inside its (larger) target
uniform float uFirst;      // clamp fireflies on the first (full-res) level
varying vec2 vUv;
vec3 tap(vec2 uv) {
  vec3 c = texture2D(tSrc, min(uv, uSrcScale - 0.5 * uTexel)).rgb;
  if (uFirst > 0.5) c = min(c, vec3(60.0));
  return c;
}
void main() {
  vec2 o = uTexel;
  vec2 uv = vUv * uSrcScale;
  vec3 c = tap(uv) * 4.0 + tap(uv + vec2(-o.x, -o.y)) + tap(uv + vec2(o.x, -o.y))
         + tap(uv + vec2(-o.x, o.y)) + tap(uv + vec2(o.x, o.y));
  gl_FragColor = vec4(c / 8.0, 1.0);
}
`,Dt=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;       // source (smaller level) texel
varying vec2 vUv;
void main() {
  vec2 o = uTexel;
  vec3 c = texture2D(tSrc, vUv + vec2(-2.0 * o.x, 0.0)).rgb
         + texture2D(tSrc, vUv + vec2( 2.0 * o.x, 0.0)).rgb
         + texture2D(tSrc, vUv + vec2(0.0, -2.0 * o.y)).rgb
         + texture2D(tSrc, vUv + vec2(0.0,  2.0 * o.y)).rgb
         + (texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb
          + texture2D(tSrc, vUv + vec2(-o.x,  o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x,  o.y)).rgb) * 2.0;
  gl_FragColor = vec4(c / 12.0, 1.0);
}
`,At=`
precision highp float;
uniform sampler2D tHDR;
uniform vec2 uHdrScale;       // the HDR view inside the (shared, larger) cloud target
uniform sampler2D tBloom;
uniform float uBloom;
uniform float uBloomNorm;
uniform float uExposure;
varying vec2 vUv;
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
${pe}
float sat01(float x) { return clamp(x, 0.0, 1.0); }

#ifdef PLANET_EMBED
uniform sampler2D tDepth;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uViewScale;
uniform float uLinearOut;
${J}
#endif

void main() {
  vec4 hdr = texture2D(tHDR, vUv * uHdrScale);
  vec3 c = hdr.rgb;
  vec3 b = texture2D(tBloom, vUv).rgb * uBloomNorm;
  // wide soft glare + a tighter core halo around overexposed pixels
  c += b * 0.1 * uBloom;
#ifdef PLANET_EMBED
  float depth = texture2D(tDepth, vUv * uViewScale).x;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, depth >= 1.0 ? 1.0 : depth * 2.0 - 1.0, 1.0);
  vp /= vp.w;
  vec3 wp = (uCamWorld * vec4(vp.xyz, 1.0)).xyz;
  vec3 rd = normalize(wp - uCamPos);
  gl_FragDepth = embedDepth(uCamPos, rd, depth >= 1.0 ? 1e20 : length(wp - uCamPos));
  float alpha = hdr.a;
  if (alpha < 0.002 && max(c.r, max(c.g, c.b)) < 1e-4) discard;
  if (uLinearOut > 0.5 && uLinearOut < 1.5) { gl_FragColor = vec4(c * uExposure * 0.85, alpha); return; }
#else
  float alpha = 1.0;
#endif
  // hue-preserving tone map: per-channel ACES would clip the red of a cool
  // star first and turn it yellow. Map luminance, keep the chromaticity, and
  // only let what still overflows bleach toward white.
  c *= uExposure * 0.85;
  float L = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
  c *= aces(vec3(L)).x / L;
  float m = max(max(c.r, c.g), c.b);
  if (m > 1.0) c = mix(c / m, vec3(1.0), sat01((m - 1.0) * 0.6));
#ifdef PLANET_EMBED
  if (uLinearOut > 1.5) { gl_FragColor = vec4(c, alpha); return; }
#endif
  gl_FragColor = vec4(linearToSrgb(c) + (ign(gl_FragCoord.xy) - 0.5) / 255.0 * alpha, alpha);
}
`,kt=`
precision highp float;
uniform sampler2D tDepth;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uViewScale;
uniform float uSeaRadius;
uniform float uWaterOn;
${J}
varying vec2 vUv;
void main() {
  float depth = texture2D(tDepth, vUv * uViewScale).x;
  bool bg = depth >= 1.0;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, bg ? 1.0 : depth * 2.0 - 1.0, 1.0);
  vp /= vp.w;
  vec3 wp = (uCamWorld * vec4(vp.xyz, 1.0)).xyz;
  vec3 ro = uCamPos;
  vec3 rd = normalize(wp - ro);
  float t = bg ? 1e20 : length(wp - ro);
  if (uWaterOn > 0.5) {
    float b = dot(ro, rd);
    float h = b * b - (dot(ro, ro) - uSeaRadius * uSeaRadius);
    if (h >= 0.0) {
      float tw = -b - sqrt(h);
      if (-b + sqrt(h) > 0.0) t = min(t, max(tw, 0.0));
    }
  }
  if (t > 1e19) discard;
  gl_FragDepth = hostDepth(ro + rd * t);
  gl_FragColor = vec4(0.0);
}
`,Me=7,Et=new S,E=new S,oe=new K,X={type:he,format:Ne,minFilter:k,magFilter:k,depthBuffer:!1,generateMipmaps:!1};function R(v,e){return new ue({uniforms:e,vertexShader:yt,fragmentShader:v,depthTest:!1,depthWrite:!1,toneMapped:!1})}function N(v,e,t){!!v.defines.PLANET_EMBED!==e&&(e?v.defines.PLANET_EMBED=1:delete v.defines.PLANET_EMBED,v.needsUpdate=!0),v.transparent=e,v.blending=e?qe:rt,v.blendEquation=v.blendEquationAlpha=ie,v.blendSrc=v.blendSrcAlpha=ne,v.blendDst=v.blendDstAlpha=le,v.depthTest=e&&t,v.depthWrite=!1}class Ot{constructor(e,t){this.pipeline=e,this.uniforms=t,this.cloudBudget=.5,this.cloudScale=.5,this.lutDirty=!0,this.weatherDirty=!0,this.lutRT=new G(256,64,X),this.lutRT.texture.wrapS=re,this.lutRT.texture.wrapT=re,this.weatherSize=I,this.weatherRTs=[],this._allocWeather(I),t.uTransmittanceLUT.value=this.lutRT.texture,t.uCloudNoise.value=e.noiseRT.texture,t.uCloudErosion.value=e.erosionRT.texture,this.lutMat=R(_t,{...t}),this.lutMat.name="pp.lut",this.weatherMat=R(Mt,{...t,uFace:{value:0},uFaceSize:{value:this.weatherSize},uWeatherTime:{value:0}}),this.weatherMat.name="pp.weather",this.cloudMat=R(Ft,{...t,...e.view,uCloudRes:{value:new C(1,1)},uCloudOffset:{value:new C(0,0)},uCloudSteps:{value:64},uWaterOn:{value:0}}),this.cloudMat.name="pp.clouds",this.cloudV2Mat=R(Lt,{...t,...e.view,uCloudRes:{value:new C(1,1)},uCloudOffset:{value:new C(0,0)},uCloudSteps:{value:64},uCloudPixelAngle:{value:.001},uWaterOn:{value:0}}),this.cloudV2Mat.name="pp.clouds.v2",this.shoreRT=new ye(ce,{type:he,format:je,minFilter:Z,magFilter:Z,depthBuffer:!1,generateMipmaps:!1}),this.shoreMat=R(_e,{...t,uFace:{value:0},uFaceSize:{value:ce}}),this.shoreMat.name="pp.shore",this.shoreKey=null;const o={...t,...e.view,...e.embed,tScene:{value:e.sceneRT.texture},tClouds:{value:e.cloudRT.texture},uPixelAngle:{value:.001},uMode:{value:0},uHDROut:{value:0},uWaterOn:{value:1},uCloudsOn:{value:1},uCloudTexel:{value:new C(1,1)},uCloudUV:{value:new C(1,1)},uCloudOffset:{value:new C(0,0)},uCloudMax:{value:new C(1,1)},uLinearOut:{value:0},uShoreMap:{value:this.shoreRT.texture}};this.compositeMats={planet:R(j,o),weather:R(j,o),star:R(j,o)},this.compositeMats.star.defines={STAR_MODE:1},this.compositeMats.weather.defines={WEATHER_FX:1},this.compositeMats.planet.name="pp.composite",this.compositeMats.weather.name="pp.composite.weather",this.compositeMats.star.name="pp.composite.star",this.compositeUniforms=o}cloudMatFor(e){return e==="v2"?this.cloudV2Mat:this.cloudMat}compositeFor(e,t=!1){return e==="star"?this.compositeMats.star:t?this.compositeMats.weather:this.compositeMats.planet}setTerrain(e,t){if(this._shoreMaterial===e&&this._shoreProgram===t)return;this._shoreMaterial=e,this._shoreProgram=t,Object.assign(this.compositeUniforms,e.uniforms);const o=t?.identityParams?null:t,a=j.replace("#define OCTAVES 4",`#define OCTAVES ${e.defines.OCTAVES}`).replace(O,o?.glsl??O);for(const u of[this.compositeMats.planet,this.compositeMats.weather])u.fragmentShader!==a&&(u.fragmentShader=a,u.needsUpdate=!0);Object.assign(this.shoreMat.uniforms,e.uniforms);const s=_e.replace("#define OCTAVES 4",`#define OCTAVES ${e.defines.OCTAVES}`).replace(O,o?.glsl??O);this.shoreMat.fragmentShader!==s&&(this.shoreMat.fragmentShader=s,this.shoreMat.needsUpdate=!0,this.shoreKey=null)}updateShore(e){if(e!==this.shoreKey){this.shoreKey=e;for(let t=0;t<6;t++)this.shoreMat.uniforms.uFace.value=t,this.pipeline._blit(this.shoreMat,this.shoreRT,t)}}_allocWeather(e){for(const t of this.weatherRTs)t.dispose();this.weatherSize=e,this.weatherRTs=[0,1,2].map(()=>new ye(e,Tt)),this._wA=0,this._wB=0,this._wC=1,this._tA=0,this._tB=0,this._tC=0,this._weatherFace=-1,this._initFace=0,this.weatherDirty=!0,this.uniforms.uWeatherMap.value=this.weatherRTs[0].texture,this.uniforms.uWeatherMapNext.value=this.weatherRTs[0].texture,this.weatherMat&&(this.weatherMat.uniforms.uFaceSize.value=e)}fitWeatherSize(e){const t=this.weatherSize;let o=t;e>180?o=I:e>48?o=t===I&&e>135?I:256:o=t!==128&&e>36?256:128,o!==t&&this._allocWeather(o)}setCloudResolution(e){this.cloudBudget=A.clamp(e,.25,1)}fitCloudScale(e,t,o,a){let s=1;if(e>a){const n=Math.asin(Math.min(a/e,1)),i=Math.tan(n)/Math.tan(A.degToRad(t)/2);s=Math.min(1,Math.PI*i*i/(4*o))}const u=Math.min(1,this.cloudBudget/Math.sqrt(Math.max(s,.001))),r=Math.max(.25,Math.round(u*8)/8);return r!==this.cloudScale&&Math.abs(u-this.cloudScale)>.09&&(this.cloudScale=r),this.cloudScale}_bakeWeatherFace(e,t,o){const a=this.weatherMat.uniforms;a.uWeatherTime.value=t,a.uFace.value=o,this.pipeline._blit(this.weatherMat,this.weatherRTs[e],o)}_queueWeather(){this._wC=[0,1,2].find(e=>e!==this._wA&&e!==this._wB),this._tC=this._tB+Te,this._weatherFace=0}bakeWeatherSlice(e,t=1){if(!this.weatherDirty)return!0;for(let o=0;o<t&&this._initFace<6;o++,this._initFace++)this._bakeWeatherFace(this._wA,e,this._initFace);return this._initFace<6?!1:(this._startWeather(e),!0)}_startWeather(e){this._initFace=0,this._wB=this._wA,this._tA=this._tB=e,this._shown=this._wtPrev=e,this._queueWeather(),this.weatherDirty=!1}updateWeather(e){this.weatherDirty&&this.bakeWeatherSlice(e,6);const t=Math.max(0,e-this._wtPrev);this._wtPrev=e;const o=e-this._shown>t;if(this._shown=Math.min(this._shown+t*(o?1.5:1),e,this._tB),this._weatherFace>=0){const u=e-this._tB>Te*.5,r=this._tB-this._tA,n=r>0?(this._shown-this._tA)/r:1,i=Math.min(6,Math.ceil((n*1.7+.1)*6));for(;this._weatherFace<6&&(u||this._weatherFace<i)&&(this._bakeWeatherFace(this._wC,this._tC,this._weatherFace),this._weatherFace++,!(!u&&this._weatherFace>=i)););this._weatherFace===6&&(this._weatherFace=-1)}this._shown>=this._tB&&this._weatherFace<0&&(this._wA=this._wB,this._tA=this._tB,this._wB=this._wC,this._tB=this._tC,this._queueWeather());const a=this._tB-this._tA,s=a>0?A.clamp((this._shown-this._tA)/a,0,1):0;this.uniforms.uWeatherMap.value=this.weatherRTs[this._wA].texture,this.uniforms.uWeatherMapNext.value=this.weatherRTs[this._wB].texture,this.uniforms.uWeatherBlend.value=s}get materials(){return[this.lutMat,this.weatherMat,this.cloudMat,this.cloudV2Mat,this.shoreMat,this.compositeMats.planet,this.compositeMats.weather,this.compositeMats.star]}dispose(){for(const e of[this.lutRT,this.shoreRT,...this.weatherRTs])e.dispose();for(const e of this.materials)e.dispose()}}class zt{constructor(e){this.renderer=e,this.width=1,this.height=1,this._allocW=1,this._allocH=1,this._noiseBaked=!1,this._noiseVol=0,this._noiseLayer=0,this._cloudCap=new C(0,0),this.sceneRT=new G(1,1,{...X,minFilter:Z,magFilter:Z,depthBuffer:!0,depthTexture:new et(1,1,tt)}),this.cloudRT=new G(1,1,X);const t=(a,s)=>{const u=new it(s,s,s,{depthBuffer:!1}),r=u.texture;return r.format=a,r.type=Ge,r.minFilter=k,r.magFilter=k,r.wrapS=r.wrapT=r.wrapR=nt,r.generateMipmaps=!1,u};this.noiseRT=t(Ue,bt),this.erosionRT=t(je,St),this.noiseV2RT=we(ht),this.weatherV2RT=we($e),this._noiseV2Baked=!1,this._noiseV2Vol=0,this._noiseV2Layer=0,this.quadCamera=new ot(-1,1,1,-1,0,1),this.quad=new Ie(new Ve(2,2)),this.quad.frustumCulled=!1,this.quadScene=new Be,this.quadScene.add(this.quad),this.noiseMat=R(Pt,{uLayer:{value:0},uSize:{value:1}}),this.noiseMat.name="pp.noise";const o=()=>({uLoopGuard:{value:0},uLayer:{value:0},uSize:{value:1}});this.noiseV2Mat=R(dt,o()),this.noiseV2Mat.name="pp.noise.v2",this.weatherV2Mat=R(ft,o()),this.weatherV2Mat.name="pp.weather.v2",this.noiseV2Mat.blending=this.weatherV2Mat.blending=xe,this.view={uInvProj:{value:new F},uCamWorld:{value:new F},uCamPos:{value:new S},uViewScale:{value:new C(1,1)},tDepth:{value:this.sceneRT.depthTexture},uRippleCell:{value:Array.from({length:q},()=>new S)},uRippleFrac:{value:Array.from({length:q},()=>new S)},uRippleMap:{value:Array.from({length:q},()=>new He)},uRippleWind:{value:new S(1,0,0)},uRippleUp:{value:new S(0,1,0)}},this.embed={uViewMat:{value:new F},uHostProj:{value:new F},uLogDepthFC:{value:0},uBoundRadius:{value:1},uRingAxis:{value:new S(0,1,0)},uRingRange:{value:new C(0,0)}},this.bloomRTs=[],this.bloomDownMat=R(Wt,{tSrc:{value:null},uTexel:{value:new C},uSrcScale:{value:new C(1,1)},uFirst:{value:0}}),this.bloomUpMat=R(Dt,{tSrc:{value:null},uTexel:{value:new C}}),this.bloomUpMat.blending=at,this.bloomUpMat.transparent=!0,this.finalMat=R(At,{...this.view,...this.embed,tHDR:{value:null},uHdrScale:{value:new C(1,1)},tBloom:{value:null},uBloom:{value:1},uBloomNorm:{value:1/Me},uExposure:{value:1},uLinearOut:{value:0}}),this.depthMat=R(kt,{...this.view,...this.embed,uSeaRadius:{value:1},uWaterOn:{value:0}}),this.depthMat.defines={},this.depthMat.colorWrite=!1,this.depthMat.depthTest=!0,this.depthMat.depthWrite=!0}createPasses(e){return new Ot(this,e)}_ensureBloomTargets(){const e=this.width,t=this.height;if(this._bloomW===e&&this._bloomH===t&&this.bloomRTs.length)return;this._disposeBloom(),this._bloomW=e,this._bloomH=t;let o=e,a=t;for(let s=0;s<Me;s++){o=Math.max(1,o>>1),a=Math.max(1,a>>1);const u=new G(o,a,X);u.texture.wrapS=u.texture.wrapT=re,this.bloomRTs.push(u)}}_disposeBloom(){for(const e of this.bloomRTs)e.dispose();this.bloomRTs=[]}_renderBloom(e,t){const o=this.renderer,a=this.bloomRTs,s=this.bloomDownMat.uniforms,u=this._cloudCap,r=[this.width/u.x,this.height/u.y];let n=this.cloudRT;for(let l=0;l<a.length;l++)s.tSrc.value=n.texture,s.uTexel.value.set(1/n.width,1/n.height),l===0?s.uSrcScale.value.set(r[0],r[1]):s.uSrcScale.value.set(1,1),s.uFirst.value=l===0?1:0,this._blit(this.bloomDownMat,a[l]),n=a[l];const i=this.bloomUpMat.uniforms;o.autoClear=!1;for(let l=a.length-2;l>=0;l--)i.tSrc.value=a[l+1].texture,i.uTexel.value.set(1/a[l+1].width,1/a[l+1].height),this._blit(this.bloomUpMat,a[l]);const f=this.finalMat.uniforms;f.tHDR.value=this.cloudRT.texture,f.uHdrScale.value.set(r[0],r[1]),f.tBloom.value=a[0].texture,f.uBloom.value=t,this._blit(this.finalMat,e)}setSize(e,t){e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),this.width=e,this.height=t,this.view.uViewScale.value.set(1,1),!(e===this._allocW&&t===this._allocH)&&(this._allocW=e,this._allocH=t,this.sceneRT.setSize(e,t),this._cloudCap.set(0,0))}setViewSize(e,t){this.width=Math.max(1,Math.min(Math.floor(e),this._allocW)),this.height=Math.max(1,Math.min(Math.floor(t),this._allocH)),this.view.uViewScale.value.set(this.width/this._allocW,this.height/this._allocH)}screenRect(e,t,o){const a=Et.set(0,0,0).applyMatrix4(e.matrixWorldInverse),s=this.width,u=this.height;let r=1/0,n=1/0,i=-1/0,f=-1/0;for(let b=0;b<8;b++){if(E.set(a.x+(b&1?t:-t),a.y+(b&2?t:-t),a.z+(b&4?t:-t)),E.z>-e.near)return null;E.applyMatrix4(e.projectionMatrix),r=Math.min(r,E.x),i=Math.max(i,E.x),n=Math.min(n,E.y),f=Math.max(f,E.y)}const l=Math.max(0,Math.floor((r*.5+.5)*s)-2),h=Math.max(0,Math.floor((n*.5+.5)*u)-2),c=Math.min(s,Math.ceil((i*.5+.5)*s)+2),y=Math.min(u,Math.ceil((f*.5+.5)*u)+2);return c<=l||y<=h?!1:o.set(l,h,c-l,y-h)}_ensureCloudTarget(e,t){const o=this._cloudCap;e<=o.x&&t<=o.y||(o.set(Math.max(e,o.x),Math.max(t,o.y)),this.cloudRT.setSize(o.x,o.y))}_blit(e,t,o=0){this.quad.material=e,this.renderer.setRenderTarget(t,o),this.renderer.render(this.quadScene,this.quadCamera)}bakeNoiseSlice(e=1/0){if(this._noiseBaked)return!0;const t=this.noiseMat.uniforms,o=[this.noiseRT,this.erosionRT];for(let a=0;a<e;a++){const s=o[this._noiseVol];if(t.uSize.value=s.depth,t.uLayer.value=this._noiseLayer,this._blit(this.noiseMat,s,this._noiseLayer),!(++this._noiseLayer<s.depth)&&(this._noiseLayer=0,++this._noiseVol===o.length))return this._noiseBaked=!0,!0}return!1}_bakeNoise(){this.bakeNoiseSlice(1/0)}bakeNoiseV2Slice(e=1/0){if(this._noiseV2Baked)return!0;const t=[[this.noiseV2RT,this.noiseV2Mat],[this.weatherV2RT,this.weatherV2Mat]];for(let o=0;o<e;o++){const[a,s]=t[this._noiseV2Vol];if(s.uniforms.uSize.value=a.depth,s.uniforms.uLayer.value=this._noiseV2Layer,this._blit(s,a,this._noiseV2Layer),!(++this._noiseV2Layer<a.depth)&&(st(this.renderer,a),this._noiseV2Layer=0,++this._noiseV2Vol===t.length))return this._noiseV2Baked=!0,!0}return!1}_updateRipples(e){const t=this.view,o=t.uCamPos.value,a=t.uRippleUp.value.copy(o).normalize(),s=t.uRippleWind.value.set(0,1,0).cross(a).add(Rt.set(1e-4,0,0)).normalize(),u=e.uTime.value*e.uWaveSpeed.value,r=Math.max(e.uWaveSize.value,.01);let n=r*.53**6;for(let i=0;i<q;i++){const f=1/n,l=Math.sqrt(n)*u*.9,h=u*.22*Math.sqrt(r*n),c=o.x-s.x*l+a.x*h,y=o.y-s.y*l+a.y*h,b=o.z-s.z*l+a.z*h,g=Se[i].elements,_=(i+6)*1.618,x=t.uRippleCell.value[i],p=t.uRippleFrac.value[i],m=f*Ct,d=[0,1,2].map(w=>m*(g[w]*c+g[w+3]*y+g[w+6]*b)+_*(w+1.37)),T=(d[0]+d[1]+d[2])/3;for(let w=0;w<3;w++){const P=d[w]+T,W=Math.floor(P);p.setComponent(w,P-W),x.setComponent(w,(W%4096+4096)%4096)}t.uRippleMap.value[i].copy(Se[i]).multiplyScalar(m),n*=.53}}bindNoiseV2(e){e.uNoiseV2.value=this.noiseV2RT.texture,e.uWeatherV2.value=this.weatherV2RT.texture}render(e,t,o,a,s=null){const u=this.renderer;u.autoClear=!0;const r=a.mode||"planet",n=r==="planet",i=n&&!!a.clouds,f=a.bloom>.001,l=!!a.embed,h=f?null:a.rect,c=e.uniforms;r!=="star"&&e.lutDirty&&(this._blit(e.lutMat,e.lutRT),e.lutDirty=!1);const y=a.cloudModel==="v2";n&&a.water&&e.updateShore(a.terrainKey??""),n&&(i||c.uCloudShadowStr.value>0)&&(this._noiseBaked||this._bakeNoise(),y&&(this._noiseV2Baked||this.bakeNoiseV2Slice(1/0),this.bindNoiseV2(c)),e.updateWeather(a.weatherTime)),o.updateMatrixWorld(),this.view.uInvProj.value.copy(o.projectionMatrixInverse),this.view.uCamWorld.value.copy(o.matrixWorld),this.view.uCamPos.value.setFromMatrixPosition(o.matrixWorld),n&&a.water&&this._updateRipples(c);const b=A.degToRad(o.fov),g=e.compositeFor(r,n&&i&&!!a.weatherFx);e.compositeUniforms.uPixelAngle.value=2*Math.tan(b/2)/(o.zoom*this.height);const _=this.width<this._allocW||this.height<this._allocH;this.sceneRT.viewport.set(0,0,this.width,this.height),this.sceneRT.scissorTest=!!h||_,h?this.sceneRT.scissor.copy(h):this.sceneRT.scissor.set(0,0,this.width,this.height),u.setRenderTarget(this.sceneRT),u.clear(),u.render(t,o),this.sceneRT.scissorTest=!1,this.sceneRT.viewport.set(0,0,this._allocW,this._allocH);const x=e.compositeUniforms;if(i){const p=e.fitCloudScale(a.camDist,o.fov,o.aspect,c.uCloudTop.value),m=Math.max(1,Math.round(this.width*p)),d=Math.max(1,Math.round(this.height*p));let T=0,w=0,P=m,W=d,M=this.screenRect(o,c.uCloudTop.value*(a.radiusScale??1),oe);if(M===!1&&(M=oe.set(0,0,0,0)),h)if(!M)M=oe.copy(h);else{const ve=Math.max(M.x,h.x),ge=Math.max(M.y,h.y),Ye=Math.min(M.x+M.z,h.x+h.z),Je=Math.min(M.y+M.w,h.y+h.w);M.set(ve,ge,Math.max(0,Ye-ve),Math.max(0,Je-ge))}M&&(T=Math.max(0,Math.floor(M.x*p)-2),w=Math.max(0,Math.floor(M.y*p)-2),P=Math.min(m,Math.ceil((M.x+M.z)*p)+2),W=Math.min(d,Math.ceil((M.y+M.w)*p)+2));const ee=Math.max(1,P-T),te=Math.max(1,W-w);this._ensureCloudTarget(ee,te);const D=this._cloudCap;this.cloudRT.viewport.set(0,0,ee,te),this.cloudRT.scissorTest=!1;const me=e.cloudMatFor(a.cloudModel),z=me.uniforms;z.uCloudPixelAngle&&(z.uCloudPixelAngle.value=2*Math.tan(b/2)/(o.zoom*d)),z.uWaterOn.value=a.water?1:0,z.uCloudSteps.value=a.cloudSteps,z.uCloudRes.value.set(m,d),z.uCloudOffset.value.set(T,w),x.uCloudTexel.value.set(1/D.x,1/D.y),x.uCloudUV.value.set(m/D.x,d/D.y),x.uCloudOffset.value.set(T/D.x,w/D.y),x.uCloudMax.value.set((ee-.5)/D.x,(te-.5)/D.y),this._blit(me,this.cloudRT)}N(g,l,a.depthTest),x.uMode.value=r==="star"?2:r==="gas"?1:0,x.uWaterOn.value=n&&a.water?1:0,x.uCloudsOn.value=i?1:0,x.uHDROut.value=f?1:0,x.uLinearOut.value=a.output??0,f?(g.depthTest=!1,g.transparent=!1,g.blending=xe,this._ensureBloomTargets(),this._ensureCloudTarget(this.width,this.height),this.cloudRT.viewport.set(0,0,this.width,this.height),this.cloudRT.scissorTest=!1,x.tClouds.value=null,this._blit(g,this.cloudRT),x.tClouds.value=this.cloudRT.texture,N(this.finalMat,l,a.depthTest),this.finalMat.uniforms.uExposure.value=c.uExposure.value,this.finalMat.uniforms.uLinearOut.value=a.output??0,a.setHostScissor?.(null),this._renderBloom(s,a.bloom)):(u.autoClear=!1,a.setHostScissor?.(h),this._blit(g,s)),l&&a.depthWrite&&(u.autoClear=!1,this.depthMat.uniforms.uSeaRadius.value=c.uSeaRadius.value,this.depthMat.uniforms.uWaterOn.value=x.uWaterOn.value,this._blit(this.depthMat,s))}dispose(){for(const e of[this.sceneRT,this.cloudRT,this.noiseRT,this.erosionRT,this.noiseV2RT,this.weatherV2RT])e.dispose();this.sceneRT.depthTexture?.dispose(),this._disposeBloom();for(const e of[this.noiseMat,this.noiseV2Mat,this.weatherV2Mat,this.bloomDownMat,this.bloomUpMat,this.finalMat,this.depthMat])e.dispose();this.quad.geometry.dispose()}}const Nt=32,Ce=`
uniform vec3 uCenter;     // planet centre (world)
uniform vec3 uRight;      // capture image plane axes (world, scaled to the half size)
uniform vec3 uUp;
uniform mat4 uWorldToLocal;
varying vec2 vUv;
varying vec3 vLocal;      // quad point in the planet's frame
void main() {
  vUv = position.xy * 0.5 + 0.5;
  vec3 wp = uCenter + uRight * position.x + uUp * position.y;
  vLocal = (uWorldToLocal * vec4(wp, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;function It(v,e){return`
precision highp float;
uniform sampler2D tAtlas;
uniform vec4 uSlot;          // atlas UV rect: x0, y0, w, h
uniform float uTexel;        // one atlas texel (UV)
uniform float uLinearOut;    // 0 tone map + sRGB, 1 linear HDR, 2 tone map (sRGB target encodes)
uniform vec3 uCamLocal;      // camera, planet-local
uniform float uSolidRadius;  // what occludes the host (terrain / sea / cloud tops)
uniform float uDepthOnly;
varying vec2 vUv;
varying vec3 vLocal;
${v}
${e}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec3 rd = normalize(vLocal - uCamLocal);
  float b = dot(uCamLocal, rd);
  float h = b * b - (dot(uCamLocal, uCamLocal) - uSolidRadius * uSolidRadius);
  float surfT = 1e20;
  if (h >= 0.0 && -b + sqrt(h) > 0.0) surfT = max(-b - sqrt(h), 0.0);
  if (uDepthOnly > 0.5) {
    if (surfT > 1e19) discard;
    gl_FragDepth = hostDepth(uCamLocal + rd * surfT);
    gl_FragColor = vec4(0.0);
    return;
  }
  gl_FragDepth = embedDepth(uCamLocal, rd, surfT);
  // half a texel inside the slot: bilinear taps never reach a neighbour slot
  vec4 c = texture2D(tAtlas, uSlot.xy + clamp(vUv * uSlot.zw, vec2(0.5 * uTexel), uSlot.zw - 0.5 * uTexel));
  if (c.a < 0.002 && max(c.r, max(c.g, c.b)) < 1e-4) discard;
  if (uLinearOut > 0.5 && uLinearOut < 1.5) { gl_FragColor = c; return; }
  vec3 t = aces(c.rgb);
  if (uLinearOut > 1.5) { gl_FragColor = vec4(t, c.a); return; }
  gl_FragColor = vec4(linearToSrgb(t) + (ign(gl_FragCoord.xy) - 0.5) / 255.0 * c.a, c.a);
}
`}class Vt{constructor(e){this.size=e,this.free=new Map([[e,[{x:0,y:0}]]])}alloc(e){let t=e;for(;t<=this.size&&!this.free.get(t)?.length;)t*=2;if(t>this.size)return null;const o=this.free.get(t).pop();for(;t>e;){t/=2;const a=this.free.get(t)??[];a.push({x:o.x+t,y:o.y},{x:o.x,y:o.y+t},{x:o.x+t,y:o.y+t}),this.free.set(t,a)}return{x:o.x,y:o.y,s:e}}release({x:e,y:t,s:o}){let a={x:e,y:t},s=o;for(;s<this.size;){const u=this.free.get(s)??[],r=a.x-a.x%(s*2),n=a.y-a.y%(s*2),i=[];for(const[f,l]of[[r,n],[r+s,n],[r,n+s],[r+s,n+s]]){if(f===a.x&&l===a.y)continue;const h=u.findIndex(c=>c.x===f&&c.y===l);if(h<0)break;i.push(h)}if(i.length<3){u.push(a),this.free.set(s,u);return}i.sort((f,l)=>l-f).forEach(f=>u.splice(f,1)),a={x:r,y:n},s*=2}this.free.set(this.size,[{x:0,y:0}])}}class Bt{constructor(e,t,o){this.renderer=e,this.maxSize=t,this.maxSlot=Math.min(256,t),this.size=0,this.target=null,this.entries=new Map,this._allocate(Math.min(512,t)),this.material=new ue({uniforms:{tAtlas:{value:this.target.texture},uSlot:{value:new K},uTexel:{value:1/this.size},uLinearOut:{value:0},uCamLocal:{value:new S},uSolidRadius:{value:1},uDepthOnly:{value:0},uCenter:{value:new S},uRight:{value:new S},uUp:{value:new S},uWorldToLocal:{value:new F},uViewMat:{value:new F},uHostProj:{value:new F},uLogDepthFC:{value:0},uBoundRadius:{value:1},uRingAxis:{value:new S(0,1,0)},uRingRange:{value:new C}},vertexShader:Ce,fragmentShader:o,transparent:!0,depthWrite:!1,toneMapped:!1,blending:qe,blendEquation:ie,blendSrc:ne,blendDst:le,blendEquationAlpha:ie,blendSrcAlpha:ne,blendDstAlpha:le}),this.depthMaterial=new ue({uniforms:this.material.uniforms,vertexShader:Ce,fragmentShader:o,toneMapped:!1,colorWrite:!1,depthWrite:!0}),this.quad=new Ie(new Ve(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new Be,this.scene.add(this.quad)}_allocate(e){this.target?.dispose(),this.size=e,this.target=new G(e,e,{type:he,format:Ne,minFilter:k,magFilter:k,depthBuffer:!1,generateMipmaps:!1}),this.alloc=new Vt(e),this.entries.clear(),this.material&&(this.material.uniforms.tAtlas.value=this.target.texture,this.material.uniforms.uTexel.value=1/e)}slotSize(e){let t=Nt;for(;t<e*2.5&&t<this.maxSlot;)t*=2;return t}entry(e){return this.entries.get(e)??null}ensureSlot(e,t){let o=this.entries.get(e);if(o?.slot?.s===t)return o;o?.slot&&this.alloc.release(o.slot);let a=this.alloc.alloc(t);return!a&&this.size<this.maxSize&&(this._allocate(this.size*2),a=this.alloc.alloc(t)),a?(o={slot:a,valid:!1,capture:null},this.entries.set(e,o),o):(this.entries.delete(e),null)}release(e){const t=this.entries.get(e);t&&(this.alloc.release(t.slot),this.entries.delete(e))}sweep(e){for(const[t,o]of this.entries)o.seen<e&&this.release(t)}dispose(){this.target.dispose(),this.material.dispose(),this.depthMaterial.dispose(),this.quad.geometry.dispose()}}const Re=new F,ae=new F,Pe=new S,L=new S;function Ht(v,e,t){for(const i of["fov","aspect","zoom","filmGauge","filmOffset","view"])t[i]=e[i];Re.copy(v.matrixWorld).invert(),ae.multiplyMatrices(Re,e.matrixWorld),Pe.setFromMatrixPosition(ae),t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t.matrixWorld.copy(ae);const o=v.matrixWorld.getMaxScaleOnAxis();for(let i=0;i<3;i++)for(let f=0;f<3;f++)t.matrixWorld.elements[i*4+f]*=o;t.matrixWorldInverse.copy(t.matrixWorld).invert();const a=Pe.length(),[s,u]=v._clipPlanes(a);let r=1;const n=t.matrixWorld.elements;for(const i of[-1,1])for(const f of[-1,1]){L.set(i,f,-1).applyMatrix4(e.projectionMatrixInverse);const l=Math.abs(L.z),h=n[0]*L.x+n[4]*L.y+n[8]*L.z,c=n[1]*L.x+n[5]*L.y+n[9]*L.z,y=n[2]*L.x+n[6]*L.y+n[10]*L.z;r=Math.min(r,l/Math.hypot(h,c,y))}return t.near=e.userData.surfaceWalk?Math.max(1e-7,e.near/o):Math.max(.05,s*r),t.far=Math.max(u,t.near+1),t.updateProjectionMatrix(),a}const qt=4,Gt={background:"transparent",output:"auto",depthTest:!0,depthWrite:!0,scissor:!0,autoUpdate:!0,maxDelta:.05,impostors:!0,impostorPixels:90,impostorUpdates:2,impostorAngle:.6,impostorRefresh:.5,impostorAtlasSize:2048},Ut=["planet","gas","star"],Fe=[["shaders",.72],["noise",.1],["weather",.12],["prime",.06]],Le=new Set;function We(v){Le.has(v)||(Le.add(v),console.warn(`[procedural-planets] ${v}`))}function V(){return new Promise(v=>{const e=setTimeout(v,100);requestAnimationFrame(()=>{clearTimeout(e),v()})})}const B=new C,jt=new S,$t=new S,De=new Ze,Ae=new Ze,Xt=new S,se=new F,ke=new F,Ee=new vt,H=new gt,Oe=new Xe,ze=new Xe,$=new K,Zt=new F,Kt=new S;class Yt{constructor(e,t={}){if(!e?.isWebGLRenderer)throw new Error("[procedural-planets] PlanetRenderer needs a THREE.WebGLRenderer");if(e.capabilities&&e.capabilities.isWebGL2===!1)throw new Error("[procedural-planets] WebGL2 is required");this.renderer=e,this.options={...Gt,...t},this.pipeline=new zt(e),this.warmer=new pt(e),this._clock=new mt(!1),this._proxy=new be,this._proxy.matrixAutoUpdate=!1,this._proxy.matrixWorldAutoUpdate=!1,this._rect=new K,this._list=[],this._entries=[],this._impostors=null,this._frame=0,this._capture=new be,this._capture.matrixAutoUpdate=!1,this._capture.matrixWorldAutoUpdate=!1,this.info={planets:0,culled:0,pending:0,impostors:0,captures:0}}get pending(){return this.info.pending}setOptions(e){return Object.assign(this.options,e),this}release(e){this._impostors?.release(e),this._list=this._list.filter(t=>t!==e)}_collect(e,t=this._list){if(t.length=0,!e)return t;if(Array.isArray(e))for(const o of e)o?.isPlanet&&o.visible&&t.push(o);else e.isPlanet?e.visible&&t.push(e):e.isObject3D&&e.traverseVisible(o=>{o.isPlanet&&t.push(o)});return t}render(e,t,{target:o,delta:a}={}){const s=this.renderer;if(this.info.pending=0,this.info.impostors=0,this.info.captures=0,this._frame++,!t?.isPerspectiveCamera){We("PlanetRenderer.render needs a THREE.PerspectiveCamera");return}if(s.xr?.isPresenting){We("PlanetRenderer does not support WebXR sessions yet; planets are skipped");return}const u=this.options,r=this._collect(e);let n=a;if(n===void 0&&(u.autoUpdate?(this._clock.running||this._clock.start(),n=Math.min(this._clock.getDelta(),u.maxDelta)):n=0),n)for(const d of r)d.update(n);const i=o!==void 0?o:s.getRenderTarget();i?B.set(i.width,i.height):s.getDrawingBufferSize(B),this.pipeline.setSize(B.x,B.y),t.updateWorldMatrix(!0,!1),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ee.setFromProjectionMatrix(ke);const f=[];let l=0;const h=Math.tan(A.degToRad(t.fov)/2)/t.zoom,c=Xt.setFromMatrixPosition(t.matrixWorld);for(const d of r){if(d.updateWorldMatrix(!0,!1),H.center.setFromMatrixPosition(d.matrixWorld),H.radius=d.boundingRadius*d.matrixWorld.getMaxScaleOnAxis(),!Ee.intersectsSphere(H)){l++;continue}const T=H.center.distanceToSquared(c),w=H.radius/Math.sqrt(T),P=w>=1?1/0:Math.tan(Math.asin(w))/h*(B.y/2);f.push({p:d,d:T,px:P})}if(f.sort((d,T)=>T.d-d.d),this.info.planets=f.length,this.info.culled=l,!f.length){this._impostors?.sweep(this._frame-120);return}const y=s.getRenderTarget(),b=s.getActiveCubeFace(),g=s.getActiveMipmapLevel(),_=s.autoClear,x=s.info.autoReset;s.info.autoReset=!1,s.getClearColor(Oe);const p=s.getClearAlpha(),m=i?i.scissorTest:s.getScissorTest();i?$.copy(i.scissor):s.getScissor($),s.setClearColor(0,1);try{const d=this._pickImpostors(f,t,i);f.forEach(({p:T,px:w},P)=>{d.has(T)?this._drawImpostor(T,t,i):this._renderPlanet(T,t,i,P===0&&u.background==="stars",w)}),this._impostors?.sweep(this._frame-120)}finally{i?(i.scissor.copy($),i.scissorTest=m):(s.setScissor($),s.setScissorTest(m)),s.setClearColor(Oe,p),s.autoClear=_,s.info.autoReset=x,s.setRenderTarget(y,b,g)}}_fitTerrainVariants(e){if(e.params.mode!=="planet")return;const t=e.world.templateMaterials[1];e.world.useLowVarying=this.warmer.ensure([{material:t,offscreen:!0}]).ready}_programEntries(e,t,o,a,s,u=!1){const r=this.pipeline,n=u?[]:this._entries;n.length=0;const i=(h,c)=>n.push({material:h,offscreen:c}),f=this.options.depthTest;for(const h of u?Ut:[o.mode]){for(const c of e._sceneMaterials(h,u))i(c,!0);if(h==="gas"&&i(e.gasJets.material,!0),h!=="star"&&i(t.lutMat,!0),h==="planet"){const c=u||o.clouds,y=u||o.cloudModel==="v2";(c||e.uniforms.uCloudShadowStr.value>0)&&(i(t.weatherMat,!0),r._noiseBaked||i(r.noiseMat,!0),y&&!r._noiseV2Baked&&(i(r.noiseV2Mat,!0),i(r.weatherV2Mat,!0))),c&&((u||!y)&&i(t.cloudMat,!0),y&&i(t.cloudV2Mat,!0)),(u||o.water)&&i(t.shoreMat,!0)}}const l=u||o.bloom>.001;for(const h of u?["planet","star"]:[o.mode]){const c=t.compositeFor(h);N(c,a,f);const y=h==="star"&&l;if((!y||u)&&i(c,!!s),y&&i(c,!0),u&&h==="planet"){const b=t.compositeFor("planet",!0);N(b,a,f),i(b,!!s)}}return l&&(i(r.bloomDownMat,!0),i(r.bloomUpMat,!0),N(r.finalMat,a,f),i(r.finalMat,!!s)),a&&this.options.depthWrite&&i(r.depthMat,!!s),n}_renderPlanet(e,t,o,a,s=1/0){const u=this.renderer,r=this.pipeline,n=this.options,i=e._getPasses(r);i.fitWeatherSize(s),e._updateSunDirection();const f=e._prepareFrame(),l=!a;this._fitTerrainVariants(e);const h=this._programEntries(e,i,f,l,o);if(!this.warmer.ensure(h).ready){this.info.pending++;return}e._bakeFrame(u);const c=this._proxy,y=Ht(e,t,c),b=jt.setFromMatrixPosition(c.matrixWorld);e.world.boundsKey=`${f.terrainKey}|${e.paintLayers.texture?.version??0}|${e.params.heightScale}|${e.params.radius}`,e.world.group.visible&&e.world.update(b,c),this._updateForest(e,b,c,f),e.weather._setCamera(e.uniforms,b);const g=r.embed;g.uViewMat.value.multiplyMatrices(t.matrixWorldInverse,e.matrixWorld),g.uHostProj.value.copy(t.projectionMatrix),g.uLogDepthFC.value=u.capabilities.logarithmicDepthBuffer?2/(Math.log(t.far+1)/Math.LN2):0,g.uBoundRadius.value=e.boundingRadius;const _=e.params;_.mode==="gas"&&_.gasRingsEnabled?(g.uRingAxis.value.copy(e.uniforms.uGasAxis.value),g.uRingRange.value.set(_.radius*_.gasRingInner,_.radius*_.gasRingOuter)):g.uRingRange.value.set(0,0);let x=null;if(l&&n.scissor&&(x=r.screenRect(c,e.boundingRadius,this._rect),x===!1))return;let p=!1;if(f.mode==="planet"&&f.clouds&&e.weather.enabled){const m=i.compositeFor("planet",!0);N(m,l,n.depthTest),p=this.warmer.ensure([{material:m,offscreen:!!o}]).ready&&e.weather._fxActive(e.uniforms)}r.render(i,e._scene,c,{...f,weatherFx:p,camDist:y,embed:l,depthTest:n.depthTest,depthWrite:l&&n.depthWrite,output:l?this._outputMode(o):0,rect:x,setHostScissor:m=>this._setHostScissor(o,m)},o)}_updateForest(e,t,o,a){let s=e.forest;const u=a.mode==="planet"&&e._forestConfig?.enabled;if(!s&&u&&wt(e.uniforms,t,qt)&&(s=e._ensureForest()),!s)return;if(!u||!s.config.enabled){s.group.visible=!1;return}s.setTerrain(e.world.templateMaterials[0],e._terrainProgram);const r=this.warmer.ensure(s.materials.map(i=>({material:i,offscreen:!0}))).ready,n=`${a.terrainKey}|${e.paintLayers.texture?.version??0}`;s.update(this.renderer,t,o,n,r)}_pickImpostors(e,t,o){const a=this.options,s=new Set;if(!a.impostors)return s;const u=[];if(e.forEach((l,h)=>{const{p:c,px:y}=l,b=h===0&&a.background==="stars",g=a.impostorPixels*(c._impostorMode?1.25:1);c._impostorMode=!b&&c.params.mode!=="star"&&y<g,c._impostorMode&&u.push(l)}),!u.length)return s;this._impostors??=new Bt(this.renderer,a.impostorAtlasSize,It(J,pe));const r=this._impostors;if(!this.warmer.ensure([{material:r.material,offscreen:!!o},{material:r.depthMaterial,offscreen:!!o}]).ready){for(const l of u)l.p._impostorMode=!1;return s}const i=[];for(const l of u){const h=r.entry(l.p);l.slot=r.slotSize(l.px),l.stale=this._staleness(l.p,h,t,l.slot),h&&(h.seen=this._frame),l.stale>=1?i.push(l):s.add(l.p)}i.sort((l,h)=>h.stale*h.px-l.stale*l.px);let f=a.impostorUpdates;for(const l of i){if(f>0){f--;const c=r.ensureSlot(l.p,l.slot);if(c&&this._captureImpostor(l.p,c,t)){c.seen=this._frame,s.add(l.p);continue}}const h=r.entry(l.p);h?.valid&&h.slot.s===l.slot&&l.stale<4&&s.add(l.p)}return this.info.impostors=s.size,s}_staleness(e,t,o,a){if(!t?.valid||t.slot.s!==a||t.version!==e._version)return 1/0;const s=this.options,u=this._cameraLocal(e,o,$t),r=u.length();u.divideScalar(r);const n=A.radToDeg(Math.acos(Math.min(1,u.dot(t.dir))));e._updateSunDirection();const i=A.radToDeg(Math.acos(Math.min(1,e.uniforms.uSunDir.value.dot(t.sun))));return Math.max(n/s.impostorAngle,i/s.impostorAngle,Math.abs(r-t.d)/(t.d*.08),Math.abs(e.time-t.time)/s.impostorRefresh)}_cameraLocal(e,t,o){return se.copy(e.matrixWorld).invert(),o.setFromMatrixPosition(t.matrixWorld).applyMatrix4(se)}_captureImpostor(e,t,o){const a=this.renderer,s=this.pipeline,u=this._impostors,r=e._getPasses(s);r.fitWeatherSize(t.slot.s/2),this._fitTerrainVariants(e),e._updateSunDirection();const n=e._prepareFrame({impostor:!0}),i=this._programEntries(e,r,n,!0,u.target);if(!this.warmer.ensure(i).ready)return this.info.pending++,!1;const f=this._cameraLocal(e,o,new S),l=f.length(),h=e.boundingRadius;if(l<=h*1.001)return!1;e._bakeFrame(a);const c=this._capture;c.fov=A.radToDeg(2*Math.asin(h/l)),c.aspect=1,c.zoom=1,c.view=null;const[y,b]=e._clipPlanes(l);c.near=y,c.far=b,c.updateProjectionMatrix(),De.setFromRotationMatrix(Zt.extractRotation(se.copy(e.matrixWorld).invert())),o.getWorldQuaternion(Ae),c.up.set(0,1,0).applyQuaternion(Ae).applyQuaternion(De),c.matrixWorld.lookAt(f,Kt,c.up).setPosition(f),c.matrixWorldInverse.copy(c.matrixWorld).invert(),e.world.group.visible&&e.world.update(f,c),e.forest&&(e.forest.group.visible=!1),e.uniforms.uRainCam.value=0;const g=s.embed;g.uViewMat.value.copy(c.matrixWorldInverse),g.uHostProj.value.copy(c.projectionMatrix),g.uLogDepthFC.value=0,g.uBoundRadius.value=h;const _=e.params;_.mode==="gas"&&_.gasRingsEnabled?(g.uRingAxis.value.copy(e.uniforms.uGasAxis.value),g.uRingRange.value.set(_.radius*_.gasRingInner,_.radius*_.gasRingOuter)):g.uRingRange.value.set(0,0);const{x,y:p,s:m}=t.slot,d=u.target;d.viewport.set(x,p,m,m),d.scissor.set(x,p,m,m),d.scissorTest=!0,a.setRenderTarget(d);const T=a.getClearAlpha();a.getClearColor(ze),a.setClearColor(0,0),a.clear(!0,!1,!1),a.setClearColor(ze,T);const w=s.width,P=s.height;s.setViewSize(m,m);try{s.render(r,e._scene,c,{...n,camDist:l,embed:!0,depthTest:!1,depthWrite:!1,output:1,rect:null,setHostScissor:()=>{d.scissor.set(x,p,m,m),d.scissorTest=!0}},d)}finally{s.setSize(w,P),d.viewport.set(0,0,d.width,d.height),d.scissor.set(0,0,d.width,d.height),d.scissorTest=!1}return t.valid=!0,t.version=e._version,t.dir=(t.dir??new S).copy(f).divideScalar(l),t.sun=(t.sun??new S).copy(e.uniforms.uSunDir.value),t.d=l,t.time=e.time,t.half=h/Math.sqrt(1-(h/l)**2),t.right=(t.right??new S).setFromMatrixColumn(c.matrixWorld,0),t.up=(t.up??new S).setFromMatrixColumn(c.matrixWorld,1),this.info.captures++,!0}_drawImpostor(e,t,o){const a=this.renderer,s=this._impostors,u=s.entry(e),r=s.material.uniforms,n=e.matrixWorld,i=n.getMaxScaleOnAxis();r.uCenter.value.setFromMatrixPosition(n),r.uRight.value.copy(u.right).transformDirection(n).multiplyScalar(u.half*i),r.uUp.value.copy(u.up).transformDirection(n).multiplyScalar(u.half*i),r.uWorldToLocal.value.copy(n).invert(),this._cameraLocal(e,t,r.uCamLocal.value);const{x:f,y:l,s:h}=u.slot;r.uSlot.value.set(f/s.size,l/s.size,h/s.size,h/s.size),r.uLinearOut.value=this._outputMode(o),r.uSolidRadius.value=e.params.mode==="gas"?e.params.radius:e.surfaceRadius,r.uViewMat.value.multiplyMatrices(t.matrixWorldInverse,n),r.uHostProj.value.copy(t.projectionMatrix),r.uLogDepthFC.value=a.capabilities.logarithmicDepthBuffer?2/(Math.log(t.far+1)/Math.LN2):0,r.uBoundRadius.value=e.boundingRadius;const c=e.params;c.mode==="gas"&&c.gasRingsEnabled?(r.uRingAxis.value.copy(e.uniforms.uGasAxis.value),r.uRingRange.value.set(c.radius*c.gasRingInner,c.radius*c.gasRingOuter)):r.uRingRange.value.set(0,0),this._setHostScissor(o,null),a.setRenderTarget(o),a.autoClear=!1,s.material.depthTest=this.options.depthTest,s.quad.material=s.material,r.uDepthOnly.value=0,a.render(s.scene,t),this.options.depthWrite&&(s.depthMaterial.depthTest=this.options.depthTest,s.quad.material=s.depthMaterial,r.uDepthOnly.value=1,a.render(s.scene,t))}_outputMode(e){const t=this.options.output;return t==="linear"?1:!!e&&e.texture?.colorSpace===xt?2:t==="auto"&&e?1:0}_setHostScissor(e,t){if(e){e.scissorTest=!!t,t&&e.scissor.copy(t);return}const o=this.renderer;if(t){const a=o.getPixelRatio();o.setScissor(t.x/a,t.y/a,t.z/a,t.w/a),o.setScissorTest(!0)}else o.setScissorTest(!1)}async prepare(e,t=null,o={}){const{modes:a=!1,bake:s=!0,onProgress:u=null}=o,r=this.renderer,n=this.pipeline,i=this._collect(e,[]),f=o.target!==void 0?o.target:r.getRenderTarget(),l=this.options.background==="stars";let h=0;const c=(p,m,d)=>{if(!u)return;const T=Fe.find(w=>w[0]===p)?.[1]??0;u({stage:p,done:m,total:d,progress:Math.min(1,h+T*(d?m/d:1)),stageEnd:Math.min(1,h+T)})},y=p=>{h+=Fe.find(m=>m[0]===p)?.[1]??0,c(p,1,1),performance.mark?.(`pp:prepare:${p}`)},b=i.map((p,m)=>{const d=p._getPasses(n);this._fitTerrainVariants(p),p._updateSunDirection();const T=p._prepareFrame(),w=l?i.length>1?[!1,!0]:[!1]:[!0];return{planet:p,passes:d,frame:T,variants:w,index:m}}),g=()=>{const p=[];for(const m of b)for(const d of m.variants)p.push(...this._programEntries(m.planet,m.passes,m.frame,d,f,a).slice());return p};let _=g();for(;;){const p=this.warmer.ensure(_);if(c("shaders",p.done,p.total),p.ready)break;await V(),_=g()}y("shaders");const x=p=>{const m=r.getRenderTarget(),d=r.getActiveCubeFace(),T=r.getActiveMipmapLevel();try{return p()}finally{r.setRenderTarget(m,d,T)}};if(s){if(b.some(({planet:d})=>d.params.mode==="planet"&&(d.params.cloudsEnabled||d.uniforms.uCloudShadowStr.value>0))){const d=n.noiseRT.depth+n.erosionRT.depth;for(;!x(()=>n.bakeNoiseSlice(32));)c("noise",n._noiseVol*n.noiseRT.depth+n._noiseLayer,d),await V()}if(b.some(({planet:d})=>d.params.mode==="planet"&&d.params.cloudModel==="v2"&&(d.params.cloudsEnabled||d.uniforms.uCloudShadowStr.value>0))){const d=n.noiseV2RT.depth+n.weatherV2RT.depth;for(;!x(()=>n.bakeNoiseV2Slice(8));)c("noise",n._noiseV2Vol*n.noiseV2RT.depth+n._noiseV2Layer,d),await V()}y("noise");for(const d of b){const{planet:T,passes:w,frame:P}=d,W=T.params;if(W.mode!=="star"&&w.lutDirty&&(x(()=>n._blit(w.lutMat,w.lutRT)),w.lutDirty=!1),W.mode==="planet"&&(W.cloudsEnabled||T.uniforms.uCloudShadowStr.value>0))for(;!x(()=>w.bakeWeatherSlice(P.weatherTime,1));)c("weather",w._initFace,6),await V();W.mode==="gas"&&x(()=>T._bakeFrame(r))}y("weather")}this.warmer.prime(_),await V(),y("prime")}async compile(e,t=null){await this.prepare(e,t,{bake:!1})}dispose(){this.pipeline.dispose(),this.warmer.dispose(),this._impostors?.dispose()}}export{Yt as P};
