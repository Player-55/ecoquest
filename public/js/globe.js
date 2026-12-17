/* EcoQuest 3D Earth: drag (mouse or finger) to spin it 360° in any direction.
   The planet's look follows the learner's progress: stage 0 = polluted, 4 = healed.
   Falls back to the SVG drawing if WebGL is not available. */
import * as THREE from './vendor/three.module.min.js';

const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Look of each stage: land/sea tint, brown haze, cloud colour + strength, glow colour
const STAGES = [
  { tint: '#b39a7c', haze: 0.22, cloud: '#9b9584', cloudOpacity: 0.35, glow: [0.75, 0.62, 0.45] },
  { tint: '#c7b796', haze: 0.14, cloud: '#c4c0b2', cloudOpacity: 0.45, glow: [0.6, 0.7, 0.75] },
  { tint: '#dcd6bd', haze: 0.07, cloud: '#e4e2da', cloudOpacity: 0.55, glow: [0.45, 0.75, 1.0] },
  { tint: '#f0eee4', haze: 0.04, cloud: '#ffffff', cloudOpacity: 0.65, glow: [0.35, 0.72, 1.0] },
  { tint: '#ffffff', haze: 0.00, cloud: '#ffffff', cloudOpacity: 0.75, glow: [0.3, 0.7, 1.0] },
];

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

  // Light coming from the upper left, like the sun
  scene.add(new THREE.AmbientLight(0xffffff, 1.7));
  const sun = new THREE.DirectionalLight(0xffffff, 2.3);
  sun.position.set(-2, 1.5, 5);
  scene.add(sun);

  const loader = new THREE.TextureLoader();
  const dayMap = loader.load(base + '/earth-day.jpg', () => { box.classList.add('globe3d-ready'); });
  dayMap.colorSpace = THREE.SRGBColorSpace;
  dayMap.anisotropy = 4;
  const cloudMap = loader.load(base + '/earth-clouds.jpg');

  const earth = new THREE.Group();
  scene.add(earth);

  const surface = new THREE.Mesh(
    new THREE.SphereGeometry(1, 96, 96),
    new THREE.MeshPhongMaterial({ map: dayMap, color: new THREE.Color(look.tint).multiplyScalar(1.45), shininess: 12, specular: new THREE.Color(0x223344) })
  );
  earth.add(surface);

  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.012, 96, 96),
    new THREE.MeshPhongMaterial({ color: new THREE.Color(look.cloud), alphaMap: cloudMap, transparent: true, opacity: look.cloudOpacity, depthWrite: false })
  );
  earth.add(clouds);

  if (look.haze > 0) {
    earth.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.02, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x7a6346, transparent: true, opacity: look.haze, depthWrite: false })
    ));
  }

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
  const lon = THREE.MathUtils.degToRad(108);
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
