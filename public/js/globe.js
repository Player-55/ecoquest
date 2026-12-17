/* EcoQuest 3D Earth: drag (mouse or finger) to spin it 360° in any direction.
   The planet's look follows the learner's progress: stage 0 = polluted, 4 = healed.
   Falls back to the SVG drawing if WebGL is not available. */
import * as THREE from './vendor/three.module.min.js';

const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Look of each stage: colour tint, brown pollution haze, cloud colour + strength, glow colour
const STAGES = [
  { tint: [0.86, 0.74, 0.58], haze: 0.42, cloud: '#a39b88', cloudOpacity: 0.55, glow: [0.85, 0.62, 0.38] },
  { tint: [0.92, 0.84, 0.70], haze: 0.28, cloud: '#c9c3b2', cloudOpacity: 0.65, glow: [0.65, 0.68, 0.70] },
  { tint: [0.96, 0.93, 0.85], haze: 0.15, cloud: '#e6e3da', cloudOpacity: 0.75, glow: [0.45, 0.72, 1.0] },
  { tint: [0.99, 0.98, 0.95], haze: 0.05, cloud: '#ffffff', cloudOpacity: 0.85, glow: [0.35, 0.70, 1.0] },
  { tint: [1.00, 1.00, 1.00], haze: 0.00, cloud: '#ffffff', cloudOpacity: 0.90, glow: [0.30, 0.66, 1.0] },
];

// Sunlight direction (from the upper left, slightly in front)
const SUN = [-0.55, 0.35, 0.76];

// Earth surface: daytime map where the sun shines, city lights on the night side, shiny oceans
const EARTH_VERT = `
  varying vec2 vUv; varying vec3 vN; varying vec3 vPos;
  void main() {
    vUv = uv;
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }`;
const EARTH_FRAG = `
  uniform sampler2D dayMap; uniform sampler2D nightMap; uniform sampler2D specMap;
  uniform vec3 sunDir; uniform vec3 tint; uniform float haze;
  varying vec2 vUv; varying vec3 vN; varying vec3 vPos;
  void main() {
    vec3 n = normalize(vN);
    vec3 L = normalize(sunDir);
    float d = dot(n, L);
    float dayAmt = smoothstep(-0.18, 0.28, d);
    vec3 day = texture2D(dayMap, vUv).rgb * tint;
    vec3 lit = day * (0.06 + 1.15 * max(d, 0.0));
    vec3 night = texture2D(nightMap, vUv).rgb * vec3(1.0, 0.82, 0.55) * 1.8;
    float ocean = texture2D(specMap, vUv).r;
    vec3 V = normalize(-vPos);
    vec3 H = normalize(L + V);
    float shine = pow(max(dot(n, H), 0.0), 38.0) * ocean * 0.55;
    vec3 col = lit + vec3(1.0, 0.96, 0.88) * shine + night * (1.0 - dayAmt);
    float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
    col += vec3(0.25, 0.55, 1.0) * rim * 0.45 * max(d + 0.3, 0.0);
    col = mix(col, vec3(0.42, 0.33, 0.22) * (0.25 + 0.75 * max(d, 0.0)), haze);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

function initGlobe(box) {
  const stage = Math.max(0, Math.min(4, parseInt(box.dataset.stage || '0', 10)));
  const look = STAGES[stage];
  const base = box.dataset.textures;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.className = 'globe3d-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 4.3);

  const sunDir = new THREE.Vector3(...SUN).normalize();
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.copy(sunDir).multiplyScalar(5);
  scene.add(sun);

  const loader = new THREE.TextureLoader();
  let loaded = 0;
  const ready = () => { if (++loaded === 4) box.classList.add('globe3d-ready'); };
  const tex = (name, srgb) => {
    const t = loader.load(base + '/' + name, ready);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };
  const dayMap = tex('earth-day.jpg', true);
  const nightMap = tex('earth-night.jpg', true);
  const specMap = tex('earth-specular.jpg', false);
  const cloudMap = tex('earth-clouds.jpg', false);

  const earth = new THREE.Group();
  scene.add(earth);

  const surface = new THREE.Mesh(
    new THREE.SphereGeometry(1, 128, 128),
    new THREE.ShaderMaterial({
      uniforms: {
        dayMap: { value: dayMap }, nightMap: { value: nightMap }, specMap: { value: specMap },
        sunDir: { value: sunDir }, tint: { value: new THREE.Vector3(...look.tint) }, haze: { value: look.haze },
      },
      vertexShader: EARTH_VERT,
      fragmentShader: EARTH_FRAG,
    })
  );
  earth.add(surface);

  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.01, 128, 128),
    new THREE.MeshLambertMaterial({ color: new THREE.Color(look.cloud), alphaMap: cloudMap, transparent: true, opacity: look.cloudOpacity, depthWrite: false })
  );
  earth.add(clouds);

  // Soft atmosphere glow around the edge (does not rotate)
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(1.14, 64, 64),
    new THREE.ShaderMaterial({
      uniforms: { glowColor: { value: new THREE.Vector3(...look.glow) } },
      vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 glowColor; varying vec3 vN; void main(){ float i = pow(0.68 - dot(vN, vec3(0.0,0.0,1.0)), 3.0); gl_FragColor = vec4(glowColor, 1.0) * i; }',
      side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    })
  );
  scene.add(glow);

  // Start with Malaysia (about 102°E, 4°N) facing the viewer, tilted slightly
  const lon = THREE.MathUtils.degToRad(95);
  earth.quaternion
    .setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2 - lon)
    .premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.32));

  // ---- Drag to spin (any direction, with momentum) ----
  const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
  const qTmp = new THREE.Quaternion();
  let dragging = false, lastX = 0, lastY = 0, velX = 0, velY = 0, lastMove = 0;
  const SPEED = 0.008;

  function spin(dx, dy) {
    earth.quaternion.premultiply(qTmp.setFromAxisAngle(Y, dx * SPEED));
    earth.quaternion.premultiply(qTmp.setFromAxisAngle(X, dy * SPEED));
  }
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY; velX = velY = 0;
    canvas.setPointerCapture(e.pointerId);
    box.classList.add('dragging', 'used');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    spin(dx, dy);
    velX = dx; velY = dy; lastMove = performance.now();
  });
  const end = () => {
    dragging = false; box.classList.remove('dragging');
    if (performance.now() - lastMove > 80) { velX = velY = 0; }
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  // Keyboard: arrow keys spin the planet too
  box.tabIndex = 0;
  box.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    if (k) { e.preventDefault(); spin(k[0], k[1]); box.classList.add('used'); }
  });

  // ---- Size, visibility, animation ----
  function resize() {
    const w = box.clientWidth || 300;
    renderer.setSize(w, w, false);
    camera.aspect = 1; camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(box);
  }

  box.appendChild(canvas);

  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (!dragging) {
      if (Math.abs(velX) > 0.05 || Math.abs(velY) > 0.05) {
        spin(velX, velY); velX *= 0.94; velY *= 0.94;          // momentum after letting go
      } else if (!reduceMotion) {
        earth.quaternion.premultiply(qTmp.setFromAxisAngle(Y, 0.0016)); // slow idle spin
      }
    }
    clouds.rotation.y += reduceMotion ? 0 : 0.0004;
    renderer.render(scene, camera);
  }
  frame();
}

if (webglOK()) {
  document.querySelectorAll('.globe3d').forEach((box) => {
    try { initGlobe(box); } catch (e) { /* keep the SVG fallback */ }
  });
}

/* Home page: the real Earth photo. Drag to tilt and turn it in 3D; it springs back when released. */
document.querySelectorAll('.earth-photo').forEach((box) => {
  const img = box.querySelector('.earth-photo-inner');
  let rx = 0, ry = 0, rz = 0, vx = 0, vy = 0, vz = 0, dragging = false, lx = 0, ly = 0;
  const MAX = 16;
  const clamp = (v) => Math.max(-MAX, Math.min(MAX, v));
  function apply() {
    img.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
    box.style.setProperty('--shine-x', `${50 - ry}%`);
    box.style.setProperty('--shine-y', `${40 + rx}%`);
  }
  box.addEventListener('pointerdown', (e) => {
    dragging = true; lx = e.clientX; ly = e.clientY; box.setPointerCapture(e.pointerId);
    box.classList.add('dragging', 'used');
  });
  box.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    ry = clamp(ry + dx * 0.35); rx = clamp(rx - dy * 0.35); rz += dx * 0.3;
    vz = dx * 0.3; apply();
  });
  const end = () => { dragging = false; box.classList.remove('dragging'); };
  box.addEventListener('pointerup', end);
  box.addEventListener('pointercancel', end);
  box.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: [0, -12], ArrowRight: [0, 12], ArrowUp: [12, 0], ArrowDown: [-12, 0] }[e.key];
    if (k) { e.preventDefault(); rx = clamp(rx + k[0]); ry = clamp(ry + k[1]); rz += k[1] * 0.4; box.classList.add('used'); apply(); }
  });
  (function loop() {
    requestAnimationFrame(loop);
    if (dragging) return;
    // spring back to face the viewer, keep a little spin going
    rx *= 0.9; ry *= 0.9;
    rz += vz; vz *= 0.95;
    apply();
  })();
});
