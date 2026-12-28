import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// 6-stage scroll choreography for the Sculta CAD sculpture ("Modular Analytical Orrery")
const STAGES = [
  { id: 1, min: 0.00, max: 0.14, label: '01 ASSEMBLED' },
  { id: 2, min: 0.14, max: 0.28, label: '02 ELEVATION' },
  { id: 3, min: 0.28, max: 0.48, label: '03 GEAR DRIVE' },
  { id: 4, min: 0.48, max: 0.72, label: '04 EXPLODED VIEW' },
  { id: 5, min: 0.72, max: 0.88, label: '05 HARMONIC ORBIT' },
  { id: 6, min: 0.88, max: 1.01, label: '06 EQUILIBRIUM' },
];

// Camera / rig waypoints mapped smoothly to normalized vertical scroll [0..1]
const RIG_WAYPOINTS = [
  { t: 0.00, x:  2.25, y: -0.08, z:  0.00, scale: 1.04, rx: 0.22, ry: -0.42 }, // 01 Assembled (Hero right)
  { t: 0.20, x: -2.65, y: -0.10, z: -0.45, scale: 0.90, rx: 0.34, ry:  0.65 }, // 02 Elevation (Profil left)
  { t: 0.38, x: -2.55, y: -0.06, z: -0.35, scale: 0.94, rx: 0.56, ry:  1.45 }, // 03 Gear Drive (Pengalaman)
  { t: 0.60, x:  2.55, y: -0.08, z: -0.75, scale: 0.86, rx: 0.26, ry:  2.75 }, // 04 Exploded View (Proyek)
  { t: 0.80, x: -2.35, y:  0.05, z: -0.45, scale: 0.92, rx: 0.40, ry:  3.85 }, // 05 Harmonic Orbit (Keahlian)
  { t: 1.00, x:  0.00, y: -0.08, z: -0.95, scale: 0.98, rx: 0.24, ry:  4.65 }, // 06 Equilibrium (Kontak)
];

function lerp(a, b, k) {
  return a + (b - a) * k;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(k) {
  const c = clamp01(k);
  return c * c * (3 - 2 * c);
}

// Smooth bell envelope peaking at 1.0 between [a,b] and fading smoothly outside
function bell(p, start, peakIn, peakOut, end) {
  if (p <= start || p >= end) return 0;
  if (p < peakIn) return smoothstep((p - start) / Math.max(0.0001, peakIn - start));
  if (p > peakOut) return smoothstep((end - p) / Math.max(0.0001, end - peakOut));
  return 1;
}

function sampleRig(p) {
  const c = clamp01(p);
  for (let i = 0; i < RIG_WAYPOINTS.length - 1; i++) {
    const a = RIG_WAYPOINTS[i];
    const b = RIG_WAYPOINTS[i + 1];
    if (c >= a.t && c <= b.t) {
      const k = smoothstep((c - a.t) / Math.max(0.0001, b.t - a.t));
      return {
        x: lerp(a.x, b.x, k),
        y: lerp(a.y, b.y, k),
        z: lerp(a.z, b.z, k),
        scale: lerp(a.scale, b.scale, k),
        rx: lerp(a.rx, b.rx, k),
        ry: lerp(a.ry, b.ry, k),
      };
    }
  }
  return RIG_WAYPOINTS[RIG_WAYPOINTS.length - 1];
}

function getStageForProgress(p) {
  const c = clamp01(p);
  return STAGES.find(s => c >= s.min && c < s.max) || STAGES[STAGES.length - 1];
}

// Wrap a loaded mesh in a pivot Group centered at the mesh's own local bounding box center
// so rotations (gears, gimbals, core prism) occur accurately around each part's true shaft axis.
function wrapWithPivot(mesh, customCenter = null) {
  const parent = mesh.parent;
  const box = new THREE.Box3().setFromObject(mesh);
  const center = customCenter || box.getCenter(new THREE.Vector3());

  const pivot = new THREE.Group();
  pivot.name = `${mesh.name}_pivot`;
  pivot.position.copy(center);

  parent.add(pivot);
  pivot.attach(mesh);

  return {
    mesh,
    pivot,
    basePos: center.clone(),
    baseRot: pivot.rotation.clone(),
  };
}

export function createAmbient3D(canvas, { onStageChange } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return {
      ok: false,
      setScrollProgress() {},
      resize() {},
      getStatus: () => ({ modelLoaded: false, partsCount: 0, stage: '' }),
      destroy() {},
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
  camera.position.set(0, 0.35, 9.2);
  const lookAt = new THREE.Vector3(0, 0, 0);

  // Studio PBR environment reflections via RoomEnvironment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  // Architectural 3-point lighting matching the warm paper palette
  const hemi = new THREE.HemisphereLight(0xfaf8f2, 0xd4d0c5, 0.95);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.55);
  keyLight.position.set(6, 9, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x6b9bd2, 1.05);
  rimLight.position.set(-7, 4, -6);
  scene.add(rimLight);

  const bounceLight = new THREE.DirectionalLight(0xe59b7d, 0.55);
  bounceLight.position.set(3, -5, -4);
  scene.add(bounceLight);

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Outer rig handles scroll-driven position, scale, and presentation angle
  const rig = new THREE.Group();
  scene.add(rig);

  // Inner group holds the normalized Sculta GLB (centered vertically around Y=0)
  const modelWrap = new THREE.Group();
  rig.add(modelWrap);

  // Subtle architectural dust motes for quiet depth parallax
  let seed = 404;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const moteCount = 44;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (rand() - 0.5) * 12;
    motePos[i * 3 + 1] = (rand() - 0.5) * 7.2;
    motePos[i * 3 + 2] = (rand() - 0.5) * 5.0;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({ color: 0x1d4e89, size: 0.045, transparent: true, opacity: 0.24 })
  );
  scene.add(motes);

  // Named part references populated once GLB loads
  const parts = {};
  let modelLoaded = false;
  let partsCount = 0;
  let baseScale = 34;

  // Subtle translucent fallback wireframe halo while GLB streams in (~449 KB)
  const loader = new GLTFLoader();
  loader.load(
    'assets/sculpture.glb',
    gltf => {
      const root = gltf.scene;
      root.updateMatrixWorld(true);

      const overallBox = new THREE.Box3().setFromObject(root);
      const size = overallBox.getSize(new THREE.Vector3());
      const center = overallBox.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      baseScale = 3.45 / maxDim;

      // Center raw model around its bounding box center before wrapping parts
      root.position.set(-center.x, -center.y, -center.z);
      root.updateMatrixWorld(true);
      modelWrap.add(root);

      const foundMeshes = [];
      root.traverse(obj => {
        if (obj.isMesh) {
          // Polish materials slightly for clean studio contrast
          if (obj.material) {
            obj.material.envMapIntensity = 1.15;
            obj.material.needsUpdate = true;
          }
          foundMeshes.push(obj);
        }
      });

      partsCount = foundMeshes.length;

      // Wrap each named part in its own centered pivot wrapper
      foundMeshes.forEach(mesh => {
        const key = mesh.name;
        if (!key) return;
        // Center gimbals & core prism cleanly around the sculpture X/Z axis (0, localY, 0)
        if (key === 'gimbal_outer' || key === 'gimbal_inner' || key === 'core_prism' || key === 'crown_bezel') {
          const b = new THREE.Box3().setFromObject(mesh);
          const c = b.getCenter(new THREE.Vector3());
          parts[key] = wrapWithPivot(mesh, new THREE.Vector3(0, c.y, 0));
        } else if (key.startsWith('data_bar_')) {
          // Pivot from the bottom of each data bar so vertical elevation grows cleanly from the deck
          const b = new THREE.Box3().setFromObject(mesh);
          const c = b.getCenter(new THREE.Vector3());
          parts[key] = wrapWithPivot(mesh, new THREE.Vector3(c.x, b.min.y, c.z));
        } else {
          parts[key] = wrapWithPivot(mesh);
        }
      });

      modelLoaded = true;
      onStageChange?.(activeStage.label);
      applyPose(clock.getElapsedTime(), 0);
      renderer.render(scene, camera);
    },
    undefined,
    err => {
      console.error('Failed to load assets/sculpture.glb:', err);
    }
  );

  // Scroll & pointer tracking
  let targetScrollP = 0;
  let scrollP = 0;
  let prevScrollP = 0;
  let gearAngle = 0;
  let ptrX = 0;
  let ptrY = 0;
  let smX = 0;
  let smY = 0;
  let activeStage = STAGES[0];

  function readScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScrollP = clamp01((window.scrollY || 0) / maxScroll);
  }

  function setScrollProgress(p) {
    targetScrollP = clamp01(Number(p) || 0);
  }

  function onPointerMove(e) {
    ptrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    ptrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }

  window.addEventListener('scroll', readScrollProgress, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  function applyPose(elapsed, dt) {
    const mob = window.innerWidth < 960;
    const pose = sampleRig(scrollP);
    const sc = baseScale * pose.scale * (mob ? 0.62 : 1.0);

    rig.position.set(mob ? pose.x * 0.14 : pose.x, mob ? 0.62 + pose.y * 0.35 : pose.y, pose.z);
    rig.scale.set(sc, sc, sc);
    rig.rotation.set(pose.rx, pose.ry + (reducedMotion ? 0 : Math.sin(elapsed * 0.25) * 0.04), 0);

    // Stage notifications
    const st = getStageForProgress(scrollP);
    if (st.id !== activeStage.id) {
      activeStage = st;
      onStageChange?.(activeStage.label);
    }

    if (modelLoaded) {
      const drift = reducedMotion ? 0 : elapsed;

      // Scroll-velocity coupled mechanical gear drive (exact -2:1 ratio for 24T wheel vs 12T pinion)
      const scrollDelta = scrollP - prevScrollP;
      prevScrollP = scrollP;
      gearAngle += scrollDelta * 14.0 + (reducedMotion ? 0 : dt * 0.38);

      // Smooth choreography envelopes across scroll progress
      const dataRise = bell(scrollP, 0.12, 0.22, 0.76, 0.90);
      const gearReveal = bell(scrollP, 0.24, 0.36, 0.74, 0.88);
      const explode = bell(scrollP, 0.44, 0.56, 0.69, 0.80);
      const orbitSweep = bell(scrollP, 0.70, 0.79, 0.86, 0.96);

      // Vertical CAD exploded-view offsets (in GLB meters; 0.01 = 10mm)
      if (parts.plinth_base) {
        parts.plinth_base.pivot.position.y = parts.plinth_base.basePos.y - explode * 0.026;
      }
      if (parts.plinth_collar) {
        parts.plinth_collar.pivot.position.y = parts.plinth_collar.basePos.y - explode * 0.016;
      }
      if (parts.chassis_deck) {
        parts.chassis_deck.pivot.position.y = parts.chassis_deck.basePos.y - explode * 0.008;
      }

      // Meshing ERP gears counter-rotate accurately around Y axis (-2:1 teeth ratio)
      if (parts.erp_gear_wheel) {
        parts.erp_gear_wheel.pivot.position.y = parts.erp_gear_wheel.basePos.y + explode * 0.004;
        parts.erp_gear_wheel.pivot.rotation.y = parts.erp_gear_wheel.baseRot.y + gearAngle;
      }
      if (parts.erp_gear_pinion) {
        parts.erp_gear_pinion.pivot.position.y = parts.erp_gear_pinion.basePos.y + explode * 0.004;
        parts.erp_gear_pinion.pivot.rotation.y = parts.erp_gear_pinion.baseRot.y - gearAngle * 2.0;
      }

      // Stepped data bars rise progressively during Elevation & stay proud in Exploded View
      ['data_bar_1', 'data_bar_2', 'data_bar_3', 'data_bar_4'].forEach((k, i) => {
        const bar = parts[k];
        if (!bar) return;
        const scaleY = 1.0 + dataRise * (0.14 + i * 0.14);
        bar.pivot.scale.y = scaleY;
        bar.pivot.position.y = bar.basePos.y + explode * (0.008 + i * 0.003);
      });

      // Central core prism floats calmly inside the gimbal rings
      if (parts.core_prism) {
        parts.core_prism.pivot.position.y =
          parts.core_prism.basePos.y + explode * 0.022 + (reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.0012);
        parts.core_prism.pivot.rotation.y = drift * 0.35 + scrollP * Math.PI * 1.2;
      }

      // Calibrated Finance / KSPM gimbal rings
      if (parts.gimbal_outer) {
        parts.gimbal_outer.pivot.position.y = parts.gimbal_outer.basePos.y + explode * 0.018;
        parts.gimbal_outer.pivot.rotation.y = drift * 0.18 + scrollP * 1.1 + orbitSweep * 0.9;
        parts.gimbal_outer.pivot.rotation.z = drift * 0.08 + orbitSweep * 0.45;
      }
      if (parts.gimbal_inner) {
        parts.gimbal_inner.pivot.position.y = parts.gimbal_inner.basePos.y + explode * 0.026;
        parts.gimbal_inner.pivot.rotation.x = -drift * 0.22 - scrollP * 0.85;
        parts.gimbal_inner.pivot.rotation.y = -drift * 0.16 + orbitSweep * 1.25;
      }

      // Upper crown bezel lifts gracefully on Gear Drive & dramatically on Exploded View
      if (parts.crown_bezel) {
        parts.crown_bezel.pivot.position.y =
          parts.crown_bezel.basePos.y + gearReveal * 0.006 + explode * 0.036;
        parts.crown_bezel.pivot.rotation.y = -drift * 0.12 - scrollP * 0.8;
      }
    }

    motes.rotation.y = (reducedMotion ? 0 : elapsed * 0.02) + scrollP * 0.28;
    motes.position.y = (scrollP - 0.5) * 0.65;

    camera.position.x = smX * (reducedMotion ? 0 : 0.34);
    camera.position.y = 0.35 - smY * (reducedMotion ? 0 : 0.2);
    camera.lookAt(lookAt);
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    readScrollProgress();
    applyPose(clock.getElapsedTime(), 0);
    renderer.render(scene, camera);
  }

  const clock = new THREE.Clock();
  let lastT = 0;
  let rafId = 0;

  function tick() {
    rafId = requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    const dt = Math.min(0.05, Math.max(0, t - lastT));
    lastT = t;

    scrollP += (targetScrollP - scrollP) * (reducedMotion ? 1 : 0.075);
    smX += (ptrX - smX) * 0.05;
    smY += (ptrY - smY) * 0.05;
    applyPose(t, dt);
    renderer.render(scene, camera);
  }

  readScrollProgress();
  scrollP = targetScrollP;
  prevScrollP = targetScrollP;
  onStageChange?.(activeStage.label);
  resize();
  tick();

  return {
    ok: true,
    setScrollProgress,
    resize,
    getStatus: () => ({
      modelLoaded,
      partsCount,
      stage: activeStage.label,
      scrollProgress: +scrollP.toFixed(3),
    }),
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readScrollProgress);
      window.removeEventListener('pointermove', onPointerMove);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
