// ============================================================
//  SONNENSYSTEM · Interaktive kosmische Reise
//  Three.js r169 · Kepler-Positionen · Live-Daten · Easter Eggs
// ============================================================
import * as THREE from 'three';
import { OrbitControls } from '../vendor/controls/OrbitControls.js';
import { EffectComposer } from '../vendor/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../vendor/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/postprocessing/OutputPass.js';
import { BODIES, KEPLER, MOON_VISUALS, MOON_INFO, CERES, TOUR, SPEEDS, AU_KM, dispRadius, dispSize } from './data.js';

const DEG = Math.PI / 180;
const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ------------------------------------------------------------
//  Renderer / Scene / Camera
// ------------------------------------------------------------
const stage = $('#stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02030a);

const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 6000);
camera.position.set(0, 130, 250);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.minDistance = 2;
controls.maxDistance = 900;
controls.rotateSpeed = 0.55;
controls.zoomSpeed = 0.85;
controls.target.set(0, 0, 0);

// Post-processing
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.46, 0.5, 0.82);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// ------------------------------------------------------------
//  Loading manager & textures
// ------------------------------------------------------------
const manager = new THREE.LoadingManager();
manager.onProgress = (url, loaded, total) => {
  $('#loadSub').textContent = `Lade Kosmos … ${loaded}/${total}`;
};
manager.onLoad = () => {
  setTimeout(() => $('#loading').classList.add('done'), 350);
};
manager.onError = (url) => console.warn('Textur konnte nicht geladen werden:', url);

const texLoader = new THREE.TextureLoader(manager);
const maxAniso = renderer.capabilities.getMaxAnisotropy();
function loadTex(url, srgb = true) {
  const t = texLoader.load(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  return t;
}

// ------------------------------------------------------------
//  Procedural helpers
// ------------------------------------------------------------
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function glowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,190,90,.55)', outer = 'rgba(255,120,30,0)') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.28, mid);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

function ringTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,235,200,.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2 - 6, 0, Math.PI * 2);
    ctx.stroke();
    const g = ctx.createRadialGradient(w / 2, h / 2, w / 2 - 24, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,220,170,.0)');
    g.addColorStop(.7, 'rgba(255,220,170,.35)');
    g.addColorStop(1, 'rgba(255,220,170,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
    ctx.fill();
  });
}

function sunRaysTexture() {
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 90; i++) {
      const angle = Math.random() * Math.PI * 2;
      const len = 120 + Math.random() * 135;
      const halfW = 0.006 + Math.random() * 0.022;
      const alpha = 0.05 + Math.random() * 0.22;
      const aurora = Math.random() < 0.14;
      ctx.save();
      ctx.rotate(angle);
      const grad = ctx.createLinearGradient(0, 0, len, 0);
      if (aurora) {
        grad.addColorStop(0, `rgba(255,255,240,${alpha * 1.2})`);
        grad.addColorStop(0.45, `rgba(110,255,190,${alpha})`);
        grad.addColorStop(1, 'rgba(110,231,255,0)');
      } else {
        grad.addColorStop(0, `rgba(255,250,225,${alpha * 1.3})`);
        grad.addColorStop(0.5, `rgba(255,196,110,${alpha})`);
        grad.addColorStop(1, 'rgba(255,150,50,0)');
      }
      ctx.fillStyle = grad;
      ctx.shadowColor = aurora ? 'rgba(110,255,200,.8)' : 'rgba(255,210,140,.8)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(len, -len * halfW);
      ctx.lineTo(len, len * halfW);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  });
}

function auroraTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 140; i++) {
      const a = Math.random() * Math.PI * 2;
      const r0 = 62 + Math.random() * 16;
      const r1 = r0 + 22 + Math.random() * 30;
      ctx.save();
      ctx.rotate(a);
      const grad = ctx.createLinearGradient(r0, 0, r1, 0);
      const green = `rgba(90,255,150,${0.10 + Math.random() * 0.25})`;
      const cyan = `rgba(110,231,255,${0.06 + Math.random() * 0.18})`;
      grad.addColorStop(0, 'rgba(90,255,150,0)');
      grad.addColorStop(0.35, green);
      grad.addColorStop(0.7, cyan);
      grad.addColorStop(1, 'rgba(160,120,255,0)');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(90,255,170,.9)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(r0, -3);
      ctx.lineTo(r1, -7);
      ctx.lineTo(r1, 7);
      ctx.lineTo(r0, 3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  });
}

function moonTexture(baseColor) {
  return canvasTexture(128, 64, (ctx, w, h) => {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      const r = Math.random() * 5 + 1;
      const shade = Math.random() > .5 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.18)';
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function plutoTexture() {
  return canvasTexture(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#b99b7c');
    g.addColorStop(.45, '#d8bfa0');
    g.addColorStop(1, '#8d7158');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = Math.random() > .5 ? 'rgba(255,240,220,.07)' : 'rgba(50,30,20,.1)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 6 + 1, 0, Math.PI * 2);
      ctx.fill();
    }
    // Tombaugh Regio – das berühmte Herz
    ctx.save();
    ctx.translate(w * 0.56, h * 0.5);
    ctx.fillStyle = 'rgba(245,232,214,.85)';
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.bezierCurveTo(-38, -2, -30, -40, -8, -30);
    ctx.bezierCurveTo(-2, -27, 0, -20, 0, -18);
    ctx.bezierCurveTo(0, -20, 2, -27, 8, -30);
    ctx.bezierCurveTo(30, -40, 38, -2, 0, 26);
    ctx.fill();
    ctx.restore();
  });
}

// ------------------------------------------------------------
//  Sky: Milky Way panorama + procedural stars
// ------------------------------------------------------------
const milkyTex = loadTex('textures/2k_stars_milky_way.jpg');
scene.background = milkyTex;
scene.backgroundIntensity = 0.72;
scene.backgroundRotation = new THREE.Euler(0.35, 1.1, 0.2);

{
  const N = 4200;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const palette = [
    new THREE.Color('#ffffff'), new THREE.Color('#cfe4ff'), new THREE.Color('#ffe9c4'),
    new THREE.Color('#ffd0b0'), new THREE.Color('#b8d4ff')
  ];
  for (let i = 0; i < N; i++) {
    const r = 420 + Math.random() * 2200;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = palette[Math.floor(Math.random() * palette.length)];
    const b = 0.45 + Math.random() * 0.55;
    col[i * 3] = c.r * b; col[i * 3 + 1] = c.g * b; col[i * 3 + 2] = c.b * b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: 1.5, sizeAttenuation: false, vertexColors: true,
    transparent: true, opacity: 0.9, depthWrite: false
  });
  scene.add(new THREE.Points(geo, mat));
}

// ------------------------------------------------------------
//  Sun
// ------------------------------------------------------------
const SUN_R = 10.5;
const sunGroup = new THREE.Group();
scene.add(sunGroup);

const sunMat = new THREE.MeshBasicMaterial({ map: loadTex('textures/2k_sun.jpg'), color: 0xffe2b4 });
const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(SUN_R, 96, 64), sunMat);
sunMesh.userData.bodyId = 'sun';
sunGroup.add(sunMesh);

const glowMatBig = new THREE.SpriteMaterial({
  map: glowTexture('rgba(255,246,214,.95)', 'rgba(255,180,80,.42)', 'rgba(255,110,20,0)'),
  blending: THREE.AdditiveBlending, transparent: true, opacity: 0.48, depthWrite: false, depthTest: true
});
const glowBig = new THREE.Sprite(glowMatBig);
glowBig.scale.set(SUN_R * 3.1, SUN_R * 3.1, 1);
sunGroup.add(glowBig);

const glowMatSmall = new THREE.SpriteMaterial({
  map: glowTexture('rgba(255,255,255,.95)', 'rgba(255,220,150,.5)', 'rgba(255,160,60,0)'),
  blending: THREE.AdditiveBlending, transparent: true, opacity: 0.85, depthWrite: false, depthTest: true
});
const glowSmall = new THREE.Sprite(glowMatSmall);
glowSmall.scale.set(SUN_R * 1.7, SUN_R * 1.7, 1);
sunGroup.add(glowSmall);

// Sonnenstrahlen – zwei gegenläufig rotierende Strahlenkränze
const raysTex = sunRaysTexture();
const rayMatA = new THREE.SpriteMaterial({
  map: raysTex, blending: THREE.AdditiveBlending, transparent: true,
  opacity: 0.42, depthWrite: false, depthTest: true
});
const sunRayA = new THREE.Sprite(rayMatA);
sunRayA.scale.set(SUN_R * 6.2, SUN_R * 6.2, 1);
sunGroup.add(sunRayA);
const rayMatB = new THREE.SpriteMaterial({
  map: raysTex, blending: THREE.AdditiveBlending, transparent: true,
  opacity: 0.24, depthWrite: false, depthTest: true, rotation: Math.PI / 3
});
const sunRayB = new THREE.Sprite(rayMatB);
sunRayB.scale.set(SUN_R * 8.6, SUN_R * 8.6, 1);
sunGroup.add(sunRayB);

// Flimmernde Korona-Aurora um die Sonne
const coronaMat = new THREE.ShaderMaterial({
  uniforms: { time: { value: 0 } },
  transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide,
  vertexShader: `
    varying vec3 vNormal; varying vec2 vUv;
    void main(){
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    }`,
  fragmentShader: `
    uniform float time; varying vec3 vNormal; varying vec2 vUv;
    void main(){
      float fres = pow(max(0.72 - abs(dot(vNormal, vec3(0.0,0.0,1.0))), 0.0), 2.4);
      float flow = sin(vUv.x * 70.0 + time * 1.8) * sin(vUv.y * 44.0 - time * 1.1);
      flow = flow * 0.5 + 0.5;
      vec3 col = mix(vec3(1.0,0.58,0.18), vec3(0.55,1.0,0.72), flow * 0.38);
      float a = fres * (0.55 + 0.45 * flow);
      gl_FragColor = vec4(col * a * 1.8, a);
    }`
});
const coronaMesh = new THREE.Mesh(new THREE.SphereGeometry(SUN_R * 1.16, 64, 48), coronaMat);
sunGroup.add(coronaMesh);

// Solarwind – Partikel strömen radial von der Sonne ins All
const SW_N = 1500;
const swGeo = new THREE.BufferGeometry();
const swPos = new Float32Array(SW_N * 3);
const swDir = [];
const swRad = new Float32Array(SW_N);
const swSpd = new Float32Array(SW_N);
for (let i = 0; i < SW_N; i++) {
  const d = new THREE.Vector3().randomDirection();
  swDir.push(d);
  swRad[i] = SUN_R * (1.02 + Math.random() * 0.35);
  swSpd[i] = SUN_R * (0.28 + Math.random() * 0.85);
  swPos[i * 3] = d.x * swRad[i];
  swPos[i * 3 + 1] = d.y * swRad[i];
  swPos[i * 3 + 2] = d.z * swRad[i];
}
swGeo.setAttribute('position', new THREE.BufferAttribute(swPos, 3));
const solarWind = new THREE.Points(swGeo, new THREE.PointsMaterial({
  color: 0xffd9a0, size: 0.32, transparent: true, opacity: 0.65,
  blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
}));
scene.add(solarWind);

const sunLight = new THREE.PointLight(0xfff0d0, 3.1, 0, 0);
sunGroup.add(sunLight);
scene.add(new THREE.AmbientLight(0x2a3a66, 0.45));

function updateSunEffects(dt) {
  coronaMat.uniforms.time.value += dt;
  rayMatA.rotation += dt * 0.018;
  rayMatB.rotation -= dt * 0.011;
  const arr = swGeo.attributes.position.array;
  for (let i = 0; i < SW_N; i++) {
    swRad[i] += swSpd[i] * dt;
    if (swRad[i] > SUN_R * 9.5) {
      swRad[i] = SUN_R * (1.02 + Math.random() * 0.2);
      swDir[i].randomDirection();
    }
    const d = swDir[i], r = swRad[i];
    arr[i * 3] = d.x * r;
    arr[i * 3 + 1] = d.y * r;
    arr[i * 3 + 2] = d.z * r;
  }
  swGeo.attributes.position.needsUpdate = true;
  for (const m of auroraMaterials) m.uniforms.time.value += dt;
}

// ------------------------------------------------------------
//  Planets
// ------------------------------------------------------------
const bodies = {};       // id -> runtime object
const pickables = [];
const orbitLines = {};
const labels = [];
pickables.push(sunMesh);
const auroraMaterials = [];

function makeEarthMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      dayMap: { value: loadTex('textures/2k_earth_daymap.jpg') },
      nightMap: { value: loadTex('textures/2k_earth_nightmap.jpg') },
      sunDir: { value: new THREE.Vector3(1, 0, 0) }
    },
    vertexShader: `
      varying vec2 vUv; varying vec3 vNormalW;
      void main(){
        vUv = uv;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }`,
    fragmentShader: `
      uniform sampler2D dayMap; uniform sampler2D nightMap; uniform vec3 sunDir;
      varying vec2 vUv; varying vec3 vNormalW;
      void main(){
        vec3 day = texture2D(dayMap, vUv).rgb;
        vec3 night = texture2D(nightMap, vUv).rgb;
        float ndl = dot(normalize(vNormalW), normalize(sunDir));
        float dayMix = smoothstep(-0.14, 0.22, ndl);
        vec3 col = mix(night * 2.6, day * (0.10 + 1.05 * max(ndl, 0.0)), dayMix);
        gl_FragColor = vec4(col, 1.0);
      }`
  });
}

function makeCloudMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: loadTex('textures/2k_earth_clouds.jpg') },
      sunDir: { value: new THREE.Vector3(1, 0, 0) }
    },
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec2 vUv; varying vec3 vNormalW;
      void main(){
        vUv = uv;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }`,
    fragmentShader: `
      uniform sampler2D map; uniform vec3 sunDir;
      varying vec2 vUv; varying vec3 vNormalW;
      void main(){
        vec3 c = texture2D(map, vUv).rgb;
        float lum = max(c.r, max(c.g, c.b));
        float ndl = dot(normalize(vNormalW), normalize(sunDir));
        float lit = smoothstep(-0.12, 0.28, ndl);
        gl_FragColor = vec4(vec3(lit), lum * lum * 0.92);
      }`
  });
}

function makeAtmosphereMaterial(color, strength) {
  return new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(color) },
      strength: { value: strength }
    },
    transparent: true, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false,
    vertexShader: `
      varying vec3 vNormal;
      void main(){
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }`,
    fragmentShader: `
      uniform vec3 glowColor; uniform float strength; varying vec3 vNormal;
      void main(){
        float intensity = pow(max(0.68 - dot(vNormal, vec3(0.0,0.0,1.0)), 0.0), 3.0) * strength;
        gl_FragColor = vec4(glowColor * intensity, intensity);
      }`
  });
}

function makeAuroraMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      time: { value: Math.random() * 10 },
      sunDir: { value: new THREE.Vector3(1, 0, 0) }
    },
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide,
    vertexShader: `
      varying vec3 vLocal; varying vec3 vNormalW;
      void main(){
        vLocal = normalize(position);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }`,
    fragmentShader: `
      uniform float time; uniform vec3 sunDir; varying vec3 vLocal; varying vec3 vNormalW;
      void main(){
        float ay = abs(vLocal.y);
        float band = smoothstep(0.60,0.70,ay) * (1.0 - smoothstep(0.78,0.90,ay));
        float lon = atan(vLocal.z, vLocal.x);
        float curtains = sin(lon * 34.0 + time * 1.1 + vLocal.y * 16.0) * 0.5 + 0.5;
        curtains = pow(curtains, 2.0);
        float flick = 0.78 + 0.22 * sin(time * 1.7 + lon * 5.0);
        float night = smoothstep(0.25,-0.25,dot(normalize(vNormalW), normalize(sunDir)));
        float visibility = mix(0.30, 1.0, night);
        vec3 col = mix(vec3(0.22,0.95,0.55), vec3(0.32,0.78,1.0), smoothstep(0.66,0.84,ay));
        float a = band * (0.14 + 0.34 * curtains) * flick * visibility;
        gl_FragColor = vec4(col * a * 1.2, a);
      }`
  });
}

function createBody(id, data) {
  const rDisp = dispSize(data.radiusE);
  const pivot = new THREE.Group();
  scene.add(pivot);

  const tiltGroup = new THREE.Group();
  tiltGroup.rotation.z = (data.tilt || 0) * DEG;
  pivot.add(tiltGroup);

  let material;
  if (id === 'earth') {
    material = makeEarthMaterial();
  } else if (data.texture) {
    material = new THREE.MeshStandardMaterial({
      map: loadTex(data.texture),
      roughness: id === 'sun' ? 1 : 0.92,
      metalness: 0.0,
      bumpMap: ['mercury', 'mars'].includes(id) ? loadTex(data.texture, false) : null,
      bumpScale: ['mercury', 'mars'].includes(id) ? 0.045 : 0
    });
  } else {
    material = new THREE.MeshStandardMaterial({ map: plutoTexture(), roughness: 0.95 });
  }

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(rDisp, 64, 48), material);
  mesh.userData.bodyId = id;
  tiltGroup.add(mesh);
  pickables.push(mesh);

  // Earth extras
  let clouds = null, atmos = null;
  if (id === 'earth') {
    clouds = new THREE.Mesh(new THREE.SphereGeometry(rDisp * 1.015, 64, 48), makeCloudMaterial());
    tiltGroup.add(clouds);
    atmos = new THREE.Mesh(new THREE.SphereGeometry(rDisp * 1.07, 48, 32), makeAtmosphereMaterial('#3d8bff', 1.25));
    tiltGroup.add(atmos);
    // Polarlichter – leuchtende Aurora-Ringe um Nord- und Südpol
    const auroraMat = makeAuroraMaterial();
    auroraMaterials.push(auroraMat);
    tiltGroup.add(new THREE.Mesh(new THREE.SphereGeometry(rDisp * 1.03, 64, 48), auroraMat));
  } else if (['venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'].includes(id)) {
    const col = id === 'mars' ? '#ff9a6a' : id === 'venus' ? '#ffd9a0' : id === 'uranus' ? '#8ff0ff' : id === 'neptune' ? '#5f7dff' : '#ffe0b0';
    atmos = new THREE.Mesh(new THREE.SphereGeometry(rDisp * 1.045, 48, 32), makeAtmosphereMaterial(col, id === 'venus' ? 0.9 : 0.55));
    tiltGroup.add(atmos);
  }

  // Saturn rings
  if (data.hasRing) {
    const inner = rDisp * 1.28, outer = rDisp * 2.32;
    const ringGeo = new THREE.RingGeometry(inner, outer, 160, 1);
    const posAttr = ringGeo.attributes.position;
    const uvAttr = ringGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i), y = posAttr.getY(i);
      const r = Math.sqrt(x * x + y * y);
      const ang = Math.atan2(y, x);
      uvAttr.setXY(i, (r - inner) / (outer - inner), ang / (Math.PI * 2) + 0.5);
    }
    uvAttr.needsUpdate = true;
    const ringTex = loadTex('textures/2k_saturn_ring_alpha.png');
    ringTex.wrapS = THREE.ClampToEdgeWrapping;
    ringTex.wrapT = THREE.RepeatWrapping;
    const ringMat = new THREE.MeshBasicMaterial({
      map: ringTex, transparent: true, opacity: 0.96, side: THREE.DoubleSide,
      depthWrite: false, toneMapped: false
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    tiltGroup.add(ring);
  }

  // Orbit line
  const el = KEPLER[id];
  if (el) {
    const pts = orbitPoints(el);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: new THREE.Color(data.color), transparent: true, opacity: 0.22 });
    const line = new THREE.LineLoop(geo, mat);
    scene.add(line);
    orbitLines[id] = line;
  }

  const b = {
    id, data, pivot, tiltGroup, mesh, clouds, atmos,
    radius: rDisp,
    focusDist: id === 'sun' ? SUN_R * 3.6 : Math.max(rDisp * 5.2, 5.5),
    moons: []
  };
  bodies[id] = b;

  // Moons
  if (MOON_VISUALS[id]) {
    for (const m of MOON_VISUALS[id]) {
      const moonPivot = new THREE.Group();
      moonPivot.rotation.x = (m.inc || 0) * DEG;
      pivot.add(moonPivot);

      const moonMat = new THREE.MeshStandardMaterial({
        map: m.tex ? loadTex(m.tex) : moonTexture(m.color),
        color: m.tex ? 0xffffff : new THREE.Color(m.color),
        roughness: 0.95
      });
      const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(m.r, 24, 16), moonMat);
      const moonId = 'moon:' + m.name;
      moonMesh.userData.bodyId = moonId;
      moonMesh.userData.moonName = m.name;
      moonPivot.add(moonMesh);
      pickables.push(moonMesh);

      const dist = rDisp * m.dist;
      const ringPts = [];
      for (let i = 0; i <= 64; i++) {
        const a = i / 64 * Math.PI * 2;
        ringPts.push(new THREE.Vector3(Math.cos(a) * dist, 0, Math.sin(a) * dist));
      }
      const moonOrbit = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(ringPts),
        new THREE.LineBasicMaterial({ color: new THREE.Color(m.color), transparent: true, opacity: 0.16 })
      );
      moonPivot.add(moonOrbit);

      b.moons.push({ cfg: m, mesh: moonMesh, orbit: moonOrbit, dist, phase: Math.random() * Math.PI * 2, id: moonId });
      bodies[moonId] = {
        id: moonId, data: { name: m.name, color: m.color }, mesh: moonMesh, pivot: moonMesh,
        radius: m.r, focusDist: Math.max(m.r * 6.5, 2.2), moons: [], isMoon: true, parent: id
      };
    }
  }
}

function orbitPoints(el) {
  const pts = [];
  const N = 256;
  const w = (el.peri - el.node) * DEG, om = el.node * DEG, I = el.I * DEG;
  for (let i = 0; i <= N; i++) {
    const nu = i / N * Math.PI * 2;
    const r = el.a * (1 - el.e * el.e) / (1 + el.e * Math.cos(nu));
    const xp = r * Math.cos(nu), yp = r * Math.sin(nu);
    const x = (Math.cos(w) * Math.cos(om) - Math.sin(w) * Math.sin(om) * Math.cos(I)) * xp + (-Math.sin(w) * Math.cos(om) - Math.cos(w) * Math.sin(om) * Math.cos(I)) * yp;
    const y = (Math.cos(w) * Math.sin(om) + Math.sin(w) * Math.cos(om) * Math.cos(I)) * xp + (-Math.sin(w) * Math.sin(om) + Math.cos(w) * Math.cos(om) * Math.cos(I)) * yp;
    const z = (Math.sin(w) * Math.sin(I)) * xp + (Math.cos(w) * Math.sin(I)) * yp;
    const rr = Math.sqrt(x * x + y * y + z * z);
    const s = dispRadius(rr) / rr;
    pts.push(new THREE.Vector3(x * s, z * s, -y * s));
  }
  return pts;
}

for (const id of ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']) {
  createBody(id, BODIES[id]);
}

// Sun runtime wrapper (for labels/focus)
bodies.sun = { id:'sun', data:BODIES.sun, pivot:sunGroup, radius:SUN_R, focusDist:SUN_R * 3.8, moons:[], mesh:sunMesh };

// ------------------------------------------------------------
//  Asteroid belt, Kuiper belt & Ceres
// ------------------------------------------------------------
const beltGroup = new THREE.Group();
scene.add(beltGroup);

{
  const N = 1800;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const rIn = dispRadius(2.1), rOut = dispRadius(3.35);
  for (let i = 0; i < N; i++) {
    const r = rIn + Math.pow(Math.random(), 0.7) * (rOut - rIn);
    const a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 2.6;
    pos[i * 3 + 2] = Math.sin(a) * r;
    const shade = 0.22 + Math.random() * 0.28;
    col[i * 3] = shade; col[i * 3 + 1] = shade * 0.88; col[i * 3 + 2] = shade * 0.74;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  beltGroup.add(new THREE.Points(geo, new THREE.PointsMaterial({
    size: 0.3, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.38, depthWrite: false
  })));
}

{
  const N = 1700;
  const pos = new Float32Array(N * 3);
  const rIn = dispRadius(30.5), rOut = dispRadius(49);
  for (let i = 0; i < N; i++) {
    const r = rIn + Math.random() * (rOut - rIn);
    const a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 5;
    pos[i * 3 + 2] = Math.sin(a) * r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  beltGroup.add(new THREE.Points(geo, new THREE.PointsMaterial({
    size: 0.6, sizeAttenuation: true, color: 0x93a9cc, transparent: true, opacity: 0.24, depthWrite: false
  })));
}

// Ceres
const ceresR = dispRadius(2.77);
const ceresGroup = new THREE.Group();
ceresGroup.rotation.x = 10.6 * DEG;
scene.add(ceresGroup);
const ceresMesh = new THREE.Mesh(
  new THREE.SphereGeometry(0.42, 24, 16),
  new THREE.MeshStandardMaterial({ map: moonTexture('#8f8880'), color: 0xffffff, roughness: 0.95 })
);
ceresMesh.userData.bodyId = 'ceres';
ceresGroup.add(ceresMesh);
pickables.push(ceresMesh);
{
  const pts = [];
  for (let i = 0; i <= 128; i++) {
    const a = i / 128 * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * ceresR, 0, Math.sin(a) * ceresR));
  }
  const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: 0x9a938c, transparent: true, opacity: 0.18 }));
  ceresGroup.add(line);
  orbitLines.ceres = line;
}
bodies.ceres = {
  id: 'ceres', data: CERES, pivot: ceresMesh, radius: 0.42, focusDist: 4.5,
  mesh: ceresMesh, moons: [], isCeres: true
};

// ------------------------------------------------------------
//  Labels
// ------------------------------------------------------------
const labelLayer = $('#labels');
const labelEntries = [];
function addLabel(id, text, color, extraClass = '') {
  const el = document.createElement('div');
  el.className = 'body-label ' + extraClass;
  el.innerHTML = `<span class="dot" style="background:${color};color:${color}"></span>${text}`;
  el.addEventListener('click', (e) => { e.stopPropagation(); focusBody(id); });
  labelLayer.appendChild(el);
  labelEntries.push({ el, id });
}
addLabel('sun', 'Sonne', '#ffb347');
for (const id of ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']) {
  addLabel(id, BODIES[id].name, BODIES[id].color);
}
addLabel('ceres', 'Ceres', '#9a938c');
addLabel('iss', 'ISS · live', '#7dffb0', 'iss');
addLabel('santa', '🎅 Weihnachtsmann', '#ff9a80', 'santa');
for (const pid of Object.keys(MOON_VISUALS)) {
  for (const m of MOON_VISUALS[pid]) addLabel('moon:' + m.name, m.name, m.color, 'moon-lbl');
}
labelLayer.style.display = 'none';

// ------------------------------------------------------------
//  ISS live model
// ------------------------------------------------------------
const issGroup = new THREE.Group();
issGroup.visible = false;
bodies.earth.pivot.add(issGroup);
{
  const metal = new THREE.MeshStandardMaterial({ color: 0xd8dee8, metalness: 0.7, roughness: 0.35 });
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x16357a, emissive: 0x0a2255, emissiveIntensity: 0.9, metalness: 0.4, roughness: 0.4 });
  const bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.34, 12), metal);
  bodyMesh.rotation.z = Math.PI / 2;
  issGroup.add(bodyMesh);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.2), panelMat);
      panel.position.set(sx * 0.36, 0, sz * 0.13);
      issGroup.add(panel);
    }
  }
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0x7dffb0 });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), beaconMat);
  beacon.position.set(0, 0.09, 0);
  issGroup.add(beacon);
  issGroup.userData.beacon = beacon;
  issGroup.userData.bodyId = 'iss';
  issGroup.traverse(o => { if (o.isMesh) pickables.push(o); });
  issGroup.scale.setScalar(0.85);
}
const issState = { lat: 0, lon: 0, tLat: null, tLon: null, alt: 420, vel: 27600, ok: false };
async function pollISS() {
  try {
    const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const d = await res.json();
    issState.tLat = d.latitude; issState.tLon = d.longitude;
    issState.alt = d.altitude; issState.vel = d.velocity;
    if (!issState.ok) { issState.lat = d.latitude; issState.lon = d.longitude; issState.ok = true; }
    issGroup.visible = true;
    $('#liveIss').innerHTML = `<span>🛰 ISS</span><b>${d.latitude.toFixed(1)}° · ${Math.round(d.altitude)} km</b>`;
    if (currentInfoId === 'iss') updateIssInfo();
  } catch (e) {
    $('#liveIss').innerHTML = `<span>🛰 ISS</span><b>offline</b>`;
  }
}
pollISS();
setInterval(pollISS, 5000);

// ------------------------------------------------------------
//  Santa Claus (24.–26. Dezember)
// ------------------------------------------------------------
const santaGroup = new THREE.Group();
bodies.earth.pivot.add(santaGroup);
const santaTrail = { points: null, positions: null };
{
  const red = new THREE.MeshStandardMaterial({ color: 0xc8242c, roughness: 0.5, metalness: 0.15 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffcf7a, roughness: 0.3, metalness: 0.85 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.8 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xffd6b0, roughness: 0.7 });
  const brown = new THREE.MeshStandardMaterial({ color: 0x7a4a24, roughness: 0.85 });
  const darkBrown = new THREE.MeshStandardMaterial({ color: 0x4a2c14, roughness: 0.9 });
  const sackMat = new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.9 });

  // Schlitten
  const sleigh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.24), red);
  sleigh.position.set(0, 0.05, 0);
  santaGroup.add(sleigh);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.24), red);
  back.position.set(-0.2, 0.16, 0);
  santaGroup.add(back);
  for (const sx of [-0.12, 0.12]) {
    const runner = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.025, 0.03), gold);
    runner.position.set(0, -0.1, sx);
    santaGroup.add(runner);
    for (const rx of [-0.16, 0.16]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.13, 0.025), gold);
      strut.position.set(rx, -0.035, sx);
      santaGroup.add(strut);
    }
  }

  // Weihnachtsmann
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), red);
  body.position.set(-0.05, 0.24, 0);
  santaGroup.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), skin);
  head.position.set(-0.05, 0.38, 0);
  santaGroup.add(head);
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), white);
  beard.position.set(-0.05, 0.34, 0.045);
  beard.scale.set(1, 1.05, 0.8);
  santaGroup.add(beard);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.17, 14), red);
  hat.position.set(-0.05, 0.49, 0);
  hat.rotation.z = 0.15;
  santaGroup.add(hat);
  const hatTrim = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.016, 8, 18), white);
  hatTrim.position.set(-0.05, 0.42, 0);
  hatTrim.rotation.x = Math.PI / 2;
  santaGroup.add(hatTrim);
  const pompom = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), white);
  pompom.position.set(-0.02, 0.57, 0);
  santaGroup.add(pompom);

  // Geschenkesack
  const sack = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), sackMat);
  sack.position.set(-0.24, 0.2, 0);
  sack.scale.set(1, 1.1, 1);
  santaGroup.add(sack);

  // Rentiere
  const noseMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
  for (let i = 0; i < 4; i++) {
    const z = 0.38 + i * 0.2;
    const deer = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), brown);
    torso.scale.set(0.8, 0.85, 1.5);
    torso.position.y = 0.02;
    deer.add(torso);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.14, 8), brown);
    neck.position.set(0, 0.12, 0.1);
    neck.rotation.x = -0.5;
    deer.add(neck);
    const deerHead = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), brown);
    deerHead.position.set(0, 0.2, 0.16);
    deer.add(deerHead);
    for (const ax of [-0.035, 0.035]) {
      const antler = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 6), darkBrown);
      antler.position.set(ax, 0.29, 0.14);
      antler.rotation.z = ax > 0 ? -0.35 : 0.35;
      deer.add(antler);
    }
    for (const lx of [-0.05, 0.05]) {
      for (const lz of [-0.05, 0.06]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.11, 0.022), darkBrown);
        leg.position.set(lx, -0.08, lz);
        deer.add(leg);
      }
    }
    if (i === 0) {
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), noseMat);
      nose.position.set(0, 0.19, 0.215);
      deer.add(nose);
      const noseGlow = new THREE.PointLight(0xff3b30, 0.6, 1.2, 2);
      noseGlow.position.copy(nose.position);
      deer.add(noseGlow);
    }
    deer.position.set(0, 0.02, z);
    santaGroup.add(deer);
    if (i === 0) {
      const rein = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.36, 6), gold);
      rein.position.set(0, 0.16, 0.19);
      rein.rotation.x = Math.PI / 2;
      santaGroup.add(rein);
    }
  }

  // Funkelspur
  const TN = 80;
  const positions = new Float32Array(TN * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const trail = new THREE.Points(geo, new THREE.PointsMaterial({
    color: 0xffd27a, size: 0.11, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  bodies.earth.pivot.add(trail);
  santaTrail.points = trail;
  santaTrail.positions = positions;

  santaGroup.traverse(o => { if (o.isMesh) { o.userData.bodyId = 'santa'; pickables.push(o); } });
  santaGroup.scale.setScalar(1.15);
}
const params = new URLSearchParams(location.search);
const now0 = new Date();
const isXmasDays = now0.getMonth() === 11 && now0.getDate() >= 24 && now0.getDate() <= 26;
const isDecember = now0.getMonth() === 11;
let showMoons = true;
let santaOn = isXmasDays || params.get('xmas') === '1';
let santaUserTouched = params.get('xmas') === '1';
santaGroup.visible = santaOn;
const santaBtn = $('[data-tool="santa"]');
if (isDecember || params.get('xmas') === '1') santaBtn.hidden = false;
if (isXmasDays) $('#xmasBanner').hidden = false;
if (santaOn) santaBtn.classList.add('active');

function updateXmasState() {
  const month = simDate.getMonth(), day = simDate.getDate();
  const inXmas = month === 11 && day >= 24 && day <= 26;
  $('#xmasBanner').hidden = !(isXmasDays || inXmas);
  if (month === 11 || params.get('xmas') === '1') santaBtn.hidden = false;
  if (inXmas && !santaOn && !santaUserTouched) {
    santaOn = true;
    santaBtn.classList.add('active');
    toast('🎅 Der Weihnachtsmann kreist um die Erde!');
  }
}

// ------------------------------------------------------------
//  UFO easter egg
// ------------------------------------------------------------
const ufoGroup = new THREE.Group();
ufoGroup.visible = false;
scene.add(ufoGroup);
{
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.16, 24),
    new THREE.MeshStandardMaterial({ color: 0x8f98a8, metalness: 0.85, roughness: 0.25 }));
  ufoGroup.add(hull);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x7fe8ff, emissive: 0x2fb6d8, emissiveIntensity: 0.8, transparent: true, opacity: 0.65 }));
  dome.position.y = 0.08;
  ufoGroup.add(dome);
  const lightCols = [0xff4d4d, 0xffd24d, 0x4dff88, 0x4dd2ff];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8),
      new THREE.MeshBasicMaterial({ color: lightCols[i % lightCols.length] }));
    l.position.set(Math.cos(a) * 0.86, -0.02, Math.sin(a) * 0.86);
    ufoGroup.add(l);
  }
}
let ufoState = { active: false, t: 0, next: 35 + Math.random() * 40 };

// ------------------------------------------------------------
//  Sun flare effect
// ------------------------------------------------------------
const flares = [];
const flareTex = ringTexture();
function triggerFlare() {
  const mat = new THREE.SpriteMaterial({
    map: flareTex, color: 0xffc46b, blending: THREE.AdditiveBlending,
    transparent: true, opacity: 0.95, depthWrite: false
  });
  const sprite = new THREE.Sprite(mat);
  sprite.position.set(0, 0, 0);
  sprite.scale.setScalar(SUN_R * 1.2);
  scene.add(sprite);
  flares.push({ sprite, t: 0 });

  // Partikel-Ausbruch
  const N = 260;
  const pos = new Float32Array(N * 3);
  const vel = [];
  for (let i = 0; i < N; i++) {
    const dir = new THREE.Vector3().randomDirection();
    pos[i * 3] = dir.x * SUN_R; pos[i * 3 + 1] = dir.y * SUN_R; pos[i * 3 + 2] = dir.z * SUN_R;
    vel.push(dir.multiplyScalar(SUN_R * (0.8 + Math.random() * 2.2)));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({
    color: 0xffd27a, size: 0.45, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  scene.add(pts);
  flares.push({ sprite: pts, t: 0, vel, geo });
}
function updateFlares(dt) {
  for (let i = flares.length - 1; i >= 0; i--) {
    const f = flares[i];
    f.t += dt;
    if (f.sprite.isSprite) {
      const k = f.t / 1.8;
      f.sprite.scale.setScalar(SUN_R * (1.2 + k * 5.5));
      f.sprite.material.opacity = Math.max(0, 0.95 * (1 - k));
      if (k >= 1) { scene.remove(f.sprite); f.sprite.material.dispose(); flares.splice(i, 1); }
    } else {
      const k = f.t / 1.6;
      const arr = f.geo.attributes.position.array;
      for (let j = 0; j < f.vel.length; j++) {
        arr[j * 3] += f.vel[j].x * dt;
        arr[j * 3 + 1] += f.vel[j].y * dt;
        arr[j * 3 + 2] += f.vel[j].z * dt;
      }
      f.geo.attributes.position.needsUpdate = true;
      f.sprite.material.opacity = Math.max(0, 0.95 * (1 - k));
      if (k >= 1) { scene.remove(f.sprite); f.geo.dispose(); f.sprite.material.dispose(); flares.splice(i, 1); }
    }
  }
}

// ------------------------------------------------------------
//  Time engine & Kepler positions
// ------------------------------------------------------------
const GM_SUN = 0.0002959122082855911; // AU³/day²
let simDate = new Date();
let paused = false;
let speedIdx = 2;          // 1 Tag/s
let speed = SPEEDS[speedIdx].value;

function julianDate(date) { return date.getTime() / 86400000 + 2440587.5; }

function keplerPosition(el, jd) {
  const T = (jd - 2451545.0) / 36525;
  const a = el.a + el.aDot * T;
  const e = el.e + el.eDot * T;
  const I = (el.I + el.IDot * T) * DEG;
  const L = el.L + el.LDot * T;
  const peri = el.peri + el.periDot * T;
  const node = el.node + el.nodeDot * T;
  let M = ((L - peri) % 360 + 540) % 360 - 180;
  M *= DEG;
  let E = M;
  for (let i = 0; i < 10; i++) {
    E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }
  const xp = a * (Math.cos(E) - e);
  const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const w = (peri - node) * DEG, om = node * DEG;
  const x = (Math.cos(w) * Math.cos(om) - Math.sin(w) * Math.sin(om) * Math.cos(I)) * xp + (-Math.sin(w) * Math.cos(om) - Math.cos(w) * Math.sin(om) * Math.cos(I)) * yp;
  const y = (Math.cos(w) * Math.sin(om) + Math.sin(w) * Math.cos(om) * Math.cos(I)) * xp + (-Math.sin(w) * Math.sin(om) + Math.cos(w) * Math.cos(om) * Math.cos(I)) * yp;
  const z = (Math.sin(w) * Math.sin(I)) * xp + (Math.cos(w) * Math.sin(I)) * yp;
  const rAU = Math.sqrt(x * x + y * y + z * z);
  return { x, y, z, rAU, a };
}

function gmstRad(jd) {
  return ((280.46061837 + 360.98564736629 * (jd - 2451545)) % 360) * DEG;
}

function moonPhase(jd) {
  const synodic = 29.530588853;
  let phase = ((jd - 2451550.09766) / synodic) % 1;
  if (phase < 0) phase += 1;
  const illum = (1 - Math.cos(phase * Math.PI * 2)) / 2;
  let name;
  if (phase < 0.03 || phase > 0.97) name = 'Neumond';
  else if (phase < 0.22) name = 'Zunehmende Sichel';
  else if (phase < 0.28) name = 'Erstes Viertel';
  else if (phase < 0.47) name = 'Zunehmender Mond';
  else if (phase < 0.53) name = 'Vollmond';
  else if (phase < 0.72) name = 'Abnehmender Mond';
  else if (phase < 0.78) name = 'Letztes Viertel';
  else name = 'Abnehmende Sichel';
  return { illum, name, phase };
}

function updatePositions(jd) {
  for (const id of ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']) {
    const b = bodies[id];
    const kp = keplerPosition(KEPLER[id], jd);
    const s = dispRadius(kp.rAU) / kp.rAU;
    b.pivot.position.set(kp.x * s, kp.z * s, -kp.y * s);
    b.current = kp;

    const rotDays = b.data.rotDays;
    if (rotDays) {
      if (id === 'earth') {
        b.mesh.rotation.y = gmstRad(jd);
        if (b.clouds) b.clouds.rotation.y = gmstRad(jd) + ((jd % 1) * 0.02);
      } else {
        b.mesh.rotation.y = ((jd / rotDays) * Math.PI * 2) % (Math.PI * 2);
      }
    }
    if (id === 'earth') {
      const sunDir = new THREE.Vector3().copy(b.pivot.position).negate().normalize();
      b.mesh.material.uniforms.sunDir.value.copy(sunDir);
      if (b.clouds) b.clouds.material.uniforms.sunDir.value.copy(sunDir);
      for (const am of auroraMaterials) am.uniforms.sunDir.value.copy(sunDir);
    }
    // Monde
    for (const m of b.moons) {
      const a = (jd / m.cfg.period) * Math.PI * 2 + m.phase;
      m.mesh.position.set(Math.cos(a) * m.dist, 0, Math.sin(a) * m.dist);
    }
  }
  // Sonne
  sunMesh.rotation.y = ((jd / 25.4) * Math.PI * 2) % (Math.PI * 2);

  // Ceres
  const ang = ((jd / 1681.0) * Math.PI * 2) % (Math.PI * 2);
  ceresMesh.position.set(Math.cos(ang) * ceresR, 0, Math.sin(ang) * ceresR);
  ceresMesh.rotation.y = ((jd / 0.3781) * Math.PI * 2) % (Math.PI * 2);
  ceresMesh.userData.rAU = 2.77;
}

// ------------------------------------------------------------
//  ISS & Santa animation
// ------------------------------------------------------------
const EARTH_R = bodies.earth.radius;
bodies.iss = { id:'iss', focusDist: EARTH_R * 2.4, radius: 0.5, moons:[] };
bodies.santa = { id:'santa', focusDist: EARTH_R * 4.8, radius: 0.9, moons:[] };
function updateISS(dt) {
  if (!issState.ok) return;
  if (issState.tLat !== null) {
    issState.lat += (issState.tLat - issState.lat) * Math.min(1, dt * 2.2);
    let dLon = issState.tLon - issState.lon;
    if (dLon > 180) dLon -= 360; if (dLon < -180) dLon += 360;
    issState.lon += dLon * Math.min(1, dt * 2.2);
  }
  const lat = issState.lat * DEG, lon = issState.lon * DEG;
  const R = EARTH_R * 1.09;
  const v = new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), -Math.cos(lat) * Math.sin(lon)).multiplyScalar(R);
  v.applyAxisAngle(new THREE.Vector3(0, 1, 0), bodies.earth.mesh.rotation.y);
  issGroup.position.copy(v);
  issGroup.lookAt(bodies.earth.pivot.position.clone().add(v.clone().multiplyScalar(2)));
  issGroup.userData.beacon.material.color.setHex(Math.sin(performance.now() / 300) > 0 ? 0x7dffb0 : 0x1a5533);
}

let santaTime = 0;
function updateSanta(dt) {
  santaGroup.visible = santaOn;
  santaTrail.points.visible = santaOn;
  if (!santaOn) return;
  santaTime += dt;
  const a = santaTime * Math.PI * 2 / 9;
  const r = EARTH_R * 3.0;
  const pos = new THREE.Vector3(Math.cos(a) * r, Math.sin(a * 2) * 0.9, Math.sin(a) * r);
  santaGroup.position.copy(pos);
  const tangent = new THREE.Vector3(-Math.sin(a) * r, Math.cos(a * 2) * 1.8, Math.cos(a) * r);
  santaGroup.lookAt(bodies.earth.pivot.position.clone().add(pos).add(tangent));

  // Trail ring buffer
  const arr = santaTrail.positions;
  for (let i = arr.length / 3 - 1; i > 0; i--) {
    arr[i * 3] = arr[(i - 1) * 3];
    arr[i * 3 + 1] = arr[(i - 1) * 3 + 1];
    arr[i * 3 + 2] = arr[(i - 1) * 3 + 2];
  }
  arr[0] = pos.x; arr[1] = pos.y; arr[2] = pos.z;
  santaTrail.points.geometry.attributes.position.needsUpdate = true;
}

function updateUFO(dt) {
  if (!ufoState.active) {
    ufoState.next -= dt;
    if (ufoState.next <= 0) {
      ufoState.active = true; ufoState.t = 0;
      ufoState.y = 25 + Math.random() * 40;
      ufoState.z = -60 - Math.random() * 90;
      ufoGroup.visible = true;
    }
    return;
  }
  ufoState.t += dt;
  const k = ufoState.t / 15;
  ufoGroup.position.set(-280 + k * 560, ufoState.y + Math.sin(k * Math.PI * 4) * 4, ufoState.z);
  ufoGroup.rotation.y += dt * 1.8;
  if (k >= 1) {
    ufoState.active = false; ufoGroup.visible = false;
    ufoState.next = 55 + Math.random() * 70;
  }
}

// ------------------------------------------------------------
//  Camera focus / follow
// ------------------------------------------------------------
let camAnim = null;
let follow = null;
let followPrev = new THREE.Vector3();
let pendingFollow = null;
let selectedId = null;
let currentInfoId = null;

const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function flyTo(toPos, toTarget, dur = 1.5) {
  camAnim = {
    fromPos: camera.position.clone(), toPos,
    fromTarget: controls.target.clone(), toTarget,
    t: 0, dur
  };
  follow = null;
}

function getBodyPos(id) {
  if (id === 'sun') return new THREE.Vector3(0, 0, 0);
  if (id === 'iss') return issGroup.getWorldPosition(new THREE.Vector3());
  if (id === 'santa') return santaGroup.getWorldPosition(new THREE.Vector3());
  if (id === 'ceres') return ceresMesh.getWorldPosition(new THREE.Vector3());
  if (id.startsWith('moon:')) return bodies[id].mesh.getWorldPosition(new THREE.Vector3());
  return bodies[id].pivot.position.clone();
}

function focusBody(id, opts = {}) {
  if (!bodies[id]) return;
  const b = bodies[id];
  const pos = getBodyPos(id);
  const dist = b.focusDist;
  const dir = new THREE.Vector3(0.55, 0.3, 1).normalize().multiplyScalar(dist);
  flyTo(pos.clone().add(dir), pos.clone(), opts.dur || 1.5);
  if (id !== 'iss' && id !== 'santa') {
    pendingFollow = { id };
  }
  selectedId = id;
  for (const key in orbitLines) {
    orbitLines[key].material.opacity = key === id ? 0.8 : 0.22;
  }
  updateSidebarActive();
  if (!opts.noInfo) openInfo(id);
}

function resetView() {
  flyTo(new THREE.Vector3(0, 130, 250), new THREE.Vector3(0, 0, 0), 1.3);
  selectedId = null;
  for (const key in orbitLines) orbitLines[key].material.opacity = 0.22;
  updateSidebarActive();
  closeInfo();
}

// ------------------------------------------------------------
//  Info panel
// ------------------------------------------------------------
const infoPanel = $('#infopanel');

function fmtDist(km) {
  if (km >= 1e9) return (km / 1e9).toFixed(2).replace('.', ',') + ' Mrd. km';
  return (km / 1e6).toFixed(1).replace('.', ',') + ' Mio. km';
}

function liveValues(id) {
  const out = [];
  if (id === 'sun') {
    out.push(['Kp-Index (live)', kpState.text || '…']);
    out.push(['Masseanteil', '99,86 %']);
    return out;
  }
  const b = bodies[id];
  if (b && b.current) {
    const kp = b.current;
    out.push(['Entfernung heute', fmtDist(kp.rAU * AU_KM)]);
    const vAU = Math.sqrt(GM_SUN * (2 / kp.rAU - 1 / kp.a));
    out.push(['Bahngeschwindigkeit', (vAU * AU_KM / 86400).toFixed(1).replace('.', ',') + ' km/s']);
  } else if (id === 'ceres') {
    out.push(['Entfernung heute', fmtDist(2.77 * AU_KM)]);
    out.push(['Bahngeschwindigkeit', '17,9 km/s']);
  }
  if (id === 'earth') {
    const mp = moonPhase(julianDate(simDate));
    out.push(['Mondphase', `${Math.round(mp.illum * 100)} % · ${mp.name}`]);
    out.push(['ISS (live)', issState.ok ? `${Math.round(issState.alt)} km · ${Math.round(issState.vel)} km/h` : 'offline']);
  }
  return out;
}

function openInfo(id) {
  currentInfoId = id;
  if (id === 'iss') return showIssInfo();
  if (id === 'santa') return showSantaInfo();
  if (id.startsWith('moon:')) return showMoonInfo(id);
  const data = id === 'ceres' ? CERES : BODIES[id];
  if (!data) return;

  const accent = data.color;
  const live = liveValues(id);
  const statsHtml = data.stats.map(([k, v]) => `<div class="stat-box"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
  const liveHtml = live.map(([k, v]) => `<div class="live-box"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
  const atmoHtml = (data.atmosphere || []).map(([k, v]) => `<span class="chip"><b>${k}</b> ${v}</span>`).join('');
  const moonHtml = (data.moons || []).map(m => `<span class="chip moon-chip${bodies['moon:' + m.name] ? ' link' : ''}" data-moon="${m.name}">🌙 <b>${m.name}</b>${m.note ? ' · ' + m.note : ''}</span>`).join('');
  const factsHtml = (data.facts || []).map(f => `<li>${f}</li>`).join('');
  const missionsHtml = (data.missions || []).map(m => `<span class="chip">${m}</span>`).join('');

  infoPanel.innerHTML = `
    <div class="info-hero" style="--accent-glow:${hexToRgba(accent, .22)}">
      <button class="info-close" id="infoClose">✕</button>
      <div class="info-kicker">${data.type}</div>
      <h2>${data.name}</h2>
      <div class="info-sub">${data.subtitle}</div>
    </div>
    <div class="info-body">
      <p class="info-desc">${data.desc}</p>
      ${live.length ? `<div class="info-sec-title">Live-Berechnung</div><div class="live-grid">${liveHtml}</div>` : ''}
      <div class="info-sec-title">Steckbrief</div>
      <div class="stats-grid">${statsHtml}</div>
      ${atmoHtml ? `<div class="info-sec-title">Atmosphäre</div><div class="chips">${atmoHtml}</div>` : ''}
      ${moonHtml ? `<div class="info-sec-title">Monde</div><div class="chips">${moonHtml}</div>` : ''}
      ${factsHtml ? `<div class="info-sec-title">Wusstest du?</div><ul class="facts">${factsHtml}</ul>` : ''}
      ${missionsHtml ? `<div class="info-sec-title">Missionen</div><div class="chips">${missionsHtml}</div>` : ''}
      <div class="info-foot">Positionen: JPL-Kepler-Elemente für den ${formatDate(simDate)} · Texturen: Solar System Scope (CC BY 4.0)</div>
    </div>`;
  infoPanel.classList.add('open');
  $('#infoClose').addEventListener('click', () => { closeInfo(); });
  infoPanel.querySelectorAll('[data-moon]').forEach(el => {
    el.addEventListener('click', () => {
      const mid = 'moon:' + el.dataset.moon;
      if (bodies[mid]) focusBody(mid);
    });
  });
}

function showMoonInfo(id) {
  const b = bodies[id];
  const md = MOON_INFO[b.data.name];
  if (!md) return;
  const parent = BODIES[b.parent];
  const statsHtml = md.stats.map(([k, v]) => `<div class="stat-box"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
  const factsHtml = md.facts.map(f => `<li>${f}</li>`).join('');
  infoPanel.innerHTML = `
    <div class="info-hero" style="--accent-glow:${hexToRgba(b.data.color || '#cfcfcf', .2)}">
      <button class="info-close" id="infoClose">✕</button>
      <div class="info-kicker">${md.type}</div>
      <h2>${md.name}</h2>
      <div class="info-sub">${md.subtitle}</div>
    </div>
    <div class="info-body">
      <p class="info-desc">${md.desc}</p>
      <div class="info-sec-title">Steckbrief</div>
      <div class="stats-grid">${statsHtml}</div>
      <div class="info-sec-title">Wusstest du?</div>
      <ul class="facts">${factsHtml}</ul>
      <div class="info-sec-title">Mutterplanet</div>
      <div class="chips"><span class="chip link" id="moonParent">🪐 <b>${parent.name}</b></span></div>
      <div class="info-foot">Mond von ${parent.name} · Positionen: JPL-Kepler-Elemente für den ${formatDate(simDate)}</div>
    </div>`;
  infoPanel.classList.add('open');
  $('#infoClose').addEventListener('click', () => closeInfo());
  $('#moonParent').addEventListener('click', () => focusBody(b.parent));
}

function hexToRgba(hex, a) {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
}

function showIssInfo() {
  infoPanel.innerHTML = `
    <div class="info-hero" style="--accent-glow:rgba(120,255,170,.2)">
      <button class="info-close" id="infoClose">✕</button>
      <div class="info-kicker">Live · Erdumlaufbahn</div>
      <h2>ISS</h2>
      <div class="info-sub">Internationale Raumstation · NORAD 25544</div>
    </div>
    <div class="info-body">
      <p class="info-desc">Die ISS umkreist die Erde in rund 400 km Höhe alle ~93 Minuten – das sind etwa 16 Sonnenaufgänge pro Tag. Ihre Position wird hier live über die öffentliche API <code>wheretheiss.at</code> alle 5 Sekunden aktualisiert.</p>
      <div class="info-sec-title">Live-Telemetrie</div>
      <div class="live-grid">
        <div class="live-box"><div class="k">Breite</div><div class="v" id="issLat">—</div></div>
        <div class="live-box"><div class="k">Länge</div><div class="v" id="issLon">—</div></div>
        <div class="live-box"><div class="k">Höhe</div><div class="v" id="issAlt">—</div></div>
        <div class="live-box"><div class="k">Geschwindigkeit</div><div class="v" id="issVel">—</div></div>
      </div>
      <div class="info-sec-title">Steckbrief</div>
      <div class="stats-grid">
        <div class="stat-box"><div class="k">Start</div><div class="v">20. Nov. 1998</div></div>
        <div class="stat-box"><div class="k">Masse</div><div class="v">~420 Tonnen</div></div>
        <div class="stat-box"><div class="k">Länge</div><div class="v">109 m</div></div>
        <div class="stat-box"><div class="k">Besatzung</div><div class="v">7 Personen</div></div>
        <div class="stat-box"><div class="k">Umlaufzeit</div><div class="v">~93 Minuten</div></div>
        <div class="stat-box"><div class="k">Orbitneigung</div><div class="v">51,6°</div></div>
      </div>
      <div class="info-sec-title">Wusstest du?</div>
      <ul class="facts">
        <li>Die ISS ist das größte von Menschen gebaute Objekt im Weltraum.</li>
        <li>Sie legt pro Sekunde etwa 7,7 km zurück – rund 28.000 km/h.</li>
        <li>Mit bloßem Auge ist sie als heller Punkt am Abendhimmel sichtbar.</li>
      </ul>
      <div class="info-foot">Live-Daten: wheretheiss.at · Stand: ${new Date().toLocaleTimeString('de-DE')}</div>
    </div>`;
  infoPanel.classList.add('open');
  $('#infoClose').addEventListener('click', () => closeInfo());
  updateIssInfo();
}

function updateIssInfo() {
  if (currentInfoId !== 'iss') return;
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('issLat', issState.lat.toFixed(2) + '°');
  set('issLon', issState.lon.toFixed(2) + '°');
  set('issAlt', Math.round(issState.alt) + ' km');
  set('issVel', Math.round(issState.vel).toLocaleString('de-DE') + ' km/h');
}

function showSantaInfo() {
  infoPanel.innerHTML = `
    <div class="info-hero" style="--accent-glow:rgba(255,120,90,.22)">
      <button class="info-close" id="infoClose">✕</button>
      <div class="info-kicker">Easter Egg · 24.–26. Dezember</div>
      <h2>🎅 Der Weihnachtsmann</h2>
      <div class="info-sub">Unterwegs mit Schlitten und vier Rentieren</div>
    </div>
    <div class="info-body">
      <p class="info-desc">An Weihnachten kreist der Weihnachtsmann mit seinem Schlitten um die Erde – angetrieben von vier Rentieren, angeführt von Rudolph mit seiner leuchtenden roten Nase. Seine Funkelspur zieht eine goldene Bahn um unseren blauen Planeten.</p>
      <div class="info-sec-title">Steckbrief</div>
      <div class="stats-grid">
        <div class="stat-box"><div class="k">Reisezeit</div><div class="v">Heiligabend</div></div>
        <div class="stat-box"><div class="k">Fortbewegung</div><div class="v">Schlitten + 4 Rentiere</div></div>
        <div class="stat-box"><div class="k">Geschwindigkeit</div><div class="v">Schneller als das Licht?</div></div>
        <div class="stat-box"><div class="k">Ziel</div><div class="v">Alle braven Kinder</div></div>
      </div>
      <div class="info-sec-title">Wusstest du?</div>
      <ul class="facts">
        <li>Rudolphs rote Nase leuchtet hier sogar als kleine Lichtquelle.</li>
        <li>Der Schlitten umrundet die Erde einmal in etwa 9 Sekunden.</li>
        <li>Im Dezember findest du den 🎅-Knopf oben rechts – das ganze Jahr über mit <code>?xmas=1</code>.</li>
      </ul>
      <div class="info-foot">Ho ho ho! 🎄</div>
    </div>`;
  infoPanel.classList.add('open');
  $('#infoClose').addEventListener('click', () => closeInfo());
}

function closeInfo() {
  infoPanel.classList.remove('open');
  currentInfoId = null;
}

// ------------------------------------------------------------
//  Sidebar
// ------------------------------------------------------------
const sidebar = $('#sidebar');
const navIds = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'ceres'];
for (const id of navIds) {
  const data = id === 'ceres' ? CERES : BODIES[id];
  const btn = document.createElement('button');
  btn.className = 'nav-item';
  btn.dataset.id = id;
  const shortType = { 'Gesteinsplanet': 'Gestein', 'Gasriese': 'Gasriese', 'Eisriese': 'Eisriese', 'Zwergplanet': 'Zwerg', 'Stern': 'Stern' }[data.type] || data.type;
  btn.innerHTML = `<span class="nav-dot" style="background:${data.color};color:${data.color}"></span>${data.name}<small>${shortType}</small>`;
  btn.addEventListener('click', () => {
    focusBody(id);
    if (window.innerWidth <= 860) {
      sidebar.classList.remove('open');
      navToggle.classList.remove('active');
    }
  });
  sidebar.appendChild(btn);
}
const navToggle = $('#navToggle');
navToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  navToggle.classList.toggle('active');
});
function updateSidebarActive() {
  sidebar.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.id === selectedId));
}

// ------------------------------------------------------------
//  UI wiring
// ------------------------------------------------------------
const dateFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' });
function formatDate(d) { return dateFmt.format(d); }

let lastUiUpdate = 0;
function updateDateUI(force = false) {
  const now = performance.now();
  if (!force && now - lastUiUpdate < 180) return;
  lastUiUpdate = now;
  $('#simDate').textContent = `${dateFmt.format(simDate)} · ${timeFmt.format(simDate)}`;
  $('#simMode').textContent = paused ? 'Pausiert' : `${SPEEDS[speedIdx].label}`;
  const picker = $('#datePicker');
  if (document.activeElement !== picker) {
    const y = simDate.getFullYear(), m = String(simDate.getMonth() + 1).padStart(2, '0'), d = String(simDate.getDate()).padStart(2, '0');
    picker.value = `${y}-${m}-${d}`;
  }
}

$('#playBtn').addEventListener('click', () => {
  paused = !paused;
  $('#playBtn').textContent = paused ? '▶' : '⏸';
  updateDateUI(true);
});

// Popover-Steuerung
const popIds = ['menuPop', 'timePop', 'livePop'];
function togglePop(id) {
  const el = document.getElementById(id);
  const willOpen = el.hidden;
  popIds.forEach(p => document.getElementById(p).hidden = true);
  el.hidden = !willOpen;
}
$('#menuBtn').addEventListener('click', () => togglePop('menuPop'));
$('#liveBtn').addEventListener('click', () => togglePop('livePop'));
$('#dateChip').addEventListener('click', (e) => {
  if (e.target.closest('#playBtn')) return;
  togglePop('timePop');
});
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.popover') || e.target.closest('#menuBtn') || e.target.closest('#liveBtn') || e.target.closest('#dateChip')) return;
  popIds.forEach(p => document.getElementById(p).hidden = true);
});

const speedRow = $('#speedRow');
SPEEDS.forEach((s, i) => {
  const b = document.createElement('button');
  b.className = 'speed-pill' + (i === speedIdx ? ' active' : '');
  b.textContent = s.label;
  b.addEventListener('click', () => {
    speedIdx = i; speed = s.value; paused = false;
    $('#playBtn').textContent = '⏸';
    speedRow.querySelectorAll('.speed-pill').forEach((el, j) => el.classList.toggle('active', j === i));
    updateDateUI(true);
  });
  speedRow.appendChild(b);
});

$('#datePicker').addEventListener('change', (e) => {
  if (!e.target.value) return;
  const [y, m, d] = e.target.value.split('-').map(Number);
  simDate = new Date(y, m - 1, d, simDate.getHours(), simDate.getMinutes(), simDate.getSeconds());
  updateDateUI(true);
});
$('#todayBtn').addEventListener('click', () => {
  simDate = new Date();
  updateDateUI(true);
});

document.querySelectorAll('[data-tool]').forEach(btn => {
  btn.addEventListener('click', () => {
    const tool = btn.dataset.tool;
    if (tool === 'orbits') {
      btn.classList.toggle('active');
      const on = btn.classList.contains('active');
      Object.values(orbitLines).forEach(l => l.visible = on);
      if (on && selectedId && orbitLines[selectedId]) orbitLines[selectedId].material.opacity = 0.8;
    } else if (tool === 'labels') {
      btn.classList.toggle('active');
      labelLayer.style.display = btn.classList.contains('active') ? '' : 'none';
    } else if (tool === 'moons') {
      btn.classList.toggle('active');
      showMoons = btn.classList.contains('active');
    } else if (tool === 'belt') {
      btn.classList.toggle('active');
      beltGroup.visible = btn.classList.contains('active');
    } else if (tool === 'santa') {
      santaUserTouched = true;
      santaOn = !santaOn;
      btn.classList.toggle('active', santaOn);
      toast(santaOn ? '🎅 Der Weihnachtsmann hebt ab!' : '🎅 Der Weihnachtsmann macht Pause.');
    }
  });
});
document.querySelectorAll('[data-action]').forEach(btn => {
  btn.addEventListener('click', () => {
    $('#menuPop').hidden = true;
    if (btn.dataset.action === 'tour') startTour();
    else if (btn.dataset.action === 'info') $('#modal').hidden = false;
  });
});
$('#modalClose').addEventListener('click', () => $('#modal').hidden = true);
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') $('#modal').hidden = true; });

// Toast
let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// ------------------------------------------------------------
//  Tour
// ------------------------------------------------------------
let tourIdx = -1;
function startTour() {
  tourIdx = 0;
  showTourStop();
  $('#tourbar').hidden = false;
}
function showTourStop() {
  const stop = TOUR[tourIdx];
  $('#tourStep').textContent = `${tourIdx + 1} / ${TOUR.length}`;
  $('#tourText').textContent = stop.text;
  focusBody(stop.id, { dur: 1.8 });
}
$('#tourNext').addEventListener('click', () => {
  if (tourIdx < TOUR.length - 1) { tourIdx++; showTourStop(); }
  else endTour();
});
$('#tourPrev').addEventListener('click', () => {
  if (tourIdx > 0) { tourIdx--; showTourStop(); }
});
$('#tourEnd').addEventListener('click', endTour);
function endTour() {
  $('#tourbar').hidden = true;
  tourIdx = -1;
  resetView();
}

// ------------------------------------------------------------
//  Raycast interaction
// ------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = null, downTime = 0;

function pickAt(clientX, clientY) {
  pointer.x = (clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(pickables.filter(o => o.visible && (!o.parent || o.parent.visible)), false);
  if (!hits.length) return null;
  let id = hits[0].object.userData.bodyId;
  if (id === 'iss' && !issGroup.visible) return null;
  if (id === 'santa' && !santaOn) return null;
  return id;
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  downPos = { x: e.clientX, y: e.clientY };
  downTime = performance.now();
});
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downPos) return;
  const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  const elapsed = performance.now() - downTime;
  downPos = null;
  if (moved > 7 || elapsed > 500) return;
  const id = pickAt(e.clientX, e.clientY);
  if (id) {
    if (id === 'sun') {
      sunClicks.push(performance.now());
      sunClicks = sunClicks.filter(t => performance.now() - t < 2500);
      if (sunClicks.length >= 5) { sunClicks = []; triggerFlare(); toast('☀️ Sonnensturm entfacht!'); }
    }
    focusBody(id);
  }
});
function displayName(id) {
  if (id.startsWith('moon:')) return bodies[id]?.data?.name || id.slice(5);
  if (id === 'iss') return 'ISS';
  if (id === 'santa') return 'Weihnachtsmann';
  return bodies[id]?.data?.name || id;
}
renderer.domElement.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  const id = pickAt(e.clientX, e.clientY);
  renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
  const tip = $('#hoverTip');
  if (id) {
    tip.textContent = displayName(id);
    tip.style.display = 'block';
    tip.style.left = (e.clientX + 14) + 'px';
    tip.style.top = (e.clientY - 24) + 'px';
  } else {
    tip.style.display = 'none';
  }
});
renderer.domElement.addEventListener('pointerleave', () => { $('#hoverTip').style.display = 'none'; });

// ------------------------------------------------------------
//  Easter eggs: Konami code
// ------------------------------------------------------------
let sunClicks = [];
const konamiSeq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiPos = 0;
function triggerWarp() {
  const warp = $('#warp');
  warp.classList.add('on');
  toast('🚀 HYPERRAUM!');
  const startFov = camera.fov;
  const t0 = performance.now();
  function fovAnim() {
    const k = (performance.now() - t0) / 2400;
    if (k >= 1) { camera.fov = startFov; camera.updateProjectionMatrix(); warp.classList.remove('on'); return; }
    camera.fov = startFov + Math.sin(k * Math.PI) * 28;
    camera.updateProjectionMatrix();
    requestAnimationFrame(fovAnim);
  }
  fovAnim();
}
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Space') { e.preventDefault(); $('#playBtn').click(); return; }
  if (e.key === 'r' || e.key === 'R') { resetView(); return; }
  if (e.key === 't' || e.key === 'T') { startTour(); return; }
  if (e.key === 'Escape') { closeInfo(); $('#modal').hidden = true; $('#tourbar').hidden = true; tourIdx = -1; popIds.forEach(p => document.getElementById(p).hidden = true); return; }
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (key === konamiSeq[konamiPos]) {
    konamiPos++;
    if (konamiPos === konamiSeq.length) { konamiPos = 0; triggerWarp(); }
  } else {
    konamiPos = key === konamiSeq[0] ? 1 : 0;
  }
});

// ------------------------------------------------------------
//  Live: NOAA Kp index
// ------------------------------------------------------------
const kpState = { value: null, text: '' };
async function pollKp() {
  try {
    const res = await fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json');
    const rows = await res.json();
    const last = rows[rows.length - 1];
    const kp = parseFloat(last.Kp);
    kpState.value = kp;
    let label = 'ruhig';
    if (kp >= 2 && kp < 4) label = 'unruhig';
    if (kp >= 4 && kp < 5) label = 'aktiv';
    if (kp >= 5 && kp < 6) label = 'Sturm';
    if (kp >= 6) label = 'starker Sturm';
    kpState.text = `Kp ${kp.toFixed(1).replace('.', ',')} · ${label}`;
    $('#liveKp').innerHTML = `<span>☀️ Sonnenaktivität</span><b>${kp.toFixed(1).replace('.', ',')} · ${label}</b>`;
    $('#liveKpMini').textContent = `Kp ${kp.toFixed(1).replace('.', ',')}`;
    if (currentInfoId === 'sun') openInfo('sun');
  } catch (e) {
    $('#liveKp').innerHTML = `<span>☀️ Sonnenaktivität</span><b>offline</b>`;
    $('#liveKpMini').textContent = 'Kp –';
  }
}
pollKp();
setInterval(pollKp, 600000);

// ------------------------------------------------------------
//  Labels update
// ------------------------------------------------------------
const tmpVec = new THREE.Vector3();
const tmpVec2 = new THREE.Vector3();
function updateLabels() {
  const w = window.innerWidth, h = window.innerHeight;
  const placed = [];
  const sunDist = camera.position.length();
  const sunProj = new THREE.Vector3(0, 0, 0).project(camera);
  const sunScreenX = (sunProj.x * 0.5 + 0.5) * w;
  const sunScreenY = (-sunProj.y * 0.5 + 0.5) * h;
  const sunScreenR = (SUN_R / Math.max(sunDist, 0.1)) * (h / (2 * Math.tan(camera.fov * DEG / 2)));
  for (const entry of labelEntries) {
    const el = entry.el;
    let pos;
    if (entry.id === 'sun') pos = tmpVec.set(0, SUN_R * 1.15, 0);
    else if (entry.id === 'iss') {
      if (!issGroup.visible) { el.style.display = 'none'; continue; }
      pos = issGroup.getWorldPosition(tmpVec).add(tmpVec2.set(0, EARTH_R * 0.25, 0));
      if (camera.position.distanceTo(bodies.earth.pivot.position) > 45) { el.style.display = 'none'; continue; }
    } else if (entry.id === 'santa') {
      if (!santaOn) { el.style.display = 'none'; continue; }
      pos = santaGroup.getWorldPosition(tmpVec).add(tmpVec2.set(0, EARTH_R * 0.5, 0));
      if (camera.position.distanceTo(bodies.earth.pivot.position) > 45) { el.style.display = 'none'; continue; }
    } else if (entry.id === 'ceres') {
      pos = ceresMesh.getWorldPosition(tmpVec).add(tmpVec2.set(0, 0.6, 0));
      if (camera.position.distanceTo(pos) > 110) { el.style.display = 'none'; continue; }
    } else if (entry.id.startsWith('moon:')) {
      if (!showMoons) { el.style.display = 'none'; continue; }
      const mb = bodies[entry.id];
      const parent = bodies[mb.parent];
      if (camera.position.distanceTo(parent.pivot.position) > 40) { el.style.display = 'none'; continue; }
      pos = getBodyPos(entry.id).add(tmpVec2.set(0, mb.radius * 1.6 + 0.15, 0));
    } else {
      const b = bodies[entry.id];
      pos = tmpVec.copy(b.pivot.position).add(tmpVec2.set(0, b.radius * 1.25 + 0.4, 0));
      if (['mercury', 'venus', 'earth', 'mars'].includes(entry.id) &&
          camera.position.distanceTo(pos) > 110) { el.style.display = 'none'; continue; }
    }
    const p = pos.clone().project(camera);
    if (p.z > 1 || p.z < -1 || Math.abs(p.x) > 1.15 || Math.abs(p.y) > 1.15) {
      el.style.display = 'none';
      continue;
    }
    const x = (p.x * 0.5 + 0.5) * w;
    const y = (-p.y * 0.5 + 0.5) * h;
    if (entry.id !== 'sun' && camera.position.distanceTo(pos) > sunDist &&
        Math.hypot(x - sunScreenX, y - sunScreenY) < sunScreenR * 0.95) {
      el.style.display = 'none';
      continue;
    }
    const bw = el.textContent.length * 5.6 + 26;
    let collide = false;
    for (const r of placed) {
      if (Math.abs(x - r.x) < (bw + r.w) / 2 && Math.abs(y - r.y) < 22) { collide = true; break; }
    }
    if (collide) { el.style.display = 'none'; continue; }
    placed.push({ x, y, w: bw });
    el.style.display = '';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    const dist = camera.position.distanceTo(pos);
    el.classList.toggle('dim', dist > 140);
  }
}

// ------------------------------------------------------------
//  Resize
// ------------------------------------------------------------
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

// ------------------------------------------------------------
//  Main loop
// ------------------------------------------------------------
let lastT = performance.now();
let simAccum = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastT) / 1000, 0.1);
  lastT = now;

  if (!paused) {
    simDate = new Date(simDate.getTime() + dt * speed * 1000);
  }
  const jd = julianDate(simDate);
  updatePositions(jd);
  updateSunEffects(dt);
  updateISS(dt);
  updateSanta(dt);
  updateUFO(dt);
  updateFlares(dt);

  beltGroup.rotation.y += dt * 0.006;
  for (const b of Object.values(bodies)) {
    if (!b.moons || !b.moons.length) continue;
    const near = camera.position.distanceTo(b.pivot.position) < 85;
    for (const m of b.moons) {
      m.mesh.visible = showMoons;
      m.orbit.visible = showMoons && near;
    }
  }

  // Camera animation / follow
  if (camAnim) {
    camAnim.t += dt;
    const k = clamp(camAnim.t / camAnim.dur, 0, 1);
    const e = easeInOutCubic(k);
    camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, e);
    controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, e);
    if (k >= 1) {
      camAnim = null;
      if (pendingFollow) {
        follow = pendingFollow;
        followPrev.copy(getBodyPos(follow.id));
        pendingFollow = null;
      }
    }
  } else if (follow) {
    const wp = getBodyPos(follow.id);
    const delta = tmpVec.copy(wp).sub(followPrev);
    camera.position.add(delta);
    controls.target.copy(wp);
    followPrev.copy(wp);
  }

  controls.update();
  updateXmasState();
  updateLabels();
  updateDateUI();
  composer.render();
}

// Initial state
updateDateUI(true);
animate(performance.now());
