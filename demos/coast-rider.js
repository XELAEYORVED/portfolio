{
const $ = id => document.getElementById(id);
const touchUI = matchMedia('(pointer:coarse)').matches;
if (touchUI) $('keys').innerHTML = '<span><b>Glisser ← →</b> changer de voie</span><span><b>Glisser ↑ ou toucher</b> sauter</span><span><b>Maintenir le doigt</b> se baisser = plus vite, score ×2</span>';
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

let ok = typeof THREE !== 'undefined';
let renderer;
if (ok) { try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { ok = false; } }
if (!ok) { $('err').style.display = 'block'; $('play').disabled = true; }
else {

/* ---------- renderer, scène ---------- */
const C = h => new THREE.Color(h).convertSRGBToLinear();
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$('stage').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const FOG = C(0xf2a37c), NEAR = 50, FAR = 260;
scene.fog = new THREE.Fog(FOG, NEAR, FAR);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 1400);
const CAMZ = 6.2;
const SUN = new THREE.Vector3(0.36, 0.12, -1).normalize();

/* ---------- monde courbé (virages de la route côtière) ---------- */
const U = { uBend: { value: new THREE.Vector2() }, uCamZ: { value: CAMZ } };
const PROJ = `vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
#endif
wp = modelMatrix * wp;
float dz = min(wp.z - uCamZ, 0.0);
wp.x += uBend.x * dz * dz;
wp.y += uBend.y * dz * dz;
vec4 mvPosition = viewMatrix * wp;
gl_Position = projectionMatrix * mvPosition;`;
function bend(m) {
  m.onBeforeCompile = s => {
    s.uniforms.uBend = U.uBend; s.uniforms.uCamZ = U.uCamZ;
    s.vertexShader = 'uniform vec2 uBend;\nuniform float uCamZ;\n' + s.vertexShader.replace('#include <project_vertex>', PROJ);
  };
  return m;
}
const mat = (c, o = {}) => bend(new THREE.MeshStandardMaterial(Object.assign({ color: C(c), roughness: 0.8, metalness: 0 }, o)));

/* ---------- lumière du coucher ---------- */
scene.add(new THREE.HemisphereLight(C(0xffc7a3), C(0x4b3a55), 0.75));
const sunL = new THREE.DirectionalLight(C(0xffc890), 2.6);
sunL.castShadow = true;
sunL.shadow.mapSize.set(1024, 1024);
Object.assign(sunL.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 90 });
sunL.shadow.bias = -0.0006;
scene.add(sunL, sunL.target);
const fill = new THREE.DirectionalLight(C(0xa9b8ff), 0.55);
fill.position.set(-4, 7, 12);
scene.add(fill);

/* ---------- ciel ---------- */
const sky = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 18), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uSun: { value: SUN }, uFog: { value: FOG }, uTop: { value: C(0x2a2f63) }, uMid: { value: C(0xd8627c) }, uHor: { value: C(0xffb36e) } },
  vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
  fragmentShader: `uniform vec3 uSun, uFog, uTop, uMid, uHor; varying vec3 vDir;
  float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(hs(i), hs(i+vec2(1.0,0.0)), f.x), mix(hs(i+vec2(0.0,1.0)), hs(i+vec2(1.0,1.0)), f.x), f.y); }
  void main(){
    vec3 d = normalize(vDir); float y = d.y;
    vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.2, y));
    col = mix(col, uTop, smoothstep(0.16, 0.65, y));
    float s = max(dot(d, uSun), 0.0);
    col += vec3(1.0,0.5,0.22) * pow(s, 6.0) * 0.55 + vec3(1.0,0.78,0.45) * pow(s, 60.0) * 1.3;
    col += vec3(1.0,0.92,0.7) * smoothstep(0.9990, 0.9995, s) * 7.0;
    vec2 cp = d.xz / (y + 0.1) * 1.6;
    float c = vn(cp*0.7)*0.6 + vn(cp*2.3)*0.28 + vn(cp*6.0)*0.12;
    c = smoothstep(0.5, 0.82, c) * smoothstep(0.015, 0.1, y) * (1.0 - smoothstep(0.3, 0.55, y));
    vec3 cc = mix(vec3(0.75,0.3,0.38), vec3(1.0,0.72,0.42), pow(s, 2.5));
    col = mix(col, cc, c * 0.75);
    col = mix(uFog, col, smoothstep(-0.03, 0.07, y));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <encodings_fragment>
  }`
}));
sky.frustumCulled = false;
scene.add(sky);

/* ---------- océan ---------- */
const ocean = new THREE.Mesh(new THREE.PlaneGeometry(760, 760, 150, 150).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
  fog: false,
  uniforms: { uTime: { value: 0 }, uOff: { value: 0 }, uSun: { value: SUN }, uFog: { value: FOG }, uNear: { value: 110 }, uFar: { value: 330 },
    uBend: U.uBend, uCamZ: U.uCamZ, uDeep: { value: C(0x0d3f66) }, uShal: { value: C(0x1a7690) }, uSky: { value: C(0xe98f86) } },
  vertexShader: `uniform float uTime, uOff, uCamZ; uniform vec2 uBend; varying vec3 vW; varying vec3 vN;
  void main(){
    vec4 w = modelMatrix * vec4(position, 1.0);
    vec2 p = vec2(w.x, w.z - uOff);
    vec2 D0 = normalize(vec2(1.0,0.55)), D1 = normalize(vec2(-0.6,1.0)), D2 = normalize(vec2(0.3,-1.0)), D3 = normalize(vec2(1.0,-0.25));
    float h = 0.0; vec2 g = vec2(0.0); float ph;
    ph = dot(D0,p)*0.07 + uTime*0.83; h += 0.38*sin(ph); g += 0.38*0.07*cos(ph)*D0;
    ph = dot(D1,p)*0.14 + uTime*1.17; h += 0.22*sin(ph); g += 0.22*0.14*cos(ph)*D1;
    ph = dot(D2,p)*0.31 + uTime*1.74; h += 0.11*sin(ph); g += 0.11*0.31*cos(ph)*D2;
    ph = dot(D3,p)*0.6 + uTime*2.42; h += 0.06*sin(ph); g += 0.06*0.6*cos(ph)*D3;
    w.y += h; vN = normalize(vec3(-g.x, 1.0, -g.y)); vW = w.xyz;
    float dz = min(w.z - uCamZ, 0.0); w.x += uBend.x*dz*dz; w.y += uBend.y*dz*dz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,
  fragmentShader: `uniform vec3 uSun, uFog, uDeep, uShal, uSky; uniform float uNear, uFar, uTime; varying vec3 vW; varying vec3 vN;
  void main(){
    vec3 v = normalize(cameraPosition - vW); vec3 n = normalize(vN);
    float fr = pow(1.0 - max(dot(n, v), 0.0), 5.0) * 0.55 + 0.04;
    vec3 col = mix(mix(uShal, uDeep, smoothstep(12.0, 90.0, vW.x)), uSky, fr);
    vec3 r = reflect(-v, n); float s = max(dot(r, uSun), 0.0);
    col += vec3(1.0,0.72,0.42) * (pow(s, 140.0) * 3.5 + pow(s, 10.0) * 0.22);
    float foam = smoothstep(13.2, 11.2, vW.x) * (0.5 + 0.5 * sin(vW.z * 0.6 + uTime * 1.8 + vW.x));
    col = mix(col, vec3(0.92,0.86,0.8), foam * 0.6);
    col = mix(col, uFog, smoothstep(uNear, uFar, length(cameraPosition - vW)));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <encodings_fragment>
  }`
}));
ocean.position.set(10 + 380, -9, 20 - 380);
ocean.frustumCulled = false;
scene.add(ocean);

/* ---------- bruit pour le relief ---------- */
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vn(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hs(xi, yi), b = hs(xi + 1, yi), c = hs(xi, yi + 1), d = hs(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < 4; i++) { s += a * vn(x * f, y * f); f *= 2.03; a *= 0.5; } return s; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function landH(x, A) {
  const d = -x - 5;
  const t = clamp((d - 0.8) / 14, 0, 1);
  return t * t * (2.2 + d * 0.34) * (0.45 + fbm(x * 0.025 + 3.1, A * 0.018)) + fbm(x * 0.11, A * 0.11) * 1.7 * t - 0.03;
}
function cliffH(x, A) {
  const e = x - 5;
  if (e < 0.7) return -0.03;
  const s = clamp((e - 0.7) / 7.5, 0, 1);
  return -10.6 * s * s * (3 - 2 * s) + (fbm(x * 0.4, A * 0.17) - 0.5) * 2.4 * Math.sin(Math.PI * clamp(e / 10, 0, 1));
}

/* ---------- terrain en tronçons recyclés ---------- */
const L = 120, NCH = 4;
const cG = { gold: C(0xc9a35c), green: C(0x6e7c3c), scrub: C(0x495628), rock: C(0x8a7867), dirt: C(0x9a8266), cr1: C(0x7c6555), cr2: C(0x463830), wet: C(0x2e2a28) };
const tc = new THREE.Color();
function mkGeo(w, sx, x0) {
  const g = new THREE.PlaneGeometry(w, L, sx, 40).rotateX(-Math.PI / 2).translate(x0 + w / 2, 0, 0);
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3));
  g.userData.base = Float32Array.from(g.attributes.position.array);
  return g;
}
const landMat = mat(0xffffff, { vertexColors: true, roughness: 1 });
const cliffMat = mat(0xffffff, { vertexColors: true, roughness: 0.95 });
const chunks = [];
for (let i = 0; i < NCH; i++) {
  const land = new THREE.Mesh(mkGeo(120, 40, -125), landMat);
  const cliff = new THREE.Mesh(mkGeo(12, 14, 5), cliffMat);
  land.frustumCulled = cliff.frustumCulled = false;
  const grp = new THREE.Group(); grp.add(land, cliff);
  grp.position.z = 10 - L / 2 - i * L;
  scene.add(grp);
  chunks.push({ grp, land, cliff });
}
let D = 0;
function regen(ch) {
  const pz = ch.grp.position.z;
  for (const [mesh, fn, isLand] of [[ch.land, landH, true], [ch.cliff, cliffH, false]]) {
    const g = mesh.geometry, p = g.attributes.position.array, b = g.userData.base, col = g.attributes.color.array;
    for (let i = 0; i < p.length; i += 3) {
      const x = b[i], lz = b[i + 2], A = D - pz - lz, h = fn(x, A);
      p[i + 1] = h;
      if (isLand) {
        const d = -x - 5, n = fbm(x * 0.06 + 10, A * 0.06);
        tc.copy(cG.gold).lerp(cG.green, sstep(0.38, 0.68, n));
        if (vn(x * 0.35, A * 0.35) > 0.68) tc.lerp(cG.scrub, 0.75);
        const sl = Math.abs(fn(x - 1.5, A) - h);
        if (sl > 0.9) tc.lerp(cG.rock, clamp((sl - 0.9) * 0.8, 0, 0.85));
        if (d < 1.4) tc.copy(cG.dirt);
        tc.multiplyScalar(0.82 + 0.25 * vn(x * 0.8, A * 0.8));
      } else {
        const e = x - 5;
        tc.copy(cG.cr1).lerp(cG.cr2, clamp(-h / 10, 0, 1)).multiplyScalar(0.75 + 0.45 * vn(x * 1.3, A * 0.6));
        if (e < 1.6) tc.copy(cG.gold).multiplyScalar(0.85);
        if (h < -8.4) tc.lerp(cG.wet, 0.7);
      }
      col[i] = tc.r; col[i + 1] = tc.g; col[i + 2] = tc.b;
    }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true;
    g.computeVertexNormals();
  }
}
chunks.forEach(regen);

/* ---------- route ---------- */
const rc = document.createElement('canvas'); rc.width = 256; rc.height = 512;
{
  const x = rc.getContext('2d'), px = 25.6;
  x.fillStyle = '#2e2f33'; x.fillRect(0, 0, 256, 512);
  x.fillStyle = '#3a3936'; x.fillRect(0, 0, 1.4 * px, 512); x.fillRect(8.6 * px, 0, 1.4 * px, 512);
  for (let i = 0; i < 5000; i++) { const g = 30 + Math.random() * 45 | 0; x.fillStyle = `rgba(${g},${g},${g + 3},.55)`; x.fillRect(Math.random() * 256, Math.random() * 512, 1.5, 1.5); }
  x.fillStyle = 'rgba(0,0,0,.18)';
  for (const c of [2.6, 5, 7.4]) { x.fillRect((c - 0.55) * px, 0, 0.3 * px, 512); x.fillRect((c + 0.25) * px, 0, 0.3 * px, 512); }
  x.fillStyle = '#e9e4d8';
  x.fillRect(1.4 * px, 0, 0.15 * px, 512); x.fillRect(8.45 * px, 0, 0.15 * px, 512);
  for (const c of [3.8, 6.2]) x.fillRect((c - 0.07) * px, 0, 0.14 * px, 128);
}
const roadTex = new THREE.CanvasTexture(rc);
roadTex.wrapT = THREE.RepeatWrapping; roadTex.repeat.set(1, 420 / 12);
roadTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
roadTex.encoding = THREE.sRGBEncoding;
const road = new THREE.Mesh(new THREE.PlaneGeometry(10, 420, 1, 210).rotateX(-Math.PI / 2), mat(0xffffff, { map: roadTex, roughness: 0.9 }));
road.position.set(0, 0, 20 - 210); road.receiveShadow = true; road.frustumCulled = false;
scene.add(road);

/* glissière côté océan */
const metal = mat(0xb8bcc2, { metalness: 0.65, roughness: 0.38 });
const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 420, 1, 1, 210), metal);
rail.position.set(5.25, 0.58, 20 - 210); rail.frustumCulled = false; scene.add(rail);
const NPOST = 110;
const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.78, 0.12), mat(0x8d8f93, { metalness: 0.4, roughness: 0.6 }), NPOST);
posts.frustumCulled = false; scene.add(posts);
const dummy = new THREE.Object3D();
const mod = (a, n) => ((a % n) + n) % n;

/* ---------- décor : cyprès, palmiers, poteaux, rochers ---------- */
const trunkM = mat(0x5a4030, { roughness: 1 }), cypM = mat(0x2f4a2c, { roughness: 1 }), palmM = mat(0x557d34, { roughness: 0.9, side: THREE.DoubleSide }), poleM = mat(0x6b5440, { roughness: 1 }), rockM = mat(0x6a5546, { roughness: 1, flatShading: true });
const sph = new THREE.SphereGeometry(1, 10, 8);
function cypress() {
  const g = new THREE.Group();
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 3.2, 7), trunkM); t.position.y = 1.6; t.rotation.z = 0.25; g.add(t);
  for (let i = 0; i < 5; i++) {
    const c = new THREE.Mesh(sph, cypM);
    c.position.set(-0.8 + Math.random() * 2.6, 3.2 + Math.random() * 1.3, -1 + Math.random() * 2);
    c.scale.set(1.4 + Math.random(), 0.55 + Math.random() * 0.3, 1.2 + Math.random() * 0.6);
    g.add(c);
  }
  return g;
}
const frondG = new THREE.PlaneGeometry(0.75, 2.8, 1, 3).translate(0, 1.4, 0);
function palm() {
  const g = new THREE.Group(), h = 7 + Math.random() * 3;
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, h, 7), trunkM); t.position.y = h / 2; t.rotation.z = 0.08; g.add(t);
  for (let i = 0; i < 8; i++) {
    const f = new THREE.Mesh(frondG, palmM);
    f.position.set(-0.35, h, 0); f.rotation.set(0, (i / 8) * Math.PI * 2, 0); f.rotateX(1.15 + Math.random() * 0.3);
    g.add(f);
  }
  return g;
}
function shrub() {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(sph, cypM); c.position.set(Math.random() * 1.2, 0.4, Math.random() * 1.2); c.scale.setScalar(0.5 + Math.random() * 0.5); g.add(c); }
  return g;
}
const props = [];
function addProp(mesh, place) { mesh.traverse(o => { o.frustumCulled = false; }); scene.add(mesh); const p = { mesh, place }; place(p, D - 20 + Math.random() * 300); props.push(p); }
const placeLand = (p, A) => { p.A = A; p.x = -7 - Math.random() * 38; p.y = landH(p.x, A) - 0.1; p.mesh.rotation.y = Math.random() * 6.3; };
const placeCliff = (p, A) => { p.A = A; p.x = 6.4 + Math.random() * 1.4; p.y = cliffH(p.x, A) - 0.2; p.mesh.rotation.y = Math.random() * 6.3; };
for (let i = 0; i < 16; i++) addProp(cypress(), placeLand);
for (let i = 0; i < 10; i++) addProp(palm(), placeLand);
for (let i = 0; i < 18; i++) addProp(shrub(), placeLand);
for (let i = 0; i < 6; i++) addProp(cypress(), placeCliff);
for (let i = 0; i < 10; i++) {
  const g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 8, 6), poleM); p.position.y = 4; g.add(p);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.1), poleM); bar.position.y = 7.4; g.add(bar);
  addProp(g, (o, A) => { o.A = A; o.x = -6.4; o.y = landH(-6.4, A); o.mesh.rotation.y = 0; });
}
for (let i = 0; i < 7; i++) {
  const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), rockM);
  r.scale.set(3 + Math.random() * 5, 4 + Math.random() * 9, 3 + Math.random() * 5);
  addProp(r, (o, A) => { o.A = A; o.x = 24 + Math.random() * 60; o.y = -10; o.mesh.rotation.y = Math.random() * 6.3; });
}

/* ---------- le skater ---------- */
const player = new THREE.Group(), board = new THREE.Group(), rider = new THREE.Group();
player.add(board, rider); scene.add(player);
const M = {
  deck: mat(0x9a6238, { roughness: 0.6 }), grip: mat(0x1f1f22, { roughness: 1 }), truck: mat(0xb0b6bd, { metalness: 0.75, roughness: 0.3 }),
  wheel: mat(0xf4c04e, { roughness: 0.55 }), skin: mat(0xc58a63, { roughness: 0.7 }), shirt: mat(0xf1efe8, { roughness: 0.85 }),
  shorts: mat(0x2b4b6e, { roughness: 0.9 }), shoe: mat(0x222226, { roughness: 0.8 }), helmet: mat(0xe5553e, { roughness: 0.4 })
};
const add = (p, g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; };
add(board, new THREE.BoxGeometry(0.27, 0.035, 1.05), M.deck, 0, 0.13, 0);
add(board, new THREE.BoxGeometry(0.26, 0.008, 0.98), M.grip, 0, 0.152, 0);
for (const z of [-0.36, 0.36]) {
  add(board, new THREE.BoxGeometry(0.22, 0.05, 0.06), M.truck, 0, 0.09, z);
  for (const x of [-0.13, 0.13]) { const w = add(board, new THREE.CylinderGeometry(0.05, 0.05, 0.045, 14), M.wheel, x, 0.05, z); w.rotation.z = Math.PI / 2; }
}
rider.position.y = 0.15;
const cylG = new THREE.CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0);
const UP = new THREE.Vector3(0, 1, 0), tv = new THREE.Vector3();
const limb = (m, r) => { const o = new THREE.Mesh(cylG, m); o.userData.r = r; o.castShadow = true; rider.add(o); return o; };
const ball = (m, r) => { const o = new THREE.Mesh(sph, m); o.scale.setScalar(r); o.castShadow = true; rider.add(o); return o; };
function link(o, a, b) { tv.subVectors(b, a); const l = tv.length(); o.position.copy(a); o.quaternion.setFromUnitVectors(UP, tv.normalize()); o.scale.set(o.userData.r, l, o.userData.r); }
const P = {
  thF: limb(M.shorts, 0.075), thB: limb(M.shorts, 0.075), shF: limb(M.skin, 0.055), shB: limb(M.skin, 0.055),
  torso: limb(M.shirt, 0.15), neck: limb(M.skin, 0.05), uaF: limb(M.shirt, 0.055), uaB: limb(M.shirt, 0.055), faF: limb(M.skin, 0.04), faB: limb(M.skin, 0.04),
  pelvis: ball(M.shorts, 0.15), knF: ball(M.skin, 0.058), knB: ball(M.skin, 0.058), elF: ball(M.skin, 0.045), elB: ball(M.skin, 0.045),
  haF: ball(M.skin, 0.045), haB: ball(M.skin, 0.045), head: ball(M.skin, 0.105)
};
const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), M.helmet); helmet.castShadow = true; rider.add(helmet);
const shoeG = new THREE.BoxGeometry(0.27, 0.08, 0.11);
const shoeF = add(rider, shoeG, M.shoe, 0, 0, 0), shoeB = add(rider, shoeG, M.shoe, 0, 0, 0);
const J = {}; for (const k of ['fF', 'fB', 'kF', 'kB', 'hF', 'hB', 'pel', 'ch', 'nk', 'hd', 'sF', 'sB', 'eF', 'eB', 'aF', 'aB']) J[k] = new THREE.Vector3();
function pose(k, t, air) {
  const hip = 0.9 - 0.32 * k - air * 0.12;
  J.fF.set(0.03, 0.04, -0.3); J.fB.set(0, 0.04, 0.28);
  const ky = 0.04 + (hip - 0.04) * 0.52;
  J.kF.set(0.14 + 0.1 * k + air * 0.1, ky, -0.25); J.kB.set(0.12 + 0.1 * k + air * 0.1, ky, 0.2);
  J.hF.set(0, hip, -0.09); J.hB.set(0, hip, 0.09); J.pel.set(0, hip + 0.02, 0);
  J.ch.set(0.04 + 0.12 * k, hip + 0.5 - 0.16 * k, -0.05 - 0.17 * k);
  J.nk.set(J.ch.x + 0.01, J.ch.y + 0.1, J.ch.z - 0.02);
  J.hd.set(J.ch.x + 0.03, J.ch.y + 0.22, J.ch.z - 0.05);
  J.sF.set(J.ch.x, J.ch.y - 0.03, J.ch.z - 0.17); J.sB.set(J.ch.x, J.ch.y - 0.03, J.ch.z + 0.17);
  const sw = Math.sin(t * 1.6) * 0.06;
  J.aF.set(0.15 * (1 - k) - 0.07 * k, (J.ch.y - 0.42) * (1 - k) + (hip + 0.14) * k + air * 0.3, (J.sF.z - 0.33 + sw) * (1 - k) + (-0.02) * k);
  J.aB.set(0.08 * (1 - k) - 0.07 * k, (J.ch.y - 0.48) * (1 - k) + (hip + 0.14) * k + air * 0.3, (J.sB.z + 0.3 - sw) * (1 - k) + 0.07 * k);
  J.eF.addVectors(J.sF, J.aF).multiplyScalar(0.5).add(tv.set(-0.06, -0.05, 0));
  J.eB.addVectors(J.sB, J.aB).multiplyScalar(0.5).add(tv.set(-0.06, -0.05, 0));
  link(P.thF, J.hF, J.kF); link(P.thB, J.hB, J.kB); link(P.shF, J.kF, J.fF); link(P.shB, J.kB, J.fB);
  link(P.torso, J.pel, J.ch); link(P.neck, J.ch, J.hd);
  link(P.uaF, J.sF, J.eF); link(P.uaB, J.sB, J.eB); link(P.faF, J.eF, J.aF); link(P.faB, J.eB, J.aB);
  P.pelvis.position.copy(J.pel); P.knF.position.copy(J.kF); P.knB.position.copy(J.kB);
  P.elF.position.copy(J.eF); P.elB.position.copy(J.eB); P.haF.position.copy(J.aF); P.haB.position.copy(J.aB);
  P.head.position.copy(J.hd); helmet.position.copy(J.hd).y += 0.02;
  shoeF.position.copy(J.fF); shoeB.position.copy(J.fB);
}

/* ---------- obstacles ---------- */
const stripeC = document.createElement('canvas'); stripeC.width = 128; stripeC.height = 32;
{ const x = stripeC.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f4f1ea' : '#d8332b'; x.beginPath(); x.moveTo(i * 20 - 16, 32); x.lineTo(i * 20, 0); x.lineTo(i * 20 + 20, 0); x.lineTo(i * 20 + 4, 32); x.fill(); } }
const stripeT = new THREE.CanvasTexture(stripeC); stripeT.encoding = THREE.sRGBEncoding;
const OM = {
  cone: mat(0xff6418, { roughness: 0.5 }), white: mat(0xf2efe8, { roughness: 0.5 }), black: mat(0x1c1c1e, { roughness: 0.9 }),
  stripe: mat(0xffffff, { map: stripeT, roughness: 0.6 }), hole: mat(0x121212, { roughness: 1 }), rim: mat(0x4a4744, { roughness: 1 }),
  glass: mat(0x17202b, { roughness: 0.08, metalness: 0.6 }), tire: mat(0x161616, { roughness: 0.9 }), cream: mat(0xf0e6cf, { roughness: 0.45 }),
  tail: mat(0x550000, { emissive: C(0xff2a1a), emissiveIntensity: 2.2 }), orb: mat(0xffd36a, { emissive: C(0xffb63d), emissiveIntensity: 2.2, roughness: 0.3 })
};
const PAINT = [0x2f6f9f, 0xd9ccb1, 0x9b2f2a, 0x3d6b4f, 0xe0a33a, 0x5a5f6a, 0xf2f0ea].map(c => mat(c, { roughness: 0.32, metalness: 0.45 }));
function wheels(g, z) { for (const x of [-0.86, 0.86]) for (const zz of [-z, z]) { const w = add(g, new THREE.CylinderGeometry(0.33, 0.33, 0.24, 16), OM.tire, x, 0.33, zz); w.rotation.z = Math.PI / 2; } }
const BUILD = {
  cone() { const g = new THREE.Group(); add(g, new THREE.ConeGeometry(0.2, 0.68, 18), OM.cone, 0, 0.38, 0); add(g, new THREE.CylinderGeometry(0.115, 0.145, 0.1, 18), OM.white, 0, 0.38, 0); add(g, new THREE.BoxGeometry(0.46, 0.04, 0.46), OM.black, 0, 0.02, 0); return g; },
  barrier() { const g = new THREE.Group(); for (const x of [-0.85, 0.85]) add(g, new THREE.BoxGeometry(0.08, 0.9, 0.08), OM.white, x, 0.45, 0); add(g, new THREE.BoxGeometry(1.9, 0.26, 0.05), OM.stripe, 0, 0.74, 0); add(g, new THREE.BoxGeometry(1.9, 0.22, 0.05), OM.stripe, 0, 0.36, 0); return g; },
  pothole() { const g = new THREE.Group(); const h = add(g, new THREE.CircleGeometry(0.6, 24), OM.hole, 0, 0.012, 0); h.rotation.x = -Math.PI / 2; h.castShadow = false; const r = add(g, new THREE.RingGeometry(0.58, 0.74, 24), OM.rim, 0, 0.014, 0); r.rotation.x = -Math.PI / 2; r.castShadow = false; return g; },
  car() { const g = new THREE.Group(), pm = PAINT[Math.random() * PAINT.length | 0]; add(g, new THREE.BoxGeometry(1.8, 0.62, 4.2), pm, 0, 0.56, 0); add(g, new THREE.BoxGeometry(1.58, 0.5, 2.0), OM.glass, 0, 1.12, 0.25); add(g, new THREE.BoxGeometry(1.62, 0.08, 1.75), pm, 0, 1.4, 0.3); for (const x of [-0.65, 0.65]) add(g, new THREE.BoxGeometry(0.36, 0.12, 0.05), OM.tail, x, 0.7, 2.11); add(g, new THREE.BoxGeometry(1.84, 0.14, 0.12), OM.black, 0, 0.34, 2.12); wheels(g, 1.35); return g; },
  van() { const g = new THREE.Group(), pm = PAINT[Math.random() * 4 | 0]; add(g, new THREE.BoxGeometry(1.9, 0.82, 4.5), pm, 0, 0.72, 0); add(g, new THREE.BoxGeometry(1.88, 0.78, 4.4), OM.cream, 0, 1.52, 0); add(g, new THREE.BoxGeometry(1.92, 0.36, 3.3), OM.glass, 0, 1.58, 0.2); for (const x of [-0.7, 0.7]) add(g, new THREE.BoxGeometry(0.2, 0.3, 0.05), OM.tail, x, 0.9, 2.26); wheels(g, 1.5); return g; },
  orb() { const g = new THREE.Group(); const o = add(g, new THREE.IcosahedronGeometry(0.22, 1), OM.orb, 0, 0, 0); o.castShadow = false; return g; }
};
const KIND = {
  cone: { w: 0.5, len: 0.5, h: 0.7, jump: true, spd: 0 }, barrier: { w: 2.0, len: 0.3, h: 0.95, jump: true, spd: 0 },
  pothole: { w: 1.3, len: 1.3, h: 0.16, jump: true, spd: 0 }, car: { w: 1.9, len: 4.2, h: 1.5, jump: false, spd: 7 },
  van: { w: 1.95, len: 4.5, h: 2.1, jump: false, spd: 6 }, orb: { w: 0.6, len: 0.6, h: 0, jump: true, spd: 0 }
};
const LANES = [-2.4, 0, 2.4];
const pool = {}, objs = [];
function spawn(kind, lane, z, y = 0) {
  pool[kind] = pool[kind] || [];
  let m = pool[kind].pop();
  if (!m) { m = BUILD[kind](); m.traverse(o => { o.frustumCulled = false; }); scene.add(m); }
  m.visible = true;
  const o = Object.assign({ kind, mesh: m, lane, x: LANES[lane], z, y }, KIND[kind]);
  objs.push(o);
  return o;
}
function release(i) { const o = objs[i]; o.mesh.visible = false; pool[o.kind].push(o.mesh); objs.splice(i, 1); }
function clearObjs() { for (let i = objs.length - 1; i >= 0; i--) release(i); }
function conflict(lane, zn, k) {
  const rn = speed - k.spd;
  for (const o of objs) {
    if (o.lane !== lane) continue;
    const ro = speed - o.spd, gap = (o.z - zn) - (o.len + k.len) / 2 - 1.5;
    if (gap < 0) return true;
    if (rn > ro) { const tm = gap / (rn - ro), tp = (14 - o.z) / Math.max(ro, 0.5); if (tm < tp) return true; }
    if (rn < ro && o.z < zn) return true;
  }
  return false;
}
const pick = w => { let r = Math.random() * w.reduce((a, b) => a + b[1], 0); for (const [k, v] of w) { if ((r -= v) < 0) return k; } return w[0][0]; };
let nextA = 0;
function spawnRows() {
  while (nextA < D + 230) {
    const z = D - nextA, lanes = [0, 1, 2].sort(() => Math.random() - 0.5), n = Math.random() < 0.55 ? 1 : 2;
    const used = [];
    for (let i = 0; i < n; i++) {
      const kind = pick([['cone', 3], ['barrier', 2], ['pothole', 1.6], ['car', 2.6], ['van', 1.1]]);
      const lane = lanes[i];
      if (!conflict(lane, z, KIND[kind])) { spawn(kind, lane, z); used.push(lane); }
    }
    const free = lanes.find(l => !used.includes(l));
    if (free !== undefined && Math.random() < 0.6) {
      for (let j = 0; j < 5; j++) { const zz = z - 4 - j * 2.4; if (!conflict(free, zz, KIND.orb)) spawn('orb', free, zz, 0.6); }
    }
    nextA += (15 + Math.random() * 11) * (0.8 + speed / 45);
  }
}

/* ---------- état du jeu ---------- */
let state = 'menu', speed = 9, score = 0, orbs = 0, best = 0, tuck = false, lane = 1, px = 0, py = 0, vy = 0, t = 0, camX = 0, shake = 0, crashT = 0, land = 0;
const crash = { vy: 0, rx: 0, rz: 0 };
try { best = +localStorage.getItem('coastRiderBest') || 0; } catch (e) {}
const showBest = () => { $('best').textContent = Math.floor(best); };
showBest();
const hot = window.claude && window.claude.hot;
if (hot) { hot.snapshot(() => ({ best })); hot.ready(d => { if (d && d.best > best) { best = d.best; showBest(); } }); }

function start() {
  clearObjs(); nextA = D + 70; speed = 14; dist = 0; score = 0; orbs = 0; lane = 1; px = 0; py = 0; vy = 0; tuck = false; crashT = 0;
  rider.rotation.set(0, 0, 0); rider.position.set(0, 0.15, 0); player.rotation.set(0, 0, 0); board.rotation.set(0, 0, 0);
  state = 'play';
  $('menu').classList.add('hide'); $('over').classList.add('hide'); $('pause').classList.add('hide'); $('hud').classList.add('on');
}
function gameOver(why) {
  state = 'crash'; crashT = 0; crash.vy = 6; crash.rx = (Math.random() - 0.5) * 8; crash.rz = 6 + Math.random() * 4; shake = reduced ? 0 : 0.6;
  $('why').textContent = why;
}
function showOver() {
  state = 'over';
  const s = Math.floor(score), rec = s > best;
  if (rec) { best = s; showBest(); try { localStorage.setItem('coastRiderBest', best); } catch (e) {} }
  $('final').textContent = s;
  $('newrec').textContent = rec ? 'Nouveau record !' : '';
  $('stats').textContent = `${Math.floor(dist)} m parcourus · ${orbs} étoiles ramassées`;
  $('over').classList.remove('hide'); $('again').focus();
}
let dist = 0;
const WHY = { cone: 'Tu as tapé un cône.', barrier: 'La barrière de chantier a gagné.', pothole: 'Le nid-de-poule t\'a avalé.', car: 'Aïe, le pare-chocs.', van: 'Le van ne t\'a pas vu.' };
function toast(txt) { const e = $('toast'); e.textContent = txt; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); }
function setPause(p) {
  if (p && state === 'play') { state = 'pause'; $('pause').classList.remove('hide'); $('resume').focus(); }
  else if (!p && state === 'pause') { state = 'play'; $('pause').classList.add('hide'); }
}

/* ---------- contrôles ---------- */
const move = d => { if (state === 'play') lane = clamp(lane + d, 0, 2); };
const jump = () => { if (state === 'play' && py <= 0.001) { vy = 7.6; } };
addEventListener('keydown', e => {
  const k = e.key;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(k)) e.preventDefault();
  if (state === 'menu' || state === 'over') { if (k === ' ' || k === 'Enter') start(); return; }
  if (k === 'Escape' || k === 'p' || k === 'P') { setPause(state === 'play'); return; }
  if (state !== 'play') return;
  if (e.repeat && k !== 'ArrowDown' && k !== 's') return;
  if (k === 'ArrowLeft' || k === 'a' || k === 'q') move(-1);
  else if (k === 'ArrowRight' || k === 'd') move(1);
  else if (k === 'ArrowUp' || k === 'w' || k === 'z' || k === ' ') jump();
  else if (k === 'ArrowDown' || k === 's') tuck = true;
});
addEventListener('keyup', e => { if (e.key === 'ArrowDown' || e.key === 's') tuck = false; });
let ts = null, holdT = 0;
const cv = renderer.domElement;
cv.addEventListener('touchstart', e => {
  const p = e.changedTouches[0]; ts = { x: p.clientX, y: p.clientY, held: false };
  clearTimeout(holdT); holdT = setTimeout(() => { if (ts) { ts.held = true; tuck = true; } }, 230);
}, { passive: true });
cv.addEventListener('touchmove', e => {
  if (!ts || ts.held) return; const p = e.changedTouches[0];
  if (Math.hypot(p.clientX - ts.x, p.clientY - ts.y) > 14) clearTimeout(holdT);
}, { passive: true });
cv.addEventListener('touchend', e => {
  clearTimeout(holdT); if (!ts) return;
  const p = e.changedTouches[0], dx = p.clientX - ts.x, dy = p.clientY - ts.y;
  if (ts.held) tuck = false;
  else if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1);
  else if (dy > 28) { tuck = true; setTimeout(() => { tuck = false; }, 900); }
  else jump();
  ts = null;
}, { passive: true });
$('play').addEventListener('click', start);
$('again').addEventListener('click', start);
$('resume').addEventListener('click', () => setPause(false));
document.addEventListener('visibilitychange', () => { if (document.hidden) setPause(true); });
function resize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', resize);

/* ---------- boucle ---------- */
const clock = new THREE.Clock();
let fovBase = 62;
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05);
  if (state === 'pause') { renderer.render(scene, camera); return; }
  t += dt;

  if (state === 'play') {
    const target = Math.min(14 + dist / 110, 32) * (tuck ? 1.18 : 1);
    speed += (target - speed) * Math.min(1, dt * 1.5);
    score += speed * dt * 0.5 * (tuck ? 2 : 1);
    dist += speed * dt;
    spawnRows();
  } else if (state === 'menu') speed += (9 - speed) * dt;
  else speed *= Math.pow(0.12, dt);

  D += speed * dt;

  /* courbes de la route qui évoluent */
  U.uBend.value.set(Math.sin(D * 0.0021) * 0.0017 + Math.sin(D * 0.0007 + 1.3) * 0.0012, -0.00035 + Math.sin(D * 0.0013) * 0.0004);

  roadTex.offset.y = (D / 12) % 1;
  ocean.material.uniforms.uTime.value = t;
  ocean.material.uniforms.uOff.value = -D;
  for (let i = 0; i < NPOST; i++) { dummy.position.set(5.25, 0.39, 20 - mod(i * 4 - D, NPOST * 4)); dummy.updateMatrix(); posts.setMatrixAt(i, dummy.matrix); }
  posts.instanceMatrix.needsUpdate = true;
  for (const ch of chunks) {
    ch.grp.position.z += speed * dt;
    if (ch.grp.position.z - L / 2 > CAMZ + 6) { ch.grp.position.z -= NCH * L; regen(ch); }
  }
  for (const p of props) {
    let z = D - p.A;
    if (z > 30) { p.place(p, D + 250 + Math.random() * 60); z = D - p.A; }
    p.mesh.position.set(p.x, p.y, z);
  }

  /* objets */
  for (let i = objs.length - 1; i >= 0; i--) {
    const o = objs[i];
    o.z += (speed - o.spd) * dt;
    o.mesh.position.set(o.x, o.kind === 'orb' ? o.y + Math.sin(t * 4 + o.z) * 0.12 : 0, o.z);
    if (o.kind === 'orb') o.mesh.rotation.y += dt * 3;
    if (o.z > 16) { release(i); continue; }
    if (state === 'play' && Math.abs(o.z) < o.len / 2 + 0.45 && Math.abs(o.x - px) < o.w / 2 + 0.28) {
      if (o.kind === 'orb') { if (py < 1.4) { orbs++; score += 25; toast('+25'); release(i); } }
      else if (!(o.jump && py > o.h * 0.75)) gameOver(WHY[o.kind]);
    }
  }

  /* skater */
  const tx = LANES[lane];
  if (state === 'play' || state === 'menu') {
    px += (tx - px) * Math.min(1, dt * 10);
    if (py > 0 || vy > 0) { vy -= 24 * dt; py += vy * dt; if (py <= 0) { py = 0; vy = 0; land = 1; } }
    land = Math.max(0, land - dt * 4);
    const carve = Math.sin(t * 1.7) * (state === 'menu' ? 0.14 : 0.07);
    player.position.set(px + Math.sin(t * 1.7 - 0.6) * 0.12, py, 0);
    player.rotation.z = clamp((px - tx) * 0.3, -0.45, 0.45) + carve;
    player.rotation.y = clamp((px - tx) * 0.14, -0.3, 0.3) - carve * 0.6;
    board.rotation.x = clamp(vy * 0.045, -0.3, 0.35);
    const k = (tuck ? 1 : 0) * 0.85 + land * 0.35;
    rider.userData.k = (rider.userData.k || 0) + (k - (rider.userData.k || 0)) * Math.min(1, dt * 8);
    pose(rider.userData.k, t, py > 0 ? clamp(py, 0, 1) : 0);
  } else {
    crashT += dt;
    crash.vy -= 18 * dt;
    rider.position.y = Math.max(0.15, rider.position.y + crash.vy * dt);
    rider.position.z = Math.min(rider.position.z + speed * dt * 0.25, 1.6);
    if (rider.position.y > 0.16) { rider.rotation.x += crash.rx * dt; rider.rotation.z += crash.rz * dt; }
    else { rider.rotation.z += (Math.PI / 2 - rider.rotation.z) * dt * 6; rider.rotation.x *= 0.9; }
    board.position.z -= speed * dt * 0.35; board.rotation.y += dt * 4;
    if (crashT > 1.5 && state === 'crash') { board.position.z = 0; board.rotation.y = 0; showOver(); }
  }

  /* caméra */
  camX += (px * 0.55 - camX) * Math.min(1, dt * 4);
  shake *= Math.pow(0.02, dt);
  const sh = shake * (Math.random() - 0.5);
  camera.position.set(camX + sh, 2.55 + py * 0.3 + sh * 0.5, CAMZ);
  camera.lookAt(px * 0.75, 1.0 + py * 0.2, -8);
  fovBase = camera.aspect < 0.9 ? 72 : 60;
  const fov = fovBase + (speed - 14) * 0.45 + (tuck ? 3 : 0);
  if (Math.abs(camera.fov - fov) > 0.05) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 3); camera.updateProjectionMatrix(); }
  sky.position.copy(camera.position);
  sunL.position.set(px + SUN.x * 40, SUN.y * 40 + 3, SUN.z * 40);
  sunL.target.position.set(px, 0, -3);

  if (state === 'play') { $('score').textContent = Math.floor(score); $('spd').textContent = Math.round(speed * 3.6) + ' km/h' + (tuck ? ' · ×2' : ''); }
  renderer.render(scene, camera);
}
frame();
}
}
